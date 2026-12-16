"use client";

import { useState } from "react";
import { PreviewImage } from "@/components/media/PreviewImage";
import { Lightbox, type LightboxItem } from "@/components/media/viewers";
import { DESIGN_COLLECTIONS, type DesignCollection } from "@/lib/design-work";

export function DesignGallery({
  columns = 2,
}: {
  columns?: 2 | 3;
}) {
  const [activeCollection, setActiveCollection] = useState<DesignCollection | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = activeCollection
    ? activeCollection.plates.map((plate, idx) => ({
        src: plate.src,
        alt: plate.alt,
        width: plate.width,
        height: plate.height,
        title: `${activeCollection.title} (${idx + 1}/${activeCollection.plates.length})`,
        caption: activeCollection.summary,
      }))
    : [];

  function openCollection(collection: DesignCollection, plateIndex = 0) {
    setActiveCollection(collection);
    setLightboxIndex(plateIndex);
  }

  return (
    <>
      <div
        className={
          columns === 3
            ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : "grid grid-cols-1 gap-6 md:grid-cols-2"
        }
      >
        {DESIGN_COLLECTIONS.map((collection) => (
          <article
            key={collection.slug}
            id={collection.slug}
            className="scroll-mt-20 flex flex-col overflow-hidden border border-rule bg-surface transition-colors hover:border-ink/40"
          >
            <button
              type="button"
              onClick={() => openCollection(collection, 0)}
              className="group relative aspect-[3/2] w-full overflow-hidden border-b border-rule bg-paper-deep text-left"
              aria-label={`Open ${collection.title} (${collection.plates.length} spreads)`}
            >
              <PreviewImage
                src={collection.cover.src}
                alt={collection.cover.alt}
                fill
                sizes={
                  columns === 3
                    ? "(max-width: 760px) 94vw, (max-width: 1200px) 46vw, 420px"
                    : "(max-width: 760px) 94vw, 48vw"
                }
                className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-paper backdrop-blur-sm">
                {collection.plates.length} spreads
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="label">
                  {collection.kind} · {collection.year}
                </p>
                <h3 className="display mt-2 text-2xl text-ink">{collection.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {collection.summary}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {collection.plates.slice(0, 4).map((plate, idx) => (
                  <button
                    key={plate.src}
                    type="button"
                    onClick={() => openCollection(collection, idx)}
                    className="relative aspect-[3/2] overflow-hidden border border-rule bg-paper-deep transition-opacity hover:opacity-85"
                    aria-label={`${collection.title} spread ${idx + 1}`}
                  >
                    <PreviewImage
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes="(max-width: 760px) 22vw, 120px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={() => openCollection(collection, 0)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>Browse all {collection.plates.length} plates</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={(idx) => setLightboxIndex(idx)}
        onClose={() => {
          setLightboxIndex(null);
          setActiveCollection(null);
        }}
        zoomable
      />
    </>
  );
}
