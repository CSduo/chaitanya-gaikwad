export type DesignPlate = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type DesignCollection = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  cover: DesignPlate;
  plates: DesignPlate[];
};

export const DESIGN_COLLECTIONS: DesignCollection[] = [
  {
    "slug": "venice-art-catalogue",
    "title": "Venice Gallery Art Catalogue",
    "kind": "Exhibition catalogue",
    "year": "2025",
    "summary": "Print and digital exhibition catalogue balancing deep green covers, editorial pacing, and contemporary art spreads.",
    "cover": {
      "src": "/media/design/venice-art-catalogue/plate-01.webp",
      "width": 1600,
      "height": 1067,
      "alt": "Venice Gallery Art Catalogue — spread 01"
    },
    "plates": [
      {
        "src": "/media/design/venice-art-catalogue/plate-01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Venice Gallery Art Catalogue — spread 01"
      },
      {
        "src": "/media/design/venice-art-catalogue/plate-02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Venice Gallery Art Catalogue — spread 02"
      },
      {
        "src": "/media/design/venice-art-catalogue/plate-03.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Venice Gallery Art Catalogue — spread 03"
      },
      {
        "src": "/media/design/venice-art-catalogue/plate-04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Venice Gallery Art Catalogue — spread 04"
      }
    ]
  },
  {
    "slug": "fashion-editorial-book",
    "title": "Fashion Editorial Hardcover",
    "kind": "Lookbook & print",
    "year": "2026",
    "summary": "Collectible hardcover fashion catalogue built with restrained Italian editorial typography and sculpted white space.",
    "cover": {
      "src": "/media/design/fashion-editorial-book/plate-01.webp",
      "width": 1600,
      "height": 1067,
      "alt": "Fashion Editorial Hardcover — spread 01"
    },
    "plates": [
      {
        "src": "/media/design/fashion-editorial-book/plate-01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Fashion Editorial Hardcover — spread 01"
      },
      {
        "src": "/media/design/fashion-editorial-book/plate-02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Fashion Editorial Hardcover — spread 02"
      },
      {
        "src": "/media/design/fashion-editorial-book/plate-03.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Fashion Editorial Hardcover — spread 03"
      }
    ]
  },
  {
    "slug": "heritage-hardcover-book",
    "title": "Heritage Hardcover Monograph",
    "kind": "Book design",
    "year": "2026",
    "summary": "Hardcover craft monograph pairing classical typographic proportions with archival photographic spreads.",
    "cover": {
      "src": "/media/design/heritage-hardcover-book/plate-01.webp",
      "width": 1600,
      "height": 1200,
      "alt": "Heritage Hardcover Monograph — spread 01"
    },
    "plates": [
      {
        "src": "/media/design/heritage-hardcover-book/plate-01.webp",
        "width": 1600,
        "height": 1200,
        "alt": "Heritage Hardcover Monograph — spread 01"
      },
      {
        "src": "/media/design/heritage-hardcover-book/plate-02.webp",
        "width": 1600,
        "height": 1200,
        "alt": "Heritage Hardcover Monograph — spread 02"
      },
      {
        "src": "/media/design/heritage-hardcover-book/plate-03.webp",
        "width": 1600,
        "height": 1200,
        "alt": "Heritage Hardcover Monograph — spread 03"
      },
      {
        "src": "/media/design/heritage-hardcover-book/plate-04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Heritage Hardcover Monograph — spread 04"
      },
      {
        "src": "/media/design/heritage-hardcover-book/plate-05.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Heritage Hardcover Monograph — spread 05"
      }
    ]
  },
  {
    "slug": "freight-magazine-issue-04",
    "title": "Editorial Magazine System",
    "kind": "Editorial & periodical",
    "year": "2026",
    "summary": "Multi-column editorial magazine system uniting structured grids, data callouts and full-bleed spreads.",
    "cover": {
      "src": "/media/design/freight-magazine-issue-04/plate-01.webp",
      "width": 1600,
      "height": 1068,
      "alt": "Editorial Magazine System — spread 01"
    },
    "plates": [
      {
        "src": "/media/design/freight-magazine-issue-04/plate-01.webp",
        "width": 1600,
        "height": 1068,
        "alt": "Editorial Magazine System — spread 01"
      },
      {
        "src": "/media/design/freight-magazine-issue-04/plate-02.webp",
        "width": 1600,
        "height": 1068,
        "alt": "Editorial Magazine System — spread 02"
      },
      {
        "src": "/media/design/freight-magazine-issue-04/plate-03.webp",
        "width": 1600,
        "height": 1068,
        "alt": "Editorial Magazine System — spread 03"
      },
      {
        "src": "/media/design/freight-magazine-issue-04/plate-04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Editorial Magazine System — spread 04"
      }
    ]
  },
  {
    "slug": "marine-art-catalogue",
    "title": "Marine Paintings Exhibition Catalogue",
    "kind": "Art publication",
    "year": "2021",
    "summary": "Nineteen-spread exhibition book layout framing coastal and maritime paintings in calm white margins.",
    "cover": {
      "src": "/media/design/marine-art-catalogue/plate-07.webp",
      "width": 1600,
      "height": 931,
      "alt": "Marine Paintings Exhibition Catalogue — spread 07"
    },
    "plates": [
      {
        "src": "/media/design/marine-art-catalogue/plate-01.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 01"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-02.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 02"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-03.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 03"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-04.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 04"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-05.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 05"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-06.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 06"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-07.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 07"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-08.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 08"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-09.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 09"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-10.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 10"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-11.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 11"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-12.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 12"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-13.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 13"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-14.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 14"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-15.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 15"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-16.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 16"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-17.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 17"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-18.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 18"
      },
      {
        "src": "/media/design/marine-art-catalogue/plate-19.webp",
        "width": 1600,
        "height": 931,
        "alt": "Marine Paintings Exhibition Catalogue — spread 19"
      }
    ]
  },
  {
    "slug": "typographic-poster-series",
    "title": "Typographic Poster Collection",
    "kind": "Graphic & poster design",
    "year": "2024",
    "summary": "Experimental print and typographic poster series exploring modular grid contrast and colour rhythm.",
    "cover": {
      "src": "/media/design/typographic-poster-series/plate-01.webp",
      "width": 1280,
      "height": 4954,
      "alt": "Typographic Poster Collection — spread 01"
    },
    "plates": [
      {
        "src": "/media/design/typographic-poster-series/plate-01.webp",
        "width": 1280,
        "height": 4954,
        "alt": "Typographic Poster Collection — spread 01"
      },
      {
        "src": "/media/design/typographic-poster-series/plate-02.webp",
        "width": 1280,
        "height": 4205,
        "alt": "Typographic Poster Collection — spread 02"
      },
      {
        "src": "/media/design/typographic-poster-series/plate-03.webp",
        "width": 1280,
        "height": 3701,
        "alt": "Typographic Poster Collection — spread 03"
      },
      {
        "src": "/media/design/typographic-poster-series/plate-04.webp",
        "width": 1280,
        "height": 4186,
        "alt": "Typographic Poster Collection — spread 04"
      }
    ]
  }
];

export function allDesignPlateImages(): string[] {
  return DESIGN_COLLECTIONS.flatMap((item) => item.plates.map((p) => p.src));
}
