"use client";

import { useInView, useReducedMotion } from "./hooks";
import { WHATSAPP } from "@/lib/site";

export function LocationsPanel({
  locations,
}: {
  locations: { slug: string; name: string; summary: string; timezone?: string }[];
}) {
  const { ref, inView } = useInView<HTMLDivElement>("-15% 0px");
  const reduced = useReducedMotion();
  const on = inView || reduced;

  return (
    <div ref={ref} className="relative overflow-hidden py-8 sm:py-12">
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center px-4">
        <p className="label">Dual-Hub Collaboration</p>
        <h2 className="display mt-3 text-2xl sm:text-3xl lg:text-4xl text-ink">
          Working directly across UK &amp; India.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Continuous production and seamless client communication scheduled across UK, European, Middle Eastern, and Asian working hours.
        </p>
      </div>

      {/* Direct Connection Bridge Visualization */}
      <div className="relative mx-auto mt-6 max-w-4xl px-4">
        {/* Straight Connection Line (Desktop) */}
        <div className="hidden sm:flex items-center justify-between relative mb-6 px-12">
          <div className="h-3 w-3 rounded-full bg-ink ring-4 ring-paper-deep shrink-0" />
          <div className="relative flex-1 mx-4">
            <div className="h-[2px] w-full bg-rule-strong/70" />
            <div
              className="absolute inset-y-0 left-0 bg-accent transition-all duration-1000 ease-out"
              style={{ width: on ? "100%" : "0%" }}
            />
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-rule bg-paper px-3 py-0.5 shadow-2xs">
              <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink font-semibold whitespace-nowrap">
                Direct Production Bridge · Real-Time Handover
              </span>
            </div>
          </div>
          <div className="h-3 w-3 rounded-full bg-accent ring-4 ring-paper-deep shrink-0" />
        </div>

        {/* Dual Location Cards */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {locations.map((loc, i) => {
            const isUk = loc.slug === "united-kingdom";
            const wa = isUk ? WHATSAPP.uk : WHATSAPP.india;
            const tz = isUk ? "GMT / BST · London" : "IST (UTC+5:30) · Mumbai & Pune";
            const focus = isUk
              ? "Client consultation, creative direction & project scoping"
              : "Technical drafting, 3D visualization & research systems";

            return (
              <div
                key={loc.slug}
                className="relative flex flex-col justify-between rounded-xl border border-rule bg-surface p-3 sm:p-5 shadow-2xs transition-all hover:border-ink/50 hover:bg-paper-deep"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on ? "translateY(0)" : "translateY(12px)",
                  transition: reduced ? "none" : `all 500ms ease ${200 + i * 150}ms`,
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-accent">
                      {isUk ? "UK Client Coordination" : "Production Hub"}
                    </span>
                    <span className="rounded-full border border-rule bg-paper px-2.5 py-0.5 font-mono text-[0.5625rem] text-ink-muted">
                      {tz}
                    </span>
                  </div>

                  <h3 className="display mt-3 text-2xl text-ink">{loc.name}</h3>
                  <p className="mt-2 hidden text-xs leading-relaxed sm:block text-ink-muted">{loc.summary}</p>

                  <div className="mt-4 hidden rounded-md sm:block border border-rule/60 bg-paper/60 p-3">
                    <span className="block font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-faint">
                      Operational Focus
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-ink-soft">
                      {focus}
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-rule/60 pt-4">
                  <a
                    href={wa.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-between rounded-md border border-rule bg-paper px-2 py-2.5 text-[10px] sm:px-4 sm:text-xs text-ink transition-colors hover:border-ink/70 hover:bg-paper-deep"
                  >
                    <div className="flex min-w-0 items-center gap-1 sm:gap-2.5">

                      <span className="font-semibold text-ink group-hover:text-accent">
                        <span className="sm:hidden">WhatsApp</span><span className="hidden sm:inline">{wa.number}</span>
                      </span>
                    </div>

                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
