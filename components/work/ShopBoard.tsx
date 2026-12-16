"use client";

import { useState } from "react";
import Link from "next/link";
import { PreviewImage } from "@/components/media/PreviewImage";
import { Lightbox, type LightboxItem } from "@/components/media/viewers";
import { concepts } from "@/lib/web-work";

export function ShopBoard({ slug }: { slug: string }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const d = concepts.find((p) => p.slug === slug);
  if (!d || !["collection-04", "ritual-09", "edition-03"].includes(slug)) {
    return null;
  }

  const items: LightboxItem[] = d.tabs.map((label, i) => ({
    src: "/media/web/lookbook-v2/" + slug + (i ? "-" + i : "") + ".jpg",
    alt: d.title + " · " + label + " layout",
    width: 1500,
    height: 988,
    title: `${d.title} · ${label}`,
    caption: d.copy[i],
  }));

  const targetHref =
    slug === "edition-03" ? "/services/graphic-design" : "/services/ecommerce-development";

  return (
    <>
      <article className="shop-board" data-service={slug === "edition-03" ? "graphic-design" : "ecommerce-development"}>
        <div className="shop-title">
          <h3>
            {d.title} <small>· XIYÀTO showcase</small>
          </h3>
          <Link href={targetHref} className="studio-link">
            {slug === "edition-03" ? "Graphic design portfolio" : "Ecommerce storefronts"}
          </Link>
        </div>
        <div className="shop-views">
          {d.tabs.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="group relative block overflow-hidden text-left"
              aria-label={`Inspect ${d.title} ${label} layout`}
            >
              <PreviewImage
                src={items[i].src}
                width={1500}
                height={988}
                alt={items[i].alt}
                sizes={i === 0 ? "(max-width: 760px) 92vw, 52vw" : "(max-width: 760px) 46vw, 26vw"}
              />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </article>
      <Lightbox
        items={items}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        zoomable
      />
    </>
  );
}
