"use client";
import { Rail } from "./Rail";
import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/media/viewers";
function MotionStudy({ item }: { item: LightboxItem }) {
  const [play, set] = useState(false);
  return (
    <div className="motion-study">
      <button
        type="button"
        className="studio-button"
        onClick={() => set(!play)}
      >
        {play ? "Stop motion study" : "Play motion study"}
      </button>
      {play && (
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          unoptimized
        />
      )}
    </div>
  );
}
export function CreatorGallery({ items }: { items: LightboxItem[] }) {
  const [index, focus] = useState<number | null>(null);
  const films = items.filter((item) => item.src.endsWith(".mp4"));
  const stills = items.filter(
    (item) => !item.src.endsWith(".gif") && !item.src.endsWith(".mp4"),
  );
  const motion = items.filter((item) => item.src.endsWith(".gif"));
  return (
    <>
      <Rail
        title="Project images"
        single
        className="contact-print"
        playingMedia={index !== null}
      >
        {stills.map((item, i) => (
          <figure key={item.src}>
            <a
              href={item.src}
              aria-label={"Enlarge " + item.alt}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                focus(i);
              }}
            >
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                alt={item.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                unoptimized
              />
            </a>
            <figcaption>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item.alt}
            </figcaption>
          </figure>
        ))}
      </Rail>
      {stills.length > 1 && (
        <div className="project-thumbs" aria-label="All images">
          {stills.map((im, i) => (
            <button
              type="button"
              key={im.src}
              aria-label={"Enlarge image " + (i + 1)}
              onClick={() => focus(i)}
            >
              <Image
                src={im.src}
                alt={im.alt}
                width={im.width}
                height={im.height}
                unoptimized
              />
            </button>
          ))}
        </div>
      )}
      {films.length > 0 && (
        <section className="video-plates">
          <h2>Project films</h2>
          <Rail title="Project films" auto={false} single>
            {films.map((item, i) => (
              <figure key={item.src}>
                <video
                  controls
                  playsInline
                  width={item.width}
                  height={item.height}
                  aria-label={item.alt}
                  preload="none"
                  poster={stills[Math.min(stills.length - 1, i + 1)].src}
                  onPlay={(e) => {
                    const target = e.currentTarget;
                    document.querySelectorAll("video").forEach((v) => {
                      if (v !== target) v.pause();
                    });
                  }}
                >
                  <source src={item.src} type="video/mp4" />
                  <track
                    default
                    kind="captions"
                    srcLang="en"
                    label="English"
                    src={item.src + ".vtt"}
                  />
                </video>
                <figcaption>{item.alt}</figcaption>
              </figure>
            ))}
          </Rail>
        </section>
      )}
      {motion.map((item) => (
        <MotionStudy key={item.src} item={item} />
      ))}
      <Lightbox
        items={stills}
        index={index}
        onIndexChange={focus}
        onClose={() => focus(null)}
        zoomable
      />
    </>
  );
}
