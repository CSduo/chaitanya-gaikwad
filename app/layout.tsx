import {direction} from "@/lib/localization";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/site/Header";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { Footer } from "@/components/site/Footer";
import { LegacyHashRedirect } from "@/components/site/LegacyHashRedirect";
import { JsonLd } from "@/components/ui/primitives";
import { siteGraphSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { ProjectContact } from "@/components/site/ProjectContact";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import "./globals.css";
import "./studio.css";
import "./mobile-portfolio.css";

// The same Latin WOFF2s as the studio's Google Fonts build. OFL files are in app/fonts.
const plexSans = localFont({
  src: "./fonts/ibmplexsans.woff2",
  weight: "400 600",
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibmplexmono-400.woff2", weight: "400" },
    { path: "./fonts/ibmplexmono-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const newsreader = localFont({
  src: "./fonts/newsreader.woff2",
  weight: "300 400",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    // One separator site-wide: "<page title> | XIYÀTO" (pageMetadata relies on it).
    default: `${SITE.name} | 3D Visualisation & Film Studio`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.defaultDescription,
  applicationName: SITE.name,
  authors: [{ name: "Xiyato Saanvi", url: "https://xiyato.uk/company/people" }],
  creator: "XIYÀTO",
  publisher: "XIYÀTO",
  category: "Business & Creative Production Services",
  formatDetection: { telephone: false, email: false, address: false },
  /*
    No canonical or hreflang here. Next.js merges metadata shallowly, so a root
    canonical leaked onto pages without their own (notably the 404 page) while
    every real route already sets a self-referencing canonical through
    pageMetadata(). Only pages with translated editions declare their own language links.
  */
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/emblem-32.png", type: "image/png", sizes: "32x32" },
      { url: "/brand/emblem-48.png", type: "image/png", sizes: "48x48" },
      { url: "/brand/emblem-256.png", type: "image/png", sizes: "256x256" },
      { url: "/brand/emblem-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/brand/emblem-180.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/brand/emblem-180.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    // Search Console meta token. The separate HTML-file token is served from
    // public/googleb531fd48b43d4f1b.html and is not a meta value.
    google: "IjQduuSOmYJmgmhyNk6YA2rpWUe2b5uaPPdpGb-fLFs",
    other: {
      // Bing Webmaster Tools, emitted once (also in public/BingSiteAuth.xml).
      "msvalidate.01": "c746da95e0c54178a9cb57f7229b19d4",
    },
  },
  /*
    No root robots either: every route sets its own through pageMetadata(), and
    a root value would sit beside the automatic noindex on the 404 page.
  */
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} | 3D Visualisation & Film Studio`,
    description: SITE.defaultDescription,
    locale: SITE.locale,
    images: [
      {
        url: `${SITE.url}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Technical, Creative & Growth Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | 3D Visualisation & Film Studio`,
    description: SITE.defaultDescription,
    images: [`${SITE.url}/opengraph-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={SITE.language} dir={direction(SITE.language)}
      className={`${plexSans.variable} ${plexMono.variable} ${newsreader.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <JsonLd data={siteGraphSchema()} />
        <LegacyHashRedirect />
        <TrackingScripts />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xs focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>

        <ProjectContact>
          <Header />
          <main id="main" className="flex-1 pb-16 lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
        </ProjectContact>
        <SiteAnalytics />
      </body>
    </html>
  );
}
