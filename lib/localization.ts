/** Only reviewed, complete pages with an implemented route may enter discovery. */
export type Translation = {
  locale: "ar" | "de" | "fr";
  path: string;
  nativeReview: boolean;
  routed: boolean;
  text: Record<
    "title" | "description" | "heading" | "body" | "controls" | "errors" | "prices" | "privacy" | "media",
    string
  >;
};
const translated: Readonly<Record<string, readonly Translation[]>> = {};
const keys = [
  "title",
  "description",
  "heading",
  "body",
  "controls",
  "errors",
  "prices",
  "privacy",
  "media",
] as const;
export function languageLinks(origin: string, englishPath: string, entries = translated[englishPath] ?? []) {
  const english = new URL(englishPath, origin).href;
  const links: Record<string, string> = { "en-GB": english, "x-default": english };
  for (const entry of entries) {
    if (!entry.nativeReview || !entry.routed || !keys.every((k) => entry.text[k]?.trim())) continue;
    if (!new RegExp("^/" + entry.locale + "(?:/[a-z0-9-]+)*$").test(entry.path))
      throw Error("Invalid localized route");
    if (entry.locale in links) throw Error("Duplicate locale");
    links[entry.locale] = new URL(entry.path, origin).href;
  }
  return Object.keys(links).length > 2 ? links : undefined;
}
export const direction = (locale: string) => (locale.split("-")[0] === "ar" ? "rtl" : "ltr");
