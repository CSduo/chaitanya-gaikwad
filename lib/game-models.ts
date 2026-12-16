export type GameModel = {
  slug: string;
  title: string;
  kind: string;
  background: string;
  views: { src: string; width: number; height: number; title: string; alt: string }[];
};

export const GAME_SERVICE = "3d-modeling-for-games";
export const modelThumbnail = (src: string) => src.replace(/\.webp$/, "-thumb.webp");

export const spacecraft: GameModel = {
  slug: "nullstrike",
  title: "Nullstrike",
  kind: "Client spacecraft",
  background: "#131c22",
  views: [
    {
      title: "Hero",
      src: "/media/game-models/nullstrike-hero.webp",
      alt: "Orange Nullstrike spacecraft with a dark canopy and swept wings",
      width: 2000, height: 1500,
    },
    {
      title: "Rear view",
      src: "/media/game-models/nullstrike-rear.webp",
      alt: "Three engines and tail surfaces seen from behind the spacecraft",
      width: 1600, height: 1200,
    },
    {
      title: "Canopy",
      src: "/media/game-models/nullstrike-canopy.webp",
      alt: "Black canopy set into the orange nose of the spacecraft",
      width: 1600, height: 1200,
    },
    {
      title: "Engine detail",
      src: "/media/game-models/nullstrike-engines.webp",
      alt: "Rear housing and the illuminated rims of the three engines",
      width: 1600, height: 1200,
    },
    {
      title: "Front three-quarter",
      src: "/media/game-models/nullstrike-front-quarter.webp",
      alt: "Front view of the spacecraft from above, showing the raised side pods",
      width: 1600, height: 1200,
    },
    {
      title: "Opposite view",
      src: "/media/game-models/nullstrike-opposite.webp",
      alt: "Nullstrike from the opposite side, looking down the nose",
      width: 1600, height: 1200,
    },
    {
      title: "Top view",
      src: "/media/game-models/nullstrike-top.webp",
      alt: "Plan view of the ship showing the swept wing outline",
      width: 1400, height: 1600,
    },
    {
      title: "Underside",
      src: "/media/game-models/nullstrike-underside.webp",
      alt: "Lower hull, showing the graphite centre panel between the wings",
      width: 1400, height: 1600,
    },
    {
      title: "Side profile",
      src: "/media/game-models/nullstrike-side.webp",
      alt: "Long side profile of the spacecraft with its pointed nose",
      width: 1600, height: 800,
    },
    {
      title: "Front view",
      src: "/media/game-models/nullstrike-front.webp",
      alt: "Head-on view showing the span and height of the wings",
      width: 1600, height: 700,
    },
    {
      title: "Rear elevation",
      src: "/media/game-models/nullstrike-back.webp",
      alt: "Straight rear view showing three engine bells",
      width: 1600, height: 700,
    },
    {
      title: "Full mesh",
      src: "/media/game-models/nullstrike-lod0.webp",
      alt: "Wireframe of the detailed ship model with 16,812 triangles",
      width: 1600, height: 1200,
    },
    {
      title: "Reduced mesh",
      src: "/media/game-models/nullstrike-lod1.webp",
      alt: "Wireframe of the lighter ship model with 7,406 triangles",
      width: 1600, height: 1200,
    },
    {
      title: "Detail comparison",
      src: "/media/game-models/nullstrike-comparison.webp",
      alt: "Side-by-side renders of the two levels of detail",
      width: 2400, height: 1250,
    },
    {
      title: "UV layout · LOD 0",
      src: "/media/game-models/nullstrike-uv0.webp",
      alt: "Unwrapped UV islands for the full-detail spacecraft",
      width: 2048, height: 2048,
    },
    {
      title: "UV layout · LOD 1",
      src: "/media/game-models/nullstrike-uv1.webp",
      alt: "Unwrapped UV islands for the reduced spacecraft mesh",
      width: 2048, height: 2048,
    },
    {
      title: "Review sheet",
      src: "/media/game-models/nullstrike-overview.webp",
      alt: "Nullstrike review sheet with silhouettes, details and both meshes",
      width: 2400, height: 2200,
    },
  ],
};

export const radio: GameModel = {
  slug: "harbour-radio",
  title: "Harbour Radio",
  kind: "Blender study",
  background: "#e8e5de",
  views: [
    {
      title: "Materials",
      src: "/media/game-models/harbour-radio.webp",
      alt: "Teal and ivory portable radio with an orange dial and folding handle",
      width: 1280, height: 1024,
    },
    {
      title: "Wireframe",
      src: "/media/game-models/harbour-radio-mesh.webp",
      alt: "Mesh edges around the speaker grille, tuning knobs and radio case",
      width: 1280, height: 1024,
    },
  ],
};
export const gameModels = [spacecraft, radio];
