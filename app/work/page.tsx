import { ResearchViewer } from "@/components/work/ResearchViewer";
import { ShopBoard } from "@/components/work/ShopBoard";
import { ALL_SERVICES } from "@/lib/services";
import { Rail } from "@/components/work/Rail";
import { AutomationShelf } from "@/components/work/AutomationShelf";
import { getServiceWhatsAppHref } from "@/lib/site";
import { SectionNav } from "@/components/work/SectionNav";
import { RoomLibrary, ArtLibrary } from "@/components/work/Collections";
import { getServicePricing } from "@/lib/pricing";
import { studies as reports } from "@/lib/studies";
import Image from "next/image";
import { PreviewImage } from "@/components/media/PreviewImage";
import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { GalleryPlate } from "@/components/work/WorkIndex";
import { builtSites, concepts, webPath, siteScreen, type Prototype } from "@/lib/web-work";
import { WEB_SHOWCASES } from "@/lib/web-showcases";
import { DesignGallery } from "@/components/work/DesignGallery";
import { StudyLink } from "@/components/services/Report";
import { hubCaseStudies } from "@/lib/case-studies";
import { allVideos, allWorkbooks, CAD_DRAWINGS, CAD_PROJECTS } from "@/lib/portfolio";
import { FilmPlayer, filmMeta } from "@/components/work/FilmPlayer";
import {
  pageMetadata,
  breadcrumbSchema,
  collectionPageSchema,
} from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
import "@/components/work/WorkIndex.css";

export const metadata = pageMetadata({
  title: ROUTE_SEO.work.metaTitle,
  description: ROUTE_SEO.work.metaDescription,
  path: "/work",
});
const trail = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
];
const sections = [
  ["visualisation", "Interiors"],
  ["websites", "Websites"],
  ["film", "Film"],
  ["cad", "CAD"],
  ["design", "Graphics & shops"],
  ["data", "Data"],
  ["automation", "Automation"],
  ["research", "Research"],
];
function Heading({
  title,
  action,
  url,
}: {
  title: string;
  action: string;
  url: string;
}) {
  return (
    <div className="chapter-head">
      <h2>{title}</h2>
      <Link className="studio-link" href={url}>
        {action}
      </Link>
    </div>
  );
}
function Sample({ project }: { project: Prototype }) {
  return (
    <a href={webPath(project.slug)} className="sample-card">
      <span className="sample-photo">
        <PreviewImage
          src={"/media/web/lookbook-v2/" + project.slug + ".jpg"}
          alt={project.title + " website preview"}
          fill
          sizes="(max-width: 700px) 70vw, (max-width: 1024px) 47vw, (max-width: 1480px) 31vw, 472px"
          className="object-contain"
        />
      </span>
      <span className="web-extras">
        {[1, 2].map((i) => (
          <PreviewImage
            key={i}
            src={"/media/web/lookbook-v2/" + project.slug + "-" + i + ".jpg"}
            width={1500}
            height={988}
            alt={project.tabs[i] + " page"}
            sizes="(max-width: 700px) 35vw, (max-width: 1024px) 24vw, 232px"
          />
        ))}
      </span>
      <span className="sample-line">
        <b>{project.title}</b>
        <small>Studio concept</small>
      </span>
      <span className="open-label">View concept</span>
    </a>
  );
}
function WebsiteExamples() {
  const prices = getServicePricing("website-design-development");
  return (
    <>
      <div className="sample-actions web-prices">
        {prices.map((p) => (
          <a key={p.id} href={p.href} rel="noreferrer" target="_blank">
            {p.id === "web-build" ? "New site" : "Redesign"} from{" "}
            {"$" + p.amount}
          </a>
        ))}
      </div>
      <Rail title="Website examples" className="shelves web-samples">
        {builtSites
          .map((s) => (
            <article key={s.slug}>
              <a href={webPath(s.slug)} className="sample-card">
                <span className="sample-photo">
                  <PreviewImage
                    src={siteScreen(s.slug)}
                    alt={s.title + " website"}
                    fill
                    sizes="(max-width: 700px) 70vw, (max-width: 1024px) 47vw, (max-width: 1480px) 31vw, 472px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="web-extras real-build">
                  {s.slug === "export-brand-website" ? (
                    <span className="export-detail">Product catalogue &amp; trade enquiries</span>
                  ) : (s.slug === "anvikshiki-journal"
                    ? ["anvikshiki-desktop.webp", "anvikshiki-mobile.webp"]
                    : ["studio-v1-desktop.jpg", "studio-v1-mobile.jpg"]
                  ).map((src, i) => (
                    <PreviewImage key={src} src={"/media/web/" + src}
                      alt={s.title + (i ? " mobile" : " desktop")} width={544} height={350}
                      sizes="(max-width: 700px) 35vw, (max-width: 1024px) 24vw, 232px" />
                  ))}
                </span>
                <span className="sample-line">
                  <b>{s.title}</b>
                </span>
                <span className="open-label">View website</span>
              </a>
              {s.liveUrl && (
                <a
                  href={s.liveUrl}
                  target="_blank"
                  className="visit-link"
                  rel="noreferrer"
                >
                  Visit website
                </a>
              )}
            </article>
          ))}
        {concepts.map((c) => (
          <Sample project={c} key={c.slug} />
        ))}
        {WEB_SHOWCASES.map((s) => (
          <a key={s.slug} href={`/work/websites#${s.slug}`} className="sample-card">
            <span className="sample-photo">
              <PreviewImage
                src={s.cover.src}
                alt={s.cover.alt}
                fill
                sizes="(max-width: 700px) 70vw, (max-width: 1024px) 47vw, (max-width: 1480px) 31vw, 472px"
                className="object-cover object-top"
              />
            </span>
            <span className="web-extras">
              {s.screens.slice(1, 3).map((scr) => (
                <PreviewImage
                  key={scr.src}
                  src={scr.src}
                  width={scr.width}
                  height={scr.height}
                  alt={scr.alt}
                  className="object-cover object-top"
                  sizes="(max-width: 700px) 35vw, (max-width: 1024px) 24vw, 232px"
                />
              ))}
            </span>
            <span className="sample-line">
              <b>{s.title}</b>
              <small>{s.sector} · {s.screens.length} screens</small>
            </span>
            <span className="open-label">View presentation</span>
          </a>
        ))}
      </Rail>
      <div className="sample-actions">
        <Link
          className="studio-link"
          href="/work/websites"
        >
          All websites
        </Link>
        <Link
          className="studio-link"
          href="/contact?service=website-design-development"
        >
          Send your brief
        </Link>
      </div>
    </>
  );
}
export default function WorkPage() {
  const videos = allVideos();
  const sheets = CAD_PROJECTS.map((p) =>
    CAD_DRAWINGS.find((d) => d.project === p.id && d.role === "output"),
  ).filter((d) => d !== undefined);
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd
        data={collectionPageSchema({
          name: ROUTE_SEO.work.metaTitle,
          description: ROUTE_SEO.work.metaDescription,
          path: "/work",
          items: hubCaseStudies().map((s) => ({
            name: s.projectName,
            path: "/work/" + s.slug,
          })),
        })}
      />
      <Container width="page" className="work-index pt-4">
        <Breadcrumbs trail={trail} />
        <header className="mast">
          <h1>Selected work</h1>
        </header>
        <SectionNav items={sections} />
        <section id="visualisation" data-service="visualisation-image-production" className="opening">
          <Heading
            title="Interiors"
            url="/work/interior-visualisation-studies"
            action="$10 per image"
          />
          <RoomLibrary />
        </section>
        <section id="websites" data-service="website-design-development" className="chapter">
          <Heading
            title="Websites"
            url="/services/website-design-development#pricing"
            action="Website pricing"
          />
          <WebsiteExamples />
        </section>
        <section id="film" data-service="ai-video-production" className="chapter">
          <Heading
            title="Films"
            url="/services/ai-video-production#films"
            action="Film production"
          />
          <Rail title="Films" className="film-strip">
            {videos.map((v) => (
              <FilmPlayer
                film={v}
                key={v.slug}
                description=""
                meta={filmMeta(v)}
                headingLevel="h3"
              />
            ))}
          </Rail>
        </section>
        <section id="cad" data-service="cad-technical-production" className="chapter">
          <Heading
            title="Drawing sets"
            url="/services/cad-technical-production#drawings"
            action="See all sheets"
          />
          <div className="pair">
            <GalleryPlate
              items={sheets}
              technical
              heading="Plan to detail"
              description="Tap a sheet to inspect the drawing."
              href="/work/bahrain-luxury-interior-cad-package"
              action="Bahrain case study"
            />
            <div className="paper-links">
              {CAD_PROJECTS.map((p) => (
                <Link
                  key={p.id}
                  href={
                    p.pdfDownload ||
                    "/services/cad-technical-production#drawings"
                  }
                >
                  <span>{p.title}</span>
                  <span className="label">
                    {p.pdfDownload ? "PDF" : "View"}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section id="design" data-service="graphic-design" className="chapter">
          <Heading
            title="Graphics & shops"
            url="/services/graphic-design"
            action="Graphic design"
          />
          <ArtLibrary />
          <Rail title="Graphics and shops" className="shop-boards">
            {["collection-04", "ritual-09", "edition-03"].map((slug) => (
              <ShopBoard key={slug} slug={slug} />
            ))}
          </Rail>
          <Link
            className="studio-link mt-3"
            href="/services/ecommerce-development"
          >
            Explore ecommerce
          </Link>
          <div className="mt-10 border-t border-rule pt-8">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="display text-2xl text-ink">Editorial catalogues &amp; print collections</h3>
              <Link className="studio-link text-xs" href="/services/graphic-design">Graphic design portfolio</Link>
            </div>
            <DesignGallery columns={3} />
          </div>
        </section>
        <section id="data" data-service="data-analytics" className="chapter">
          <Heading
            title="Data studies"
            url="/work/data-technology"
            action="All seven studies"
          />
          <p className="text-sm mb-2">
            One dataset check and a findings report from $50.
          </p>
          <Rail title="Data studies" className="data-picks">
            {reports.map((s) => (
              <StudyLink key={s.slug} slug={s.slug} />
            ))}
          </Rail>
        </section>
        <section id="automation" data-service="automation-workflow-systems" className="chapter">
          <Heading
            title="Automation"
            url="/services/automation-workflow-systems"
            action="Plan a workflow"
          />
          <AutomationShelf />
        </section>
        <section id="research" data-service="b2b-lead-generation" className="chapter">
          <Heading
            title="Research workbooks"
            url="/services/b2b-lead-generation"
            action="Buyer research"
          />
          <Rail title="Research workbooks" className="research-list">
            {allWorkbooks().map((w) => (
              <a key={w.slug} href={"#sample-" + w.slug}>
                <Image
                  src={"/media/research/" + w.slug + ".svg"}
                  width={920}
                  height={512}
                  alt={
                    "Preview of the " +
                    w.region +
                    " research workbook structure"
                  }
                  unoptimized
                />
                <h3>{w.title}</h3>
                <p>
                  {w.region} · {w.sheetCount}{" "}
                  {w.sheetCount === 1 ? "sheet" : "sheets"}
                </p>
              </a>
            ))}
          </Rail>
          {allWorkbooks().map(w => (
            <section key={w.slug} id={"sample-" + w.slug} className="research-preview" tabIndex={-1}>
              <a className="studio-link" href="#research">Close sample</a>
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <p className="text-sm">Redacted archive. Company details and buying activity may have changed.</p>
              <ResearchViewer id={"sample-" + w.slug} title={w.title} dataUrl={w.dataUrl} downloadUrl={w.downloadUrl} />
              <noscript><a className="studio-link" href={w.downloadUrl}>Download redacted sample</a></noscript>
              <Link className="studio-link mt-4" href="/services/b2b-lead-generation">Request a current buyer list</Link>
            </section>
          ))}
        </section>
        <section className="chapter">
          <Heading
            title="Start a project"
            action="Send a brief"
            url="/contact"
          />
          <nav aria-label="Browse all services" className="work-services">
            {ALL_SERVICES.map((service) => (
              <Link key={service.slug} href={"/services/" + service.slug}>
                {service.name}
              </Link>
            ))}
          </nav>
          <a
            className="studio-button wa-prime"
            href={getServiceWhatsAppHref()}
            rel="noreferrer"
            target="_blank"
          >
            Discuss it on WhatsApp
          </a>
        </section>
      </Container>
    </>
  );
}
