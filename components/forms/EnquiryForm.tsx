"use client";
import { Suspense, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { TextField, TextArea, CheckboxField, SelectField, Honeypot } from "./fields";
import {
  validateEnquiry,
  formatEnquiry,
  hasErrors,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type FieldErrors,
  type EnquiryPayload,
} from "@/lib/enquiry";
import { WHATSAPP } from "@/lib/site";
import { offerDetails, type OfferSlug } from "@/lib/offers";
import { getServicePricing } from "@/lib/pricing";
import { projectSource, trackEvent } from "@/lib/analytics";
import { webGoals, type WebGoal } from "@/lib/website-brief";

const extra = ["UI design", "Migration", "Maintenance"];
const web = "website-design-development";
const options = (slug: string) => [
  ...getServicePricing(slug).map((p) => ({ value: p.id, label: p.name + " · from USD $" + p.amount })),
  ...(slug === web ? extra.map((value) => ({ value, label: value })) : []),
];
const aliases: Record<string, string> = {
  "growth-marketing-b2b": "b2b-lead-generation",
  "market-intelligence-research": "b2b-lead-generation",
  "video-ai-film-editing": "ai-video-production",
};
const services = SERVICE_OPTIONS.filter((s) => !(s.value in aliases));
type Outcome = {
  sent: boolean;
  stored: boolean;
  reference?: string;
  copy: string;
  mail: string;
  gmail: string;
  wa: string;
};
function Form() {
  const q = useSearchParams();
  const param = q?.get("service") || "";
  const slug = aliases[param] || param;
  const example = q?.get("project") || "";
  const [data, update] = useState(() => ({
    name: "",
    email: "",
    company: "",
    country: "",
    sector: "",
    phone: "",
    role: "",
    budget: "",
    timeline: "",
    brief: "",
    website: "",
    service: services.some((o) => o.value === slug) ? slug : "",
    projectType: options(slug).find((o) => o.value === q?.get("type"))?.value || "",
    project: /^[a-z0-9-]{1,82}$/.test(example) ? example : "",
  }));
  const [consent, agree] = useState(false);
  const [errors, validate] = useState<FieldErrors>({});
  const [file, attach] = useState<File>();
  const [busy, pending] = useState(false);
  const [failure, fail] = useState("");
  const [result, finish] = useState<Outcome>();
  const [copied, copy] = useState(false);
  const feedback = useRef<HTMLDivElement>(null);
  const uploaded = useRef<{ file: File; id: string } | undefined>(undefined);
  const offer = offerDetails[data.service as OfferSlug];
  const restricted = offer && "study" in offer;
  const types = options(data.service);
  const webGoal = data.service === web && Object.hasOwn(webGoals, data.project)
    ? webGoals[data.project as WebGoal] : undefined;
  useEffect(() => {
    if (failure || result) feedback.current?.focus();
  }, [failure, result]);
  function field(name: keyof typeof data) {
    return {
      name,
      value: data[name],
      error: errors[name],
      onChange: (value: string) => {
        if (name === "service") {
          attach(undefined);
          uploaded.current = undefined;
          fail("");
        }
        update((d) => ({ ...d, [name]: value, ...(name === "service" ? { projectType: "", project: "" } : {}) }));
        validate((e) => ({ ...e, [name]: undefined }));
      },
    };
  }
  function invalid(issues: FieldErrors) {
    validate(issues);
    // An error in collapsed optional fields must be visible before it can receive focus.
    const first = Array.from(document.querySelectorAll<HTMLElement>("#project-enquiry [name]"))
      .find((el) => Boolean(issues[el.getAttribute("name") as keyof FieldErrors]));
    const panel = first?.closest("details");
    if (panel) panel.open = true;
    if (first) requestAnimationFrame(() => {
      first.focus({ preventScroll: true });
      first.scrollIntoView({ block: "center", behavior: "instant" });
    });
    else fail("Please review the form and try again. Your brief is still here.");
    trackEvent("project_form_error", { reason: "validation", service_id: data.service });
  }
  function emailDraft() {
    const payload: EnquiryPayload = { ...data, consent, kind:"project" };
    const issues=validateEnquiry(payload);
    if(hasErrors(issues)){invalid(issues);return}
    const body=formatEnquiry(payload)+(file ? "\nFile to attach manually: "+file.name+" ("+Math.ceil(file.size/1024)+" KB)" : "");
    const subject="Project enquiry · "+(offer?.title || "Multiple services");
    window.location.assign("mailto:hello@xiyato.uk?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body));
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    fail("");
    const payload: EnquiryPayload = { ...data, consent, kind: "project" };
    const issues = validateEnquiry(payload);
    if (hasErrors(issues)) {
      invalid(issues);
      return;
    }
    pending(true);
    let stage = "upload";
    const info = { service_id: data.service, channel: "form", locale: "en-GB", project_type: data.projectType };
    try {
      if (file && !restricted) {
        if (file.size > 50 * 1024 * 1024 || !/[.](pdf|dwg|dxf|zip|jpe?g|png)$/i.test(file.name))
          throw Error("file");
        if (uploaded.current?.file !== file) {
          const fileData = new FormData();
          fileData.append("file", file);
          const response = await fetch("/api/upload", { method: "POST", body: fileData });
          if (response.status===503) {stage="unavailable";throw Error("unavailable");}
          const record = await response.json();
          if (!response.ok || !record.fileId) throw Error("file");
          uploaded.current = { file, id: record.fileId };
        }
        payload.fileId = uploaded.current.id;
        payload.attachmentName = file.name;
        payload.attachmentSize = Math.ceil(file.size / 1024) + " KB";
      }
      stage = "send";
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const reply = await res.json();
      if (res.status === 422 && reply.errors) {
        invalid(reply.errors);
        return;
      }
      if (!res.ok || !reply.ok) {
        stage = res.status === 429 ? "busy" : "send";
        throw Error("send");
      }
      const stored = reply.stored === true,
        sent = reply.delivered === true;
      if (!reply.duplicate && (stored || sent)) {
        const source = projectSource();
        trackEvent(
          "project_form_success",
          { ...info, source, outcome: sent ? "provider" : "stored" },
          { service: data.service, source },
        );
        trackEvent("inbound_enquiry", { ...info, source }, { service: data.service, source });
      } else if (!reply.duplicate) trackEvent("project_form_error", { ...info, reason: "handoff" });
      const body = formatEnquiry(payload);
      const subject = encodeURIComponent("Project enquiry — " + (offer?.title || "Multiple services"));
      const message = encodeURIComponent(body);
      finish({
        sent,
        stored,
        reference: reply.leadReference,
        copy: body,
        mail: "mailto:hello@xiyato.uk?subject=" + subject + "&body=" + message,
        gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=hello@xiyato.uk&su=" + subject + "&body=" + message,
        wa:
          (/^(india|in|भारत)$/i.test(data.country.trim()) ? WHATSAPP.india : WHATSAPP.uk).plain +
          "?text=" +
          encodeURIComponent(
            "Hello XIYÀTO, please quote for " +
              (offer?.title || "a project") +
              ". " +
              (types.find(t => t.value === data.projectType)?.label ?? "") +
              (webGoal ? "\n" + webGoal.request : "") + "\n" +
              data.brief.slice(0, 1100),
          ),
      });
    } catch {
      trackEvent("project_form_error", { ...info, reason: stage });
      fail(
        stage === "unavailable" ? "Attachments are unavailable. Remove the file and send a description instead." : stage === "upload"
          ? "We could not attach the file. Check its format and size, then retry or remove it."
          : stage === "busy"
            ? "Please wait a minute before trying again. Your brief is still here."
            : "We could not confirm receipt. Your brief is still here. Please retry or contact us directly.",
      );
    } finally {
      pending(false);
    }
  }
  if (result)
    return (
      <div role="status" tabIndex={-1} ref={feedback} className="border border-rule p-6">
        <p className="label">{result.sent ? "Enquiry sent" : result.stored ? "Brief recorded" : "Draft only"}</p>
        <h2 className="mt-4">
          {result.sent
            ? "Thank you for your brief."
            : result.stored
              ? "Your brief is saved."
              : "One last step to send your brief."}
        </h2>
        {result.reference && <p className="font-mono mb-4">{result.reference}</p>}
        <p>
          {result.sent
            ? "The email service accepted your enquiry."
            : result.stored
              ? "Email delivery is unconfirmed. You can also contact the studio directly."
              : "No delivery was confirmed. Open WhatsApp or email and send your message there."}
        </p>
        <div className="filter-list" data-service={data.service}>
          <a href={result.wa} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={result.mail}>Email</a>
          <a href={result.gmail} target="_blank" rel="noreferrer">
            Gmail
          </a>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(result.copy);
                copy(true);
              } catch {
                copy(false);
              }
            }}
          >
            {copied ? "Copied" : "Copy brief"}
          </button>
        </div>
        <pre className="mt-6 text-xs whitespace-pre-wrap break-words">{result.copy}</pre>
        <button
          className="studio-link"
          onClick={() => {
            finish(undefined);
            copy(false);
          }}
        >
          Return to brief
        </button>
      </div>
    );
  return (
    <form id="project-enquiry" onSubmit={submit} noValidate className="space-y-6" data-service={data.service}>
      {failure && (
        <div ref={feedback} tabIndex={-1} role="alert" className="border-l-4 border-accent p-4 bg-accent-wash">
          {failure}
        </div>
      )}
      <SelectField
        label="Service"
        {...field("service")}
        options={services}
        placeholder="What do you need?"
        required
      />
      {types.length > 1 && (
        <SelectField
          label="Project type"
          {...field("projectType")}
          options={types}
          placeholder="Choose a scope"
        />
      )}
      {data.project && (
        <p className="text-sm">
          {webGoal ? "Website goal · " + webGoal.label : "Reference · " + data.project.replaceAll("-", " ")}{" "}
          <button type="button" className="underline" onClick={() => field("project").onChange("")}>
            Remove
          </button>
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" {...field("name")} autoComplete="name" required />
        <TextField label="Email" type="email" {...field("email")} autoComplete="email" required />
        <TextField label="Company" {...field("company")} autoComplete="organization" />
        <TextField label="Country" {...field("country")} autoComplete="country-name" />
      </div>
      <TextArea
        label="Project brief"
        {...field("brief")}
        rows={5}
        required
        hint={
          (offer?.prompt || "What should we make? Include your target date.") +
          (restricted
            ? " Describe the source, volume, sensitivity and desired output. Do not send personal or confidential records."
            : "")
        }
      />
      <details>
        <summary>Timing, budget and other details</summary>
        <div className="grid gap-5 sm:grid-cols-2 mt-5">
          <SelectField label="Timeline" {...field("timeline")} options={TIMELINE_OPTIONS} />
          <TextField label="Budget range" {...field("budget")} />
          <TextField label="Sector" {...field("sector")} />
          <TextField label="Role" {...field("role")} />
          <TextField label="Phone" {...field("phone")} type="tel" autoComplete="tel" />
        </div>
      </details>
      {!restricted && (
        <div className="text-sm">
          <label htmlFor="project-attachment">Supporting file (optional, up to 50 MB)</label>
          <input
            key={data.service}
            id="project-attachment"
            type="file"
            className="block py-3 w-full file:border file:border-rule file:p-2 file:mr-2"
            accept=".pdf,.dwg,.dxf,.zip,.jpg,.jpeg,.png"
            onChange={(e) => attach(e.target.files?.[0])}
          />
          {file && (
            <button
              type="button"
              className="underline"
              onClick={() => {
                attach(undefined);
                uploaded.current = undefined;
                fail("");
                (document.getElementById("project-attachment") as HTMLInputElement).value = "";
              }}
            >
              Remove file
            </button>
          )}
          <p>PDF, DWG, DXF, JPG, PNG or ZIP. Only send approved, non-sensitive files.</p>
        </div>
      )}
      <Honeypot value={data.website} onChange={field("website").onChange} />
      <CheckboxField
        name="consent"
        checked={consent}
        onChange={(v) => {
          agree(v);
          validate((e) => ({ ...e, consent: undefined }));
        }}
        error={errors.consent}
        label={
          <>
            I’ve read the{" "}
            <Link className="underline" href="/legal/privacy">
              privacy notice
            </Link>{" "}
            and agree to be contacted about this project.
          </>
        }
      />
      <div className="flex flex-wrap gap-3 items-center">
      <button type="submit" className="studio-button" disabled={busy}>
        {busy ? "Sending…" : "Send enquiry"}
      </button>
        <button type="button" className="studio-link" disabled={busy} onClick={emailDraft}>Open in email app</button>
      </div>
      <p className="text-xs text-ink-muted">Your email app opens a draft with the details above. Attach any files there before sending.</p>
    </form>
  );
}
export function EnquiryForm() {
  return (
    <Suspense
      fallback={
        <p>
          To send a brief without the form, email <a href="mailto:hello@xiyato.uk">hello@xiyato.uk</a>.
        </p>
      }
    >
      <Form />
    </Suspense>
  );
}
