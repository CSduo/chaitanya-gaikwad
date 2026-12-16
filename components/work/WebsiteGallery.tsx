"use client";
import { Rail } from "./Rail";
import { PreviewImage } from "@/components/media/PreviewImage";
import { useState } from "react";
import { Lightbox } from "@/components/media/viewers";
import { builtSites, webPath, concepts } from "@/lib/web-work";
import { WebShowcasesGrid } from "@/components/work/WebShowcasesGrid";

const journal = [
  {
    src: "/media/web/anvikshiki-desktop.webp",
    alt: "Anvikshiki Journal homepage, article categories and publication index",
    width: 1600,
    height: 3428,
    title: "Anvikshiki Journal · publication index",
  },
  {
    src: "/media/web/anvikshiki-mobile.webp",
    alt: "Anvikshiki Journal on desktop and phone, side by side",
    width: 1600,
    height: 1111,
    title: "Anvikshiki Journal · responsive layout",
  },
];
export function WebViewer({ site = "anvikshiki-journal" }: { site?: string }) {
  const [index, set] = useState<number | null>(null);
  const [active, choose] = useState(0);
  const items =
    site === "anvikshiki-journal"
      ? journal
      : [
          {
            src: "/media/web/studio-v1-desktop.jpg",
            width: 1440,
            height: 900,
            alt: "XIYÀTO studio homepage on desktop",
          },
          {
            src: "/media/web/studio-v1-mobile.jpg",
            width: 390,
            height: 844,
            alt: "XIYÀTO studio homepage on a phone",
          },
        ];
  const item = items[active];
  return (
    <div className="screen-viewer">
      <div className="screen-tabs">
        {[
          "Desktop",
          site === "anvikshiki-journal" ? "Mobile + desktop" : "Mobile",
        ].map((label, i) => (
          <button
            key={label}
            onClick={() => choose(i)}
            aria-pressed={active === i}
          >
            {label}
          </button>
        ))}
        <button className="ml-auto" onClick={() => set(active)}>
          Enlarge
        </button>
      </div>
      <button
        onClick={() => set(active)}
        className="relative block w-full aspect-[16/10] bg-neutral-950"
        aria-label="Inspect website preview"
      >
        <PreviewImage
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
          className={
            active === 1 ? "object-contain" : "object-cover object-top"
          }
          loading="eager"
          fetchPriority="high"
        />
      </button>
      <Lightbox
        items={items}
        index={index}
        onIndexChange={(i) => {
          set(i);
          choose(i);
        }}
        onClose={() => set(null)}
        zoomable
      />
    </div>
  );
}
const collections = [
  { label: "All concepts", slugs: [] },
  { label: "Spaces & travel", slugs: ["courtyard-01", "rooms-02", "stay-06"] },
  {
    label: "Shops & trade",
    slugs: ["collection-04", "specification-05", "ritual-09"],
  },
  { label: "Art & publishing", slugs: ["edition-03", "journal-08"] },
  { label: "Data & digital", slugs: ["ledger-07", "sequence-10"] },
];

export function WebsiteGallery({
  compact = false,
  conceptsOnly = false,
  featured = true,
}: {
  compact?: boolean;
  conceptsOnly?: boolean;
  featured?: boolean;
}) {
  const [category, pick] = useState(0);
  const selected = concepts.filter(
    (d) => category === 0 || collections[category].slugs.includes(d.slug),
  );
  return (
    <div id={conceptsOnly ? "concepts" : "builds"}>
      {!conceptsOnly && (
        <>
          {featured && (
            <div className="web-lead">
              <WebViewer />
              <div>
                <p className="label">Publishing · Full-stack development</p>
                <h3 className="display mt-3 text-4xl">Anvikshiki Journal</h3>
                <p className="mt-3 text-ink-muted">
                  One place for authors to submit work and readers to browse
                  articles by subject.
                </p>
                <a
                  href={webPath("anvikshiki-journal")}
                  className="studio-link"
                >
                  Explore the build
                </a>
              </div>
            </div>
          )}
          <Rail title="Website builds" className="directory mt-9">
            {builtSites.slice(1).map((d) => (
              <a key={d.slug} href={webPath(d.slug)}>
                {d.slug === "xiyato-studio-site" ? (
                  <span className="mb-3 block overflow-hidden border border-rule">
                    <PreviewImage
                      width={1440}
                      height={900}
                      src="/media/web/studio-v1-desktop.jpg"
                      alt="Earlier XIYÀTO homepage with its architectural drawing backdrop"
                      sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
                    />
                  </span>
                ) : (
                  <span className="mb-3 block overflow-hidden border border-rule">
                    <PreviewImage width={1500} height={988} src="/media/web/xiyora-v2.jpg"
                      alt="XIYORA export website with its natural latex collection"
                      sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px" />
                  </span>
                )}
                <h3>{d.title}</h3>
                <p>{d.description}</p>
                <small>{d.role}</small>
              </a>
            ))}
          </Rail>
          <div className="live-links">
            {builtSites.map(
              (site) =>
                site.liveUrl && (
                  <a
                    href={site.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    key={site.slug}
                  >
                    Visit {new URL(site.liveUrl).hostname}
                  </a>
                ),
            )}
          </div>
          <div className="mt-10 border-t border-rule pt-8">
            <p className="label mb-4">UI/UX &amp; website design presentations</p>
            <WebShowcasesGrid category="website-design-development" columns={2} />
          </div>
        </>
      )}
      {!compact && (
        <>
          <h2 className="mt-14">Independent concepts</h2>
          <p className="intro">
            Ten original designs, three screens each.
          </p>
          <noscript>
            <style>{".concept-controls{display:none}"}</style>
          </noscript>
          <div
            role="group"
            className="filter-list concept-controls"
            aria-label="Filter website concepts"
          >
            {collections.map(({ label }, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={i === category}
                onClick={() => pick(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {selected.length} concepts shown
          </p>
          <Rail
            title="Website concepts"
            className="concept-grid"
            key={category}
          >
            {selected.map((d) => {
              return (
                <a key={d.slug} href={webPath(d.slug)}>
                  <span className="sample-photo border border-rule">
                    <PreviewImage
                      src={"/media/web/lookbook-v2/" + d.slug + ".jpg"}
                      alt={d.title + " website preview"}
                      fill
                      sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
                      className="object-contain"
                    />
                  </span>
                  <strong>{d.title}</strong>
                  <small>{d.sector} · Studio concept</small>
                </a>
              );
            })}
          </Rail>
        </>
      )}
    </div>
  );
}
