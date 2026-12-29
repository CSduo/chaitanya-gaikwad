import { languageLinks } from "./localization";
import { searchSummaries } from "./search-summaries";
import { getServicePricing } from "./pricing";
import type { Metadata } from "next";
import { SITE, WHATSAPP } from "./site";
import { ALL_SERVICES } from "./services";
import { founder } from "./company";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  /** Direct file for the single film on its dedicated watch page. */
  video?: string;
  /**
   * Keep the page live and its links crawlable, but out of the index
   * (robots "noindex, follow"). Such routes must also stay out of the sitemap.
   */
  noIndex?: boolean;
};

/** Absolute URL on the canonical host. */
export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Builds route-specific metadata with a self-referencing canonical,
 * Open Graph and Twitter cards. Every route uses this — no route
 * inherits a generic site-wide title.
 */
export function pageMetadata({
  title,
  description: introduction,
  path,
  image,
  type = "website",
  video,
  noIndex = false,
}: PageMetaInput): Metadata {
  const description = searchSummaries[path] ?? introduction;
  const url = absoluteUrl(path);
  const ogImage = image ? absoluteUrl(image) : absoluteUrl("/opengraph-image.png");
  /*
    Only the shared 1200x630 card has known dimensions. Route-specific images
    (for example a 7629x5389 CAD sheet) are emitted without width/height rather
    than with dimensions that do not match the file.
  */
  const ogImages = image
    ? [{ url: ogImage, alt: title }]
    : [{ url: ogImage, width: 1200, height: 630, alt: title }];

  /*
    The root layout appends " | XIYÀTO" via the title template. A written title
    that already carries the brand would otherwise be branded twice and run
    past the ~60-character SERP limit, so it is emitted absolutely instead.
  */
  const carriesBrand = title.includes(SITE.name) || title.includes(SITE.nameAscii);

  return {
    title: carriesBrand ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: noIndex ? undefined : languageLinks(SITE.url, path) },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: video ? "video.other" : type,
      ...(video ? { videos: [{ url: absoluteUrl(video), type: "video/mp4" }] } : {}),
      url,
      siteName: SITE.name,
      title,
      description,
      locale: SITE.locale,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data — only properties backed by verified facts.         */
/*                                                                     */
/* One entity graph: the Organization, WebSite and founder Person each */
/* have a stable @id, and every other node (Service.provider,          */
/* CreativeWork.creator, Person.worksFor, WebSite.publisher) points at */
/* those ids instead of re-declaring an unlinked copy.                 */
/* No address, telephone-derived LocalBusiness, rating or review is    */
/* emitted: none is verified in this repository.                       */
/* ------------------------------------------------------------------ */

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
/** The founder profile lives on /company/people. */
export const FOUNDER_ID = `${SITE.url}/company/people#founder`;

/**
 * External profiles that verifiably belong to XIYÀTO. Only real third-party
 * profiles belong here, never the site's own URL. Confirm exact profile URLs before publication.
 */
export const ORGANIZATION_SAME_AS: string[] = ["https://www.instagram.com/xiyato.uk/"];

/** Founder's own external profiles. Empty until supplied by the owner. */
export const FOUNDER_SAME_AS: string[] = [];

/** Priority markets for remote services. Office locations are separate. */
const SERVED_COUNTRIES = [
  { name: "United Kingdom", code: "GB" },
  { name: "United Arab Emirates", code: "AE" },
  { name: "Saudi Arabia", code: "SA" },
  { name: "Qatar", code: "QA" },
  { name: "Bahrain", code: "BH" },
  { name: "Oman", code: "OM" },
  { name: "Germany", code: "DE" },
  { name: "France", code: "FR" },
  { name: "Italy", code: "IT" },
  { name: "Netherlands", code: "NL" },
  { name: "United States", code: "US" },
  { name: "Canada", code: "CA" },
  { name: "India", code: "IN" },
  { name: "Singapore", code: "SG" },
  { name: "Australia", code: "AU" },
] as const;

type CountryCode = (typeof SERVED_COUNTRIES)[number]["code"];

function countries(codes?: readonly CountryCode[]) {
  return SERVED_COUNTRIES.filter((c) => !codes || codes.includes(c.code)).map((c) => ({
    "@type": "Country",
    name: c.name,
    identifier: c.code,
  }));
}

/** Compact reference to the Organization node, safe to embed anywhere. */
export function organizationRef() {
  return { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE.name, url: SITE.url };
}

/** Stable @id for a service page's Service node. */
export function serviceId(path: string): string {
  return `${absoluteUrl(path)}#service`;
}

function founderNode() {
  const person = founder();
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: person?.name ?? "Xiyato Saanvi",
    // Same role string as the /company/people page renders.
    jobTitle: person?.role ?? "Founder",
    url: absoluteUrl("/company/people"),
    ...(FOUNDER_SAME_AS.length ? { sameAs: FOUNDER_SAME_AS } : {}),
  };
}

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    alternateName: [SITE.nameAscii, "Xiyato"],
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/emblem-512.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl("/opengraph-image.png"),
    email: "hello@xiyato.uk",
    description: SITE.defaultDescription,
    sameAs: ORGANIZATION_SAME_AS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: WHATSAPP.uk.number,
        email: "hello@xiyato.uk",
        // Both published numbers are WhatsApp lines for new project enquiries.
        contactType: "sales",
        areaServed: SERVED_COUNTRIES.filter(c => c.code !== "IN").map(c => c.code),
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        telephone: WHATSAPP.india.number,
        email: "hello@xiyato.uk",
        contactType: "sales",
        areaServed: ["IN", "AE", "SA"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    areaServed: countries(),
    founder: founderNode(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${SITE.name} services`,
      itemListElement: ALL_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": serviceId(`/services/${service.slug}`),
          name: service.name,
          url: absoluteUrl(`/services/${service.slug}`),
          description: service.summary,
        },
      })),
    },
    knowsAbout: [
      "3D architectural visualisation and rendering",
      "3D modeling for games in Blender",
      "Interior and product rendering",
      "Interior visualisation for designers and architects",
      "Furniture and product CGI",
      "Graphic design for brand and marketing material",
      "Outsourced 3D rendering",
      "Outsourced CAD drafting and shop drawings",
      "AI video production and editing",
      "Brand film and commercial video production",
      "Business website design and development for clients in India and worldwide",
      "Responsive Next.js and React engineering",
      "Ecommerce store UI/UX and storefront systems",
      "Technical SEO architecture and Schema.org structured data",
      "CAD drafting and interior technical documentation",
      "B2B marketing and lead generation",
      "Ecommerce storefront design",
      ...ALL_SERVICES.filter((s) => s.division === "data").map((s) => s.name),
    ],
  };
}

function webSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    alternateName: [SITE.nameAscii, "Xiyato"],
    url: SITE.url,
    inLanguage: SITE.language,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** Organization node with its own @context (used in tests and standalone). */
export function organizationSchema() {
  return { "@context": "https://schema.org", ...organizationNode() };
}

/** WebSite node with its own @context. */
export function webSiteSchema() {
  return { "@context": "https://schema.org", ...webSiteNode() };
}

/** Site-level identity graph, emitted once from the root layout. */
export function siteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), webSiteNode()],
  };
}

/**
 * Founder identity. Only name, role, image and affiliation are asserted — the
 * properties the public page actually evidences. Shares FOUNDER_ID with the
 * Organization's founder reference so both resolve to one entity.
 */
export function personSchema(input: {
  name: string;
  role: string;
  path: string;
  image?: string;
  sameAs?: string[];
}) {
  const sameAs = input.sameAs ?? FOUNDER_SAME_AS;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: input.name,
    jobTitle: input.role,
    url: absoluteUrl(input.path),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    worksFor: organizationRef(),
  };
}

const buyerAudiences = new Map([
  ["website-design-development", "Small businesses, studios, manufacturers, exporters and publishers in India and worldwide"],
  ["3d-modeling-for-games", "Game studios, independent developers and art teams"],
  ["b2b-lead-generation", "Exporters, manufacturers and B2B sales teams"],
  ["ecommerce-development", "Retailers, online shops and ecommerce teams"],
  ["graphic-design", "Brands, agencies, publishers and marketing teams"],
  ["ai-video-production", "Brands, agencies, retailers and marketing teams"],
  ["visualisation-image-production", "Architectural practices, interior studios, developers and furniture brands"],
]);

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  /** Defaults to every country the studio states it serves. */
  areaServed?: readonly CountryCode[];
}) {
  const service = ALL_SERVICES.find((s) => input.path === "/services/" + s.slug);
  const prices = service ? getServicePricing(service.slug) : [];
  return {
    ...(prices.length
      ? {
          offers: prices.map((p) => ({
            "@type": "Offer",
            name: p.name,
            description: p.note,
            url: absoluteUrl(input.path + "#pricing"),
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: p.amount,
              priceCurrency: p.currency,
              description: p.label,
            },
          })),
        }
      : {}),
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(input.path),
    name: input.name,
    serviceType: input.serviceType ?? input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: organizationRef(),
    ...(service ? {
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: absoluteUrl("/contact?service=" + service.slug),
      },
    } : {}),
    audience: {
      "@type": "Audience",
      audienceType: buyerAudiences.get(service?.slug ?? "") ??
        (service?.division === "data"
          ? "Operations, finance, reporting and software teams"
          : "Architectural practices, interior studios, developers, luxury brands"),
    },
    areaServed: countries(input.areaServed),
  };
}

/**
 * A film that is embedded on the page as a real <video> element with its MP4
 * source in the HTML. Emit it only where the film is visibly playable.
 */
export function videoObjectSchema(input: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl: string;
  watchPath?: string;
  /** ISO 8601, e.g. "PT28S". */
  duration?: string;
}) {
  const watchUrl = input.watchPath && absoluteUrl(input.watchPath);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    ...(watchUrl ? {
      "@id": `${watchUrl}#video`,
      url: watchUrl,
      mainEntityOfPage: { "@id": `${watchUrl}#webpage` },
      publisher: organizationRef(),
      encodingFormat: "video/mp4",
    } : {}),
    name: input.name,
    description: input.description,
    thumbnailUrl: absoluteUrl(input.thumbnailUrl),
    uploadDate: input.uploadDate,
    contentUrl: absoluteUrl(input.contentUrl),
    ...(input.duration ? { duration: input.duration } : {}),
  };
}

/**
 * A page whose subject is an existing entity (for example a Service defined
 * on its own page), referenced by @id instead of being re-declared.
 */
export function webPageSchema(input: {
  name: string;
  description: string;
  path: string;
  /** @id of the entity the page is about. */
  aboutId?: string;
  mainEntityId?: string;
  image?: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: input.name,
    description: input.description,
    url,
    inLanguage: SITE.language,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: organizationRef(),
    ...(input.aboutId ? { about: { "@id": input.aboutId } } : {}),
    ...(input.mainEntityId ? { mainEntity: { "@id": input.mainEntityId } } : {}),
    ...(input.image ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(input.image) } } : {}),
  };
}

/**
 * An editorial article written by the founder and published by the studio.
 * Author and publisher point at the site graph's Person and Organization ids.
 */
export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  /** YYYY-MM-DD, matching the date printed on the page. */
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const url = absoluteUrl(input.path);
  const author = founderNode();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: input.headline,
    description: input.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: SITE.language,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@type": "Person", "@id": FOUNDER_ID, name: author.name, url: author.url },
    publisher: organizationRef(),
    isPartOf: { "@id": WEBSITE_ID },
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * A portfolio index page. The ItemList names only the case studies the page
 * visibly links, in the order shown, so the markup matches the content.
 */
export function collectionPageSchema(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(input.path)}#collection`,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: organizationRef(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function caseStudySchema(input: { name: string; description: string; path: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    creator: organizationRef(),
  };
}
