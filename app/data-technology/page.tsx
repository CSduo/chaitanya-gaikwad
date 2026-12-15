import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { Trail, Directory } from "@/components/services/Studio";
import { StudyLink } from "@/components/services/Report";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Data Analytics, Engineering & Automation Services",
  description:
    "Outsource a dashboard, data clean-up or repeatable workflow. Explore checked reports, migration tests and quality reviews for operations teams.",
  path: "/data-technology",
});
export default function Division() {
  return (
    <Container width="page" className="studio-page">
      <Trail
        items={[
          ["Services", "/services"],
          ["Data & Technology", "/data-technology"],
        ]}
      />
      <header className="studio-split">
        <div>
          <p className="label">Data &amp; Technology</p>
          <h1>Can you trace that number?</h1>
          <p className="intro">
            From a spreadsheet to a monthly report, we show how each figure was calculated and which records need
            review.
          </p>
          <div className="quote-row">
            <Link href="#services" className="studio-button">
              Find a service ↓
            </Link>
            <Link className="studio-link" href="/work/data-technology">
              All studies →
            </Link>
          </div>
        </div>
        <StudyLink slug="retail-quality" />
      </header>
      <section id="services" className="studio-section">
        <h2>What needs to change?</h2>
        {["Analyse", "Transform", "Automate", "Verify"].map((group) => (
          <div key={group} className="mt-10">
            <p className="label mb-3">{group}</p>
            <Directory division="data" group={group} />
          </div>
        ))}
      </section>
      <section className="studio-section">
        <h2>Start with a sample.</h2>
        <p className="intro">
          Send field names, approximate volume and the output you need. Keep personal data out of the brief. We
          agree access, retention, tools and acceptance checks before handling records.
        </p>
        <Link className="studio-link" href="/contact">
          Discuss a pilot →
        </Link>
      </section>
    </Container>
  );
}
