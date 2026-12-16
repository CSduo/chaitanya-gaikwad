import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { PreviewImage } from "@/components/media/PreviewImage";
import { pageMetadata, breadcrumbSchema, collectionPageSchema } from "@/lib/seo";
import { concepts, builtSites, webPath, screenId, screenImage, siteScreen } from "@/lib/web-work";
import { getServicePricing } from "@/lib/pricing";
import { WebShowcasesGrid } from "@/components/work/WebShowcasesGrid";
import { WEB_SHOWCASES } from "@/lib/web-showcases";
import { WHATSAPP } from "@/lib/site";
import "./gallery.css";

const path = "/work/websites";
const title = "Website portfolio";
const description = "Explore 23 website showcases, concepts, ecommerce storefronts and live builds. Redesigns from $250 and new websites from $500.";
export const metadata = pageMetadata({ title, description, path, image: screenImage("collection-04") });
const trail = [{name:"Home",path:"/"},{name:"Work",path:"/work"},{name:"Websites",path}];
const portfolio = [...concepts, ...builtSites];

export default function Websites() {
  return (
    <Container width="page" className="site-book pt-4">
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={collectionPageSchema({
        name: title, description, path,
        items: [
          ...portfolio.map(p => ({name:p.title,path:webPath(p.slug)})),
          ...WEB_SHOWCASES.map(s => ({name:s.title,path:`/work/websites#${s.slug}`})),
        ],
      })} />
      <Breadcrumbs trail={trail} />
      <header>
        <h1>{title}</h1>
        <div className="book-rates">
          {getServicePricing("website-design-development").map(price =>
            <Link key={price.id} href="/services/website-design-development#pricing">
              {price.id === "web-build" ? "New site" : "Redesign"} from {"$"+price.amount}
            </Link>
          )}
        </div>
      </header>
      <div className="book-pages">
        {portfolio.map(p => (
          <article id={p.slug} key={p.slug} className="book-project" tabIndex={-1}>
            {"tabs" in p && [1,2].map(i =>
              <span className={"view-marker marker-"+i} id={screenId(p.slug,i)} key={i} />
            )}
            <div className="book-title">
              <h2>{p.title}</h2>
              {"tabs" in p ? <p>{p.sector} · Studio concept</p> :
                <a href={p.liveUrl ?? "/"} target="_blank" rel="noreferrer" className="studio-link">Visit website</a>}
            </div>
            {"tabs" in p ?
              <div className="screen-set">
                {p.tabs.map((label,i) => (
                  <figure key={label} className={"screen-"+i}>
                    <PreviewImage alt={p.title+" · "+label+". "+p.copy[i]} src={screenImage(p.slug,i)}
                      width={1500} height={988} sizes="(max-width: 700px) 95vw, (max-width: 1620px) 62vw, 990px" />
                    <figcaption><a href={"#"+screenId(p.slug,i)}><span>{label}</span></a></figcaption>
                  </figure>
                ))}
              </div> :
              <div className="site-build">
                <PreviewImage src={siteScreen(p.slug)} width={1500} height={988} sizes="(max-width: 700px) 95vw, 62vw" alt={p.title+" homepage"} />
                <div><p>{p.role}</p>
                  <ul>{p.scope.map(line => <li key={line}>{line}</li>)}</ul>
                </div>
              </div>}
            <div className="book-actions">
              <a href={WHATSAPP.uk.plain+"?text="+encodeURIComponent("Hello XIYÀTO, I like "+p.title+". Could you quote for a similar website?")} target="_blank" rel="noreferrer" className="studio-button wa-prime">Discuss on WhatsApp</a>
              <Link href="/contact?service=website-design-development" className="studio-link">Send a brief</Link>
            </div>
          </article>
        ))}
      </div>
      <h2>Browse designs</h2>
      <nav aria-label="Website projects" className="book-index">
        {portfolio.map(p =>
          <a key={p.slug} href={"#"+p.slug}>
            <PreviewImage alt="" src={"tabs" in p ? screenImage(p.slug) : siteScreen(p.slug)} width={1500} height={988} sizes="(max-width: 700px) 42vw, 255px"/>
            <strong>{p.title}</strong>
            <span>{"tabs" in p ? p.sector : "Live website"}</span>
          </a>
        )}
        {WEB_SHOWCASES.map(s =>
          <a key={s.slug} href={"#"+s.slug}>
            <PreviewImage alt="" src={s.cover.src} width={s.cover.width} height={s.cover.height} className="object-cover object-top" sizes="(max-width: 700px) 42vw, 255px"/>
            <strong>{s.title}</strong>
            <span>{s.sector} · {s.screens.length} screens</span>
          </a>
        )}
      </nav>
      <section className="studio-section mt-14 border-t border-rule pt-10" aria-labelledby="website-case-presentations">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="label">Complete UI/UX &amp; storefront presentations</p>
            <h2 id="website-case-presentations" className="mt-2">Websites, SaaS platforms &amp; online stores</h2>
          </div>
          <Link className="studio-link" href="/contact?service=website-design-development">Brief a website project</Link>
        </div>
        <WebShowcasesGrid columns={2} />
      </section>
      <div className="book-offers">
        <Link className="studio-link" href="/services/website-design-development">Website design &amp; development</Link>
        <Link className="studio-link" href="/services/ecommerce-development">Ecommerce &amp; store management</Link>
        <Link className="studio-link" href="/services">All services</Link>
      </div>
    </Container>
  );
}
