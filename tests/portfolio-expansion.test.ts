import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { VISUALS } from "../lib/visuals";
import { VIDEOS, filmPath } from "../lib/portfolio";
import { WEB_SHOWCASES } from "../lib/web-showcases";
import { DESIGN_COLLECTIONS } from "../lib/design-work";
import sitemap from "../app/sitemap";
import { GET as getLlmsTxt } from "../app/llms.txt/route";

function tsFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return tsFiles(full);
    return /\.tsx?$/.test(entry) ? [full] : [];
  });
}

test("all expanded visual, video, web and editorial design assets exist and are natively indexed", async () => {
  const entries = sitemap();
  const sitemapUrls = new Set(entries.map((e) => e.url));
  const llms = await getLlmsTxt().text();

  // 1. Expanded visuals
  assert.ok(VISUALS.length >= 52, "expected at least 52 native visuals");
  const visualEntry = entries.find((e) => e.url.endsWith("/services/visualisation-image-production"));
  assert.ok(visualEntry?.images?.some((img) => img.includes("berlin-interior-01.webp")));
  assert.ok(visualEntry?.images?.some((img) => img.includes("product-headphones-01.webp")));

  // 2. Expanded videos & watch pages
  assert.ok(VIDEOS.length >= 13, "expected at least 13 portfolio films");
  for (const film of VIDEOS) {
    assert.ok(existsSync(join("public", film.src)), `${film.src} missing`);
    assert.ok(existsSync(join("public", film.poster)), `${film.poster} missing`);
    assert.ok(sitemapUrls.has(`https://xiyato.uk${filmPath(film.slug)}`), `missing sitemap URL for ${film.slug}`);
  }

  // 3. Expanded websites & ecommerce showcases (plus multi-view Anvikshiki Journal screens)
  for (const path of [
    "/media/web/anvikshiki-home.webp",
    "/media/web/anvikshiki-browse.webp",
    "/media/web/anvikshiki-archive.webp",
    "/media/web/anvikshiki-article.webp",
  ]) {
    assert.ok(existsSync(join("public", path)), `${path} missing`);
  }
  assert.equal(WEB_SHOWCASES.length, 10);
  const websitesPage = readFileSync("app/work/websites/page.tsx", "utf8");
  assert.doesNotMatch(websitesPage, /Browse designs|Independent concepts/);
  const websiteSitemap = entries.find((e) => e.url === "https://xiyato.uk/work/websites");
  for (const showcase of WEB_SHOWCASES) {
    assert.ok(existsSync(join("public", showcase.cover.src)), `${showcase.cover.src} missing`);
    for (const screen of showcase.screens) {
      assert.ok(existsSync(join("public", screen.src)), `${screen.src} missing`);
      assert.ok(websiteSitemap?.images?.includes(`https://xiyato.uk${screen.src}`), `${screen.src} missing from /work/websites sitemap images`);
    }
    assert.ok(llms.includes(`/work/websites#${showcase.slug}`), `${showcase.slug} missing from llms.txt`);
  }

  // 4. Editorial & graphic design collections
  assert.equal(DESIGN_COLLECTIONS.length, 6);
  const graphicSitemap = entries.find((e) => e.url === "https://xiyato.uk/services/graphic-design");
  for (const col of DESIGN_COLLECTIONS) {
    for (const plate of col.plates) {
      assert.ok(existsSync(join("public", plate.src)), `${plate.src} missing`);
      assert.ok(graphicSitemap?.images?.includes(`https://xiyato.uk${plate.src}`), `${plate.src} missing from /services/graphic-design sitemap images`);
    }
    assert.ok(llms.includes(`/services/graphic-design#${col.slug}`), `${col.slug} missing from llms.txt`);
  }
});

test("no collaborator pages, behance URLs, or network separations remain in source code or sitemap", async () => {
  const entries = sitemap();
  assert.ok(!entries.some((e) => /\/work\/network/i.test(e.url)), "unexpected /work/network route in sitemap");

  for (const dir of ["app", "components", "lib"]) {
    for (const file of tsFiles(dir)) {
      const content = readFileSync(file, "utf8");
      assert.doesNotMatch(content, /behance\.net|CollaboratorShowcase|lib\/collaborators|\/work\/network/i, `unexpected network/collaborator reference in ${file}`);
    }
  }
});
