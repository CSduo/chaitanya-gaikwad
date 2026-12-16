import { PreviewImage } from "@/components/media/PreviewImage";
import { conceptImage } from "@/lib/web-work";
import { Report } from "@/components/services/Report";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import {
  CadSection,
  VisualisationSection,
  VideoSection,
  WebsiteSection,
  AutomationSection,
} from "@/components/home/ServiceSections";
import { LocationsPanel } from "@/components/home/LocationsPanel";
import { ProjectCTA } from "@/components/site/ProjectCTA";
import { SERVICES, getService } from "@/lib/services";
import { publishedLocations } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
import { CreativeHero } from "@/components/home/CreativeHero";
import { StartingPrices } from "@/components/home/StartingPrices";
import { SectionDivider } from "@/components/brand/Divider";
import { HIRE_PATH, CAD_HIRE_PATH } from "@/lib/hire";

export const metadata: Metadata = pageMetadata({
  title: ROUTE_SEO.home.metaTitle,
  description: ROUTE_SEO.home.metaDescription,
  path: "/",
});

const ENGAGEMENTS = [
  {
    n: "01",
    title: "Project",
    body: "A clear scope, agreed deliverables and a fixed quote.",
  },
  {
    n: "02",
    title: "Ongoing Support",
    body: "Reliable extra capacity for your team's regular production work.",
  },
  {
    n: "03",
    title: "Advisory",
    body: "Review a design, a report or a workflow before committing to a build.",
  },
];

export default function HomePage() {
  const locations = publishedLocations();
  const cad = getService("cad-technical-production")!;

  const visualisation = getService("visualisation-image-production")!;
  const video = getService("ai-video-production")!;
  const web = getService("website-design-development")!;
  const automation = getService("automation-workflow-systems")!;

  return (
    <>
      <CreativeHero />

      <span
        id="capabilities"
        className="block scroll-mt-16"
        aria-hidden="true"
      />
      <VisualisationSection service={visualisation} />
      <SectionDivider index={2} label="Film" className="py-1" />
      <VideoSection service={video} />

      <SectionDivider index={3} label="Build" className="py-1" />
      <WebsiteSection service={web} />
      <SectionDivider index={4} label="Deliver" className="py-1" />
      <CadSection service={cad} />
      <SectionDivider index={5} label="Grow" className="py-1" />
      <section
        id="service-b2b-lead-generation"
        className="border-t border-rule bg-paper py-10 sm:py-14"
      >
        <Container width="page" className="grid gap-7 lg:grid-cols-3">
          <div>
            {[
              "b2b-lead-generation",
              "service-growth-marketing-b2b",
              "service-market-intelligence-research",
              "market-intelligence-research",
            ].map((id) => (
              <span
                key={id}
                id={id}
                aria-hidden="true"
                className="block scroll-mt-20"
              />
            ))}
            <p className="label">Service 05</p>
            <h2 className="display mt-3 text-3xl">Marketing &amp; B2B leads</h2>
            <p className="my-4 max-w-md text-sm text-ink-soft">
              Choose a buyer profile and a market. We research companies that
              fit, record the source and flag what still needs checking.
            </p>
            <Link
              className="studio-button"
              href="/services/b2b-lead-generation"
            >
              Explore buyer research
            </Link>
          </div>
          <div className="border-y border-rule py-5 lg:col-span-2">
            <p className="label">Example brief · Interior fit-out suppliers</p>
            <dl className="my-4">
              {[
                ["Market", "Commercial interiors in the Gulf"],
                [
                  "Selection",
                  "Joinery workshops serving hotels and retail spaces",
                ],
                [
                  "Handover",
                  "A shortlist with company, location, evidence and review status",
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[28%_1fr] gap-3 border-t border-rule py-3 text-sm"
                >
                  <dt className="font-medium">{label}</dt>
                  <dd className="text-ink-muted">{value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/work#research" className="studio-link">
              See sample workbooks
            </Link>
          </div>
        </Container>
      </section>
      <SectionDivider index={6} label="Automate" className="py-1" />
      <AutomationSection service={automation} />
      <section id="more-services" className="bg-paper py-12 sm:py-20">
        <Container width="page">
          <p className="label">More studio services</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Design, commerce and data.
          </h2>
          <div className="mt-8 grid items-start gap-8 md:grid-cols-3">
            {(
              [
                [
                  "graphic-design",
                  46,
                  "Artist catalogues and graphics",
                  "Explore graphic design",
                ],
                [
                  "ecommerce-development",
                  34,
                  "Product pages and online shops",
                  "Explore ecommerce",
                ],
              ] as const
            ).map(([slug, n, title, action]) => {
              const img = conceptImage(n);
              return (
                <Link
                  key={slug}
                  href={"/services/" + slug}
                  className="group block border-t border-rule pt-4"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <PreviewImage
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 700px) 70vw, (max-width: 1024px) 47vw, (max-width: 1480px) 31vw, 472px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="display mt-5 text-3xl">{title}</h3>
                  <span className="studio-link mt-2">{action}</span>
                </Link>
              );
            })}
            <div className="min-w-0 border-t border-rule pt-4">
              <Link href="/work/data-technology/order-flow" className="block">
                <Report slug="order-flow" />
              </Link>
              <h3 className="display mt-5 text-3xl">Data &amp; Technology</h3>
              <Link className="studio-link mt-2" href="/data-technology">
                Explore data services
              </Link>
            </div>
          </div>
          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter(
              (s) =>
                s.division === "data" &&
                s.slug !== "automation-workflow-systems",
            ).map((s) => (
              <Link
                key={s.slug}
                className="flex min-h-14 items-center border-t border-rule py-3 text-[.95rem] font-medium hover:text-accent hover:underline"
                href={"/services/" + s.slug}
              >
                {s.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <StartingPrices />

      {/* ============================================================
          03 — ENGAGEMENT MODEL
         ============================================================ */}
      <section className="border-t border-rule py-8 sm:py-12">
        <Container width="page">
          <p className="label">Ways to work together</p>
          <h2 className="display mt-2 text-2xl sm:text-3xl">
            Choose the support you need.
          </h2>
          <ol className="mt-5 grid grid-cols-3 gap-px border border-rule bg-rule">
            {ENGAGEMENTS.map((e) => (
              <li key={e.title} className="bg-paper p-3 sm:p-5">
                <span className="font-mono text-[0.625rem] text-ink-faint">
                  {e.n}
                </span>
                <h3 className="mt-1 text-sm font-medium sm:text-base">
                  {e.title}
                </h3>
                <p className="mt-2 text-[0.625rem] leading-relaxed text-ink-muted sm:text-xs">
                  {e.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            Need extra production capacity?{" "}
            <Link
              href={HIRE_PATH}
              className="text-ink underline underline-offset-4"
            >
              Book 3D visualisation support
            </Link>{" "}
            or{" "}
            <Link
              href={CAD_HIRE_PATH}
              className="text-ink underline underline-offset-4"
            >
              request CAD drafting support
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* ============================================================
          05 — UK / INDIA PRESENCE
         ============================================================ */}
      <section className="border-t border-rule">
        <Container width="page">
          <LocationsPanel locations={locations} />
        </Container>
      </section>

      {/* ============================================================
          06 — FINAL PROJECT CTA
         ============================================================ */}
      <Container width="page" className="py-5">
        <Link className="studio-link" href="/services/3d-modeling-for-games">
          3D Modeling for Games in Blender
        </Link>
      </Container>
      <ProjectCTA compact />
    </>
  );
}
