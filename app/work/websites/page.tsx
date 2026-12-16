import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { pageMetadata, breadcrumbSchema, collectionPageSchema } from "@/lib/seo";
import { builtSites, webPath } from "@/lib/web-work";
import { getServicePricing } from "@/lib/pricing";
import { LiveBuildsSection } from "@/components/work/LiveBuildsSection";
import { WebShowcasesGrid } from "@/components/work/WebShowcasesGrid";
import { WEB_SHOWCASES } from "@/lib/web-showcases";
import "./gallery.css";

const path = "/work/websites";
const title = "Website portfolio";
const description =
  "Custom website design, UI/UX systems, ecommerce stores and full-stack builds for Middle Eastern and European clients. Redesigns from $250.";
export const metadata = pageMetadata({
  title,
  description,
  path,
  image: "/media/web/anvikshiki-home.webp",
});
const trail = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Websites", path },
];

export default function Websites() {
  return (
    <Container width="page" className="site-book pt-4">
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd
        data={collectionPageSchema({
          name: title,
          description,
          path,
          items: [
            ...builtSites.map((p) => ({ name: p.title, path: webPath(p.slug) })),
            ...WEB_SHOWCASES.map((s) => ({
              name: s.title,
              path: `/work/websites#${s.slug}`,
            })),
          ],
        })}
      />
      <Breadcrumbs trail={trail} />
      <header>
        <div>
          <h1>{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
            We design and build fast, conversion-focused websites, editorial
            platforms, SaaS interfaces, and ecommerce storefronts for international
            businesses, working extensively with clients across the Middle East
            and Europe.
          </p>
        </div>
        <div className="book-rates">
          {getServicePricing("website-design-development").map((price) => (
            <Link key={price.id} href="/services/website-design-development#pricing">
              {price.id === "web-build" ? "New site" : "Redesign"} from{" "}
              {"$" + price.amount}
            </Link>
          ))}
        </div>
      </header>

      <section className="mt-8" aria-labelledby="live-website-builds">
        <h2 id="live-website-builds" className="sr-only">
          Featured live website builds
        </h2>
        <LiveBuildsSection />
      </section>

      <section
        className="studio-section mt-12 border-t border-rule pt-10"
        aria-labelledby="website-case-presentations"
      >
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="label">Complete UI/UX &amp; storefront presentations</p>
            <h2 id="website-case-presentations" className="mt-2">
              Websites, SaaS platforms &amp; online stores
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Select any project card below to inspect every desktop, tablet, and
              mobile screen in full resolution.
            </p>
          </div>
          <Link
            className="studio-link"
            href="/contact?service=website-design-development"
          >
            Brief a website project
          </Link>
        </div>
        <WebShowcasesGrid columns={2} />
      </section>

      <div className="book-offers mt-10">
        <Link className="studio-link" href="/services/website-design-development">
          Website design &amp; development
        </Link>
        <Link className="studio-link" href="/services/ecommerce-development">
          Ecommerce &amp; store management
        </Link>
        <Link className="studio-link" href="/services">
          All services
        </Link>
      </div>
    </Container>
  );
}
