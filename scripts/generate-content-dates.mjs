#!/usr/bin/env node
/**
 * Derives sitemap <lastmod> dates from Git history and writes them to
 * data/content-dates.json, which app/sitemap.ts reads at build time.
 *
 * Why a committed file: Vercel builds from a shallow clone, where
 * `git log -- <path>` cannot be trusted, so the previous build-time lookup
 * emitted no <lastmod> at all in production. Dates are therefore computed here,
 * from complete history, and committed.
 *
 * Each route group maps to the files that make up its *main content* (page
 * source plus the data it renders). Site-wide chrome such as the header,
 * footer, layout or JSON-LD helpers is deliberately excluded so a navigation
 * tweak does not move every lastmod at once. A group's date is the committer
 * date of the most recent commit touching any of its sources. Uncommitted
 * edits are ignored (they are not published yet), and nothing is ever dated
 * "now".
 *
 * Usage
 *   node scripts/generate-content-dates.mjs          regenerate the file
 *   node scripts/generate-content-dates.mjs --check  compare the file with Git;
 *        missing groups fail, stale dates warn (add --strict to fail on them)
 *
 * Workflow: commit content changes first, then run `npm run content:dates` and
 * commit data/content-dates.json, so the file can record the content commit.
 */
import ts from "typescript";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = join(ROOT, "data", "content-dates.json");

/** Route group (as used by app/sitemap.ts) -> main-content source paths. */
const languageSources = (locale) => [
  "pages/[locale]/services/[slug].tsx", "lib/service-languages/" + locale + ".json", "lib/localization.ts",
];
export const CONTENT_SOURCES = {
  "/ar/services": languageSources("ar"),
  "/de/services": languageSources("de"),
  "/fr/services": languageSources("fr"),
  "/data-technology": ["app/data-technology","lib/offers.ts","lib/studies.ts","components/services/Report.tsx"],
  "/work/data-technology": ["app/work/data-technology","data/proof","lib/studies.ts","components/services/Report.tsx"],
  "/work/automation": ["app/work/automation","lib/automations.ts","components/work/AutomationShelf.tsx","components/work/FlowDemo.tsx"],
  "/work/websites": ["app/work/websites","lib/web-work.ts","lib/web-showcases.ts","components/work/WebsiteGallery.tsx","components/work/LiveBuildsSection.tsx","components/work/WebShowcasesGrid.tsx","public/media/web","public/media/web/showcases","lib/portfolio.ts"],
  "/": [
    "app/page.tsx",
    "components/home",
    "lib/home-copy.ts",
    "lib/services.ts",
    "lib/offers.ts",
    "lib/pricing.ts",
    "lib/visuals.ts",
    "lib/new-visuals.ts",
    "lib/portfolio.ts",
    "lib/web-showcases.ts",
    "lib/service-carousel.ts",
    "lib/case-studies.ts",
    "lib/specialisms.ts", "components/services/Specialist.tsx",
    "lib/seo-copy.ts",
  ],
  "/services": [
    "app/services/page.tsx",
    "components/home/ServicePreview.tsx",
    "components/services",
    "lib/services.ts",
    "lib/offers.ts",
    "lib/specialisms.ts", "components/services/Specialist.tsx",
    "lib/pricing.ts",
    "lib/seo-copy.ts",
  ],
  "/services/[slug]": [
    "app/services/[slug]/page.tsx",
    "app/services/[slug]/details.ts",
    "lib/game-models.ts", "public/media/game-models",
    "lib/automations.ts", "components/work/AutomationShelf.tsx", "components/services/Studio.tsx",
    "lib/studies.ts","data/proof","lib/web-work.ts","lib/web-showcases.ts","lib/design-work.ts","components/work/WebsiteGallery.tsx","components/work/WebShowcasesGrid.tsx","components/work/DesignGallery.tsx",
    "components/home/ServicePreview.tsx",
    "components/home/ServiceProof.tsx",
    "components/services",
    "lib/services.ts",
    "lib/offers.ts",
    "lib/specialisms.ts", "components/services/Specialist.tsx",
    "lib/pricing.ts",
    "lib/visuals.ts",
    "lib/new-visuals.ts",
    "lib/portfolio.ts",
    "lib/seo-copy.ts",
  ],
  // One group per specialism page (lib/specialisms.ts drives their breadcrumbs).
  "/services/cad/interior-fit-out-shop-drawings": ["app/services/cad/interior-fit-out-shop-drawings", "lib/specialisms.ts", "components/services/Specialist.tsx"],
  "/services/growth/middle-east-market-intelligence": ["app/services/growth/middle-east-market-intelligence", "lib/specialisms.ts", "components/services/Specialist.tsx"],
  "/services/visualisation/interior-rendering": ["app/services/visualisation/interior-rendering", "lib/specialisms.ts", "components/services/Specialist.tsx"],
  "/services/visualisation/photorealistic-furniture-rendering": [
    "app/services/visualisation/photorealistic-furniture-rendering",
    "lib/specialisms.ts", "components/services/Specialist.tsx",
  ],
  // Hire-intent pages (paths in lib/hire.ts).
  "/hire-a-3d-visualiser": ["app/hire-a-3d-visualiser", "lib/hire.ts", "lib/pricing.ts"],
  "/hire-a-cad-drafter": ["app/hire-a-cad-drafter", "lib/services.ts", "lib/service-visuals.ts", "lib/portfolio.ts"],
  "/work": [
    "app/work/page.tsx",
    "lib/services.ts","lib/automations.ts",
    "lib/new-visuals.ts",
    "lib/studies.ts",
    "lib/web-work.ts",
    "lib/web-showcases.ts",
    "lib/design-work.ts",
    "components/work",
    "lib/case-studies.ts",
    "lib/portfolio.ts",
    "lib/visuals.ts",
    "lib/specialisms.ts", "components/services/Specialist.tsx",
    "lib/seo-copy.ts",
  ],
  "/work/[slug]": ["app/work/[slug]", "components/work", "lib/case-studies.ts"],
  "/work/films/[slug]": ["app/work/films", "components/work/FilmPlayer.tsx", "lib/portfolio.ts"],
  "/company": ["app/company/page.tsx", "components/company", "lib/company-copy.ts", "lib/company.ts", "lib/seo-copy.ts"],
  "/company/people": ["app/company/people", "lib/company.ts", "lib/seo-copy.ts"],
  "/company/locations": ["app/company/locations", "lib/company.ts"],
  "/careers": ["app/careers", "components/forms/TalentForm.tsx", "lib/company.ts", "lib/seo-copy.ts"],
  "/contact": ["app/contact", "components/forms/EnquiryForm.tsx", "lib/enquiry.ts", "lib/site.ts", "lib/seo-copy.ts"],
  "/legal/[slug]": ["app/legal"],
};

function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function assertCompleteHistory() {
  let shallow;
  try {
    shallow = git(["rev-parse", "--is-shallow-repository"]);
  } catch {
    throw new Error("Not a Git checkout: content dates can only be derived from Git history.");
  }
  if (shallow !== "false") {
    throw new Error("Shallow clone: run `git fetch --unshallow` (or checkout with fetch-depth: 0) first.");
  }
}

/** Latest committed change to any of the paths, as an ISO-8601 UTC string. */
export function lastCommitDate(paths) {
  for (const path of paths) {
    if (!existsSync(join(ROOT, path))) throw new Error(`Content source does not exist: ${path}`);
  }
  const value = git(["log", "-1", "--format=%cI", "--", ...paths.map((p) => `:(literal)${p}`)]);
  if (!value || !Number.isFinite(Date.parse(value))) return undefined;
  return new Date(value).toISOString();
}

// Shared catalogues contain many unrelated pages. Read the last commit for
// each catalogue entry from HEAD, without using the working tree or
// touching site-wide dates when just one description or answer changes.
const SEO_COPY = "lib/seo-copy.ts";
const ANSWERS = "app/services/[slug]/details.ts";
const routeKeys = {
  "/": "home", "/work": "work", "/services": "services", "/company": "company",
  "/company/people": "people", "/careers": "careers", "/contact": "contact",
};

function entryDates(path) {
  // Parse the committed TypeScript so wrapping a line or reordering properties
  // cannot confuse the boundary between two services.
  const source = ts.createSourceFile(path, execFileSync("git", ["show", "HEAD:" + path], { cwd: ROOT, encoding: "utf8" }), ts.ScriptTarget.Latest);
  const times = git(["blame", "--line-porcelain", "HEAD", "--", path])
    .split("\n")
    .filter((line) => line.startsWith("committer-time "))
    .map((line) => Number(line.split(" ")[1]) * 1000);
  const dates = new Map();
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const decl of statement.declarationList.declarations) {
      if (!["SERVICE_SEO", "ROUTE_SEO", "serviceAnswers"].includes(decl.name.getText(source))) continue;
      const object = ts.skipOuterExpressions(decl.initializer);
      for (const entry of object.properties) {
        const start = source.getLineAndCharacterOfPosition(entry.getStart(source)).line;
        const end = source.getLineAndCharacterOfPosition(entry.end).line;
        dates.set(entry.name.text, Math.max(...times.slice(start, end + 1)));
      }
    }
  }
  if (!dates.size) throw new Error("Could not read content entries from " + path);
  return dates;
}

export function computeContentDates() {
  assertCompleteHistory();
  const copy = entryDates(SEO_COPY);
  const answers = entryDates(ANSWERS);
  const languageChange = lastCommitDate(["app/services/[slug]/layout.tsx", "lib/localization.ts"]);
  const localizedSlugs = Object.keys(JSON.parse(readFileSync(join(ROOT, "lib/service-languages/ar.json"), "utf8")).services);
  const groups = {};
  const serviceLastModified = {};
  for (const [group, sources] of Object.entries(CONTENT_SOURCES)) {
    const shared = sources.filter((p) => p !== SEO_COPY && p !== ANSWERS);
    let lastModified = lastCommitDate(shared);
    if (sources.includes(ANSWERS)) {
      for (const [slug, date] of answers) {
        serviceLastModified[slug] = new Date(
          Math.max(Date.parse(lastModified), date, copy.get(slug) ?? 0,
            localizedSlugs.includes(slug) ? Date.parse(languageChange) : 0),
        ).toISOString();
      }
      lastModified = Object.values(serviceLastModified).sort().at(-1);
    } else if (sources.includes(SEO_COPY)) {
      const date = copy.get(routeKeys[group]);
      if (!date) throw new Error("Missing SEO entry for " + group);
      lastModified = new Date(Math.max(Date.parse(lastModified), date)).toISOString();
    }
    if (!lastModified) throw new Error(`No commit found for ${group} (${sources.join(", ")})`);
    groups[group] = { lastModified, sources };
  }
  return {
    $comment:
      "Generated by scripts/generate-content-dates.mjs from Git history (latest commit touching each group's main-content sources). Do not edit by hand; run `npm run content:dates`.",
    groups,
    serviceLastModified,
  };
}

function readCurrent() {
  try {
    return JSON.parse(readFileSync(OUTPUT, "utf8"));
  } catch {
    return null;
  }
}

function check({ strict }) {
  const expected = computeContentDates();
  const current = readCurrent();
  if (!current?.groups) {
    console.error(`::error file=data/content-dates.json::Missing or unreadable. Run npm run content:dates.`);
    return 1;
  }
  let missing = 0;
  let stale = 0;
  for (const [group, { lastModified }] of Object.entries(expected.groups)) {
    const recorded = current.groups[group]?.lastModified;
    if (!recorded) {
      missing++;
      console.error(`::error file=data/content-dates.json::No lastmod recorded for ${group}. Run npm run content:dates.`);
    } else if (recorded !== lastModified) {
      stale++;
      console.log(`::warning file=data/content-dates.json::${group} records ${recorded} but its sources last changed ${lastModified}. Run npm run content:dates and commit the file.`);
    }
  }
  if (JSON.stringify(current.serviceLastModified) !== JSON.stringify(expected.serviceLastModified)) {
    console.error("Per-service content dates have changed. Run npm run content:dates.");
    return 1;
  }
  if (missing || (strict && stale)) return 1;
  console.log(`Content dates checked: ${Object.keys(expected.groups).length} groups, ${stale} stale.`);
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.includes("--check")) {
      process.exitCode = check({ strict: process.argv.includes("--strict") });
    } else {
      const data = computeContentDates();
      writeFileSync(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
      console.log(`Wrote ${Object.keys(data.groups).length} content dates to data/content-dates.json`);
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
