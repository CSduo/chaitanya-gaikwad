import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { ALL_SERVICES } from "../lib/services";
import { allCaseStudies } from "../lib/case-studies";
import { WORKBOOKS, VIDEOS } from "../lib/portfolio";
import { studies } from "../lib/studies";
import { concepts, webProjects, conceptImage } from "../lib/web-work";
import sitemap from "../app/sitemap";
import plates from "../lib/creator-images.json";

if (process.env.XIYATO_LOCAL_REVIEW !== "yes" || process.env.VERCEL || process.env.CI) {
  assert(!existsSync(resolve("public/media/creators")), "Private review files cannot ship");
  assert.equal(Object.keys(plates).length, 0, "Private review manifest cannot ship");
}

const available = new Set([...studies, ...webProjects, ...allCaseStudies(), ...WORKBOOKS].map((d) => d.slug));
for (const service of ALL_SERVICES)
  assert(available.has(service.evidence), service.slug + " has no published proof");
for (const c of concepts)
  for (const id of c.images) {
    const item = conceptImage(id);
    assert(item?.alt && existsSync(resolve("public", item.src.slice(1))), "Missing concept asset for " + c.slug);
  }
for (const film of VIDEOS)
  assert(existsSync(resolve("public", film.src.slice(1).replace(/\.mp4$/, ".en.vtt"))), film.slug);
const urls = sitemap().map((d) => d.url);
assert.equal(new Set(urls).size, urls.length);
for (const path of ["private", "drafts", "PRIVATE_REFERENCE", "media/cad/downloads/cigar-lounge-set.dwg"]) {
  assert(!existsSync(resolve("public", path)), "Private path in public tree");
}
console.log(
  "Checked",
  ALL_SERVICES.length,
  "services,",
  available.size,
  "evidence records,",
  urls.length,
  "unique canonical entries",
);
