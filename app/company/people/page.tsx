import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Trail } from "@/components/services/Studio";
import { Container, JsonLd } from "@/components/ui/primitives";
import { pageMetadata, personSchema } from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
import { founder } from "@/lib/company";
export const metadata = pageMetadata({
  title: ROUTE_SEO.people.metaTitle,
  description: ROUTE_SEO.people.metaDescription,
  path: "/company/people",
});
export default function People() {
  const p = founder();
  if (!p) notFound();
  return (
    <Container className="studio-page">
      <Trail
        items={[
          ["Company", "/company"],
          ["People", "/company/people"],
        ]}
      />
      <JsonLd data={personSchema({ name: p.name, role: p.role, path: "/company/people", image: p.image?.src })} />
      <div className="studio-split">
        <div>
          <p className="label">{p.role}</p>
          <h1>{p.name}</h1>
          {p.biography?.map((t) => (
            <p key={t} className="intro mb-4">
              {t}
            </p>
          ))}
          <Link className="studio-link" href="/contact">
            Discuss a project →
          </Link>
        </div>
        {p.image && (
          <Image
            {...p.image}
            alt={p.image.alt}
            sizes="(min-width:768px) 460px,92vw"
            loading="eager"
            className="max-w-md w-full mx-auto"
          />
        )}
      </div>
      <section className="studio-section">
        <h2>Who reviews your work?</h2>
        <p className="intro">
          Chaitanya reviews production files with you. Your project lead signs off on design decisions,
          measurements and commercial rules before the files go into use.
        </p>
        <Link className="studio-link" href="/work">
          Browse studio work →
        </Link>
      </section>
    </Container>
  );
}
