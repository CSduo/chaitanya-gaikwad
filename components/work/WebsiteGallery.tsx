"use client";
import { Rail } from "./Rail";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Lightbox } from "@/components/media/viewers";
import { builtSites, webPath, concepts, conceptImage } from "@/lib/web-work";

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
        <Image
          src={item.src}
          alt={item.alt}
          fill
          unoptimized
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
                <Link
                  href={webPath("anvikshiki-journal")}
                  className="studio-link"
                >
                  Explore the build
                </Link>
              </div>
            </div>
          )}
          <Rail title="Website builds" className="directory mt-9">
            {builtSites.slice(1).map((d) => (
              <Link key={d.slug} href={webPath(d.slug)}>
                {d.slug === "xiyato-studio-site" ? (
                  <span className="mb-3 block overflow-hidden border border-rule">
                    <Image
                      width={1440}
                      height={900}
                      src="/media/web/studio-v1-desktop.jpg"
                      alt="Earlier XIYÀTO homepage with its architectural drawing backdrop"
                      unoptimized
                    />
                  </span>
                ) : (
                  <span className="block mb-3 relative">
                    <Image
                      width={1440}
                      height={900}
                      className="aspect-[16/10] object-cover"
                      src={conceptImage(38).src}
                      alt="Studio illustration of a materials range"
                      unoptimized
                    />
                    <small className="absolute bottom-3 left-3 bg-white px-3 py-1 text-black">
                      Studio illustration
                    </small>
                  </span>
                )}
                <h3>{d.title}</h3>
                <p>{d.description}</p>
                <small>{d.role}</small>
              </Link>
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
        </>
      )}
      {!compact && (
        <>
          <h2 className="mt-14">Independent concepts</h2>
          <p className="intro">
            Try the prototypes. Orders and messages stay on this device.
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
            title="Interactive websites"
            className="concept-grid"
            key={category}
          >
            {selected.map((d) => {
              const v = conceptImage(d.images[0]);
              return (
                <Link key={d.slug} href={webPath(d.slug)}>
                  <span
                    className={"folio-preview folio-" + d.slug.slice(-2)}
                    aria-hidden="true"
                  >
                    <span className="folio-top">
                      <b>{d.title}</b>
                      <span>{d.tabs.join("　 /　 ")}</span>
                    </span>
                    <span className="folio-body">
                      <span className="folio-text">
                        {d.intro}
                        <span>{d.tabs[0]}</span>
                      </span>
                      <span className="relative block min-w-0 overflow-hidden">
                        {v ? (
                          <Image
                            src={v.src}
                            alt={v.alt}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <span className="data-poster">
                            8,710 <small>on time</small>
                            <br />
                            2,473 <small>late</small>
                          </span>
                        )}
                      </span>
                    </span>
                  </span>
                  <strong>{d.title}</strong>
                  <small>{d.sector} · Interactive concept</small>
                </Link>
              );
            })}
          </Rail>
        </>
      )}
    </div>
  );
}
