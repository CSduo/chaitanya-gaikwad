"use client";
import { useState } from "react";

import { Lightbox, type LightboxItem } from "@/components/media/viewers";
import { PreviewImage } from "@/components/media/PreviewImage";
import Link from "next/link";

export function GalleryPlate({
  items,
  heading,
  description,
  href,
  action,
  first = false,
  technical = false,
}: {
  items: LightboxItem[];
  heading: string;
  description: string;
  href: string;
  action: string;
  first?: boolean;
  technical?: boolean;
}) {
  const [index, select] = useState<number | null>(null);
  const [active, display] = useState(0);
  const image = items[active];
  return (
    <article
      className={"gallery-plate" + (technical ? " plate-technical" : "")}
    >
      <button
        type="button"
        className="plate-art"
        onClick={() => select(active)}
        aria-label={"Enlarge " + image.alt}
      >
        <PreviewImage
          src={image.src}
          alt={image.alt}
          fill
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : undefined}
          sizes="(max-width: 760px) 94vw, (max-width: 1536px) 48vw, 740px"
          className={technical ? "object-contain" : "object-cover"}
        />
        <span className="plate-enlarge">Enlarge</span>
      </button>
      <div className="plate-info">
        <div>
          <p className="label">
            XIYÀTO / {technical ? "Technical drawings" : "Studio study"}
          </p>
          <h2>{heading}</h2>
          <p className="plate-desc">{description}</p>
          <Link href={href} className="studio-link">
            {action}
          </Link>
        </div>
        {items.length > 1 && (
          <div
            className="plate-picks"
            role="group"
            aria-label={heading + " views"}
          >
            {items.map((im, i) => (
              <button
                type="button"
                key={im.src}
                onClick={() => display(i)}
                aria-pressed={i === active}
                aria-label={"Show " + im.alt}
              >
                <PreviewImage
                  src={im.src}
                  alt=""
                  width={160}
                  height={112}
                  sizes="85px"
                  className={technical ? "object-contain" : "object-cover"}
                />
              </button>
            ))}
          </div>
        )}
      </div>
      <Lightbox
        items={items}
        index={index}
        onIndexChange={(i) => {
          select(i);
          display(i);
        }}
        onClose={() => select(null)}
        zoomable
      />
    </article>
  );
}
