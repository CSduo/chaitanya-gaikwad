import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import nextConfig from "../next.config";
import { reading, creditIds, creatorPath } from "../lib/design-index";
import previews from "../lib/preview-sizes.json";
import sitemap from "../app/sitemap";

test("Old project bookmarks point directly to distinct, credited Work entries", async () => {
  const redirects = await nextConfig.redirects!();
  const current = new Set<string>();
  const urls = sitemap().map(item => item.url);
  for (const id of creditIds) {
    const work = reading[id];
    const destination = creatorPath(id);
    assert.equal(destination, "/work#project-" + work.slug);
    assert(!current.has(destination));
    current.add(destination);
    assert(work.author && work.role && work.name);
    assert.match(work.url, /^https:\/\/www\.behance\.net\/gallery\/\d+\//);
    assert.match(work.profile, /^https:\/\/www\.behance\.net\/(?!gallery\/)/);
    const matching = redirects.filter(rule => rule.source === "/work/creators/" + work.slug);
    assert.equal(matching.length, 1);
    assert.equal(matching[0].destination, destination);
    assert.equal(matching[0].permanent, true);
  }
  assert(current.size >= 12);
  assert(!urls.some(url => url.includes("/work/creators/") || url.includes("#")));
  assert(urls.includes("https://xiyato.uk/work"));
});

test("Responsive media variants keep the full source and match their immutable cache names", () => {
  const included = new Set<string>();
  for (const [src, record] of Object.entries(previews)) {
    assert.match(src, /^\/media\/(cad|web|visual)\/[\w.-]+$/);
    const original = readFileSync(join("public",src));
    assert(original.length > 0);
    for (const [w, file] of Object.entries(record.renditions)) {
      assert(Number(w) > 0 && Number(w) < record.width);
      const image = readFileSync(join("public/media/previews",file));
      assert.equal(image.subarray(8,12).toString(), "WEBP");
      assert.equal(createHash("sha256").update(image).digest("hex").slice(0,16) + ".webp", file);
      included.add(file);
    }
  }
  assert.deepEqual(new Set(readdirSync("public/media/previews")),included);
  assert(included.size > 0);
});
