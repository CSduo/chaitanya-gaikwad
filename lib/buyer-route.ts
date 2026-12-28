import { offerDetails, type OfferSlug } from "./offers";

const serviceFamilies: Record<string, OfferSlug> = {
  cad: "cad-technical-production",
  growth: "b2b-lead-generation",
  visualisation: "visualisation-image-production",
};

/** Canonical enquiry destination for a known service or its proof. */
export function buyerService(path: string): OfferSlug | undefined {
  const clean = path.replace(/^\/(ar|fr|de)(?=\/services\/)/, "");
  if (clean === "/hire-a-cad-drafter" || clean === "/work/bahrain-luxury-interior-cad-package") return serviceFamilies.cad;
  if (clean === "/hire-a-3d-visualiser" || clean === "/work/interior-visualisation-studies") return serviceFamilies.visualisation;
  if (clean.startsWith("/work/films/")) return "ai-video-production";
  if (clean.startsWith("/work/automation/")) return "automation-workflow-systems";
  if (clean === "/work/websites") return "website-design-development";
  const [, area, slug] = clean.split("/");
  if (area !== "services" || !slug) return;
  if (Object.hasOwn(serviceFamilies, slug)) return serviceFamilies[slug];
  if (Object.hasOwn(offerDetails, slug)) return slug as OfferSlug;
}
