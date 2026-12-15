import {Rail} from "@/components/work/Rail";
import {AutomationShelf} from "@/components/work/AutomationShelf";
import {getServiceWhatsAppHref} from "@/lib/site";
import { HIRE_PATH } from "@/lib/hire";
import Image from "next/image";
import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { ReadingCard } from "@/components/work/ReadingCard";
import { GalleryPlate } from "@/components/work/WorkIndex";
import { WebsiteGallery } from "@/components/work/WebsiteGallery";
import { conceptImage, webPath } from "@/lib/web-work";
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
const renderingSupport = { href: HIRE_PATH, label: "Book studio capacity" };
const sections = [
  ["visualisation", "Interiors"],
  ["websites", "Websites"],
  ["film", "Film"],
  ["cad", "CAD"],
  ["design", "Graphics & shops"],
  ["data", "Data & technology"],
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
      <Link href={url} className="studio-link">
        {action}
      </Link>
    </div>
  );
}
function OwnCard({
  slug,
  title,
  n,
}: {
  slug: string;
  title: string;
  n: number;
}) {
  const v = conceptImage(n);
  const service =
    slug === "edition-03" ? "graphic-design" : slug === "specification-05" ? "website-design-development" : "ecommerce-development";
  return (
    <article className="own-card">
      <Link href={webPath(slug)}>
        <span>
          <Image
            src={v.src}
            alt={v.alt}
            fill
            unoptimized
            className="object-cover"
          />
        </span>
        <h3>{title}</h3>
      </Link>
      <p className="byline">XIYÀTO · Interactive concept</p>
      <Link
        className="studio-link"
        href={"/contact?service=" + service + "&project=" + slug}
      >
        Discuss a similar project
      </Link>
    </article>
  );
}
export default function WorkPage() {
  const studies = hubCaseStudies();
  const videos = allVideos();
  const sheets = CAD_PROJECTS.map((project) =>
    CAD_DRAWINGS.find((d) => d.project === project.id && d.role === "output"),
  ).filter((d) => d !== undefined);
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd
        data={collectionPageSchema({
          name: ROUTE_SEO.work.metaTitle,
          description: ROUTE_SEO.work.metaDescription,
          path: "/work",
          items: studies.map((s) => ({
            name: s.projectName,
            path: "/work/" + s.slug,
          })),
        })}
      />
      <Container width="page" className="work-index pt-6">
        <Breadcrumbs trail={trail} />
        <header className="mast">
          <h1>Selected work</h1>
          <p>
            Studio projects and independent work we admire.
          </p>
        </header>
        <nav className="jump" aria-label="Portfolio sections">
          {sections.map(([id, title]) => (
            <a key={id} href={"#" + id}>
              {title}
            </a>
          ))}
        </nav>
        <section id="visualisation" className="opening">
          <GalleryPlate
            items={[16, 13, 25, 20].map(conceptImage)}
            heading="Rooms in changing light"
            description="A brushed steel island catches the daylight. Switch rooms to compare how timber, coloured walls and glass change the mood."
            href="/work/interior-visualisation-studies"
            action="Read the interior study"
            first
          />
          <Rail title="Interior studies" className="room-strip">
            <GalleryPlate
              items={[15, 17, 22, 27].map(conceptImage)}
              heading="A coastal stay"
              description="Four hospitality studies, from an early morning bedroom to a roof terrace at dusk."
              href="/services/visualisation-image-production#gallery"
              action="Open the render library"
            />
            <ReadingCard id="c12" />
          </Rail>
          <div className="quote-row">
            <Link
              className="studio-button"
              href="/contact?service=visualisation-image-production"
            >
              Request a render quote
            </Link>
            <Link
              className="studio-link"
              href="/services/visualisation/interior-rendering"
            >
              Interior rendering
            </Link>
            <Link className="studio-link" href={renderingSupport.href}>{renderingSupport.label}</Link>
          </div>
        </section>
        <section id="websites" className="chapter">
          <Heading
            title="Websites"
            url="/services/website-design-development#pricing"
            action="Compare redesign and build prices"
          />
          <WebsiteGallery compact />
          <Rail title="Website designers" className="web-strip">
            <ReadingCard id="c0" />
            <ReadingCard id="c1" />
            <ReadingCard id="c2" />
            <ReadingCard id="c15" />
          </Rail>
          <div className="quote-row">
            <Link
              className="studio-button"
              href="/services/website-design-development#concepts"
            >
              Try ten interactive concepts
            </Link>
            <Link
              className="studio-link"
              href="/contact?service=website-design-development"
            >
              Request a website quote
            </Link>
          </div>
        </section>
        <section id="film" className="chapter">
          <Heading
            title="In motion"
            url="/services/ai-video-production"
            action="Plan a film"
          />
          <Rail title="Films" className="film-strip">
            {videos.slice(0, 2).map((v) => (
              <FilmPlayer film={v}
                key={v.slug}
                meta={filmMeta(v)}
                headingLevel="h3"
              />
            ))}
            <ReadingCard id="c8" />
            {videos.slice(2).map((v) => (
              <FilmPlayer film={v}
                key={v.slug}
                meta={filmMeta(v)}
                headingLevel="h3"
              />
            ))}
            <div className="paper-links">
              <Link href="/work/sultanah-moon-chair-cinematic-campaign">
                Behind the Moon Chair film
              </Link>
              <Link href="/services/ai-video-production#films">
                All seven films
              </Link>
            </div>
          </Rail>
        </section>
        <section id="cad" className="chapter">
          <Heading
            title="Drawing sets"
            url="/services/cad-technical-production#drawings"
            action="Inspect all drawing sets"
          />
          <div className="pair">
            <GalleryPlate
              items={sheets}
              technical
              heading="From plan to detail"
              description="Select a sheet, then enlarge it to check the dimensions, annotations and material notes."
              href="/work/bahrain-luxury-interior-cad-package"
              action="Read the Bahrain case study"
            />
            <div>
              <div className="paper-links">
                {CAD_PROJECTS.map((p, i) => (
                  <Link
                    href={
                      p.pdfDownload ||
                      "/services/cad-technical-production#drawings"
                    }
                    key={p.id}
                  >
                    <span>
                      {String(i + 1).padStart(2, "0")}　{p.title}
                    </span>
                    <span className="label">
                      {p.pdfDownload ? "PDF" : "View"}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/contact?service=cad-technical-production"
                className="studio-button mt-6"
              >
                Request a CAD quote
              </Link>
            </div>
          </div>
        </section>
        <section id="design" className="chapter">
          <Heading
            title="Graphics & shops"
            url="/services/graphic-design"
            action="Explore graphic design"
          />
          <Rail title="Graphics and shops">
            <OwnCard n={46} title="Fold / Field" slug="edition-03" />
            <ReadingCard id="c14" />
            <OwnCard n={29} title="Object Nº 04" slug="collection-04" />
            <ReadingCard id="c3" />
            <OwnCard n={34} title="Ritual / 09" slug="ritual-09" />
            <ReadingCard id="c9" />
            <ReadingCard id="c6" />
            <ReadingCard id="c10" />
            <OwnCard n={37} title="Series 05" slug="specification-05" />
          </Rail>
          <Link
            className="studio-link mt-5"
            href="/services/ecommerce-development"
          >
            Explore ecommerce development
          </Link>
        </section>
        <section id="data" className="chapter">
          <Heading
            title="Data & technology"
            url="/work/data-technology"
            action="Filter all seven studies"
          />
          <p className="folio-intro">
            Reconcile a payment, check an inventory migration or trace a late
            order. Each studio study gives the source, calculation and
            exceptions.
          </p>
          <Rail title="Data studies" className="data-picks">
            {[
              "order-flow",
              "invoice-matching",
              "stock-migration",
              "retail-quality",
            ].map((slug) => (
              <StudyLink slug={slug} key={slug} />
            ))}
            {["monthly-report","steel-faults","form-regression"].map(slug=><StudyLink slug={slug} key={slug} />)}
            <ReadingCard id="c11" />
          </Rail>
        </section>
        <section id="automation" className="chapter">
<Heading title="Automation" url="/services/automation-workflow-systems" action="Discuss a workflow"/>
<AutomationShelf/>
</section>
<section id="research" className="chapter">
          <Heading
            title="Research workbooks"
            url="/services/b2b-lead-generation"
            action="Request buyer research"
          />
          <p className="folio-intro">
            Redacted samples show the columns and the handover format.
          </p>
          <Rail title="Research workbooks" className="research-list">
            {allWorkbooks().map((w) => (
              <Link key={w.slug} href={"/work/research/" + w.slug}>
                <Image src={"/media/research/"+w.slug+".svg"} width={920} height={512} alt={"Preview of the "+w.region+" research workbook structure"} unoptimized />
                <h3>{w.title}</h3>
                <p>{w.region} · {w.sheetCount} {w.sheetCount===1?"sheet":"sheets"}</p>
              </Link>
            ))}
          </Rail>
        </section>
        <section className="chapter">
          <Heading
            title="Have a project in mind?"
            action="Send a project brief"
            url="/contact"
          />
          <a className="studio-button wa-prime" href={getServiceWhatsAppHref()} rel="noreferrer" target="_blank">Discuss it on WhatsApp</a>
        </section>
      </Container>
    </>
  );
}
