import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/primitives";
import { Trail, Directory } from "@/components/services/Studio";
import { SPECIALISMS } from "@/lib/specialisms";
import { HireLinks } from "@/components/services/HireLinks";
import { pageMetadata } from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
import { conceptImage } from "@/lib/web-work";
const seo = ROUTE_SEO.services;
export const metadata = pageMetadata({
  title: seo.metaTitle,
  description: seo.metaDescription,
  path: "/services",
});
export default function Services() {
  const visual = conceptImage(44);
  return (
    <Container width="page" className="studio-page">
      <Trail items={[["Services", "/services"]]} />
      <header className="studio-split">
        <div>
          <p className="label">Studio services</p>
          <h1>What are you working on?</h1>
          <div className="filter-list">
            <a href="#creative">Creative &amp; Engineering ↓</a>
            <a href="#data">Data &amp; Technology ↓</a>
          </div>
        </div>
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          sizes="(min-width:768px) 555px, 92vw"
          fetchPriority="high"
          loading="eager"
        />
      </header>
      <section id="creative" className="studio-section">
        <h2>Creative &amp; Engineering</h2>
        <Directory division="creative" />
      </section>
      <section id="data" className="studio-section">
        <h2>Data &amp; Technology</h2>
        <Link className="studio-link mb-5" href="/data-technology">
          Explore the division →
        </Link>
        <Directory division="data" />
      </section>
      <section id="specialisms" className="studio-section">
        <h2>Specialist briefs</h2>
        <div className="filter-list mb-6">
          {SPECIALISMS.map((d) => (
            <Link key={d.path} href={d.path}>
              {d.name} ↗
            </Link>
          ))}
        </div>
        <HireLinks />
      </section>
      <Link className="studio-button mt-10" href="/contact">
        Send a project brief ↗
      </Link>
    </Container>
  );
}
