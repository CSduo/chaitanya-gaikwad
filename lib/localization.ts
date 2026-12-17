import ar from "./service-languages/ar.json";
import de from "./service-languages/de.json";
import fr from "./service-languages/fr.json";

export const localeNames = { ar: "العربية", de: "Deutsch", fr: "Français" } as const;
export type Locale = keyof typeof localeNames;
export const locales = Object.keys(localeNames) as Locale[];
export const translatedSlugs = [
  "website-design-development",
  "ai-video-production",
  "cad-technical-production",
  "visualisation-image-production",
] as const;
export type TranslatedSlug = (typeof translatedSlugs)[number];
export const isTranslatedSlug = (slug: string): slug is TranslatedSlug =>
  translatedSlugs.some((value) => value === slug);
export const direction = (locale: string) => (locale.split("-")[0] === "ar" ? "rtl" : "ltr");
export const localizedPath = (lang: Locale, slug: TranslatedSlug) => "/" + lang + "/services/" + slug;
export const copy: Record<Locale, typeof ar> = { ar, de, fr };

// The owner approved these twelve specific editions for publication on 17 Dec 2026.
// This is distinct from independent native review. New drafts must qualify separately.
export type Translation = {
  locale: Locale;
  path: string;
  nativeReview: boolean;
  ownerApproved?: boolean;
  routed: boolean;
  text: Record<
    "title" | "description" | "heading" | "body" | "controls" | "errors" | "prices" | "privacy" | "media",
    string
  >;
};
const keys = ["title","description","heading","body","controls","errors","prices","privacy","media"] as const;

function edition(locale: Locale, slug: TranslatedSlug): Translation {
  const { ui, services } = copy[locale];
  const s = services[slug];
  if (s.alts.length !== 3 || s.alts.some((alt) => !alt.trim()) ||
      Object.values(ui).some((v) => !v.trim()) || !s.brief.trim() || !s.scope.trim()) {
    throw Error("Incomplete localized edition " + locale + "/" + slug);
  }
  return {
    locale, path: localizedPath(locale, slug),
    nativeReview: false, ownerApproved: true, routed: true,
    text: {
      title: s.title, description: s.description, heading: s.heading,
      body: s.brief + " " + s.scope, controls: s.cta, errors: ui.fallback,
      prices: s.price, privacy: ui.privacy, media: s.alts.join(" "),
    },
  };
}

export const editions = translatedSlugs.flatMap((slug) =>
  locales.map((locale) => ({ slug, ...edition(locale, slug) })),
);

export function languageLinks(origin: string, path: string, entries?: readonly Translation[]) {
  const match = editions.find((item) => item.path === path || "/services/" + item.slug === path);
  if (!match && !entries) return undefined;
  const english = new URL(match ? "/services/" + match.slug : path, origin).href;
  const links: Record<string, string> = { "en-GB": english, "x-default": english };
  for (const entry of entries ?? editions.filter((item) => item.slug === match?.slug)) {
    if (!(entry.nativeReview || entry.ownerApproved) || !entry.routed ||
        !keys.every((k) => entry.text[k]?.trim())) continue;
    if (!new RegExp("^/" + entry.locale + "(?:/[a-z0-9-]+)*$").test(entry.path))
      throw Error("Invalid localized route");
    if (entry.locale in links) throw Error("Duplicate locale");
    links[entry.locale] = new URL(entry.path, origin).href;
  }
  return Object.keys(links).length > 2 ? links : undefined;
}

export function languageMenu(slug: TranslatedSlug) {
  return [
    { lang: "en-GB", name: "English", href: "/services/" + slug },
    ...locales.map((lang) => ({ lang, name: localeNames[lang], href: localizedPath(lang, slug) })),
  ];
}
