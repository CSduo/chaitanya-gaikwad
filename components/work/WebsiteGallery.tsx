"use client";

import { Rail } from "./Rail";
import { PreviewImage } from "@/components/media/PreviewImage";
import { useState } from "react";
import Link from "next/link";
import { Lightbox } from "@/components/media/viewers";
import { builtSites, webPath } from "@/lib/web-work";
import { WebShowcasesGrid } from "@/components/work/WebShowcasesGrid";

const journalScreens = [
  {
    src: "/media/web/anvikshiki-home.webp",
    alt: "Anvikshiki Journal homepage hero, navigation bar and editorial overview",
    width: 1440,
    height: 920,
    title: "Anvikshiki Journal · Homepage",
  },
  {
    src: "/media/web/anvikshiki-archive.webp",
    alt: "Anvikshiki Journal searchable publication archive with domain filters",
    width: 1440,
    height: 920,
    title: "Anvikshiki Journal · Archive",
  },
  {
    src: "/media/web/anvikshiki-browse.webp",
    alt: "Anvikshiki Journal publication browser grouped by discipline",
    width: 1440,
    height: 920,
    title: "Anvikshiki Journal · Browse",
  },
  {
    src: "/media/web/anvikshiki-article.webp",
    alt: "Anvikshiki Journal article view with reading time and theme switcher",
    width: 1440,
    height: 920,
    title: "Anvikshiki Journal · Article",
  },
  {
    src: "/media/web/anvikshiki-mobile.webp",
    alt: "Anvikshiki Journal responsive desktop and mobile reading layout",
    width: 1600,
    height: 1111,
    title: "Anvikshiki Journal · Responsive",
  },
];

export function WebViewer({ site = "anvikshiki-journal" }: { site?: string }) {
  const [index, set] = useState<number | null>(null);
  const [active, choose] = useState(0);
  const items =
    site === "anvikshiki-journal"
      ? journalScreens
      : [
          {
            src: "/media/web/studio-v1-desktop.jpg",
            width: 1440,
            height: 900,
            alt: "XIYÀTO studio homepage on desktop",
            title: "XIYÀTO Studio · Desktop",
          },
          {
            src: "/media/web/studio-v1-mobile.jpg",
            width: 390,
            height: 844,
            alt: "XIYÀTO studio homepage on a phone",
            title: "XIYÀTO Studio · Mobile",
          },
        ];
  const item = items[active];
  const labels =
    site === "anvikshiki-journal"
      ? ["Home", "Archive", "Browse", "Article", "Mobile"]
      : ["Desktop", "Mobile"];

  return (
    <div className="screen-viewer">
      <div className="screen-tabs flex-wrap">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => choose(i)}
            aria-pressed={active === i}
          >
            {label}
          </button>
        ))}
        <button type="button" className="ml-auto" onClick={() => set(active)}>
          Enlarge
        </button>
      </div>
      <button
        type="button"
        onClick={() => set(active)}
        className="relative block aspect-[16/10] w-full bg-neutral-950"
        aria-label="Inspect website preview"
      >
        <PreviewImage
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
          className={
            item.src.includes("mobile")
              ? "object-contain"
              : "object-cover object-top"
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

export function WebsiteGallery({
  compact = false,
  featured = true,
}: {
  compact?: boolean;
  conceptsOnly?: boolean;
  featured?: boolean;
}) {
  return (
    <div id="builds">
      {featured && (
        <div className="web-lead">
          <WebViewer />
          <div>
            <p className="label">Publishing · Full-stack development</p>
            <h3 className="display mt-3 text-4xl">Anvikshiki Journal</h3>
            <p className="mt-3 text-ink-muted">
              Custom full-stack editorial journal engineered by XIYÀTO with
              subject indexing, searchable archive, author submission pipeline
              and responsive reading themes.
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <Link href={webPath("anvikshiki-journal")} className="studio-button">
                View screenshots &amp; details
              </Link>
              <a
                href="https://anvikshikijournal.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="studio-link"
              >
                Visit the website
              </a>
            </div>
          </div>
        </div>
      )}

      <Rail title="Website builds" className="directory mt-9">
        {builtSites.slice(1).map((d) => (
          <Link key={d.slug} href={webPath(d.slug)}>
            {d.slug === "xiyato-studio-site" ? (
              <span className="mb-3 block overflow-hidden border border-rule">
                <PreviewImage
                  width={1440}
                  height={900}
                  src="/media/web/studio-v1-desktop.jpg"
                  alt="XIYÀTO studio homepage layout"
                  sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
                />
              </span>
            ) : (
              <span className="mb-3 block overflow-hidden border border-rule">
                <PreviewImage
                  width={1500}
                  height={988}
                  src="/media/web/xiyora-v2.jpg"
                  alt="XIYORA export brand website with natural latex catalogue"
                  sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
                />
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

      <div className="mt-10 border-t border-rule pt-8">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="label">International UI/UX &amp; web design systems</p>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Bespoke UI/UX architectures and business websites crafted for
              clients across the Middle East and Europe.
            </p>
          </div>
          {compact ? (
            <Link href="/work/websites" className="studio-link">
              Open full website portfolio
            </Link>
          ) : null}
        </div>
        <WebShowcasesGrid category="website-design-development" columns={2} />
      </div>
    </div>
  );
}
