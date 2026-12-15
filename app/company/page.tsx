import Image from "next/image";
import Link from "next/link";
import { Trail } from "@/components/services/Studio";
import { Container } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
import { conceptImage } from "@/lib/web-work";
export const metadata = pageMetadata({
  title: ROUTE_SEO.company.metaTitle,
  description: ROUTE_SEO.company.metaDescription,
  path: "/company",
});
export default function Company() {
  const v = conceptImage(40);
  return (
    <Container className="studio-page">
      <Trail items={[["Company", "/company"]]} />
      <div className="studio-split">
        <div>
          <p className="label">About XIYÀTO</p>
          <h1>One brief, one point of contact.</h1>
          <p className="intro">
            XIYÀTO is an independent studio led by Chaitanya Gaikwad. We work remotely with design practices,
            brands and operations teams, from a single drawing to an ongoing production schedule.
          </p>
          <Link href="/company/people" className="studio-link mr-5">
            Meet the founder →
          </Link>
          <Link className="studio-link" href="/company/locations">
            Where we work →
          </Link>
        </div>
        <figure>
          <Image
            src={v.src}
            alt={v.alt}
            width={v.width}
            height={v.height}
            sizes="(min-width:1024px) 560px,95vw"
            loading="eager"
          />
          <figcaption className="label mt-4">{v.title}</figcaption>
        </figure>
      </div>
      <section className="studio-section">
        <h2>Two ways we can help.</h2>
        <div className="directory">
          <Link href="/services#creative">
            <h3>Creative &amp; Engineering ↗</h3>
            <p>
              Turn a concept into drawings, renders and film, or present the finished collection through a website
              and campaign artwork.
            </p>
          </Link>
          <Link href="/data-technology">
            <h3>Data &amp; Technology ↗</h3>
            <p>
              Clean records, move files into SQL or check a report against the original transactions. Review a
              demonstration before you commit.
            </p>
          </Link>
        </div>
      </section>
      <section className="studio-section">
        <h2>How a project runs</h2>
        <p className="intro">
          We agree deliverables, fees and review rounds in writing. You review a sample first. At handover we
          check formats, document assumptions and flag anything your team still needs to approve.
        </p>
        <Link className="studio-button mt-6" href="/contact">
          Send a brief ↗
        </Link>
      </section>
    </Container>
  );
}
