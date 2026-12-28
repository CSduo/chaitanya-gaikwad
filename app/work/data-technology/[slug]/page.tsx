import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, JsonLd } from "@/components/ui/primitives";
import { Trail, Quote } from "@/components/services/Studio";
import { Report } from "@/components/services/Report";
import { studies, findStudy, studyUrl } from "@/lib/studies";
import { pageMetadata, absoluteUrl, organizationRef, webPageSchema } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
export const dynamicParams = false;
export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const s = findStudy((await params).slug);
  return s
    ? pageMetadata({
        title: s.title,
        description: s.question + " " + s.type + " by XIYÀTO.",
        path: studyUrl(s.slug),
      })
    : {};
}
export default async function Study({ params }: Props) {
  const s = findStudy((await params).slug);
  if (!s) notFound();
  const path = studyUrl(s.slug);
  const id = absoluteUrl(path) + "#study";
  const related = SERVICES.filter(
    (d) => d.evidence === s.slug || (s.slug === "steel-faults" && d.slug === "data-processing"),
  );
  return (
    <Container width="page" className="studio-page">
      <Trail
        items={[
          ["Work", "/work"],
          ["Data studies", "/work/data-technology"],
          [s.title, studyUrl(s.slug)],
        ]}
      />
      <JsonLd data={webPageSchema({
        name: s.title, description: s.question, path, mainEntityId: id,
      })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": id,
          name: s.title,
          description: s.question,
          url: absoluteUrl(studyUrl(s.slug)),
          genre: s.type,
          author: organizationRef(),
          ...(s.url ? { citation: s.url } : {}),
        }}
      />
      <div className="studio-split">
        <div>
          <p className="label">
            {s.type} · {s.industry}
          </p>
          <h1>{s.title}</h1>
          <p className="intro">{s.question}</p>
        </div>
        <Report slug={s.slug} />
      </div>
      <div className="study-notes">
        {[
          ["Result", s.result.check],
          ["Method", s.method],
          ["Limits", s.limit],
        ].map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section>
          <h2>Source</h2>
          <p>
            {s.url ? (
              <a className="underline underline-offset-4" href={s.url}>
                {s.source}
              </a>
            ) : (
              s.source
            )}
            {s.url ? " This independent study was neither commissioned nor endorsed by the source." : ""}
            {s.source.includes("CC BY") && (
              <>
                {" "}
                <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">
                  Licence
                </a>
              </>
            )}
          </p>
        </section>
      </div>
      <section className="studio-section">
        <h2>Discuss a similar study</h2>
        <p className="mb-3">A first check of one dataset starts at $50. We quote separately for integrations and ongoing reporting.</p>
        {related.map((d) => (
          <Link key={d.slug} className="studio-link mr-6" href={"/services/" + d.slug}>
            {d.name}
          </Link>
        ))}
        <Quote slug={related[0].slug} project={s.slug} />
      </section>
    </Container>
  );
}
