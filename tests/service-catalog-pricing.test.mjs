import { groupServices, CAROUSEL_INTERVAL_MS } from "../lib/service-carousel.ts";
import { existsSync } from "node:fs";
import { VISUALS, featuredVisuals } from "../lib/visuals.ts";
import assert from "node:assert/strict";
import test from "node:test";
import { ALL_SERVICES, SERVICES, SECONDARY_SERVICES, getService, serviceAnchor } from "../lib/services.ts";
import { GAME_SERVICE, gameModels } from "../lib/game-models.ts";
import { SERVICE_OPTIONS } from "../lib/enquiry.ts";
import { PRIMARY_NAV, getServiceWhatsAppHref } from "../lib/site.ts";
import { SERVICE_SEO } from "../lib/seo-copy.ts";
import { PRICING_TIERS, PRICING_NOTE, getServicePricing, getPricingWhatsAppHref } from "../lib/pricing.ts";
import sitemapModule from "../app/sitemap.ts";
import nextConfigModule from "../next.config.ts";

// tsx can expose CommonJS-transpiled TypeScript default exports as namespaces.
const sitemap = sitemapModule.default ?? sitemapModule;
const nextConfig = nextConfigModule.default ?? nextConfigModule;

const primarySlugs = [
  "visualisation-image-production",
  "ai-video-production",
  "website-design-development",
  "cad-technical-production",
  "b2b-lead-generation",
  "automation-workflow-systems",
];

test("existing six services keep their order within the expanded catalogue", () => {
  assert.deepEqual(SERVICES.slice(0,6).map((service) => service.slug), primarySlugs);
  assert.deepEqual(SERVICES.slice(0,6).map((service) => service.order), [1, 2, 3, 4, 5, 6]);
  const serviceLinks = PRIMARY_NAV.find((item) => item.href === "/services").children;
  assert.deepEqual(serviceLinks.slice(1, 7).map((item) => item.href), primarySlugs.map((slug) => `/services/${slug}`));
  // "Work" opens the /work portfolio hub (it pointed at a homepage fragment before the hub existed).
  assert.equal(PRIMARY_NAV[0].href, "/work");
});

test("two divisions replace general research and retain B2B list building", () => {
 assert.equal(SECONDARY_SERVICES.length,0);
 assert.equal(ALL_SERVICES.length,16);
 assert.equal(new Set(ALL_SERVICES.map(s=>s.slug)).size,16);
 assert.equal(ALL_SERVICES.filter(s=>s.division==="data").length,8);
 assert.equal(getService("market-intelligence-research"),undefined);
 assert.ok(getService("b2b-lead-generation"));
 for(const s of SERVICES) assert.ok(PRIMARY_NAV.some(i=>i.children?.some(l=>l.href==="/services/"+s.slug)));
});

test("every service keeps its canonical sitemap entry and distinct metadata", () => {
  const entries = sitemap();
  const titles = new Set();
  for (const service of ALL_SERVICES) {
    assert.equal(entries.filter((item) => item.url === `https://xiyato.uk/services/${service.slug}`).length, 1);
    assert.ok(SERVICE_SEO[service.slug]?.metaDescription);
    titles.add(SERVICE_SEO[service.slug].metaTitle);
  }
  assert.equal(titles.size, ALL_SERVICES.length);
});

test("game modeling has Blender proof, image discovery and a scoped enquiry", () => {
  const game = getService(GAME_SERVICE);
  assert.equal(game.name, "3D Modeling for Games");
  assert.equal(game.division, "creative");
  assert.match(game.summary, /Blender/);
  assert.ok(gameModels.some(m => m.slug === game.evidence));
  const page = sitemap().find(entry => entry.url.endsWith("/services/" + GAME_SERVICE));
  const views = gameModels.flatMap(m => m.views);
  assert.ok(views.length >= 19);
  assert.deepEqual(page.images, views.map(view => "https://xiyato.uk" + view.src));
  assert.ok(SERVICE_OPTIONS.some(s => s.value === GAME_SERVICE && s.label === game.name));
  assert.match(new URL(getServiceWhatsAppHref(GAME_SERVICE)).searchParams.get("text"), /Blender/);
  assert.deepEqual(getServicePricing(GAME_SERVICE), []);
});

test("automation is independent and legacy aliases still resolve", async () => {
  const automation = getService("automation-workflow-systems");
  assert.equal(automation.slug, "automation-workflow-systems");
  assert.equal(automation.process.length, 4);
  assert.ok(automation.groups.length > 0);
  assert.equal(serviceAnchor(automation.slug), "service-automation-workflow-systems");
  assert.equal(getService("growth-marketing-b2b").slug, "b2b-lead-generation");
  assert.equal(getService("video-ai-film-editing").slug, "ai-video-production");
  assert.equal(serviceAnchor("growth-marketing-b2b"), "service-b2b-lead-generation");
  assert.equal(serviceAnchor("video-ai-film-editing"), "service-ai-video-production");
  assert.equal(getService("not-a-service"), undefined);

  const redirects = await nextConfig.redirects();
  for (const service of ALL_SERVICES) {
    assert.ok(!redirects.some((rule) => rule.source === `/services/${service.slug}`), `${service.slug} must serve its own canonical page`);
  }
  for (const [source, destination] of [
    ["/services/growth-marketing-b2b", "/services/b2b-lead-generation"],
    ["/services/video-ai-film-editing", "/services/ai-video-production"],
    ["/projects/b2b-research", "/services/b2b-lead-generation"],["/services/market-intelligence-research","/services/b2b-lead-generation"],
    ["/work/automation", "/services/automation-workflow-systems"],
    // Legacy portfolio hubs land on the /work hub, which replaced the /work -> /#capabilities redirect.
    ["/projects", "/work"],
  ]) {
    assert.ok(redirects.some((rule) => rule.source === source && rule.destination === destination && rule.permanent));
  }
  assert.ok(!redirects.some((rule) => rule.source === "/work"), "/work must serve the portfolio hub");
});

test("published starting prices and units match the commercial brief", () => {
  assert.deepEqual(PRICING_TIERS.map(({ id, amount, unit }) => [id, amount, unit]), [
    ["render", 10, "image"],
    ["reel", 25, "reel"],
    ["web-redesign", 250, "project"],
    ["web-build", 500, "project"],
    ["lead-file", 20, "lead file"],
    ["marketing", 50, null],
    ["automation", 50, null],
  ]);
  assert.match(PRICING_NOTE, /USD/);
  assert.match(PRICING_NOTE, /agreed before work begins/);
  assert.deepEqual(getServicePricing("cad-technical-production"), []);
  assert.deepEqual(getServicePricing("market-intelligence-research"), []);
  assert.deepEqual(getServicePricing("b2b-lead-generation").map(({ id }) => id), ["lead-file", "marketing"]);
  assert.equal(getServicePricing("growth-marketing-b2b")[0].id, "lead-file");
  assert.equal(getServicePricing("video-ai-film-editing")[0].id, "reel");
});

test("price CTAs open correctly scoped enquiries rather than fictitious downloads", () => {
  for (const tier of PRICING_TIERS) {
    assert.equal(tier.currency, "USD");
    const url = new URL(tier.href);
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/447882746212");
    assert.ok(url.searchParams.get("text").includes(tier.name));
    assert.ok(url.searchParams.get("text").includes(tier.label));
    assert.match(url.searchParams.get("text"), /confirm the scope and delivery/);
    assert.ok(!/download/i.test(tier.cta));
    assert.ok(tier.note.length > 20);
    const indiaUrl = new URL(getPricingWhatsAppHref(tier, "india"));
    assert.equal(indiaUrl.pathname, "/917028311226");
  }
});


test("visualization collection leads with kitchens and artwork while retaining the archive", () => {
  const concepts = VISUALS.filter((item) => item.collection === "studio-concepts");
  const archive = VISUALS.filter((item) => !item.collection);
  assert.equal(concepts.length, 43);
  assert.equal(archive.length, 52);
  assert.deepEqual(VISUALS.slice(0, concepts.length), concepts);
  assert.ok(VISUALS[0].src.includes("kitchen"));
  assert.ok(featuredVisuals(8).some((item) => item.group === "artwork"));
  assert.equal(new Set(VISUALS.map((item) => item.src)).size, VISUALS.length);
  for (const item of VISUALS) assert.ok(existsSync(new URL('../public' + item.src, import.meta.url)), item.src);
});


test("service carousel rotates complete groups without skipping or repeating services", () => {
  const groups = groupServices(SERVICES);
  assert.deepEqual(groups.map(group => group.length), [3, 3, 3, 3, 3, 1]);
  assert.deepEqual(groups.flat(),SERVICES);
  assert.equal(CAROUSEL_INTERVAL_MS, 5000);
  assert.deepEqual(groupServices([]), []);
  assert.deepEqual(groupServices([1,2,3,4]), [[1,2,3],[4]]);
});
