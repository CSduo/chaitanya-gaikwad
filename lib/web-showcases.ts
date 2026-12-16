export type ShowcaseScreen = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type WebShowcase = {
  slug: string;
  title: string;
  sector: string;
  category: "website-design-development" | "ecommerce-development";
  year: string;
  summary: string;
  cover: ShowcaseScreen;
  screens: ShowcaseScreen[];
};

export const WEB_SHOWCASES: WebShowcase[] = [
  {
    "slug": "horizon-interiors",
    "title": "Horizon Studio",
    "sector": "Architecture & interiors",
    "category": "website-design-development",
    "year": "2025",
    "summary": "Geometric portfolio website with project index, architectural plans, and responsive mobile views.",
    "cover": {
      "src": "/media/web/showcases/horizon-interiors/screen-01.webp",
      "width": 1600,
      "height": 1200,
      "alt": "Horizon Studio — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/horizon-interiors/screen-01.webp",
        "width": 1600,
        "height": 1200,
        "alt": "Horizon Studio — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-02.webp",
        "width": 1600,
        "height": 912,
        "alt": "Horizon Studio — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-03.webp",
        "width": 1600,
        "height": 1906,
        "alt": "Horizon Studio — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-04.webp",
        "width": 1600,
        "height": 962,
        "alt": "Horizon Studio — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-05.webp",
        "width": 1600,
        "height": 2024,
        "alt": "Horizon Studio — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-06.webp",
        "width": 1600,
        "height": 1902,
        "alt": "Horizon Studio — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-07.webp",
        "width": 1600,
        "height": 2272,
        "alt": "Horizon Studio — screen presentation 07"
      },
      {
        "src": "/media/web/showcases/horizon-interiors/screen-08.webp",
        "width": 1600,
        "height": 705,
        "alt": "Horizon Studio — screen presentation 08"
      }
    ]
  },
  {
    "slug": "noma-interiors",
    "title": "Nōma Studio",
    "sector": "Architecture & interiors",
    "category": "website-design-development",
    "year": "2025",
    "summary": "Minimal high-contrast interior studio site pairing full-bleed spatial imagery with restrained navigation.",
    "cover": {
      "src": "/media/web/showcases/noma-interiors/screen-01.webp",
      "width": 808,
      "height": 632,
      "alt": "Nōma Studio — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/noma-interiors/screen-01.webp",
        "width": 808,
        "height": 632,
        "alt": "Nōma Studio — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/noma-interiors/screen-02.webp",
        "width": 1600,
        "height": 2155,
        "alt": "Nōma Studio — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/noma-interiors/screen-03.webp",
        "width": 1600,
        "height": 2435,
        "alt": "Nōma Studio — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/noma-interiors/screen-04.webp",
        "width": 1600,
        "height": 3066,
        "alt": "Nōma Studio — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/noma-interiors/screen-05.webp",
        "width": 1600,
        "height": 3446,
        "alt": "Nōma Studio — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/noma-interiors/screen-06.webp",
        "width": 1600,
        "height": 3274,
        "alt": "Nōma Studio — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/noma-interiors/screen-07.webp",
        "width": 1600,
        "height": 2965,
        "alt": "Nōma Studio — screen presentation 07"
      }
    ]
  },
  {
    "slug": "coral-studio",
    "title": "CORAL Studio",
    "sector": "Architecture & interiors",
    "category": "website-design-development",
    "year": "2025",
    "summary": "Contemporary interior design studio showcase blending architectural visuals, editorial typography and mobile grids.",
    "cover": {
      "src": "/media/web/showcases/coral-studio/screen-01.webp",
      "width": 1600,
      "height": 1674,
      "alt": "CORAL Studio — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/coral-studio/screen-01.webp",
        "width": 1600,
        "height": 1674,
        "alt": "CORAL Studio — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-02.webp",
        "width": 1600,
        "height": 1722,
        "alt": "CORAL Studio — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-03.webp",
        "width": 1600,
        "height": 1663,
        "alt": "CORAL Studio — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-04.webp",
        "width": 1600,
        "height": 1228,
        "alt": "CORAL Studio — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-05.webp",
        "width": 1600,
        "height": 1538,
        "alt": "CORAL Studio — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-06.webp",
        "width": 1600,
        "height": 1388,
        "alt": "CORAL Studio — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-07.webp",
        "width": 1600,
        "height": 846,
        "alt": "CORAL Studio — screen presentation 07"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-08.webp",
        "width": 1600,
        "height": 1667,
        "alt": "CORAL Studio — screen presentation 08"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-09.webp",
        "width": 1600,
        "height": 1168,
        "alt": "CORAL Studio — screen presentation 09"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-10.webp",
        "width": 1600,
        "height": 900,
        "alt": "CORAL Studio — screen presentation 10"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-11.webp",
        "width": 1600,
        "height": 1471,
        "alt": "CORAL Studio — screen presentation 11"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-12.webp",
        "width": 1600,
        "height": 1278,
        "alt": "CORAL Studio — screen presentation 12"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-13.webp",
        "width": 1600,
        "height": 900,
        "alt": "CORAL Studio — screen presentation 13"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-14.webp",
        "width": 1600,
        "height": 1320,
        "alt": "CORAL Studio — screen presentation 14"
      },
      {
        "src": "/media/web/showcases/coral-studio/screen-15.webp",
        "width": 1600,
        "height": 900,
        "alt": "CORAL Studio — screen presentation 15"
      }
    ]
  },
  {
    "slug": "flux-fintech-saas",
    "title": "Flux SaaS Platform",
    "sector": "SaaS & dashboards",
    "category": "website-design-development",
    "year": "2026",
    "summary": "Financial analytics web platform and dark-mode account dashboard UI/UX across desktop, tablet and mobile.",
    "cover": {
      "src": "/media/web/showcases/flux-fintech-saas/screen-01.webp",
      "width": 1600,
      "height": 1193,
      "alt": "Flux SaaS Platform — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-01.webp",
        "width": 1600,
        "height": 1193,
        "alt": "Flux SaaS Platform — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-02.webp",
        "width": 1600,
        "height": 1193,
        "alt": "Flux SaaS Platform — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-03.webp",
        "width": 1600,
        "height": 785,
        "alt": "Flux SaaS Platform — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-04.webp",
        "width": 1600,
        "height": 981,
        "alt": "Flux SaaS Platform — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-05.webp",
        "width": 1600,
        "height": 1193,
        "alt": "Flux SaaS Platform — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-06.webp",
        "width": 1600,
        "height": 1193,
        "alt": "Flux SaaS Platform — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-07.webp",
        "width": 1280,
        "height": 3972,
        "alt": "Flux SaaS Platform — screen presentation 07"
      },
      {
        "src": "/media/web/showcases/flux-fintech-saas/screen-08.webp",
        "width": 1600,
        "height": 1339,
        "alt": "Flux SaaS Platform — screen presentation 08"
      }
    ]
  },
  {
    "slug": "concierge-services",
    "title": "Concierge & Travel",
    "sector": "Luxury & hospitality",
    "category": "website-design-development",
    "year": "2024",
    "summary": "Lifestyle concierge and bespoke travel interface pairing dark editorial contrast with refined typography.",
    "cover": {
      "src": "/media/web/showcases/concierge-services/screen-01.webp",
      "width": 1280,
      "height": 12314,
      "alt": "Concierge & Travel — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/concierge-services/screen-01.webp",
        "width": 1280,
        "height": 12314,
        "alt": "Concierge & Travel — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/concierge-services/screen-02.webp",
        "width": 1280,
        "height": 800,
        "alt": "Concierge & Travel — screen presentation 02"
      }
    ]
  },
  {
    "slug": "antique-exhibition",
    "title": "Antique Exhibition",
    "sector": "Culture & exhibitions",
    "category": "website-design-development",
    "year": "2023",
    "summary": "Cultural exhibition web experience with museum artefact imagery and structured programme views.",
    "cover": {
      "src": "/media/web/showcases/antique-exhibition/screen-01.webp",
      "width": 1280,
      "height": 3703,
      "alt": "Antique Exhibition — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/antique-exhibition/screen-01.webp",
        "width": 1280,
        "height": 3703,
        "alt": "Antique Exhibition — screen presentation 01"
      }
    ]
  },
  {
    "slug": "aftertrace-fragrance",
    "title": "Aftertrace Store",
    "sector": "Ecommerce & retail",
    "category": "ecommerce-development",
    "year": "2026",
    "summary": "Atmosphere-led niche perfume ecommerce store uniting editorial storytelling, collection shelves and mobile shopping.",
    "cover": {
      "src": "/media/web/showcases/aftertrace-fragrance/screen-01.webp",
      "width": 1600,
      "height": 925,
      "alt": "Aftertrace Store — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-01.webp",
        "width": 1600,
        "height": 925,
        "alt": "Aftertrace Store — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-02.webp",
        "width": 1600,
        "height": 1566,
        "alt": "Aftertrace Store — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-03.webp",
        "width": 1600,
        "height": 914,
        "alt": "Aftertrace Store — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-04.webp",
        "width": 1600,
        "height": 1347,
        "alt": "Aftertrace Store — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-05.webp",
        "width": 1600,
        "height": 1070,
        "alt": "Aftertrace Store — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-06.webp",
        "width": 1600,
        "height": 994,
        "alt": "Aftertrace Store — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-07.webp",
        "width": 1600,
        "height": 686,
        "alt": "Aftertrace Store — screen presentation 07"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-08.webp",
        "width": 1600,
        "height": 906,
        "alt": "Aftertrace Store — screen presentation 08"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-09.webp",
        "width": 1600,
        "height": 1107,
        "alt": "Aftertrace Store — screen presentation 09"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-10.webp",
        "width": 1600,
        "height": 707,
        "alt": "Aftertrace Store — screen presentation 10"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-11.webp",
        "width": 1600,
        "height": 1927,
        "alt": "Aftertrace Store — screen presentation 11"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-12.webp",
        "width": 1600,
        "height": 2154,
        "alt": "Aftertrace Store — screen presentation 12"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-13.webp",
        "width": 1600,
        "height": 793,
        "alt": "Aftertrace Store — screen presentation 13"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-14.webp",
        "width": 1600,
        "height": 1826,
        "alt": "Aftertrace Store — screen presentation 14"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-15.webp",
        "width": 1600,
        "height": 2111,
        "alt": "Aftertrace Store — screen presentation 15"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-16.webp",
        "width": 1600,
        "height": 2543,
        "alt": "Aftertrace Store — screen presentation 16"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-17.webp",
        "width": 1600,
        "height": 2235,
        "alt": "Aftertrace Store — screen presentation 17"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-18.webp",
        "width": 1600,
        "height": 2307,
        "alt": "Aftertrace Store — screen presentation 18"
      },
      {
        "src": "/media/web/showcases/aftertrace-fragrance/screen-19.webp",
        "width": 1600,
        "height": 1015,
        "alt": "Aftertrace Store — screen presentation 19"
      }
    ]
  },
  {
    "slug": "la-forme-furniture",
    "title": "La Forme Store",
    "sector": "Ecommerce & retail",
    "category": "ecommerce-development",
    "year": "2025",
    "summary": "Architectural furniture ecommerce platform with curated product grids, room scenes, comparison views and basket flow.",
    "cover": {
      "src": "/media/web/showcases/la-forme-furniture/screen-01.webp",
      "width": 1600,
      "height": 1410,
      "alt": "La Forme Store — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-01.webp",
        "width": 1600,
        "height": 1410,
        "alt": "La Forme Store — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-02.webp",
        "width": 1600,
        "height": 940,
        "alt": "La Forme Store — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-03.webp",
        "width": 1600,
        "height": 900,
        "alt": "La Forme Store — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-04.webp",
        "width": 1280,
        "height": 5686,
        "alt": "La Forme Store — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-05.webp",
        "width": 1600,
        "height": 900,
        "alt": "La Forme Store — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-06.webp",
        "width": 1600,
        "height": 2524,
        "alt": "La Forme Store — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-07.webp",
        "width": 1600,
        "height": 794,
        "alt": "La Forme Store — screen presentation 07"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-08.webp",
        "width": 1600,
        "height": 1067,
        "alt": "La Forme Store — screen presentation 08"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-09.webp",
        "width": 1600,
        "height": 2083,
        "alt": "La Forme Store — screen presentation 09"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-10.webp",
        "width": 1600,
        "height": 1068,
        "alt": "La Forme Store — screen presentation 10"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-11.webp",
        "width": 1600,
        "height": 2573,
        "alt": "La Forme Store — screen presentation 11"
      },
      {
        "src": "/media/web/showcases/la-forme-furniture/screen-12.webp",
        "width": 1600,
        "height": 896,
        "alt": "La Forme Store — screen presentation 12"
      }
    ]
  },
  {
    "slug": "lessence-perfumery",
    "title": "L'Essence Store",
    "sector": "Ecommerce & retail",
    "category": "ecommerce-development",
    "year": "2025",
    "summary": "Minimalist online perfumery store with fragrance filtering, scent profile product pages and streamlined checkout.",
    "cover": {
      "src": "/media/web/showcases/lessence-perfumery/screen-01.webp",
      "width": 1600,
      "height": 999,
      "alt": "L'Essence Store — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-01.webp",
        "width": 1600,
        "height": 999,
        "alt": "L'Essence Store — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-02.webp",
        "width": 1600,
        "height": 1199,
        "alt": "L'Essence Store — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-03.webp",
        "width": 1600,
        "height": 1812,
        "alt": "L'Essence Store — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-04.webp",
        "width": 1600,
        "height": 1061,
        "alt": "L'Essence Store — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-05.webp",
        "width": 1600,
        "height": 1064,
        "alt": "L'Essence Store — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-06.webp",
        "width": 1600,
        "height": 1790,
        "alt": "L'Essence Store — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-07.webp",
        "width": 1600,
        "height": 960,
        "alt": "L'Essence Store — screen presentation 07"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-08.webp",
        "width": 1600,
        "height": 442,
        "alt": "L'Essence Store — screen presentation 08"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-09.webp",
        "width": 1280,
        "height": 2951,
        "alt": "L'Essence Store — screen presentation 09"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-10.webp",
        "width": 1600,
        "height": 1848,
        "alt": "L'Essence Store — screen presentation 10"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-11.webp",
        "width": 1600,
        "height": 1156,
        "alt": "L'Essence Store — screen presentation 11"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-12.webp",
        "width": 1600,
        "height": 2266,
        "alt": "L'Essence Store — screen presentation 12"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-13.webp",
        "width": 1600,
        "height": 965,
        "alt": "L'Essence Store — screen presentation 13"
      },
      {
        "src": "/media/web/showcases/lessence-perfumery/screen-14.webp",
        "width": 1600,
        "height": 2062,
        "alt": "L'Essence Store — screen presentation 14"
      }
    ]
  },
  {
    "slug": "furnigo-store",
    "title": "FurniGo Concept",
    "sector": "Ecommerce & retail",
    "category": "ecommerce-development",
    "year": "2023",
    "summary": "Warm editorial furniture retail storefront covering category browsing, sofa specifications and mobile cart views.",
    "cover": {
      "src": "/media/web/showcases/furnigo-store/screen-01.webp",
      "width": 1280,
      "height": 5361,
      "alt": "FurniGo Concept — screen presentation 01"
    },
    "screens": [
      {
        "src": "/media/web/showcases/furnigo-store/screen-01.webp",
        "width": 1280,
        "height": 5361,
        "alt": "FurniGo Concept — screen presentation 01"
      },
      {
        "src": "/media/web/showcases/furnigo-store/screen-02.webp",
        "width": 1280,
        "height": 3445,
        "alt": "FurniGo Concept — screen presentation 02"
      },
      {
        "src": "/media/web/showcases/furnigo-store/screen-03.webp",
        "width": 1280,
        "height": 4642,
        "alt": "FurniGo Concept — screen presentation 03"
      },
      {
        "src": "/media/web/showcases/furnigo-store/screen-04.webp",
        "width": 720,
        "height": 900,
        "alt": "FurniGo Concept — screen presentation 04"
      },
      {
        "src": "/media/web/showcases/furnigo-store/screen-05.webp",
        "width": 1280,
        "height": 3174,
        "alt": "FurniGo Concept — screen presentation 05"
      },
      {
        "src": "/media/web/showcases/furnigo-store/screen-06.webp",
        "width": 720,
        "height": 720,
        "alt": "FurniGo Concept — screen presentation 06"
      },
      {
        "src": "/media/web/showcases/furnigo-store/screen-07.webp",
        "width": 1280,
        "height": 2885,
        "alt": "FurniGo Concept — screen presentation 07"
      }
    ]
  }
];

export function webShowcasesByCategory(category?: WebShowcase["category"]): WebShowcase[] {
  return category ? WEB_SHOWCASES.filter((item) => item.category === category) : WEB_SHOWCASES;
}

export function allShowcaseScreenImages(): string[] {
  return WEB_SHOWCASES.flatMap((item) => item.screens.map((s) => s.src));
}
