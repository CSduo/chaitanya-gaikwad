import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import sitemap from "../app/sitemap";
import nextConfig from "../next.config";
import { SITE } from "../lib/site";
import { languageLinks } from "../lib/localization";
import { getFilm } from "../lib/portfolio";
import { ALL_SERVICES } from "../lib/services";

/** Live but deliberately excluded from the index (and from the sitemap). */
const NOINDEX_PREFIXES = ["/work/research/"];

function builtHtmlFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? builtHtmlFiles(full) : full.endsWith(".html") ? [full] : [];
  });
}

/** SERP display limits the site writes to (characters, after entity decoding). */
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;
/** The one title separator: "<page title> | XIYÀTO". */
export const TITLE_SUFFIX = ` | ${SITE.name}`;

/** Decodes the entities React emits in <title> and attribute values. */
export function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

function attributes(tag: string): Record<string, string> {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map((m) => [m[1].toLowerCase(), m[2]]));
}

/** Validate what is emitted, including the Pages Router translations. */
export function discoveryErrors(html: string, canonical: string): string[] {
  const errors: string[] = [];
  const path = new URL(canonical).pathname;
  const tags = (pattern: RegExp) => Array.from(html.matchAll(pattern), (m) => attributes(m[0]));
  const nodes = Array.from(html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi))
    .flatMap((match) => {
      try {
        const schema = JSON.parse(match[1]);
        return schema?.["@graph"] ?? schema;
      } catch { return []; } // inspectPage reports malformed JSON.
    });
  const page = nodes.find(n => n?.["@type"] === "WebPage" && n.url === canonical);
  const main = page?.mainEntity?.["@id"];
  const locale = path.match(/^\/(ar|de|fr)\/services\//)?.[1];
  const language = locale ?? SITE.language;
  const doc = tags(/<html\b[^>]*>/gi)[0];
  if (doc?.lang !== language || (language === "ar" && doc.dir !== "rtl")) errors.push("Document locale mismatch");
  const alternatives = tags(/<link\b[^>]*>/gi).filter(t => t.rel === "alternate" && t.hreflang);
  const expected = languageLinks(SITE.url, path) ?? {};
  if (alternatives.length !== Object.keys(expected).length ||
      Object.entries(expected).some(([code, href]) => !alternatives.some(t => t.hreflang === code && t.href === href))) {
    errors.push("Incorrect or incomplete language alternates");
  }
  if (locale || ALL_SERVICES.some(s => path === "/services/" + s.slug)) {
    const service = nodes.find(n => n?.["@type"] === "Service" && n.url === canonical);
    if (!service || page?.inLanguage !== language || main !== canonical + "#service" || main !== service["@id"])
      errors.push("Service and page entities disagree");
    if (service?.offers?.length && !html.includes('id="pricing"')) errors.push("Missing pricing target");
    const channel = locale ? canonical + "#contact" : SITE.url + "/contact?service=" + path.split("/").at(-1);
    if (service?.availableChannel?.serviceUrl !== channel || (locale && !html.includes('id="contact"')))
      errors.push("Service lacks the correct project enquiry channel");
    if (path === "/services/website-design-development" &&
        (!service?.areaServed?.some((c: { identifier?: string }) => c.identifier === "IN") ||
         !service?.audience?.audienceType?.includes("India") || !html.includes('id="website-brief"')))
      errors.push("Website offer lacks its India audience or quote selector");
    if (locale && page?.translationOfWork?.["@id"] !== expected["en-GB"] + "#webpage")
      errors.push("Wrong source page for translation");
  }
  if (path.startsWith("/work/automation/") && page?.about?.["@id"] !== SITE.url + "/services/automation-workflow-systems#service")
    errors.push("Workflow lacks its service reference");
  if (path.startsWith("/work/data-technology/") && (!main || !nodes.some(n => n?.["@type"] === "CreativeWork" && n["@id"] === main && n.url === canonical)))
    errors.push("Study lacks a matching work entity");
  const videos = nodes.filter(n => n?.["@type"] === "VideoObject");
  const film = path.startsWith("/work/films/") ? getFilm(path.split("/").pop()!) : undefined;
  if (!film && videos.length) errors.push("Video markup outside a dedicated watch page");
  if (film) {
    const video = videos[0];
    const players = tags(/<video\b[^>]*>/gi);
    const src = SITE.url + film.src;
    const poster = SITE.url + film.poster;
    if (players.length !== 1 || players[0].id !== "video" || players[0].src !== src ||
        players[0].poster !== poster || players[0].preload !== "metadata" || !/<video\b[^>]*\scontrols\b/i.test(html))
      errors.push("Missing or mismatched primary film player");
    if (videos.length !== 1 || main !== canonical + "#video" || video["@id"] !== main ||
        video.mainEntityOfPage?.["@id"] !== canonical + "#webpage" || page?.["@id"] !== canonical + "#webpage" ||
        video.contentUrl !== src || video.thumbnailUrl !== poster || video.name !== film.title ||
        video.duration !== film.duration || video.uploadDate !== film.uploadDate)
      errors.push("Watch page does not identify its film and thumbnail consistently");
    const meta = tags(/<meta\b[^>]*>/gi);
    for (const [key,value] of [["og:type","video.other"],["og:video",src],["og:image",poster]])
      if (!meta.some(t => t.property === key && t.content === value)) errors.push("Incorrect film " + key);
  }
  return errors;
}

export function inspectPage(html: string, canonical: string, robotsHeader = "") {
  const errors: string[] = [];
  const title = decodeEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "");
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map((m) => attributes(m[0]));
  const meta = (name: string) => tags.find((tag) => tag.name?.toLowerCase() === name)?.content ?? "";
  const description = decodeEntities(meta("description").trim());
  const canonicalTags = tags.filter((tag) => tag.rel === "canonical");
  if (/\/(?:work|media)\/creators\/|#project-[a-z]+-/i.test(html))
    errors.push("Retired external project reference");
  if (!title) errors.push("Missing page title");
  if (!description) errors.push("Missing meta description");
  if (title.length > TITLE_MAX) errors.push(`Title is ${title.length} characters (max ${TITLE_MAX})`);
  if (description.length > DESCRIPTION_MAX) errors.push(`Meta description is ${description.length} characters (max ${DESCRIPTION_MAX})`);
  if (title && (!title.endsWith(TITLE_SUFFIX) || /\s[—–·-]\s/.test(title))) errors.push(`Title must use the single separator "<title>${TITLE_SUFFIX}"`);
  let canonicalMatches = false;
  try { canonicalMatches = canonicalTags.length === 1 && new URL(canonicalTags[0].href).href === new URL(canonical).href; } catch { /* Report malformed canonical below. */ }
  if (!canonicalMatches) errors.push("Missing, duplicate or incorrect canonical URL");
  if (/\b(noindex|none)\b/i.test(`${meta("robots")} ${meta("googlebot")} ${robotsHeader}`)) errors.push("Indexable page contains noindex");
  if ([...html.matchAll(/<h1(?:\s|>)/gi)].length !== 1) errors.push("Expected one primary heading");
  if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(html)) errors.push("Missing document language");
  if (!meta("viewport")) errors.push("Missing mobile viewport");
  // Decorative images may have an empty alternative. Film poster buttons
  // must also convey the play action, which is otherwise just an icon.
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    const { alt, src } = attributes(tag);
    if (alt === undefined) errors.push("Image lacks an alt attribute");
    else if (canonical === SITE.url + "/" && /\/media\/posters\//i.test(src?.replace(/%2f/gi, "/") ?? "") && !alt.trim())
      errors.push("Homepage film poster lacks an action label");
  }
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(match[1]); } catch { errors.push("Malformed JSON-LD structured data"); }
  }
  return { title, description, errors };
}

export function sitemapUrls(xml: string): string[] {
  // Only page <loc> elements, not image:loc entries.
  return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((m) => m[1].trim().replaceAll("&amp;", "&"));
}

/** Page URLs whose <url> entry has no <lastmod>. */
export function sitemapUrlsMissingLastmod(xml: string): string[] {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .filter((m) => !/<lastmod>\s*[^<\s][^<]*<\/lastmod>/.test(m[1]))
    .map((m) => m[1].match(/<loc>\s*([^<]+)\s*<\/loc>/)?.[1]?.trim() ?? "(unknown)");
}

type RedirectRule = { source: string; has?: unknown[]; missing?: unknown[] };

/** Converts a path-only next.config redirect source into a RegExp. */
export function redirectSourcePattern(source: string): RegExp {
  const escaped = source
    .split("/")
    .map((segment) => {
      if (segment.startsWith(":")) return segment.endsWith("*") ? "?.*" : "[^/]+";
      return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    })
    .join("/");
  return new RegExp(`^${escaped}/?$`);
}

/**
 * Internal links that point at a URL next.config.ts permanently redirects.
 * Host-conditional rules (www, vercel.app aliases) are ignored: they never
 * apply to links on the canonical host.
 */
export function linksToRedirects(html: string, rules: RedirectRule[]): string[] {
  const patterns = rules.filter((r) => !r.has && !r.missing).map((r) => redirectSourcePattern(r.source));
  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)].map((m) => m[1].replaceAll("&amp;", "&"));
  return [...new Set(hrefs)].filter((href) => {
    if (!href.startsWith("/") || href.startsWith("//")) return false;
    const pathname = href.split(/[?#]/)[0];
    return patterns.some((pattern) => pattern.test(pathname));
  });
}

/**
 * /media paths (public/media) referenced by a page, including through the
 * image optimiser. Paths inside another directory, such as Next's own
 * /_next/static/media/ font files, are not public/media references.
 */
export function mediaReferences(html: string): string[] {
  const decoded = html.replace(/%2F/gi, "/");
  return [...new Set([...decoded.matchAll(/(?<![A-Za-z0-9_.-])\/media\/[A-Za-z0-9_./-]+\.[A-Za-z0-9]+/g)].map((m) => m[0]))];
}

async function fetchText(url: string) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20_000), headers: { "User-Agent": "XIYATO-SEO-Health/1.0" } });
  if (response.status !== 200) throw new Error(`${url}: expected HTTP 200, got ${response.status}`);
  return { text: await response.text(), robots: response.headers.get("x-robots-tag") ?? "" };
}

export async function audit(live = false) {
  const entries = sitemap();
  const errors: string[] = [];
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const sitemapText = live ? (await fetchText(`${SITE.url}/sitemap.xml`)).text : readFileSync(".next/server/app/sitemap.xml.body", "utf8");
  const urls = sitemapUrls(sitemapText);
  if (urls.length !== new Set(urls).size) errors.push("Duplicate sitemap URLs");
  const expected = new Set(entries.map((entry) => entry.url));
  if (urls.length !== expected.size || urls.some((url) => !expected.has(url))) errors.push("Deployed/built sitemap differs from the canonical route catalog");
  for (const url of sitemapUrlsMissingLastmod(sitemapText)) errors.push(`Sitemap entry without <lastmod>: ${url} (run npm run content:dates)`);
  for (const url of urls) {
    if (NOINDEX_PREFIXES.some((prefix) => new URL(url).pathname.startsWith(prefix))) errors.push(`Noindexed route listed in sitemap: ${url}`);
  }
  if (live) {
    const robots = (await fetchText(`${SITE.url}/robots.txt`)).text;
    if (!robots.includes(`Sitemap: ${SITE.url}/sitemap.xml`)) errors.push("robots.txt does not advertise sitemap.xml");
    if (/^Disallow:\s*\/\s*$/mi.test(robots)) errors.push("robots.txt blocks the site root");
  }
  for (const url of urls) {
    const parsed = new URL(url);
    if (parsed.origin !== SITE.url || parsed.search || parsed.hash) {
      errors.push(`Noncanonical sitemap URL: ${url}`);
      continue;
    }
    const pathname = parsed.pathname;
    try {
      const page = live ? await fetchText(url) : { text: readFileSync(join(/^\/(ar|fr|de)\/services\//.test(pathname) ? ".next/server/pages" : ".next/server/app", pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`), "utf8"), robots: "" };
      const result = inspectPage(page.text, url, page.robots);
      result.errors.push(...discoveryErrors(page.text, url));
      errors.push(...result.errors.map((error) => `${pathname}: ${error}`));
      for (const [label, value, seen] of [["title", result.title, titles], ["description", result.description, descriptions]] as const) {
        if (value && seen.has(value)) errors.push(`${pathname}: duplicate ${label} shared with ${seen.get(value)}`);
        seen.set(value, pathname);
      }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : `${pathname}: unable to read page`);
    }
  }
  if (!live) errors.push(...(await auditBuiltHtml()));
  if (errors.length) throw new Error(`SEO audit failed:\n${errors.join("\n")}`);
  console.log(`SEO audit passed: ${urls.length} ${live ? "production" : "built"} pages; canonical URLs, metadata (incl. title/description length and separator), headings, indexability, structured-data syntax and sitemap lastmod checked${live ? "" : "; internal links, media files and noindex routes checked across all prerendered pages"}.`);
}

/**
 * Checks across every prerendered page, not only sitemap URLs: no internal link
 * may point at a redirect source, every referenced /media file must exist, and
 * noindexed routes must actually carry noindex.
 */
async function auditBuiltHtml(): Promise<string[]> {
  const errors: string[] = [];
  const rules = nextConfig.redirects ? await nextConfig.redirects() : [];
  for (const file of [...builtHtmlFiles(".next/server/app"), ...builtHtmlFiles(".next/server/pages")]) {
    const route = `/${relative(file.includes("pages") ? ".next/server/pages" : ".next/server/app", file).replaceAll("\\", "/").replace(/\.html$/, "").replace(/^index$/, "")}`;
    const html = readFileSync(file, "utf8");
    if (/behance\.|\/(?:work|media)\/creators\//i.test(html)) errors.push(route + ": private design link in generated page");
    for (const href of linksToRedirects(html, rules)) errors.push(`${route}: links to redirecting URL ${href}`);
    for (const media of mediaReferences(html)) {
      if (!existsSync(join("public", media))) errors.push(`${route}: references missing file ${media}`);
    }
    if (NOINDEX_PREFIXES.some((prefix) => route.startsWith(prefix)) && !/<meta name="robots" content="noindex/.test(html)) {
      errors.push(`${route}: expected robots noindex`);
    }
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  audit(process.argv.includes("--live")).catch((error) => { console.error(error.message); process.exitCode = 1; });
}
