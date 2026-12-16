"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/media/viewers";
import { type GameModel, modelThumbnail } from "@/lib/game-models";

export function GameModelGallery({ model }: { model: GameModel }) {
  const [selected, select] = useState(0);
  const [open, setOpen] = useState(false);
  const view = model.views[selected];
  return (
    <figure id={model.slug} className="min-w-0 scroll-mt-24">
      <a
        href={view.src}
        className="relative block aspect-[4/3] cursor-zoom-in overflow-hidden"
        style={{ backgroundColor: model.background }}
        aria-label={"Enlarge " + model.title + " · " + view.title}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        <Image
          src={view.src}
          alt={view.alt}
          fill
          unoptimized
          loading={model.slug === "nullstrike" ? "eager" : "lazy"}
          className="object-contain"
        />
      </a>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
        <strong className="font-medium">{model.title} · {model.kind}</strong>
        <span className="text-ink-muted" aria-live="polite">
          {view.title} · {selected + 1} / {model.views.length}
        </span>
      </figcaption>
      <div className="mt-2 flex snap-x gap-2 overflow-x-auto pb-2" role="group" aria-label={model.title + " views"}>
        {model.views.map((image, index) => (
          <a
            key={image.src}
            href={image.src}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              select(index);
            }}
            aria-current={selected === index ? "true" : undefined}
            aria-label={image.title}
            className="block w-[76px] shrink-0 snap-start border-2 border-transparent p-0.5 hover:border-neutral-400 focus-visible:outline-offset-[-2px] aria-[current=true]:border-black sm:w-[94px]"
          >
            <Image src={modelThumbnail(image.src)} width={228} height={171} unoptimized className="w-full" alt="" />
          </a>
        ))}
      </div>
      <Lightbox
        items={model.views}
        index={open ? selected : null}
        onIndexChange={select}
        onClose={() => setOpen(false)}
        zoomable
      />
    </figure>
  );
}
