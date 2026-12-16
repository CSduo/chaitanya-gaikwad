import { WEBSITES } from "./portfolio";
import { NEW_VISUALS } from "./new-visuals";
import { WEB_SHOWCASES } from "./web-showcases";

type Concept = {
  slug: string;
  title: string;
  sector: string;
  intro: string;
  action: string;
  tabs: string[];
  images: number[];
  copy: string[];
  status: "published" | "draft";
};
const briefs: Concept[] = [
  {
    slug: "courtyard-01",
    title: "Courtyard / 01",
    sector: "Architecture",
    intro: "A quiet house built around one tree.",
    action: "Discuss this layout",
    tabs: ["House", "Plan", "Section"],
    images: [3, 39, 44],
    copy: [
      "The full-height opening turns the garden into the far wall of the kitchen.",
      "The rooms fold around an open court. The plan keeps the route to the garden clear.",
      "A low roof holds the living spaces together and leaves a gap for the canopy.",
    ],
    status: "published",
  },
  {
    slug: "rooms-02",
    title: "Rooms in shade",
    sector: "Interior design",
    intro: "A room for every hour.",
    action: "Request an interiors portfolio",
    tabs: ["Morning", "Afternoon", "Evening"],
    images: [6, 13, 18],
    copy: [
      "A pale floor carries the morning light into the seating area.",
      "Deep green and framed work give the sitting room a quieter centre.",
      "A reading chair sits beside the last daylight and a wall of books.",
    ],
    status: "published",
  },
  {
    slug: "edition-03",
    title: "Fold / Field",
    sector: "Art direction",
    intro: "Works on paper and metal.",
    action: "Discuss an artist catalogue",
    tabs: ["Cobalt", "Relief", "Ink"],
    images: [46, 45, 47],
    copy: [
      "An accordion of sharp folds interrupts a single band of blue.",
      "A silver surface catches the changing light along each crease.",
      "A black stroke dissolves into a pool of mineral blue.",
    ],
    status: "published",
  },
  {
    slug: "collection-04",
    title: "Object Nº 04",
    sector: "Furniture store",
    intro: "For the reading corner.",
    action: "Discuss a furniture store",
    tabs: ["Seating", "Lighting", "Tables"],
    images: [29, 30, 33],
    copy: [
      "Loop chair · chrome frame with deep green upholstery",
      "Fold lamp · a brushed metal shade shaped from one sheet",
      "Block table · clear edges and a cast green top",
    ],
    status: "published",
  },
  {
    slug: "specification-05",
    title: "Series 05",
    sector: "Export catalogue",
    intro: "Modular components for trade buyers.",
    action: "Discuss a trade catalogue",
    tabs: ["Shelf", "Light", "Frame"],
    images: [37, 32, 30],
    copy: [
      "Panel shelving · powder-coated steel and glass",
      "Pendant assembly · glazed ceramic shade",
      "Table lighting · folded sheet aluminium",
    ],
    status: "published",
  },
  {
    slug: "stay-06",
    title: "A day by the sea",
    sector: "Hospitality",
    intro: "Wake to the water.",
    action: "Plan a hotel website",
    tabs: ["Stay", "Dine", "Terrace"],
    images: [15, 22, 27],
    copy: [
      "A sea-facing room with a sheltered balcony and a slow start.",
      "The dining room opens to the garden for an early supper.",
      "Follow the stairs for the last light across the rooftops.",
    ],
    status: "published",
  },
  {
    slug: "ledger-07",
    title: "Order notes",
    sector: "Data consultancy",
    intro: "Where does a delivery slip?",
    action: "Discuss a reporting site",
    tabs: ["Orders", "Stock", "Receipts"],
    images: [],
    copy: [
      "Compare promised dates with actual arrivals.",
      "Reconcile inventory across warehouse locations.",
      "See monthly receipts from the same order fixture.",
    ],
    status: "published",
  },
  {
    slug: "journal-08",
    title: "The room index",
    sector: "Publishing",
    intro: "Notes on the places we gather.",
    action: "Plan an editorial platform",
    tabs: ["Issue 01", "Issue 02", "Issue 03"],
    images: [20, 21, 28],
    copy: [
      "Listening together. The long counter leaves just enough room for a conversation. The red walls take on the warmth of a record sleeve.",
      "A shared table. A single timber surface draws a loose collection of chairs into a working room. The light reaches both ends.",
      "Taking the stairs. A line of light moves up the concrete, making a new shape with every step.",
    ],
    status: "published",
  },
  {
    slug: "ritual-09",
    title: "Ritual / 09",
    sector: "Beauty & lifestyle",
    intro: "Small rituals, considered objects.",
    action: "Plan a product launch",
    tabs: ["Fragrance", "Vessels", "At home"],
    images: [34, 31, 35],
    copy: [
      "Botanical fragrance · green notes on a dry base",
      "Ribbed vessels · three forms in coloured glass",
      "Morning set · glazed stoneware for two",
    ],
    status: "published",
  },
  {
    slug: "sequence-10",
    title: "Still, then motion",
    sector: "Digital agency",
    intro: "Start with a single frame.",
    action: "Brief a creative website",
    tabs: ["Campaign", "Art direction", "Set design"],
    images: [36, 38, 19],
    copy: [
      "A portable speaker isolated against a quiet studio backdrop. The red dial sets the visual rhythm.",
      "A material palette built around contrast, from veined stone to brushed steel.",
      "A sculptural retail set framed by a pair of curved display walls.",
    ],
    status: "published",
  },
];
export const conceptImage = (id: number) =>
  NEW_VISUALS.find((v) => v.src.includes("collection-" + String(id).padStart(2, "0") + "-"))!;
export const canShowConcept = (d: Concept) =>
  d.status === "published" &&
  d.tabs.length === 3 &&
  d.tabs.length === d.copy.length &&
  (d.images.length === 3 || d.slug === "ledger-07") &&
  d.images.every((id) => Boolean(conceptImage(id)));
export const concepts = briefs.filter(canShowConcept);
export const screenId = (slug: string, view = 0) =>
  slug + (view === 1 || view === 2 ? "-view-" + view : "");
export const webPath = (slug: string, view = 0) => "/work/websites#" + screenId(slug, view);
export const screenImage = (slug: string, view = 0) =>
  "/media/web/lookbook-v2/" + slug + (view ? "-" + view : "") + ".jpg";
export const builtSites = [...WEBSITES].sort(
  (a, b) => Number(b.slug === "anvikshiki-journal") - Number(a.slug === "anvikshiki-journal"),
);
export const webProjects = [...builtSites, ...WEB_SHOWCASES];
export type Prototype = (typeof concepts)[number];

export const siteScreen = (slug: string) =>
  slug === "anvikshiki-journal" ? "/media/web/anvikshiki-desktop.webp" :
    slug === "export-brand-website" ? "/media/web/xiyora-v2.jpg" : "/media/web/studio-v1-desktop.jpg";
