/**
 * Central site configuration.
 * Anything factual and unverified is left null so it renders nothing at all.
 * See IMPLEMENTATION_OPEN_FACTS.md for what the owner still needs to supply.
 */

import { SERVICES } from "./services";
import { offerDetails } from "./offers";
import { HIRE_PATH, CAD_HIRE_PATH } from "./hire";

export const SITE = {
  name: "XIYÀTO",
  /** Plain-ASCII form for metadata contexts where the accent may not survive. */
  nameAscii: "XIYATO",
  url: "https://xiyato.uk",
  descriptor:
    "3D visualisation and film for interior designers, architects, developers and furniture brands, with CAD, web, analytics and automation support.",
  defaultDescription:
    "3D visualisation and film for interior designers, architects, developers and furniture brands, plus CAD drafting, websites, data analytics and automation.",
  locale: "en_GB",
  language: "en-GB",
  /** Owner-specified. Not derived from the current year. */
  copyrightYear: 2023,
} as const;

/* ------------------------------------------------------------------ */
/* Primary conversion channel                                          */
/* ------------------------------------------------------------------ */

const PROJECT_MESSAGE = "Hello XIYÀTO, I’d like a quote for a project. What details do you need to get started?";

export const SERVICE_WHATSAPP_MESSAGES: Record<string, string> = {
  "cad-technical-production":
    "Hello XIYÀTO, I would like to discuss an outsourced CAD drafting package.",
  "b2b-lead-generation":
    "Hello XIYÀTO, I would like to discuss targeted B2B lead generation.",
  "market-intelligence-research":
    "Hello XIYÀTO, I would like to discuss commercial market intelligence and research.",
  "visualisation-image-production":
    "Hello XIYÀTO, I would like to discuss a 3D architectural or product rendering project.",
  "ai-video-production":
    "Hello XIYÀTO, I would like to discuss an AI video production campaign.",
  "website-design-development":
    "Hello XIYÀTO, I need a business website. Could you help me compare a redesign with a new build and quote for the work?",
  "automation-workflow-systems":
    "Hello XIYÀTO, I would like to discuss a custom automation or workflow integration.",

  "3d-modeling-for-games":
    "Hello XIYÀTO, please quote for 3D modeling in Blender. We need [assets] for [engine and platform]. Our target is [triangles per model] by [date].",

  // Legacy route fallbacks
  "growth-marketing-b2b":
    "Hello XIYÀTO, I would like to discuss targeted B2B lead generation.",
  "video-ai-film-editing":
    "Hello XIYÀTO, I would like to discuss an AI video production campaign.",
};

/** The global "Start a project" action opens WhatsApp with a prefilled note. */
export const WHATSAPP = {
  uk: {
    number: "+44 7882 746212",
    tel: "tel:+447882746212",
    href: `https://wa.me/447882746212?text=${encodeURIComponent(PROJECT_MESSAGE)}`,
    plain: "https://wa.me/447882746212",
  },
  india: {
    number: "+91 70283 11226",
    tel: "tel:+917028311226",
    href: `https://wa.me/917028311226?text=${encodeURIComponent(PROJECT_MESSAGE)}`,
    plain: "https://wa.me/917028311226",
  },
} as const;

/** Helper to generate service-specific or custom prefilled WhatsApp deep-links */
export function getServiceWhatsAppHref(
  serviceSlug?: string,
  territory: "uk" | "india" = "uk",
): string {
  const message = serviceSlug && Object.hasOwn(SERVICE_WHATSAPP_MESSAGES, serviceSlug)
    ? SERVICE_WHATSAPP_MESSAGES[serviceSlug]
    : serviceSlug && Object.hasOwn(offerDetails, serviceSlug)
      ? "Hello XIYÀTO, please quote for " + offerDetails[serviceSlug as keyof typeof offerDetails].title + ". What should I send for an estimate?"
      : PROJECT_MESSAGE;
  return WHATSAPP[territory].plain + "?text=" + encodeURIComponent(message);
}


/* ------------------------------------------------------------------ */
/* Contact channels                                                    */
/* ------------------------------------------------------------------ */

export type ContactChannel = {
  id: "general" | "projects" | "careers" | "founder";
  label: string;
  purpose: string;
  /** null until a verified professional address is supplied. */
  email: string | null;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "general",
    label: "Direct enquiries",
    purpose: "New briefs, scoping and production capacity.",
    email: "hello@xiyato.uk",
  },
  {
    id: "careers",
    label: "Careers",
    purpose: "Applications, specialists and the talent network.",
    email: "hello@xiyato.uk",
  },
  {
    id: "founder",
    label: "Founder",
    purpose: "Direct line for partnership and commercial discussion.",
    email: "hello@xiyato.uk",
  },
];

export function publishedChannels(): ContactChannel[] {
  return CONTACT_CHANNELS.filter((c) => c.email !== null);
}

/* ------------------------------------------------------------------ */
/* Direct channels that are already verified and in use                */
/* ------------------------------------------------------------------ */

export type DirectChannel = {
  id: string;
  label: string;
  value: string;
  href: string;
  /** Secondary channels stay available but never dominate the interface. */
  secondary: boolean;
};

export const DIRECT_CHANNELS: DirectChannel[] = [
  {
    id: "whatsapp-uk",
    label: "United Kingdom",
    value: WHATSAPP.uk.number,
    href: WHATSAPP.uk.href,
    secondary: false,
  },
  {
    id: "whatsapp-in",
    label: "India",
    value: WHATSAPP.india.number,
    href: WHATSAPP.india.href,
    secondary: false,
  },
];

export const SOCIAL_CHANNELS: DirectChannel[] = [
  {
    id: "instagram",
    label: "Instagram",
    value: "@xiyato.uk",
    href: "https://www.instagram.com/xiyato.uk/",
    secondary: false,
  },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const PRIMARY_NAV: NavItem[] = [
  { label: "Work", href: "/work" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Services Overview", href: "/services" },
      ...SERVICES.filter(s=>s.division==="creative"||s.slug==="automation-workflow-systems").map(s=>({label:s.shortName,href:"/services/"+s.slug})),
      { label: "Hire a 3D Visualiser", href: HIRE_PATH },
      { label: "Hire a CAD Drafter", href: CAD_HIRE_PATH },
    ],
  },
  {
    label: "Data & Technology",
    href: "/data-technology",
    children: [{ label: "All data services", href: "/data-technology" }, ...SERVICES.filter(s=>s.division==="data").map(s=>({label:s.shortName,href:"/services/"+s.slug})), {label: "Data case studies", href: "/work/data-technology"}],
  },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "Company", href: "/company" },
      { label: "Founder & People", href: "/company/people" },
      { label: "Locations", href: "/company/locations" },
    ],
  },

  { label: "Contact", href: "/contact" },
];

/**
 * The global primary action opens WhatsApp directly — it is the fastest route
 * to a real conversation. The contact form remains for detailed briefs.
 */
export const PRIMARY_CTA = {
  label: "Start a project",
  href: WHATSAPP.uk.href,
  external: true,
} as const;

export const SECONDARY_CTA = {
  label: "Detailed enquiry",
  href: "/contact",
  external: false,
} as const;
