"use client";

import { useState } from "react";
import Link from "next/link";
import { PreviewImage } from "@/components/media/PreviewImage";
import { Lightbox, type LightboxItem } from "@/components/media/viewers";
import { builtSites, siteScreen } from "@/lib/web-work";
import { WHATSAPP } from "@/lib/site";

type BuildImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
};

const ANVIKSHIKI_IMAGES: BuildImage[] = [
  {
    src: "/media/web/anvikshiki-home.webp",
    width: 1440,
    height: 920,
    alt: "Anvikshiki Journal homepage hero, navigation bar, and archive entry button",
    label: "Homepage",
  },
  {
    src: "/media/web/anvikshiki-archive.webp",
    width: 1440,
    height: 920,
    alt: "Anvikshiki Journal searchable archive with filters, domains, and reading times",
    label: "Archive",
  },
  {
    src: "/media/web/anvikshiki-browse.webp",
    width: 1440,
    height: 920,
    alt: "Anvikshiki Journal browse publications page organised by research domain",
    label: "Browse",
  },
  {
    src: "/media/web/anvikshiki-article.webp",
    width: 1440,
    height: 920,
    alt: "Anvikshiki Journal article reading view with abstract, metadata, and theme controls",
    label: "Article",
  },
  {
    src: "/media/web/anvikshiki-mobile.webp",
    width: 1600,
    height: 1111,
    alt: "Anvikshiki Journal desktop and mobile responsive reading views side by side",
    label: "Responsive",
  },
  {
    src: "/media/web/anvikshiki-desktop.webp",
    width: 1600,
    height: 3428,
    alt: "Anvikshiki Journal full-height publication flow from hero to recent essays",
    label: "Full flow",
  },
];

function imagesForBuild(slug: string, title: string): BuildImage[] {
  if (slug === "anvikshiki-journal") return ANVIKSHIKI_IMAGES;
  if (slug === "xiyato-studio-site") {
    return [
      {
        src: "/media/web/studio-v1-desktop.jpg",
        width: 1440,
        height: 900,
        alt: "XIYÀTO studio website desktop layout",
        label: "Desktop",
      },
      {
        src: "/media/web/studio-v1-mobile.jpg",
        width: 390,
        height: 844,
        alt: "XIYÀTO studio website mobile layout",
        label: "Mobile",
      },
    ];
  }
  return [
    {
      src: siteScreen(slug),
      width: 1500,
      height: 988,
      alt: `${title} responsive homepage and export catalogue presentation`,
      label: "Homepage",
    },
  ];
}

export function LiveBuildsSection() {
  const [selectedIndexBySlug, setSelectedIndexBySlug] = useState<Record<string, number>>({});
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  function openLightbox(images: BuildImage[], title: string, description: string, idx: number) {
    setLightboxItems(
      images.map((img, i) => ({
        src: img.src,
        alt: img.alt,
        width: img.width,
        height: img.height,
        title: `${title} (${i + 1}/${images.length})`,
        caption: description,
      })),
    );
    setLightboxIndex(idx);
  }

  return (
    <>
      <div className="space-y-12">
        {builtSites.map((site) => {
          const images = imagesForBuild(site.slug, site.title);
          const activeIdx = selectedIndexBySlug[site.slug] ?? 0;
          const activeImage = images[activeIdx] ?? images[0];

          return (
            <article
              key={site.slug}
              id={site.slug}
              tabIndex={-1}
              className="scroll-mt-24 border-b border-rule pb-12"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="label">
                    {site.client ?? site.clientDescriptor} · {site.year}
                  </p>
                  <h2 className="mt-1">{site.title}</h2>
                </div>
                {site.liveUrl ? (
                  <a
                    href={site.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-button"
                  >
                    Visit the website
                  </a>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="space-y-3 lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => openLightbox(images, site.title, site.description, activeIdx)}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border border-rule bg-neutral-950 text-left"
                    aria-label={`Enlarge ${site.title} screenshots`}
                  >
                    <PreviewImage
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="(max-width: 1024px) 94vw, 56vw"
                      loading={site.slug === "anvikshiki-journal" ? "eager" : "lazy"}
                      className={
                        activeImage.src.includes("mobile")
                          ? "object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                          : "object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                      }
                    />
                    <span className="absolute right-3 bottom-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-paper backdrop-blur-sm">
                      {activeImage.label} · {images.length}{" "}
                      {images.length === 1 ? "view" : "views"}
                    </span>
                  </button>

                  {images.length > 1 ? (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => {
                            setSelectedIndexBySlug((prev) => ({ ...prev, [site.slug]: i }));
                            openLightbox(images, site.title, site.description, i);
                          }}
                          aria-pressed={activeIdx === i}
                          className={`group flex flex-col overflow-hidden border text-left transition-colors ${
                            activeIdx === i
                              ? "border-ink bg-paper-deep"
                              : "border-rule bg-surface hover:border-ink/40"
                          }`}
                        >
                          <span className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                            <PreviewImage
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes="(max-width: 760px) 28vw, 140px"
                              className={img.src.includes("mobile") ? "object-contain" : "object-cover object-top"}
                            />
                          </span>
                          <span className="truncate px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-ink-muted">
                            {img.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
                  <div>
                    <p className="font-serif text-2xl leading-snug text-ink">{site.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{site.description}</p>
                  </div>

                  <ul className="divide-y divide-rule border-t border-b border-rule">
                    {site.scope.map((line) => (
                      <li key={line} className="py-2.5 text-sm text-ink">
                        {line}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {site.liveUrl ? (
                      <a
                        href={site.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-button"
                      >
                        Visit website
                      </a>
                    ) : null}
                    <a
                      href={
                        WHATSAPP.uk.plain +
                        "?text=" +
                        encodeURIComponent(
                          "Hello XIYÀTO, I saw " +
                            site.title +
                            " and would like to discuss a website project.",
                        )
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="studio-button wa-prime"
                    >
                      Discuss on WhatsApp
                    </a>
                    <Link
                      href="/contact?service=website-design-development"
                      className="studio-link"
                    >
                      Send a brief
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={(idx) => setLightboxIndex(idx)}
        onClose={() => {
          setLightboxIndex(null);
          setLightboxItems([]);
        }}
        zoomable
      />
    </>
  );
}
