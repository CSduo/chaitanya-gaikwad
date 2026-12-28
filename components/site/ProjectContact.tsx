"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { buyerService } from "@/lib/buyer-route";
import { getServiceWhatsAppHref } from "@/lib/site";
import { websiteBrief, webService, type WebGoal, type WebScope } from "@/lib/website-brief";

function useBriefSelection() {
  const [scope, setScope] = useState<WebScope>("web-build");
  const [goal, setGoal] = useState<WebGoal>("service-enquiries");
  return { scope, setScope, goal, setGoal };
}

const Selection = createContext<ReturnType<typeof useBriefSelection> | null>(null);

/** The header, mobile bar and inline quote share only the two public options. */
export function ProjectContact({ children }: { children: ReactNode }) {
  return <Selection.Provider value={useBriefSelection()}>{children}</Selection.Provider>;
}

export function useWebsiteSelection() {
  const value = useContext(Selection);
  if (!value) throw new Error("Missing project contact provider");
  return value;
}

export function useProjectWhatsApp(path: string, territory: "uk" | "india" = "uk") {
  const { scope, goal } = useWebsiteSelection();
  return path === "/services/" + webService
    ? websiteBrief(scope, goal).whatsapp(territory)
    : getServiceWhatsAppHref(buyerService(path), territory);
}
