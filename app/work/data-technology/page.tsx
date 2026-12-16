import { Container } from "@/components/ui/primitives";
import { Trail } from "@/components/services/Studio";
import { StudyLink } from "@/components/services/Report";
import { Rail } from "@/components/work/Rail";
import { studies } from "@/lib/studies";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
export const metadata = pageMetadata({
  title: "Data & Technology Case Studies",
  description:
    "See how we checked a million retail lines, validated inventory migration and tested a project form. Each demonstration includes methods and limits.",
  path: "/work/data-technology",
});
export default function Examples() {
  return (
    <Container width="page" className="studio-page">
      <Trail
        items={[
          ["Work", "/work"],
          ["Data studies", "/work/data-technology"],
        ]}
      />
      <p className="label">Data &amp; Technology</p>
      <h1>Data studies</h1>
      <p className="mb-4 text-sm">One dataset check and a findings report from $50.</p>
      <Rail title="Data studies" className="data-picks">
        {studies.map((s) => <StudyLink key={s.slug} slug={s.slug} />)}
      </Rail>
      <div className="sample-actions">
        <Link className="studio-button" href="/contact?service=data-analytics">Request a data check</Link>
        <Link className="studio-link" href="/data-technology">All data services</Link>
      </div>
    </Container>
  );
}
