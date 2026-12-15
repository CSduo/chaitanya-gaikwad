import { Container } from "@/components/ui/primitives";
import { Trail } from "@/components/services/Studio";
import { TalentForm } from "@/components/forms/TalentForm";
import { pageMetadata } from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
import { openRoles } from "@/lib/company";
export const metadata = pageMetadata({
  title: ROUTE_SEO.careers.metaTitle,
  description: ROUTE_SEO.careers.metaDescription,
  path: "/careers",
});
export default function Careers() {
  const open = openRoles();
  return (
    <Container className="studio-page">
      <Trail items={[["Careers", "/careers"]]} />
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="label">Independent collaborators</p>
          <h1>Talent network</h1>
          {open.length ? (
            open.map((r) => (
              <article key={r.slug}>
                <h2>{r.title}</h2>
                <p>{r.summary}</p>
              </article>
            ))
          ) : (
            <p className="intro">
              There are no open staff positions. Independent specialists can share a portfolio for future project
              collaborations.
            </p>
          )}
          <p className="mt-5">
            Tell us which parts of each project you completed and whether you’re available for remote work.
            Joining this network carries no promise of a role or paid work.
          </p>
        </div>
        <div>
          <TalentForm />
        </div>
      </div>
    </Container>
  );
}
