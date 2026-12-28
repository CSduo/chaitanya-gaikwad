import "@/components/services/GameModelGallery.css";
import { GameModelGallery } from "@/components/services/GameModelGallery";
import { GAME_SERVICE, radio, spacecraft } from "@/lib/game-models";
import { ShopBoard } from "@/components/work/ShopBoard";
import {AutomationShelf} from "@/components/work/AutomationShelf";
import Link from "next/link";
import { PreviewImage } from "@/components/media/PreviewImage";
import { notFound } from "next/navigation";
import { Container, Section, JsonLd } from "@/components/ui/primitives";
import { Quote, Trail } from "@/components/services/Studio";
import { StudyLink } from "@/components/services/Report";
import { ServiceProof } from "@/components/home/ServiceProof";
import { WebsiteGallery, WebViewer } from "@/components/work/WebsiteGallery";
import { HireLinks } from "@/components/services/HireLinks";
import { DesignGallery } from "@/components/work/DesignGallery";
import { WebShowcasesGrid } from "@/components/work/WebShowcasesGrid";
import { RelatedWork } from "@/components/work/cards";
import { caseStudiesForService } from "@/lib/case-studies";
import { offerDetails, type OfferSlug } from "@/lib/offers";
import { ALL_SERVICES, getService } from "@/lib/services";
import { getServicePricing } from "@/lib/pricing";
import { pageMetadata, serviceId, serviceSchema, webPageSchema } from "@/lib/seo";
import { SERVICE_SEO } from "@/lib/seo-copy";
import { specialismsForService } from "@/lib/specialisms";
import { CAD_PROJECTS, CAD_DRAWINGS, allVideos } from "@/lib/portfolio";
import { conceptImage, webPath } from "@/lib/web-work";
import { serviceAnswers } from "./details";
import { CAD_HIRE_PATH } from "@/lib/hire";
import { findStudy } from "@/lib/studies";
import { WebsiteQuote, WebsiteActions } from "@/components/services/WebsiteQuote";
export function generateStaticParams() {
  return ALL_SERVICES.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ slug: OfferSlug }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const seo = SERVICE_SEO[slug];
  return pageMetadata({
    title: seo.metaTitle, description: seo.metaDescription, path: "/services/" + slug,
    image: slug === GAME_SERVICE ? spacecraft.views[0].src : undefined,
  });
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  const d = offerDetails[slug];
  if (!service || !d) notFound();
  const answers = serviceAnswers[slug] ?? d;
  const data = "study" in d;
  if (data && !findStudy(d.study)) notFound();
  const games = slug === GAME_SERVICE;
  const web = slug === "website-design-development",
    cad = slug === "cad-technical-production",
    render = slug === "visualisation-image-production",
    film = slug === "ai-video-production",
    graphic = slug === "graphic-design",
    store = slug === "ecommerce-development";
  const prices = getServicePricing(slug);
  const related = caseStudiesForService(slug);
  const links = specialismsForService(slug);
  const visual = conceptImage(graphic ? 46 : store ? 29 : 5);
  const sheet = CAD_DRAWINGS.find((d) => d.role === "output")!;
  const poster = allVideos()[0];
  const path = "/services/" + slug;
  const cover = web ? "/media/web/anvikshiki-mobile.webp" : cad ? sheet.src : film ? poster.poster : visual.src;
  return (
    <Container width="page" className="studio-page">
      <JsonLd data={webPageSchema({
        name: d.title, description: d.summary, path, mainEntityId: serviceId(path),
      })} />
      <JsonLd data={serviceSchema({ name: d.title, path, description: d.summary })} />
      <Trail
        items={
          data
            ? [
                ["Data & Technology", "/data-technology"],
                [d.title, path],
              ]
            : [
                ["Services", "/services"],
                [d.title, path],
              ]
        }
      />
      {games ? (
        <header className="model-intro">
          <div>
            <p className="label">Creative &amp; Engineering</p>
            <h1>{d.heading}</h1>
            <p className="intro">{d.summary}</p>
          </div>
          <GameModelGallery model={spacecraft} />
          <div>
            <Quote slug={slug} />
            <div className="mt-4 text-sm leading-relaxed text-ink-muted">
              <p>Nullstrike · Two levels of detail, one material per model and 2K textures.</p>
              <p>16,812 triangles up close · 7,406 at a distance</p>
              <a href="#harbour-radio" className="studio-link mt-2">See the radio prop</a>
            </div>
          </div>
        </header>
      ) : (
      <header className={render ? "flex flex-wrap items-end justify-between gap-x-12 gap-y-4" : "studio-split"}>
        <div>
          {!web && <p className="label">{data ? "Data & Technology" : "Creative & Engineering"}</p>}
          <h1>{d.heading}</h1>
          <p className="intro">{d.summary}</p>
          {web ? <WebsiteQuote /> : <Quote slug={slug} />}
          {web && (
            <div className="mt-2 flex flex-wrap gap-x-5">
              <a className="studio-link" href="#builds">Selected work</a>
              <a className="studio-link" href="#pricing">Prices</a>
              <Link className="studio-link" href="/work/websites">Complete portfolio</Link>
            </div>
          )}
        </div>
        {data ? (
          <StudyLink slug={d.study} />
        ) : web ? (
          <div>
            <WebViewer />
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Link className="studio-link" href={webPath("anvikshiki-journal")}>
                Anvikshiki Journal screenshots
              </Link>
              <a
                className="studio-link"
                href="https://anvikshikijournal.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website
              </a>
            </div>
          </div>
        ) : store ? <ShopBoard slug="collection-04"/> : graphic ? <ShopBoard slug="edition-03"/> : render ? null : slug === "b2b-lead-generation" ? (
          <div className="export-scope">
            <small>Redacted archive</small>
            <h2>How we organise a buyer list.</h2>
            <Link href="/work#research" className="studio-link">
              Review the samples
            </Link>
          </div>
        ) : (
          <a
            href={graphic || store ? webPath(service.evidence) : film ? "#films" : "#drawings"}
            className="block"
          >
            <PreviewImage
              src={cover}
              alt={cad ? sheet.alt : film ? poster.title : visual.alt}
              width={cad ? sheet.width : film ? poster.posterWidth : visual.width}
              height={cad ? sheet.height : film ? poster.posterHeight : visual.height}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
              className="w-full"
            />
            <span className="studio-link">
              {cad
                ? "Browse and enlarge the sheets"
                : film
                  ? "Watch the films"
                  : graphic
                    ? "Open Fold / Field · concept"
                    : "View the store design"}
            </span>
          </a>
        )}
      </header>
      )}
      {(slug==="b2b-lead-generation"||slug==="automation-workflow-systems")&&<section className="studio-section" id="workflows"><h2>{slug==="b2b-lead-generation"?"From enquiry to follow-up":"What can you automate?"}</h2><p className="intro">Try a sample. AI can suggest a category or draft a reply. Your team reviews it before anything is sent.</p><AutomationShelf/></section>}
      {web && (
        <section className="studio-section !mt-8 !pt-6">
          <h2>Selected website projects</h2>
          <WebsiteGallery compact featured={false} />
        </section>
      )}
      {render && (
        <figure className="my-9">
          <PreviewImage
            src={visual.src}
            width={visual.width}
            height={visual.height}
            alt={visual.alt}
            loading="eager"
            sizes="(max-width: 1450px) 92vw, 1400px"
            className="w-full"
          />
          <figcaption className="label mt-3">{visual.title}</figcaption>
        </figure>
      )}
      {games && (
        <section className="studio-section studio-split">
          <div>
            <p className="label mb-3">Prop study · 7,176 triangles</p>
            <h2>Harbour Radio</h2>
            <p className="intro">
              The orange tuning dial stands out across a room. Up close, the speaker
              grille and handle cast their own shadows. Switch to the wireframe
              to see how those parts are built.
            </p>
          </div>
          <GameModelGallery model={radio} />
        </section>
      )}
      {(cad || render || film) && (
        <section className="studio-section">
          <h2>{cad ? "Drawing sets" : render ? "Image library" : "Watch the work"}</h2>
          {cad && (
            <div className="filter-list mb-8">
              {CAD_PROJECTS.filter((p) => p.pdfDownload).map((p) => (
                <a key={p.id} href={p.pdfDownload} download>
                  {p.title.split(" — ")[0]} · PDF
                </a>
              ))}
            </div>
          )}
          <ServiceProof slug={slug} />
        </section>
      )}
      {(graphic || store) && (
        <section className="studio-section">
          <div className="shop-gallery">
            <h2>{graphic ? "Prints and catalogue layouts" : "Fragrance and homeware"}</h2>
            {store && <ShopBoard slug="ritual-09"/>}
          </div>
          <div className="store-shots grid gap-4 sm:grid-cols-3">
            {(graphic ? [46, 45, 47] : [29, 30, 33]).map((id, i) => {
              const v = conceptImage(id);
              return (
                <a key={id} href={graphic ? "#editorial-collections" : "#storefront-builds"}>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <PreviewImage
                      src={v.src}
                      alt={v.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 700px) 32vw, 432px"
                    />
                    {graphic && (
                      <span className="absolute bottom-0 block w-full bg-[#102282] p-5 font-serif text-3xl text-white">
                        Fold / Field <small>0{i + 1}</small>
                      </span>
                    )}
                  </div>
                  <span className="studio-link">
                    {(graphic ? ["Cobalt", "Relief", "Ink"] : ["Seating", "Lighting", "Tables"])[i]}
                  </span>
                </a>
              );
            })}
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            Independent XIYÀTO concept ·{" "}
            {graphic
              ? "Digital artwork, type and catalogue layout."
              : "Choose a category and presentation, then add or remove an item. No payment is taken."}
          </p>
          <div id={graphic ? "editorial-collections" : "storefront-builds"} className="mt-10 scroll-mt-20 border-t border-rule pt-8">
            {graphic ? (
              <>
                <h3 className="display mb-5 text-2xl text-ink">Editorial catalogues, books &amp; print collections</h3>
                <DesignGallery columns={3} />
              </>
            ) : (
              <>
                <h3 className="display mb-5 text-2xl text-ink">Ecommerce storefront builds</h3>
                <WebShowcasesGrid category="ecommerce-development" columns={2} />
              </>
            )}
          </div>
          <Link
            className="studio-link"
            href={store ? "/services/graphic-design" : "/services/ecommerce-development"}
          >
            {store ? "Product graphics" : "Storefront design"}
          </Link>
        </section>
      )}
      {prices.length > 0 && (
        <section className="studio-section" id="pricing">
          <h2>{web ? "Redesign or start fresh?" : "Starting prices"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {prices.map((p) => (
              <article key={p.id} className="flex flex-col border border-rule bg-paper p-6 sm:p-8">
                <h3 className="font-medium">{p.name}</h3>
                <p className="display my-4 text-4xl">
                  <span className="font-sans text-sm">From USD </span>${p.amount}{" "}
                  <small className="font-sans text-sm">
                    {p.unit && p.unit !== "project" ? "/ " + p.unit : ""}
                  </small>
                </p>
                <p className="mb-5 text-sm text-ink-muted">{p.note}</p>
                {p.id === "web-build" || p.id === "web-redesign" ? (
                  <div className="mt-auto"><WebsiteActions tier={p.id} /></div>
                ) : <div className="mt-auto flex flex-wrap gap-x-6">
                  <Link className="studio-link" href={"/contact?service=" + slug + "&type=" + p.id}>
                    {p.cta}
                  </Link>
                  <a data-service={slug} className="studio-button wa-prime" href={p.href} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </div>}
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="studio-section" id="scope">
        <h2>What you receive</h2>
        <ol className="grid gap-5 sm:grid-cols-3">
          {d.scope.map((s, i) => (
            <li key={s} className="border-t border-rule pt-4">
              <span className="label block mb-2">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="mt-9">
          {[
            ["What to send", answers.input],
            ["How we check the work", answers.check],
            [prices.length ? "Scope and costs" : "How we quote", answers.limit],
            [d.question, answers.answer],
            ...(web ? [
              ["Can I start with just WhatsApp and a few photos?", "Yes. A repair business, for example, can start with the areas it covers, common repairs and a few job photos. Each service can open a WhatsApp message with the repair already named. You can send your first brief in English, Hindi or Marathi on our India line."],
              ["Do I need an online shop to sell products?", "If you quote by quantity, size or delivery location, a catalogue with an enquiry button may be enough. If customers need to pay online, send the number of products, delivery regions and payment requirements for a separate store quote."],
            ] : []),
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        {web && (
          <div className="filter-list">
            <a href="#pricing">Redesign</a>
            <a href="#pricing">New build</a>
            <Link href="/services/ecommerce-development">Ecommerce</Link>
            {["UI design", "Migration", "Maintenance"].map((t) => (
              <Link key={t} href={"/contact?service=" + slug + "&type=" + encodeURIComponent(t)}>
                {t}
              </Link>
            ))}
          </div>
        )}
        {data && (
          <>
            <p className="intro mt-6">
              Start with a fixed-scope pilot or request recurring support. We quote by volume, source quality,
              review effort and frequency. Send a description only until we agree access, retention and permitted
              tools.
            </p>
            <Link className="studio-link mr-5" href="/work/data-technology">
              More data studies
            </Link>
            <Link className="studio-link" href="/data-technology">
              All data services
            </Link>
          </>
        )}
        {cad && (
          <Link href={CAD_HIRE_PATH} className="studio-link">
            Arrange extra drafting capacity
          </Link>
        )}
        {links.map((l) => (
          <Link className="studio-link mr-4" key={l.path} href={l.path}>
            {l.name}
          </Link>
        ))}
      </section>
      {related.length > 0 && (
        <section className="studio-section">
          <h2>Project notes</h2>
          <RelatedWork studies={related} />
        </section>
      )}
      {service.slug === "visualisation-image-production" ? (
        <Section id="hire">
          <HireLinks />
        </Section>
      ) : null}
      <section className="studio-section">
        <h2>Tell us what you need.</h2>
        <p className="intro">{d.prompt}</p>
        {web ? <WebsiteActions /> : <Quote slug={slug} />}
      </section>
    </Container>
  );
}
