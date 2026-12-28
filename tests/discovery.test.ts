import { reviewedTargets } from "../scripts/submit-indexnow";
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import sitemap from "../app/sitemap";
import { GET } from "../app/llms.txt/route";
import { ALL_SERVICES, isPublished } from "../lib/services";
import { canPublishStudy, studies } from "../lib/studies";
import { webProjects, canShowConcept, concepts } from "../lib/web-work";
import { serviceSchema, pageMetadata } from "../lib/seo";
import { getServicePricing } from "../lib/pricing";
import { SITE } from "../lib/site";
import { languageLinks, direction, type Translation } from "../lib/localization";
import { flows, flowPath } from "../lib/automations";
import { webGoals, webService, websiteBrief, type WebGoal } from "../lib/website-brief";
import { buyerService } from "../lib/buyer-route";
import { validateEnquiry } from "../lib/enquiry";
import { referralChannel, pageLocale } from "../lib/analytics";

test("Website goals keep the correct price, phone line and project form selections", () => {
  for (const goal of Object.keys(webGoals) as WebGoal[]) {
    for (const type of ["web-build", "web-redesign"] as const) {
      const quote = websiteBrief(type, goal);
      const amount = type === "web-build" ? 500 : 250;
      const params = new URL(quote.contact, SITE.url).searchParams;
      assert.equal(params.get("service"), webService);
      assert.equal(params.get("type"), type);
      assert.equal(params.get("project"), goal);
      assert.deepEqual(validateEnquiry({name:"Example", email:"test@example.org", kind:"project", brief:webGoals[goal].request,
        service:webService, projectType:type, project:goal, consent:true}), {});
      for (const line of ["uk","india"] as const) {
        const link = new URL(quote.whatsapp(line));
        assert.equal(link.origin, "https://wa.me");
        assert.equal(link.pathname, line === "uk" ? "/447882746212" : "/917028311226");
        const message = link.searchParams.get("text")!;
        assert(message.includes(webGoals[goal].request));
        assert(message.includes("USD " + amount));
      }
    }
  }
});

test("Service, language and referral attribution stay categorical", async () => {
  const guide = await GET().text();
  for (const s of ALL_SERVICES) {
    const path = "/services/" + s.slug;
    assert.equal(buyerService(path), s.slug);
    const schema = serviceSchema({name:s.name, path, description:s.summary});
    assert.equal(schema.availableChannel?.serviceUrl, SITE.url + "/contact?service=" + s.slug);
    assert(guide.includes(schema.availableChannel.serviceUrl));
  }
  assert.equal(buyerService("/careers"), undefined);
  assert.equal(buyerService("/services/growth/middle-east-market-intelligence"), "b2b-lead-generation");
  assert.equal(buyerService("/hire-a-cad-drafter"), "cad-technical-production");
  assert.equal(buyerService("/work/films/the-bar-edit-cinematic"), "ai-video-production");
  for (const lang of ["ar", "de", "fr"]) {
    const path = "/" + lang + "/services/" + webService;
    assert.equal(pageLocale(path), lang);
    assert.equal(buyerService(path), webService);
  }
  for (const host of ["chatgpt.com","www.perplexity.ai","claude.ai","gemini.google.com","copilot.microsoft.com"]) {
    assert.equal(referralChannel("https://" + host + "/private?q=example", SITE.url), "ai");
  }
  assert.equal(referralChannel("", SITE.url, "chatgpt.com"), "ai");
  assert.equal(referralChannel("https://chatgpt.com.example.org/", SITE.url), "external");
  assert.equal(referralChannel("https://google.co.in/", SITE.url), "search");
  assert.equal(referralChannel("", SITE.url), "direct");
});

test("Every public rate and evidence route matches the offer and sitemap", async () => {
  const text = await GET().text();
  const canonicals = new Set(sitemap().map((s) => s.url));
  for (const f of flows) {
    assert(canonicals.has(SITE.url + flowPath(f.slug)));
    assert(text.includes(SITE.url + flowPath(f.slug)));
  }
  assert.match(text, /Website redesign from USD \$250/);
  assert.match(text, /Website design & development from USD \$500/);
  for (const item of ALL_SERVICES) {
    const path = "/services/" + item.slug;
    assert(text.includes(path));
    const data = serviceSchema({ name: item.name, path, description: item.summary });
    assert.deepEqual(
      (data.offers ?? []).map((p) => p.priceSpecification.minPrice),
      getServicePricing(item.slug).map((t) => t.amount),
    );
    assert(canonicals.has(SITE.url + path));
  }
  assert.equal(webProjects.length, 13);
  assert.equal(studies.length, 7);
  assert(canonicals.has(SITE.url + "/work/websites"));
  for (const project of webProjects) assert(text.includes("/work/websites#" + project.slug));
  for (const s of studies) {
    assert([...canonicals].some((u) => u.endsWith("/" + s.slug)));
    assert(text.includes("/" + s.slug));
  }
});
test("Draft, unverified and incomplete entries stay out of discovery", async () => {
  const slug = "private-fixture-227";
  const rows = [...studies, { ...studies[0], slug, status: "draft" as const }];
  assert(!rows.filter(canPublishStudy).some((r) => r.slug === slug));
  assert(!canPublishStudy({ ...studies[1], verified: false }));
  assert(!canShowConcept({ ...concepts[0], slug, status: "draft" }));
  assert(!canShowConcept({ ...concepts[0], images: [4444, 5555, 7777] }));
  assert(!isPublished({ status: "published", evidence: slug }));
  assert(!isPublished({ status: "draft", evidence: studies[0].slug }));
  assert(!isPublished({ status: "published", evidence: "" }));
  assert(!sitemap().some((d) => d.url.includes(slug)));
  assert(!(await GET().text()).includes(slug));
  assert(!existsSync("public/media/" + slug + ".webp"));
});
test("No draft locale in production. Complete reciprocal alternate sets require reviewed routes", () => {
  const page = "/services/cad-technical-production";
  const valid: Translation = {
    locale: "ar",
    path: "/ar" + page,
    nativeReview: true,
    routed: true,
    text: {
      title: "ع",
      heading: "ع",
      body: "ع",
      description: "ع",
      controls: "ع",
      errors: "ع",
      prices: "ع",
      privacy: "ع",
      media: "ع",
    },
  };
  const build = (entry: Translation) => languageLinks(SITE.url, page, [entry]);
  assert.equal(direction("ar"), "rtl");
  assert.equal(direction("en-GB"), "ltr");
  assert.equal(build({ ...valid, routed: false }), undefined);
  assert.equal(build({ ...valid, nativeReview: false }), undefined);
  assert.equal(build({ ...valid, text: { ...valid.text, errors: " " } }), undefined);
  assert.throws(() => build({ ...valid, path: "/de/x" }));
  const links = build(valid)!;
  assert.equal(links.ar, SITE.url + valid.path);
  assert.equal(links["en-GB"], links["x-default"]);
  assert.equal(links["x-default"], SITE.url + page);
  const listed = sitemap();
  const translated = listed.filter((s) => /uk\/(ar|de|fr)\//.test(s.url));
  assert.equal(translated.length, 12);
  assert.equal(listed.filter((s) => s.alternates).length, 16);
  for (const entry of translated) {
    const set = entry.alternates?.languages;
    assert(set);
    assert.deepEqual(Object.keys(set).sort(), ["ar","de","en-GB","fr","x-default"]);
    for (const href of Object.values(set)) {
      assert.deepEqual(listed.find((item) => item.url === href)?.alternates?.languages, set);
    }
    assert.deepEqual(languageLinks(SITE.url, new URL(entry.url).pathname), set);
  }
  assert.deepEqual(pageMetadata({ path: page, title: "CAD", description: "CAD" }).alternates?.languages, languageLinks(SITE.url,page));
  assert.equal(languageLinks(SITE.url, "/work"), undefined);
});

test("Dispatch requires a reviewed list, permits a local full preview and deduplicates", () => {
  const url = SITE.url + "/contact";
  assert.deepEqual(reviewedTargets([url, url], false), [url]);
  assert.throws(() => reviewedTargets([], false));
  assert.throws(() => reviewedTargets([SITE.url + "/contact?ref=qa"], false));
  assert.throws(() => reviewedTargets([SITE.url + "/ar"], true));
  assert.equal(reviewedTargets([], true).length, sitemap().length);
});
