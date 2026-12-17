import { WORKBOOKS, workbookPath } from "./lib/portfolio";
import type { NextConfig } from "next";
import { webProjects, concepts, webPath } from "./lib/web-work";

const securityHeaders = [
  ...(process.env.VERCEL_ENV === "preview" ? [{key:"X-Robots-Tag",value:"noindex, nofollow"}] : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/**
 * Production hosts that serve this deployment but must never compete with the
 * canonical domain. Only stable production aliases belong here: preview and
 * branch deployments (hosts containing "-git-" or a deployment hash) are left
 * alone so reviewers can still open them.
 *
 * - www.xiyato.uk: custom-domain alias.
 * - chaitanya-gaikwad.vercel.app: the Vercel project's public production alias
 *   (served full 200 duplicates of every page before this rule).
 * - chaitanya-gaikwad-xiyatosaanvi-2995s-projects.vercel.app: the team-scoped
 *   production alias (currently behind Vercel authentication; redirected for
 *   the day that protection is lifted).
 */
export const NON_CANONICAL_PRODUCTION_HOSTS = [
  "www.xiyato.uk",
  "chaitanya-gaikwad.vercel.app",
  "chaitanya-gaikwad-xiyatosaanvi-2995s-projects.vercel.app",
] as const;

/** `has.value` is an anchored regular expression, so dots are escaped. */
const hostPattern = (host: string) => host.replaceAll(".", "\\.");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: process.cwd() },

  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    deviceSizes: [360, 430, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 96, 128, 200, 256, 384, 512],
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Long-lived immutable caching for static media served from /public.
        source: "/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Research data previews and redacted workbook downloads are supporting
        // files for the research pages, not documents to rank on their own.
        source: "/media/:folder(data|downloads)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },

  async redirects() {
    return [
      // These historical www links have both a new path and a new host.
      // Take visitors straight to the retained material, in one hop.
      ...[
        ["/work/saudi-market-entry-lead-intelligence", "/services/b2b-lead-generation"],
        ["/work/research/automotive-showroom-lead-intelligence", "/work#sample-automotive-showroom-lead-intelligence"],
        ["/work/films/bingxi-factory-video", "/work#film"],
      ].map(([source, target]) => ({
        source,
        has: [{ type: "host" as const, value: hostPattern("www.xiyato.uk") }],
        destination: "https://xiyato.uk" + target,
        permanent: true as const,
      })),
      // ---- Host canonicalisation (www and production *.vercel.app -> apex) ----
      // /api/* is excluded so platform callers that use a deployment alias
      // (for example the scheduled cleanup cron) are never answered with a 308.
      ...NON_CANONICAL_PRODUCTION_HOSTS.map((host) => ({
        source: "/:path((?!api(?:/|$)).*)",
        has: [{ type: "host" as const, value: hostPattern(host) }],
        destination: "https://xiyato.uk/:path",
        permanent: true,
      })),

      ...WORKBOOKS.map(({ slug }) => ({
        source: "/work/research/" + slug,
        destination: workbookPath(slug),
        permanent: true as const,
      })),
      // Move every previous website address to its own gallery panel or the unified portfolio.
      ...webProjects.flatMap(({ slug }) => [
        ...[1, 2].map(view => ({
          source: "/work/websites/" + slug,
          has: [{ type: "query" as const, key: "view", value: String(view) }],
          destination: webPath(slug, view),
          permanent: true as const,
        })),
        { source: "/work/websites/" + slug, destination: webPath(slug), permanent: true as const },
      ]),
      ...concepts.map(({ slug }) => ({
        source: "/work/websites/" + slug,
        destination: "/work/websites",
        permanent: true as const,
      })),
      { source: "/work/sultanah-moon-chair-cinematic-campaign", destination: "/work/films/sultanah-co-moon-chair-cinematic-campaign", permanent: true },
      { source: "/work/creators/:slug", destination: "/work", permanent: true },

      // ---- Legacy path redirects (see REDIRECT_MAP_FINAL.md) ----
      { source: "/cad-automation", destination: "/services/cad-technical-production", permanent: true },
      { source: "/projects/videos", destination: "/services/ai-video-production", permanent: true },
      { source: "/projects/visualisations", destination: "/services/visualisation-image-production", permanent: true },
      { source: "/services/market-intelligence-research", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/projects/b2b-research", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/projects/b2b-research/:slug", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/projects/websites", destination: "/services/website-design-development", permanent: true },
      // Legacy portfolio hubs now land on the /work portfolio hub.
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/startup", destination: "/work", permanent: true },
      { source: "/about", destination: "/company", permanent: true },
      { source: "/company/about", destination: "/company", permanent: true },
      { source: "/legal", destination: "/legal/privacy", permanent: true },

      // ---- Service taxonomy canonicalisation & redirects ----
      // Parent paths implied by the specialism URLs (/services/<parent>/<page>).
      { source: "/services/visualisation", destination: "/services/visualisation-image-production", permanent: true },
      { source: "/services/cad", destination: "/services/cad-technical-production", permanent: true },
      { source: "/services/growth", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/services/growth-operations", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/services/growth-marketing-b2b", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/services/video-ai-film-editing", destination: "/services/ai-video-production", permanent: true },
      { source: "/services/visual-content", destination: "/services/visualisation-image-production", permanent: true },
      // Preserve old bookmarks without serving a second version of the rendering page.
      { source: "/guides", destination: "/services/visualisation-image-production", permanent: true },
      { source: "/guides/freelancer-vs-3d-visualisation-studio", destination: "/services/visualisation-image-production", permanent: true },

      // ---- Legacy work category and project redirects (resolves 404s) ----
      { source: "/work/technical-production", destination: "/services/cad-technical-production", permanent: true },
      { source: "/work/growth-b2b", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/work/automation", destination: "/services/automation-workflow-systems", permanent: true },
      // The retired factory film is no longer published. Its old bookmark
      // opens the consolidated film gallery, without reinstating the video.
      { source: "/work/films/bingxi-factory-video", destination: "/work#film", permanent: true },
      { source: "/work/video", destination: "/services/ai-video-production", permanent: true },
      { source: "/work/visualisation", destination: "/services/visualisation-image-production", permanent: true },
      { source: "/work/research", destination: "/work", permanent: true },
      { source: "/work/saudi-market-entry-lead-intelligence", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/work/hotel-linen-export-market-programme", destination: "/services/b2b-lead-generation", permanent: true },
      { source: "/work/automotive-showroom-target-mapping", destination: "/work#sample-automotive-showroom-lead-intelligence", permanent: true },

      // ---- Retired research workbook (removed Aug 2026; returned 404 with no redirect) ----
      { source: "/work/research/saudi-riyadh-jeddah-55-lead-intelligence", destination: "/services/growth/middle-east-market-intelligence", permanent: true },
    ];
  },
};

export default nextConfig;
