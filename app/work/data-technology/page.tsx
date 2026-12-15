import { Container } from "@/components/ui/primitives";
import { Trail } from "@/components/services/Studio";
import { StudyLink } from "@/components/services/Report";
import { StudyFilter } from "@/components/services/StudyFilter";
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
      <h1>Checks you can inspect.</h1>
      <p className="intro">
        Independent studies, synthetic examples and tests of our own site. Each report identifies the source,
        method and limits.
      </p>
      <Link className="studio-link" href="/data-technology">
        All data services →
      </Link>
      <StudyFilter records={studies.map(({ industry, type }) => ({ industry, type }))}>
        {studies.map((s) => (
          <StudyLink key={s.slug} slug={s.slug} />
        ))}
      </StudyFilter>
    </Container>
  );
}
