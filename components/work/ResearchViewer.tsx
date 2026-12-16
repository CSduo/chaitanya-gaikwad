"use client";

import { useSyncExternalStore } from "react";
import { DataViewer } from "@/components/media/DataViewer";

function subscribe(changed: () => void) {
  window.addEventListener("hashchange", changed);
  return () => window.removeEventListener("hashchange", changed);
}
const getHash = () => location.hash;
const serverHash = () => "";

/** Fetch the selected redacted workbook only after the reader opens it. */
export function ResearchViewer({id, ...props}: {
  id: string;
  title: string;
  dataUrl: string;
  downloadUrl: string;
}) {
  const hash = useSyncExternalStore(subscribe, getHash, serverHash);
  return hash === "#" + id ? <DataViewer {...props} /> : null;
}
