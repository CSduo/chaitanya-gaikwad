"use client";
import { PreviewImage } from "@/components/media/PreviewImage";
import Link from "next/link";
import { useState, useRef } from "react";
import { VISUALS, visualsByGroup, type VisualItem } from "@/lib/visuals";
import { ImageGrid, Lightbox } from "@/components/media/viewers";
import { Rail } from "./Rail";
import { getPricingWhatsAppHref } from "@/lib/pricing";

const rooms = visualsByGroup("interiors");
const collections = [
  { name: "All interiors", photos: rooms },
  {
    name: "Coastal stay",
    photos: VISUALS.filter(
      (v) =>
        v.group === "hospitality" ||
        /Coastal bedroom|Rooftop garden room|Open timber pavilion/.test(
          v.title,
        ),
    ),
  },
  { name: "Kitchens", photos: rooms.filter((v) => /kitchen/i.test(v.title)) },
  {
    name: "Living rooms",
    photos: rooms.filter((v) => /living|lounge|library/i.test(v.title)),
  },
  {
    name: "Bedrooms",
    photos: rooms.filter((v) => /bedroom|bed /i.test(v.title)),
  },
  { name: "Shops & showrooms", photos: visualsByGroup("retail-showroom") },
  { name: "Workspaces", photos: visualsByGroup("workspace-office") },
];
const art = [
  ...visualsByGroup("artwork"),
  ...visualsByGroup("product-furniture"),
];
const order = getPricingWhatsAppHref({
  name: "Interior render",
  label: "USD $10 per image",
});

function Mosaic({ photos }: { photos: VisualItem[] }) {
  return (
    <div className="room-mosaic">
      <ImageGrid
        key={photos[0].src + photos.length}
        items={photos.map(({ src, alt, width, height }) => ({
          src,
          alt,
          width,
          height,
        }))}
        columns={4}
        zoomable
      />
    </div>
  );
}

export function RoomLibrary({ expanded = false }: { expanded?: boolean }) {
  const [selection, set] = useState<number | null>(expanded ? 0 : null);
  const region = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  function open(i: number, from: HTMLButtonElement) {
    trigger.current = from;
    set(i);
    requestAnimationFrame(() => {
      region.current?.focus({ preventScroll: true });
      region.current?.scrollIntoView({ block: "start" });
    });
  }
  return (
    <div className="room-library" data-service="visualisation-image-production">
      {!expanded && (
        <Rail title="Interior collections" className="shelves rooms">
          {collections.map(({ name, photos }, i) => {
            const photo = i === 0 ? rooms[1] : i === 2 ? rooms[2] : photos[0];
            return (
              <button
                key={name}
                type="button"
                className="sample-card room-board"
                aria-controls="open-rooms"
                aria-expanded={selection === i}
                onClick={(e) => open(i, e.currentTarget)}
              >
                <span className="sample-photo">
                  <PreviewImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 700px) 70vw, (max-width: 1024px) 47vw, (max-width: 1480px) 31vw, 472px"
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                    className="object-cover"
                  />
                </span>
                <span className="teasers" aria-hidden="true">
                  {photos
                    .filter((v) => v.src !== photo.src)
                    .slice(0, 3)
                    .map((v) => (
                      <span key={v.src}>
                        <PreviewImage
                          alt=""
                          src={v.src}
                          fill
                          className="object-cover"
                          sizes="(max-width: 700px) 23vw, 160px"
                        />
                      </span>
                    ))}
                </span>
                <span className="sample-line">
                  <b>{name}</b>
                  <small>{photos.length} images</small>
                </span>
                <span className="open-label">
                  {i === 0 ? "View all interiors" : "Open collection"}
                </span>
              </button>
            );
          })}
        </Rail>
      )}
      <div
        ref={region}
        tabIndex={-1}
        id="open-rooms"
        hidden={selection === null}
      >
        {selection !== null && (
          <>
            <div className="library-tools">
              <div className="room-options">
                {collections.map(({ name }, i) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => set(i)}
                    aria-pressed={selection === i}
                  >
                    {name}
                  </button>
                ))}
              </div>
              {!expanded && (
                <button
                  type="button"
                  className="close-rooms"
                  onClick={() => {
                    set(null);
                    trigger.current?.focus();
                  }}
                >
                  Close
                </button>
              )}
            </div>
            <Mosaic photos={collections[selection].photos} />
          </>
        )}
      </div>
      <div className="sample-actions">
        <a href={order} rel="noreferrer" target="_blank">
          Order renders · $10 per image
        </a>
        <Link
          className="studio-link"
          href="/services/visualisation-image-production#gallery"
        >
          All {VISUALS.length} images
        </Link>
      </div>
    </div>
  );
}

export function ArtLibrary() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="art-library">
      <Rail title="Illustrations and objects" className="shelves illustrations">
        {art.map((v, i) => (
          <button
            type="button"
            key={v.src}
            className="sample-card"
            onClick={() => setActive(i)}
          >
            <span className="sample-photo">
              <PreviewImage
                src={v.src}
                alt={v.alt}
                fill
                sizes="(max-width: 700px) 70vw, (max-width: 1024px) 47vw, (max-width: 1480px) 31vw, 472px"
                className="object-cover"
              />
            </span>
            <span className="sample-line">
              <b>{v.title.split(" — ")[0]}</b>
            </span>
          </button>
        ))}
      </Rail>
      <Lightbox
        items={art}
        index={active}
        onIndexChange={setActive}
        onClose={() => setActive(null)}
        zoomable
      />
      <details id="all-illustrations">
        <summary>All {art.length} illustrations &amp; objects</summary>
        <Mosaic photos={art} />
      </details>
    </div>
  );
}
