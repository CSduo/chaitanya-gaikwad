import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { gameModels, modelThumbnail } from "../lib/game-models";
import { ALL_SERVICES } from "../lib/services";
import { allCaseStudies } from "../lib/case-studies";
import { WORKBOOKS, VIDEOS } from "../lib/portfolio";
import { studies } from "../lib/studies";
import { DESIGN_COLLECTIONS } from "../lib/design-work";
import { concepts, webProjects, screenImage, conceptImage } from "../lib/web-work";
import sitemap from "../app/sitemap";

assert(!existsSync(resolve("public/media/creators")) && !existsSync(resolve("lib/creator-images.json")), "Private review files cannot ship");
for (const c of concepts)
  c.tabs.forEach((_, i) => assert(existsSync(resolve("public", screenImage(c.slug, i).slice(1))), c.slug));
for (const model of gameModels) {
  assert(model.views.length >= 2, "Missing model views for " + model.slug);
  for (const view of model.views) {
    assert(view.alt && view.width && view.height, "Incomplete view for " + model.slug);
    for (const src of [view.src, modelThumbnail(view.src)]) {
      assert(existsSync(resolve("public", src.slice(1))), "Missing model image " + src);
    }
  }
}
const available = new Set([...gameModels, ...studies, ...webProjects, ...concepts, ...DESIGN_COLLECTIONS, ...allCaseStudies(), ...WORKBOOKS, ...VIDEOS].map((d) => d.slug));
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
