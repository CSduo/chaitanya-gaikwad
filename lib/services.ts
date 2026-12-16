import { offerDetails, type OfferSlug } from "./offers";
export type ServiceSlug =
  OfferSlug | "growth-marketing-b2b" | "video-ai-film-editing" | "market-intelligence-research";

export type CapabilityGroup = {
  title: string;
  intro?: string;
  items: string[];
};

export type Service = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  /** Secondary brand register. Never used as the service name. */
  motif: string;
  /** One sentence, used on cards and in navigation contexts. */
  summary: string;
  /** Two to three sentences for the services index. */
  overview: string;
  /** Opening paragraphs on the service page. */
  intro: string[];
  groups: CapabilityGroup[];
  process: { step: string; title: string; body: string }[];
  deliverables: string[];
  /** Scope-of-responsibility statement, where one is genuinely needed. */
  boundary?: string;
  order: number;
  division: "creative" | "data";
  evidence: string;
  status: "published" | "draft";
};

const sequence: OfferSlug[] = [
  "visualisation-image-production",
  "ai-video-production",
  "website-design-development",
  "cad-technical-production",
  "b2b-lead-generation",
  "automation-workflow-systems",
  "graphic-design",
  "ecommerce-development",
  "3d-modeling-for-games",
  "data-analytics",
  "data-processing",
  "data-engineering",
  "financial-data",
  "reporting-automation",
  "software-testing",
  "supply-chain-analytics",
];
const names: Partial<Record<OfferSlug, string>> = {
  "visualisation-image-production": "3D Rendering & Visualisation",
  "ai-video-production": "AI Video Production",
  "website-design-development": "Website Design & Development",
  "cad-technical-production": "CAD Drafting",
  "b2b-lead-generation": "Marketing & B2B Leads",
  "automation-workflow-systems": "Automation & Workflows",
  "graphic-design": "Graphic design",
  "ecommerce-development": "Ecommerce",
};
const examples: Partial<Record<OfferSlug, string>> = {
  "visualisation-image-production": "interior-visualisation-studies",
  "ai-video-production": "sultanah-co-moon-chair-cinematic-campaign",
  "cad-technical-production": "bahrain-luxury-interior-cad-package",
  "website-design-development": "anvikshiki-journal",
  "b2b-lead-generation": "laminate-events-in-india",
  "graphic-design": "edition-03",
  "ecommerce-development": "collection-04",
  "3d-modeling-for-games": "nullstrike",
};
const reviewedEvidence = new Set([
  ...Object.values(examples),
  "order-flow",
  "retail-quality",
  "stock-migration",
  "invoice-matching",
  "monthly-report",
  "form-regression",
]);
export function isPublished(s: Pick<Service, "status" | "evidence">) {
  return s.status === "published" && Boolean(s.evidence.trim()) && reviewedEvidence.has(s.evidence);
}
export const ALL_SERVICES: Service[] = sequence
  .map((slug, i): Service => {
    const d = offerDetails[slug];
    const evidence = "study" in d ? d.study : examples[slug] || "";
    return {
      slug,
      order: i + 1,
      shortName: names[slug] || d.title,
      name: d.title,
      summary: d.summary,
      overview: d.summary,
      division: "study" in d ? "data" : "creative",
      status: evidence ? "published" : "draft",
      evidence,
      motif:
        ["Visualise", "Film", "Build", "Deliver", "Pipeline", "Automate"][i] ??
        ("group" in d ? d.group : d.title),
      intro: [d.input],
      groups: [
        { title: "Inputs we work from", items: [d.input] },
        { title: "What you receive", items: [...d.scope] },
      ],
      process: [
        { step: "01", title: "Brief", body: d.input },
        { step: "02", title: "Scope", body: d.limit },
        { step: "03", title: "Check", body: d.check },
        { step: "04", title: "Handover", body: d.scope.join(", ") },
      ],
      deliverables: [...d.scope],
      boundary: d.limit,
    };
  })
  .filter(isPublished);
export const SERVICES = ALL_SERVICES;
/** Six original home chapters retain their anchor contracts. */
export const HOME_CHAPTERS = SERVICES.filter((s) => s.order <= 6);
export const SECONDARY_SERVICES: Service[] = [];
export function getService(slug: string): Service | undefined {
  const match = ALL_SERVICES.find((s) => s.slug === slug);
  if (match) return match;

  // Backward compatibility: map legacy route slugs to their canonical service
  if (slug === "growth-marketing-b2b") {
    return SERVICES.find((s) => s.slug === "b2b-lead-generation");
  }
  if (slug === "video-ai-film-editing") {
    return SERVICES.find((s) => s.slug === "ai-video-production");
  }
  return undefined;
}

export function serviceName(slug: ServiceSlug): string {
  return getService(slug)?.name ?? slug;
}

/** Anchor id for the matching homepage service chapter. */
export function serviceAnchor(slug: ServiceSlug): string {
  // Map legacy slugs to canonical anchor
  if (slug === "growth-marketing-b2b") {
    return "service-b2b-lead-generation";
  }
  if (slug === "video-ai-film-editing") {
    return "service-ai-video-production";
  }
  return `service-${slug}`;
}
