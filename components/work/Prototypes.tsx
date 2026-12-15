"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/media/viewers";
import { conceptImage, type Prototype } from "@/lib/web-work";

const listen = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
};
export function PrototypeView({
  project: d,
  charts,
}: {
  project: Prototype;
  charts?: React.ReactNode[];
}) {
  const view = useSyncExternalStore(
    listen,
    () => Number(new URLSearchParams(window.location.search).get("view")),
    () => 0,
  );
  const [picked, select] = useState<number | null>(null);
  const index = picked ?? ([0, 1, 2].includes(view) ? view : 0);
  const [viewer, open] = useState<number | null>(null);
  const [variant, setVariant] = useState("Standard");
  const [bag, setBag] = useState<{ label: string; price: number }[]>([]);
  const [saved, setSaved] = useState("");
  const kind = d.slug.slice(-2);
  const shop = kind === "04" || kind === "09";
  const pictures = d.images.map(conceptImage);
  const pic = pictures[index];
  const price =
    (kind === "04" ? [480, 220, 310] : [68, 95, 120])[index] +
    (variant === "Gift presentation" ? 12 : 0);
  const spec =
    "S05-" +
    (index + 1) +
    " · " +
    d.copy[index] +
    " · " +
    [1200, 420, 330][index] +
    " mm · illustrative dimensions only";
  return (
    <section
      className={"prototype variant-" + kind}
      aria-label="Interactive design concept"
    >
      <div className="proto-nav">
        <strong>{d.title}</strong>
        <span>{shop ? "Bag (" + bag.length + ")" : d.sector}</span>
      </div>
      <div className="proto-layout">
        <div className="proto-copy">
          <div className="proto-tabs">
            {d.tabs.map((t, i) => (
              <button
                key={t}
                aria-pressed={index === i}
                onClick={() => {
                  select(i);
                  setSaved("");
                  setVariant("Standard");
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <h2>{d.intro}</h2>
          <p aria-live="polite">{d.copy[index]}</p>
          {kind === "08" && <small>Words by XIYÀTO · {d.tabs[index]}</small>}
          {kind === "03" && (
            <details>
              <summary>About the work</summary>
              <p>
                XIYÀTO explores how the same fold reads in paper, metal and ink.
                These digital studies form the gallery’s first edition.
              </p>
            </details>
          )}
          {kind === "05" && (
            <>
              <p>{spec}</p>
              <a
                className="underline"
                download="sample-specification.txt"
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(spec)
                }
              >
                Download sample specification
              </a>
            </>
          )}
          {shop ? (
            <>
              <label>
                Presentation{" "}
                <select
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                >
                  <option>Standard</option>
                  <option>Gift presentation</option>
                </select>
              </label>
              <button
                className="proto-action"
                onClick={() =>
                  setBag((b) => [
                    ...b,
                    { label: d.tabs[index] + " · " + variant, price },
                  ])
                }
              >
                Add to bag · USD ${price}
              </button>
              <span aria-live="polite">
                {bag.length
                  ? bag.length +
                    " in bag · USD $" +
                    bag.reduce((sum, item) => sum + item.price, 0)
                  : "Empty bag"}{" "}
                · Demo only, no checkout
              </span>
              {bag.map((v, i) => (
                <div className="bag-item" key={i}>
                  {v.label} · USD ${v.price}
                  <button
                    aria-label={"Remove " + v.label}
                    onClick={() => setBag((b) => b.filter((_, j) => i !== j))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </>
          ) : kind === "08" ? (
            <button
              className="proto-action"
              onClick={() => select((index + 1) % 3)}
            >
              Next issue
            </button>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.querySelector("input")!;
                setSaved(
                  d.tabs[index] +
                    " · " +
                    input.value +
                    " · Draft only. Nothing sent.",
                );
              }}
            >
              <label>
                {kind === "06"
                  ? "Arrival date"
                  : kind === "05"
                    ? "Quantity"
                    : "Project note"}
                <input
                  autoComplete="off"
                  aria-label={
                    kind === "06"
                      ? "Arrival date"
                      : kind === "05"
                        ? "Quantity"
                        : "Project note"
                  }
                  data-draft="true"
                  type={
                    kind === "06" ? "date" : kind === "05" ? "number" : "text"
                  }
                  required
                  maxLength={100}
                  min={kind === "05" ? 1 : undefined}
                />
              </label>
              <button className="proto-action">
                {kind === "06"
                  ? "Preview stay request"
                  : kind === "05"
                    ? "Prepare RFQ"
                    : "Preview enquiry"}{" "}

              </button>
              <p role="status">{saved}</p>
            </form>
          )}
        </div>
        {pic ? (
          <button
            className="proto-image"
            type="button"
            onClick={() => open(index)}
            aria-label={"0" + (index + 1) + " / 03　＋ Enlarge " + pic.title}
          >
            <Image
              src={pic.src}
              fill
              alt={pic.alt}
              unoptimized
              loading="eager"
            />
            <span aria-hidden="true">0{index + 1} / 03　＋</span>
          </button>
        ) : (
          <div className="proto-chart">{charts?.[index]}</div>
        )}
      </div>
      <Lightbox
        items={pictures}
        index={viewer}
        onIndexChange={(i) => {
          open(i);
          select(i);
        }}
        onClose={() => open(null)}
        zoomable
      />
    </section>
  );
}
