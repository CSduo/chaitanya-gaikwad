"use client";
import { useSyncExternalStore } from "react";
import { CreatorGallery } from "./CreatorGallery";
import type { LightboxItem } from "@/components/media/viewers";

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

// Only load the selected gallery. Credits and source links work without JavaScript.
export function InlineGallery({ anchor, items }: { anchor: string; items: LightboxItem[] }) {
  const selected = useSyncExternalStore(subscribe, () => location.hash === "#" + anchor, () => false);
  return selected ? <CreatorGallery items={items} /> : null;
}
