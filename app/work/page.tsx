import { ShopBoard, ShopCredits } from "@/components/work/ShopBoard";
import { guestFilms, GuestFilm } from "@/components/work/GuestFilms";
import { Rail } from "@/components/work/Rail";
import { AutomationShelf } from "@/components/work/AutomationShelf";
import { getServiceWhatsAppHref } from "@/lib/site";
import { SectionNav } from "@/components/work/SectionNav";
import { RoomLibrary, ArtLibrary } from "@/components/work/Collections";
import { getServicePricing } from "@/lib/pricing";
import { studies as reports } from "@/lib/studies";
import {
  creditIds,
  reading,
  creatorPath,
  type CitationId,
} from "@/lib/design-index";
import Image from "next/image";
import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { ReadingCard, projectImages } from "@/components/work/ReadingCard";
import { GalleryPlate } from "@/components/work/WorkIndex";
import { builtSites, concepts, webPath, type Prototype } from "@/lib/web-work";
import { StudyLink } from "@/components/services/Report";
import { hubCaseStudies } from "@/lib/case-studies";
import {
  allVideos,
  allWorkbooks,
  CAD_DRAWINGS,
  CAD_PROJECTS,
} from "@/lib/portfolio";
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
const webCredits: CitationId[] = ["c0", "c1", "c2", "c15", "c3", "c9", "c11"];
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
    <Link href={webPath(project.slug)} className="sample-card">
      <span className="sample-photo">
        <Image
          src={"/media/web/" + project.slug + ".jpg"}
          alt={project.title + " website preview"}
          fill
          unoptimized
          className="object-contain"
        />
      </span>
      <span className="web-extras">
        {[1, 2].map((i) => (
          <Image
            key={i}
            src={"/media/web/" + project.slug + "-" + i + ".jpg"}
            width={544}
            height={350}
            alt={project.tabs[i] + " page"}
            unoptimized
          />
        ))}
      </span>
      <span className="sample-line">
        <b>{project.title}</b>
        <small>Studio concept</small>
      </span>
      <span className="open-label">Try the website</span>
    </Link>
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
        {webCredits
          .filter((id) => projectImages(id).length > 0)
          .map((id) => (
            <ReadingCard id={id} key={id} />
          ))}
        {builtSites
          .filter((s) => s.slug !== "export-brand-website")
          .map((s) => (
            <article key={s.slug}>
              <Link href={webPath(s.slug)} className="sample-card">
                <span className="sample-photo">
                  <Image
                    src={
                      s.slug === "anvikshiki-journal"
                        ? "/media/web/anvikshiki-mobile.webp"
                        : "/media/web/studio-v1-desktop.jpg"
                    }
                    alt={s.title + " website"}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </span>
                <span className="web-extras real-build">
                  {(s.slug === "anvikshiki-journal"
                    ? ["anvikshiki-desktop.webp", "anvikshiki-mobile.webp"]
                    : ["studio-v1-desktop.jpg", "studio-v1-mobile.jpg"]
                  ).map((src, i) => (
                    <Image
                      key={src}
                      src={"/media/web/" + src}
                      alt={s.title + (i ? " mobile" : " desktop")}
                      width={544}
                      height={350}
                      unoptimized
                    />
                  ))}
                </span>
                <span className="sample-line">
                  <b>{s.title}</b>
                </span>
                <span className="open-label">See the build</span>
              </Link>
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
      </Rail>
      <div className="sample-actions">
        <Link
          className="studio-link"
          href="/work/websites/export-brand-website"
        >
          Export website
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
        <section id="visualisation" className="opening">
          <Heading
            title="Interiors"
            url="/work/interior-visualisation-studies"
            action="$10 per image"
          />
          <RoomLibrary />
          {projectImages("c12").length > 0 && (
            <div className="max-w-sm">
              <ReadingCard id="c12" />
            </div>
          )}
        </section>
        <section id="websites" className="chapter">
          <Heading
            title="Websites"
            url="/services/website-design-development#pricing"
            action="Website pricing"
          />
          <WebsiteExamples />
        </section>
        <section id="film" className="chapter">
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
            {guestFilms.map((item) => (
              <GuestFilm key={item.clip.src} item={item} />
            ))}
          </Rail>
        </section>
        <section id="cad" className="chapter">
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
        <section id="design" className="chapter">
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
          <ShopCredits />
          {projectImages("c14").length > 0 && (
            <div className="max-w-sm">
              <ReadingCard id="c14" />
            </div>
          )}
          <Link
            className="studio-link mt-3"
            href="/services/ecommerce-development"
          >
            Explore ecommerce
          </Link>
        </section>
        <section id="data" className="chapter">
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
        <section id="automation" className="chapter">
          <Heading
            title="Automation"
            url="/services/automation-workflow-systems"
            action="Plan a workflow"
          />
          <AutomationShelf />
        </section>
        <section id="research" className="chapter">
          <Heading
            title="Research workbooks"
            url="/services/b2b-lead-generation"
            action="Buyer research"
          />
          <Rail title="Research workbooks" className="research-list">
            {allWorkbooks().map((w) => (
              <Link key={w.slug} href={"/work/research/" + w.slug}>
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
              </Link>
            ))}
          </Rail>
        </section>
        <details className="references">
          <summary>Independent designers &amp; project credits</summary>
          {creditIds.map((id) => (
            <Link href={creatorPath(id)} key={id}>
              {reading[id].name} · {reading[id].author}
            </Link>
          ))}
        </details>
        <section className="chapter">
          <Heading
            title="Start a project"
            action="Send a brief"
            url="/contact"
          />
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
