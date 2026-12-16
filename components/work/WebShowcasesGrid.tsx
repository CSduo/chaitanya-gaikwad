"use client";

import { useState } from "react";
import { PreviewImage } from "@/components/media/PreviewImage";
import { Lightbox, type LightboxItem } from "@/components/media/viewers";
import { WEB_SHOWCASES, type WebShowcase } from "@/lib/web-showcases";

export function WebShowcasesGrid({
  category,
  idPrefix = "",
  columns = 2,
}: {
  category?: WebShowcase["category"];
  idPrefix?: string;
  columns?: 2 | 3;
}) {
  const items = category
    ? WEB_SHOWCASES.filter((item) => item.category === category)
    : WEB_SHOWCASES;

  const [activeShowcase, setActiveShowcase] = useState<WebShowcase | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = activeShowcase
    ? activeShowcase.screens.map((screen, idx) => ({
        src: screen.src,
        alt: screen.alt,
        width: screen.width,
        height: screen.height,
        title: `${activeShowcase.title} (${idx + 1}/${activeShowcase.screens.length})`,
        caption: activeShowcase.summary,
      }))
    : [];

  function openShowcase(showcase: WebShowcase, screenIndex = 0) {
    setActiveShowcase(showcase);
    setLightboxIndex(screenIndex);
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
        {items.map((showcase) => (
          <article
            key={showcase.slug}
            id={idPrefix ? `${idPrefix}${showcase.slug}` : showcase.slug}
            className="scroll-mt-20 flex flex-col overflow-hidden border border-rule bg-surface transition-colors hover:border-ink/40"
          >
            <button
              type="button"
              onClick={() => openShowcase(showcase, 0)}
              className="group relative aspect-[16/10] w-full overflow-hidden border-b border-rule bg-neutral-950 text-left"
              aria-label={`Inspect ${showcase.title} screen presentation (${showcase.screens.length} screens)`}
            >
              <PreviewImage
                src={showcase.cover.src}
                alt={showcase.cover.alt}
                fill
                sizes={
                  columns === 3
                    ? "(max-width: 760px) 94vw, (max-width: 1200px) 46vw, 420px"
                    : "(max-width: 760px) 94vw, 48vw"
                }
                className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-paper backdrop-blur-sm">
                {showcase.screens.length}{" "}
                {showcase.screens.length === 1 ? "screen" : "screens"}
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="label">
                  {showcase.sector} · {showcase.year}
                </p>
                <h3 className="display mt-2 text-2xl text-ink">{showcase.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {showcase.summary}
                </p>
              </div>

              {showcase.screens.length > 1 ? (
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {showcase.screens.slice(0, 4).map((screen, idx) => (
                    <button
                      key={screen.src}
                      type="button"
                      onClick={() => openShowcase(showcase, idx)}
                      className="relative aspect-[4/3] overflow-hidden border border-rule bg-paper-deep transition-opacity hover:opacity-85"
                      aria-label={`${showcase.title} screen ${idx + 1}`}
                    >
                      <PreviewImage
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        sizes="(max-width: 760px) 22vw, 120px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 flex items-center justify-between border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={() => openShowcase(showcase, 0)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>
                    Inspect presentation ({showcase.screens.length}{" "}
                    {showcase.screens.length === 1 ? "screen" : "screens"})
                  </span>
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
          setActiveShowcase(null);
        }}
        zoomable
      />
    </>
  );
}
