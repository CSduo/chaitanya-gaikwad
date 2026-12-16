"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP, getServiceWhatsAppHref } from "@/lib/site";

export function MobileActionBar() {
  const [territory, setTerritory] = useState<"uk" | "india">("uk");
  const pathname = usePathname();

  if(pathname==="/careers"||pathname==="/contact"||pathname.startsWith("/work/websites/"))return null;
  // Extract service slug if currently viewing a service page
  let serviceSlug: string | undefined;
  if (pathname.startsWith("/services/")) {
    const parts = pathname.replace("/services/", "").split("/");
    if (parts[0] === "cad" && parts[1]) {
      serviceSlug = "cad-technical-production";
    } else if (parts[0] === "growth" && parts[1]) {
      serviceSlug = "growth-marketing-b2b";
    } else if (parts[0] === "visualisation" && parts[1]) {
      serviceSlug = "visualisation-image-production";
    } else {
      serviceSlug = parts[0];
    }
  }

  const isUk = territory === "uk";
  const currentTel = isUk ? WHATSAPP.uk.tel : WHATSAPP.india.tel;
  const currentDisplayNumber = isUk ? WHATSAPP.uk.number : WHATSAPP.india.number;
  const currentWhatsAppHref = getServiceWhatsAppHref(serviceSlug, territory);

  return (
    <aside
      aria-label="Direct contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/95 backdrop-blur-md px-4 pt-2 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.12)] lg:hidden"
    >
      {/* Top region selector & trust signal */}
      <div className="mb-1.5 flex items-center justify-between px-1 text-[0.6875rem]">
        <span className="font-mono uppercase tracking-widest text-ink-muted">
          Contact
        </span>
        <div className="flex items-center gap-1 font-mono">
          <button
            type="button"
            onClick={() => setTerritory("uk")}
            className={
              "rounded px-1.5 py-0.5 text-[0.625rem] tracking-wider transition-colors " +
              (isUk
                ? "bg-ink text-paper font-semibold"
                : "text-ink-muted hover:text-ink")
            }
            aria-label="UK (+44) contact line" aria-pressed={isUk}
          >
            UK (+44)
          </button>
          <span className="text-rule-strong" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            onClick={() => setTerritory("india")}
            className={
              "rounded px-1.5 py-0.5 text-[0.625rem] tracking-wider transition-colors " +
              (!isUk
                ? "bg-ink text-paper font-semibold"
                : "text-ink-muted hover:text-ink")
            }
            aria-label="IN (+91) contact line" aria-pressed={!isUk}
          >
            IN (+91)
          </button>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <a
          href={currentTel}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xs border border-rule-strong bg-surface px-3 text-xs font-semibold tracking-tight text-ink transition-colors active:bg-paper-deep"
          aria-label={`Call ${isUk ? "UK" : "India"} directly at ${currentDisplayNumber}`}
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-ink-muted"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call {isUk ? "UK" : "India"}</span>
        </a>

        <a
          href={currentWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xs bg-ink px-3 text-xs font-semibold tracking-tight text-paper transition-colors active:bg-accent"
          aria-label={`WhatsApp XIYÀTO (${isUk ? "UK" : "India"})`}
        >

          <span>WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
