import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import nextConfig from "../next.config";
import { builtSites, concepts, webProjects, webPath } from "../lib/web-work";
import { WEB_SHOWCASES } from "../lib/web-showcases";
import { WORKBOOKS } from "../lib/portfolio";
import previews from "../lib/preview-sizes.json";
import sitemap from "../app/sitemap";

test("One canonical gallery retains individual project bookmarks and every screen", async () => {
  const redirects = await nextConfig.redirects!();
  const entries = sitemap();
  const website = entries.filter(item => item.url.includes("/work/websites"));
  assert.equal(website.length, 1);
  assert.equal(website[0].url, "https://xiyato.uk/work/websites");
  assert(new Set(website[0].images).size >= builtSites.length + WEB_SHOWCASES.length);
  for (const { slug } of webProjects) {
    const matching = redirects.filter(rule => rule.source === "/work/websites/" + slug && !rule.has);
    assert.equal(matching.length, 1);
    assert.equal(matching[0].destination, webPath(slug));
    assert.equal(matching[0].permanent, true);
  }
  for (const item of concepts) {
    const rule = redirects.find(r => r.source === "/work/websites/" + item.slug);
    assert.equal(rule?.destination, "/work/websites");
    assert.equal(rule?.permanent, true);
  }
  assert(website[0].images?.includes("https://xiyato.uk/media/web/anvikshiki-home.webp"));
  assert(website[0].images?.includes("https://xiyato.uk/media/web/anvikshiki-archive.webp"));
  for (const item of WORKBOOKS) {
    const matching = redirects.filter(r => r.source === "/work/research/" + item.slug);
    const rule = matching.find(r => !r.has);
    assert.equal(rule?.destination, "/work#sample-" + item.slug);
    assert.equal(rule?.permanent, true);
    for (const alias of matching.filter(r => r.has)) {
      assert.equal(alias.destination, "https://xiyato.uk/work#sample-" + item.slug);
      assert.equal(alias.permanent, true);
      assert.ok(alias.has?.some(h => h.type === "host" && new RegExp("^" + h.value + "$").test("www.xiyato.uk")));
    }
  }
  assert(!entries.some(item => /creators|#/.test(item.url)));
  assert(!readdirSync("public/media").includes("creators"));
});

test("Responsive media variants keep the full source and match their immutable cache names", () => {
  const included = new Set<string>();
  for (const [src, record] of Object.entries(previews)) {
    assert.match(src, /^\/media\/(cad|web(?:\/lookbook-v2|\/showcases\/[a-z0-9-]+)?|visual|design\/[a-z0-9-]+)\/[\w.-]+$/);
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
