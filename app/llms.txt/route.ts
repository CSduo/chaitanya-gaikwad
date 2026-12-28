import { editions, localeNames } from "@/lib/localization";
import { SITE, WHATSAPP } from "@/lib/site";
import { ALL_SERVICES } from "@/lib/services";
import { getServicePricing } from "@/lib/pricing";
import { studies, studyUrl } from "@/lib/studies";
import { VIDEOS, filmPath } from "@/lib/portfolio";
import { flows, flowPath } from "@/lib/automations";
import { builtSites, webPath } from "@/lib/web-work";
import { WEB_SHOWCASES } from "@/lib/web-showcases";
import { DESIGN_COLLECTIONS } from "@/lib/design-work";
export const dynamic = "force-static";

const link = (title: string, path: string) => "- [" + title + "](" + SITE.url + path + ")";
export function GET() {
  const lines = [
    "# " + SITE.name + " (Xiyato)",
    "",
    "XIYÀTO provides remote services to businesses across India, the Middle East, Europe and worldwide. Production is based in India. Project scope, revisions, usage and delivery are agreed in writing.",
    "",
    "## Website projects",
    link("Business website design and development", "/services/website-design-development") + " Choose a new website or a redesign, then select the customer action you need. The India line accepts briefs in English, Hindi or Marathi.",
    link("Website examples", "/work/websites"),
    link("Storefronts and product listings", "/services/ecommerce-development") + " Store development and integrations are quoted separately.",
    "Project enquiries by WhatsApp or phone. India " + WHATSAPP.india.number + " · International " + WHATSAPP.uk.number + " · hello@xiyato.uk",
    "",
    "## Services",
    ...ALL_SERVICES.map((s) => {
      const prices = getServicePricing(s.slug).map(
        (p) => p.name + " from USD $" + p.amount + (p.unit ? " per " + p.unit : "") + ". " + p.note,
      );
      return [
        link(s.name, "/services/" + s.slug),
        s.summary,
        ...(prices.length ? prices : ["Quoted by scope."]),
        link("Request a quote", "/contact?service=" + s.slug),
      ].join(" ");
    }),
    "",
    "## Service pages by language",
    ...editions.map(({locale, path, text}) => localeNames[locale] + " · " + link(text.title, path)),
    "",
    "## Website work",
    ...builtSites.map(
      (p) =>
        link(p.title, webPath(p.slug)) + " " + p.role + ". " + p.description,
    ),
    ...WEB_SHOWCASES.map(
      (s) => link(s.title, "/work/websites#" + s.slug) + " " + s.sector + ". " + s.summary,
    ),
    "",
    "## Workflow demonstrations",
    ...flows.map((f) => link(f.title, flowPath(f.slug)) + " " + f.summary + " " + f.limit),
    "",
    "## Independent data studies",
    "These examples are technical demonstrations. Results describe the sample only.",
    ...studies.map((s) => link(s.title, studyUrl(s.slug)) + " " + s.question + " " + s.limit),
    "",
    "## Films",
    ...VIDEOS.map((f) => link(f.title, filmPath(f.slug)) + " " + f.description),
    "",
    "## Editorial & print design",
    ...DESIGN_COLLECTIONS.map(
      (c) => link(c.title, "/services/graphic-design#" + c.slug) + " " + c.kind + ". " + c.summary,
    ),
    "",
    "## Studio and enquiries",
    link("Work", "/work"),
    link("Founder", "/company/people"),
    link("Project enquiries", "/contact"),
    "UK " + WHATSAPP.uk.number + " · India " + WHATSAPP.india.number + " · hello@xiyato.uk",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
