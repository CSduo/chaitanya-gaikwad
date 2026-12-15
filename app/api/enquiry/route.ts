import { NextResponse } from "next/server";
import { validateEnquiry, hasErrors, formatEnquiry, type EnquiryPayload } from "@/lib/enquiry";
import { createLead, updateLeadEmailDelivery } from "@/lib/crm/leads-repository";
import { attachUploadToLead } from "@/lib/storage/uploads-repository";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { logger } from "@/lib/logger";
import crypto from "crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const correlationId = logger.createCorrelationId();
  let body: Partial<EnquiryPayload>;

  try {
    body = (await request.json()) as Partial<EnquiryPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, reason: "invalid", message: "Could not read the submission." },
      { status: 400 },
    );
  }

  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body) ||
    Object.entries(body).some(([key, value]) =>
      key === "consent"
        ? typeof value !== "boolean"
        : typeof value !== "string" || (key !== "brief" && value.length > 500),
    ) ||
    (body.kind !== undefined && body.kind !== "project" && body.kind !== "talent")
  ) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }
  // Honeypot: real users never fill this. Accept silently so bots learn nothing.
  if (body.website && String(body.website).trim() !== "") {
    logger.info("Honeypot triggered, silently swallowed", { correlationId });
    return NextResponse.json({ ok: true, delivered: false }, { status: 200 });
  }

  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  // Distributed Rate Limiting: max 5 submissions per 60 seconds
  const rate = await checkRateLimit(`enquiry:${clientIp}`, 5, 60);
  if (!rate.allowed) {
    logger.warn("Enquiry rate limit exceeded", { correlationId });
    return NextResponse.json(
      {
        ok: false,
        reason: "rate_limited",
        message: "Too many submissions in a short period. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.resetSeconds) },
      },
    );
  }

  // Authoritative server-side validation
  const errors = validateEnquiry(body);
  if (hasErrors(errors)) {
    return NextResponse.json({ ok: false, reason: "validation", errors }, { status: 422 });
  }

  if (body.kind !== "talent" && body.kind !== "project")
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  const payload = body as EnquiryPayload;
  const isTalent = payload.kind === "talent";

  // Compute idempotency key to prevent duplicate leads on network retries
  // Hashes normalized email + brief + 5-minute time window
  const timeWindowBucket = Math.floor(Date.now() / (5 * 60 * 1000));
  const idempotencyKey = crypto
    .createHash("sha256")
    .update(
      `${payload.kind}:${payload.service ?? payload.discipline ?? ""}:${payload.projectType ?? ""}:${payload.project ?? ""}:${payload.fileId ?? ""}:${payload.email.toLowerCase().trim()}:${payload.brief.trim()}:${timeWindowBucket}`,
    )
    .digest("hex");

  let persisted = true;

  let savedLeadRecord: {
    id: string;
    leadReference: string;
    transient?: boolean;
    duplicate?: boolean;
    emailDeliveryStatus?: string;
  };

  // 1. Transactional Database Persistence FIRST
  try {
    savedLeadRecord = await createLead({
      contactName: payload.name,
      company: payload.company || "Direct Client",
      email: payload.email,
      phone: payload.phone,
      country: payload.country || "Not specified",
      serviceLine: isTalent ? "talent" : payload.service || "general",
      acquisitionSource: isTalent ? "Talent Network Inbound" : "Website Inbound Form",
      landingPage: isTalent ? "/careers" : "/contact",
      conversionChannel: "form",
      nextAction: isTalent
        ? "Review portfolio and candidate profile"
        : "Review project brief and scope technical deliverables",
      projectScope: [
        payload.project && "Example: " + payload.project,
        payload.projectType && "Scope: " + payload.projectType,
        payload.budget && "Budget: " + payload.budget,
        payload.timeline && "Timeline: " + payload.timeline,
        isTalent && payload.discipline,
        isTalent && payload.portfolio,
        payload.brief,
      ]
        .filter(Boolean)
        .join("\n"),
      attachmentFileId: payload.fileId,
      idempotencyKey,
    });

    persisted = !savedLeadRecord.transient;
    if (savedLeadRecord.duplicate && (persisted || savedLeadRecord.emailDeliveryStatus === "DELIVERED")) {
      return NextResponse.json({
        ok: true,
        duplicate: true,
        stored: persisted,
        delivered: savedLeadRecord.emailDeliveryStatus === "DELIVERED",
        leadReference: savedLeadRecord.leadReference,
      });
    }
    // If a file upload was attached, associate it with the lead in the database
    if (payload.fileId && savedLeadRecord.id) {
      attachUploadToLead(payload.fileId, savedLeadRecord.id).catch((e) => {
        logger.error("Failed to associate upload with lead", {
          error: e instanceof Error ? e.name : "attachment",
        });
      });
    }
  } catch (dbErr) {
    persisted = false;
    logger.error("Failed to persist lead to database, utilizing in-memory fallback", {
      correlationId,
      error: dbErr instanceof Error ? dbErr.name : "unavailable",
    });
    const currentYear = new Date().getFullYear();
    const rnd = crypto.randomBytes(6).toString("hex");
    savedLeadRecord = {
      id: crypto.randomUUID(),
      leadReference: `XIY-${currentYear}-${rnd}`,
    };
  }

  // 2. Notification Dispatch via Resend
  const apiKey = process.env.ENQUIRY_PROVIDER_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL || "XIYATO <hello@xiyato.uk>";
  const to = isTalent
    ? (process.env.ENQUIRY_TO_EMAIL_CAREERS ?? process.env.ENQUIRY_TO_EMAIL ?? "hello@xiyato.uk")
    : (process.env.ENQUIRY_TO_EMAIL ?? "hello@xiyato.uk");

  // In-memory fallback does not confirm receipt.
  if (!apiKey || !from || !to) {
    logger.warn("Email provider unavailable. Direct handoff may be needed.", {
      correlationId,
      leadReference: savedLeadRecord.leadReference,
    });
    if (savedLeadRecord.id) {
      await updateLeadEmailDelivery(savedLeadRecord.id, "NOT_CONFIGURED").catch(() => {});
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        stored: persisted,
        leadReference: persisted ? savedLeadRecord.leadReference : undefined,
        message: persisted
          ? "Your brief has been recorded. Send it on WhatsApp or by email for the fastest reply."
          : "Your brief is ready. Send it on WhatsApp or by email so it reaches the founder directly.",
      },
      { status: 200 },
    );
  }

  const subject = isTalent
    ? `Talent network application — ${payload.name}${payload.discipline ? ` [${payload.discipline}]` : ""}`
    : `Project enquiry [${savedLeadRecord.leadReference}] — ${payload.name}${payload.company ? ` (${payload.company})` : ""}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        "Idempotency-Key": idempotencyKey,
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject,
        text: formatEnquiry(payload),
      }),
    });

    if (!response.ok) {
      logger.error("Email notification dispatch failed", {
        correlationId,
        status: response.status,

        leadReference: savedLeadRecord.leadReference,
      });
      await updateLeadEmailDelivery(savedLeadRecord.id, "FAILED").catch(() => {});

      return NextResponse.json(
        {
          ok: true,
          delivered: false,
          stored: persisted,
          leadReference: persisted ? savedLeadRecord.leadReference : undefined,
          message: "We could not confirm email delivery. Use the direct contact options.",
        },
        { status: 200 },
      );
    }

    const resData = await response.json().catch(() => ({}));
    if (typeof resData?.id !== "string" || !resData.id.trim()) throw new Error("Missing provider confirmation");
    await updateLeadEmailDelivery(savedLeadRecord.id, "DELIVERED", resData.id).catch(() => {});

    logger.info("Enquiry successfully recorded and dispatched", {
      correlationId,
      leadReference: savedLeadRecord.leadReference,
      emailId: resData.id,
    });

    return NextResponse.json(
      {
        ok: true,
        delivered: true,
        leadReference: savedLeadRecord.leadReference,
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Email delivery network exception", {
      correlationId,
      leadReference: savedLeadRecord.leadReference,
      error: error instanceof Error ? error.name : "provider",
    });
    await updateLeadEmailDelivery(savedLeadRecord.id, "FAILED").catch(() => {});

    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        stored: persisted,
        leadReference: persisted ? savedLeadRecord.leadReference : undefined,
        message: "We could not confirm email delivery. Use the direct contact options.",
      },
      { status: 200 },
    );
  }
}
