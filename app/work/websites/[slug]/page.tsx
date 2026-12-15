import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, JsonLd } from "@/components/ui/primitives";
import { Quote, Trail } from "@/components/services/Studio";
import { Report } from "@/components/services/Report";
import { WebViewer } from "@/components/work/WebsiteGallery";
import { PrototypeView } from "@/components/work/Prototypes";
import { conceptImage, webProjects, webPath, webBriefs } from "@/lib/web-work";
import { pageMetadata, caseStudySchema } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return webProjects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => webProjects.find((p) => p.slug === slug);
export async function generateMetadata({ params }: Props) {
  const p = find((await params).slug);
  return p
    ? pageMetadata({
        title:
          (p.slug === "xiyato-studio-site"
            ? "Studio website design and build"
            : p.title) + ("tabs" in p ? " website concept" : ""),
        description:
          "tabs" in p
            ? p.intro +
              " Explore an original " +
              p.sector.toLowerCase() +
              " website prototype by XIYÀTO."
            : p.title +
              " · " +
              p.role +
              ". See the project scope and handover.",
        path: webPath(p.slug),
      })
    : {};
}
export default async function WebCase({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  const demo = "tabs" in p;
  return (
    <Container width="page" className="studio-page">
      <Trail
        items={[
          ["Work", "/work"],
          [p.title, webPath(p.slug)],
        ]}
      />
      <JsonLd
        data={caseStudySchema({
          name: p.title,
          path: webPath(p.slug),
          description: demo
            ? "Independent interactive concept · " + p.sector
            : p.description,
        })}
      />
      <p className="label">
        {demo
          ? "Original studio concept · " + p.sector
          : p.role + " · " + p.year}
      </p>
      <h1>{p.title}</h1>
      {demo ? (
        <>
          <p className="mb-6 text-sm text-ink-muted">
            Interactive prototype by XIYÀTO. Use the controls below. No
            messages, bookings or payments leave this page.
          </p>
          <PrototypeView
            project={p}
            charts={
              p.images.length
                ? undefined
                : ["order-flow", "stock-migration", "monthly-report"].map(
                    (slug) => <Report key={slug} slug={slug} />,
                  )
            }
          />
          <div className="study-notes">
            <section>
              <h2>Design brief</h2>
              <p>{webBriefs[p.slug][0]}</p>
            </section>
            <section>
              <h2>What to try</h2>
              <p>{webBriefs[p.slug][1]}</p>
            </section>
          </div>
        </>
      ) : (
        <div className="web-lead mt-8">
          {p.slug === "export-brand-website" ? (
            <div>
              <Image
                src={conceptImage(38).src}
                width={1536}
                height={1024}
                alt="Studio illustration of a material collection"
                unoptimized
              />
              <small>Studio illustration</small>
              <div className="export-scope">
                <small>Export website · Studio archive</small>
                <h2>From product range to trade enquiry.</h2>
                <p>
                  Structure, responsive front end and handover for an
                  international exporter. The live site may have changed since
                  handover.
                </p>
              </div>
            </div>
          ) : (
            <WebViewer site={p.slug} />
          )}
          <div>
            <p>{p.description}</p>
            <ul className="my-6 list-disc pl-5">
              {p.scope.map((s) => (
                <li className="py-1" key={s}>
                  {s}
                </li>
              ))}
            </ul>
            {p.liveUrl && (
              <a
                className="studio-link"
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website ↗
              </a>
            )}
          </div>
        </div>
      )}
      <section className="studio-section">
        <h2>Thinking about a similar project?</h2>
        <Quote
          slug={
            ["collection-04", "ritual-09"].includes(p.slug)
              ? "ecommerce-development"
              : p.slug === "edition-03"
                ? "graphic-design"
                : "website-design-development"
          }
          project={p.slug}
        />
        <Link
          className="studio-link mt-4"
          href="/services/website-design-development#builds"
        >
          ← Website portfolio
        </Link>
      </section>
    </Container>
  );
}
