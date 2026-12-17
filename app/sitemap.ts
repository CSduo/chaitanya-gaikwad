import {flows,flowPath} from "@/lib/automations";
import { editions, languageLinks } from "@/lib/localization";
import type { MetadataRoute } from "next";
import { studies, studyUrl } from "@/lib/studies";
import { siteScreen, builtSites } from "@/lib/web-work";
import { SITE } from "@/lib/site";
import { GAME_SERVICE, gameModels } from "@/lib/game-models";
import { ALL_SERVICES } from "@/lib/services";
import { SPECIALISMS } from "@/lib/specialisms";
import { allCaseStudies } from "@/lib/case-studies";
import { publishedLegalPages } from "@/lib/company";
import { VISUALS } from "@/lib/visuals";
import { HIRE_PATH, CAD_HIRE_PATH } from "@/lib/hire";
import { VIDEOS, filmPath, filmSeconds } from "@/lib/portfolio";
import { WEB_SHOWCASES, allShowcaseScreenImages } from "@/lib/web-showcases";
import { allDesignPlateImages } from "@/lib/design-work";
import contentDates from "@/data/content-dates.json";

type ContentGroup = keyof typeof contentDates.groups;

/**
 * lastmod comes from data/content-dates.json, generated from complete Git
 * history by scripts/generate-content-dates.mjs (Vercel builds from a shallow
 * clone, where Git dates cannot be trusted). A route whose group is unknown
 * gets no lastmod rather than a fabricated build timestamp.
 */
function lastModified(group: ContentGroup | string): Date | undefined {
  const value = (contentDates.groups as Record<string, { lastModified: string } | undefined>)[group]
    ?.lastModified;
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date : undefined;
}

/**
 * Next.js writes video titles and descriptions into the sitemap XML verbatim,
 * so text such as "Bar & Restaurant" produced invalid XML and Search Console
 * could not parse the sitemap at all. Escape the text fields here.
 */
function xmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE.url}${p}`;

  const core: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: lastModified("/") },
    { url: url("/data-technology"), lastModified: lastModified("/data-technology") },
    { url: url("/work/data-technology"), lastModified: lastModified("/work/data-technology") },
    ...studies.map((s) => ({ url: url(studyUrl(s.slug)), lastModified: lastModified("/work/data-technology") })),
    ...flows.map((s) => ({ url: url(flowPath(s.slug)), lastModified: lastModified("/work/automation") })),
    {
      url: url("/work/websites"),
      lastModified: lastModified("/work/websites"),
      images: [
        url("/media/web/anvikshiki-home.webp"),
        url("/media/web/anvikshiki-archive.webp"),
        url("/media/web/anvikshiki-browse.webp"),
        url("/media/web/anvikshiki-article.webp"),
        url("/media/web/anvikshiki-mobile.webp"),
        ...builtSites.map((p) => url(siteScreen(p.slug))),
        ...allShowcaseScreenImages().map(url),
      ],
    },
    { url: url("/work"), lastModified: lastModified("/work") },
    { url: url("/services"), lastModified: lastModified("/services") },
    { url: url(HIRE_PATH), lastModified: lastModified(HIRE_PATH) },
    { url: url(CAD_HIRE_PATH), lastModified: lastModified(CAD_HIRE_PATH) },
    { url: url("/company"), lastModified: lastModified("/company") },
    { url: url("/company/people"), lastModified: lastModified("/company/people") },
    { url: url("/company/locations"), lastModified: lastModified("/company/locations") },
    { url: url("/careers"), lastModified: lastModified("/careers") },
    { url: url("/contact"), lastModified: lastModified("/contact") },
  ];

  const services: MetadataRoute.Sitemap = ALL_SERVICES.map((s) => ({
    url: url(`/services/${s.slug}`),
    lastModified: new Date(
      contentDates.serviceLastModified[s.slug as keyof typeof contentDates.serviceLastModified],
    ),
    ...(s.slug === GAME_SERVICE ? { images: gameModels.flatMap(model => model.views.map(view => url(view.src))) } : {}),
    // Every image in the 3D gallery: concept studies and the render portfolio.
    ...(s.slug === "visualisation-image-production"
      ? { images: VISUALS.map((visual) => url(visual.src)) }
      : s.slug === "graphic-design"
        ? { images: allDesignPlateImages().map(url) }
        : s.slug === "website-design-development" || s.slug === "ecommerce-development"
          ? {
              images: WEB_SHOWCASES.filter((w) => w.category === s.slug).flatMap((w) =>
                w.screens.map((scr) => url(scr.src)),
              ),
            }
          : {}),
  }));

  // Each specialism page is its own content group, keyed by its path.
  const subServices: MetadataRoute.Sitemap = SPECIALISMS.map(({ path }) => ({
    url: url(path),
    lastModified: lastModified(path),
  }));

  const work: MetadataRoute.Sitemap = allCaseStudies().map((c) => ({
    url: url(`/work/${c.slug}`),
    lastModified: lastModified("/work/[slug]"),
  }));

  // One watch page per film, each with a video sitemap entry pointing at the
  // MP4 and poster, so Google can index the films as videos.
  const films: MetadataRoute.Sitemap = VIDEOS.map((film) => ({
    url: url(filmPath(film.slug)),
    lastModified: lastModified("/work/films/[slug]"),
    videos: [
      {
        title: xmlText(film.title),
        description: xmlText(film.description),
        thumbnail_loc: url(film.poster),
        content_loc: url(film.src),
        duration: filmSeconds(film.duration),
        publication_date: film.uploadDate,
        family_friendly: "yes" as const,
      },
    ],
  }));

  // All seven redacted previews now share the Work page.

  // Unpublished legal routes are excluded — they 404 rather than existing as shells.
  const legal: MetadataRoute.Sitemap = publishedLegalPages().map((p) => ({
    url: url(`/legal/${p.slug}`),
    lastModified: lastModified("/legal/[slug]"),
  }));

  const localized = editions.map(({path, locale}) => ({
    url: url(path), lastModified: lastModified("/" + locale + "/services"),
  }));
  return [...core, ...services, ...subServices, ...work, ...films, ...legal, ...localized].map((entry) => {
    const languages = languageLinks(SITE.url, new URL(entry.url).pathname);
    return languages ? { ...entry, alternates: { languages } } : entry;
  });
}
