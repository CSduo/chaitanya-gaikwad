import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import Head from "next/head";
import { searchSummaries } from "@/lib/search-summaries";
import Image from "next/image";
import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { redactUrl } from "@/lib/analytics";
import { LanguageLinks } from "@/components/languages/LanguageLinks";
import { copy, editions, languageLinks, languageMenu, localizedPath, translatedSlugs,
  type Locale, type TranslatedSlug } from "@/lib/localization";
import { SITE, WHATSAPP } from "@/lib/site";
import { ORGANIZATION_ID, serviceSchema } from "@/lib/seo";
import { getServicePricing } from "@/lib/pricing";
import { VIDEOS, filmPath } from "@/lib/portfolio";
import styles from "@/components/languages/Service.module.css";

const websiteNames = {
  ar: { "web-redesign": "تحديث موقع", "web-build": "إنشاء موقع جديد" },
  de: { "web-redesign": "Redesign", "web-build": "Neue Website" },
  fr: { "web-redesign": "Refonte de site", "web-build": "Création de site" },
};

const media = {
  "website-design-development": [
    "/media/web/anvikshiki-home.webp", "/media/web/xiyora-v2.jpg", "/media/web/studio-v1-desktop.jpg",
  ],
  "cad-technical-production": [
    "/media/cad/mb-plan.png", "/media/cad/mb-wall-1.png", "/media/cad/mb-wall-2.png",
  ],
  "visualisation-image-production": [
    "/media/visual/collection-05-living-north-corrected.webp",
    "/media/visual/collection-01-kitchen-north.webp",
    "/media/visual/collection-29-chrome-lounge-chair.webp",
  ],
  "ai-video-production": [
    "sultanah-co-moon-chair-cinematic-campaign", "kozena-luxury-furniture-campaign",
    "room-transformation-interior-walkthrough",
  ],
} satisfies Record<TranslatedSlug, string[]>;

export const getStaticPaths: GetStaticPaths = () => ({
  paths: editions.map(({locale, slug}) => ({params:{locale, slug}})),
  fallback: false,
});

function buildProps(lang: Locale, slug: TranslatedSlug) {
  const {ui, services} = copy[lang];
  const s = services[slug];
  const path = localizedPath(lang, slug);
  const url = SITE.url + path;
  const original = "/services/" + slug;
  const alternates = languageLinks(SITE.url, path);
  if (!alternates || alternates[lang] !== url) throw new Error("Missing alternate " + path);
  const gallery = media[slug].map((src, i) => {
    const video = slug === "ai-video-production" ? VIDEOS.find((v) => v.slug === src) : null;
    if (slug === "ai-video-production" && !video) throw new Error("Missing film " + src);
    return {
      image: video?.poster ?? src, alt: s.alts[i], video: video?.src ?? null,
      watch: video ? filmPath(video.slug) : null,
    };
  });
  const image = SITE.url + gallery[0].image;
  const prices = getServicePricing(slug);
  const scope = serviceSchema({name:s.label, description:s.description, path:original});
  const graph = {
    "@context":"https://schema.org",
    "@graph":[
      { "@type":"Organization", "@id":ORGANIZATION_ID, name:SITE.name, url:SITE.url, email:"hello@xiyato.uk" },
      { "@type":"WebPage", "@id":url+"#webpage", url, name:s.title, inLanguage:lang,
        description:s.description, mainEntity:{"@id":url+"#service"},
        translationOfWork:{"@type":"WebPage","@id":SITE.url+original+"#webpage",url:SITE.url+original,inLanguage:"en-GB"} },
      { "@type":"Service", "@id":url+"#service", name:s.title, serviceType:s.label,
        description:s.description, url, image, provider:{"@id":ORGANIZATION_ID}, areaServed:scope.areaServed,
        availableChannel:{"@type":"ServiceChannel",serviceUrl:url+"#contact"},
        ...(prices.length ? {offers:prices.map((price)=>({
          "@type":"Offer",url:url+"#pricing",
          ...(price.id === "web-build" || price.id === "web-redesign"
            ? { name: websiteNames[lang][price.id] } : { name:s.label, description:s.price }),
          priceSpecification:{"@type":"PriceSpecification", minPrice:price.amount, priceCurrency:price.currency},
        }))} : {}) },
    ],
  };
  const message = ui.message + " (" + s.title + ").\n" + url;
  const email = "hello@xiyato.uk";
  const mail = "mailto:" + email + "?subject=" + encodeURIComponent(ui.mailSubject + " · " + s.label)
    + "&body=" + encodeURIComponent(message);
  return {
    lang, ui, s, url, image, original, alternates, gallery, email, mail,
    summary:searchSummaries[path] ?? s.description,
    title:s.title + " | " + SITE.name,
    ogLocale:({ar:"ar_AE",de:"de_DE",fr:"fr_FR"})[lang],
    json: JSON.stringify(graph).replace(/</g,"\\u003c"),
    whatsapp: WHATSAPP.uk.plain + "?text=" + encodeURIComponent(message),
    links:languageMenu(slug),
    others:translatedSlugs.filter((k)=>k!==slug).map((k)=>({href:localizedPath(lang,k),label:services[k].label})),
  };
}

export const getStaticProps: GetStaticProps<ReturnType<typeof buildProps>> = ({params}) => {
  const entry = editions.find(({locale, slug}) => params?.locale === locale && params.slug === slug);
  if (!entry) return { notFound:true };
  return { props:buildProps(entry.locale, entry.slug) };
};

type Props = InferGetStaticPropsType<typeof getStaticProps>;
export default function TranslatedService(props: Props) {
  const { lang, ui, s, url, image, title, alternates, gallery, original, links, others } = props;
  const [selection,setSelection] = useState(0);
  const active = gallery[selection];
  return (
    <div className={styles.page}>
      <Analytics beforeSend={event => ({ ...event, url: redactUrl(event.url) })} />
      <TrackingScripts />
      <Head>
        <title>{title}</title>
        <meta name="description" content={props.summary} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/brand/emblem-32.png" />
        <link rel="canonical" href={url} />
        {Object.entries(alternates).map(([code,href]) =>
          <link key={code} rel="alternate" hrefLang={code} href={href} />
        )}
        <meta property="og:site_name" content="XIYÀTO" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={props.ogLocale} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={gallery[0].alt} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={props.summary} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={props.summary} />
        <meta name="twitter:image" content={image} />
      </Head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:props.json}} />
      <a href="#main" className={styles.skip}>{ui.skip}</a>
      <header className={styles.header}>
        <Link prefetch={false} href="/" aria-label={"XIYÀTO · "+ui.home} className={styles.logo} dir="ltr">XIYÀTO</Link>
        <LanguageLinks current={lang} label={ui.language} links={links} />
      </header>
      <main id="main">
        <div className={styles.intro}>
          <section>
            <p className={styles.label}>{s.label}</p>
            <h1>{s.heading}</h1>
            <p>{s.description}</p>
            <div className={styles.actions}>
              <a className={styles.wa} href={props.whatsapp}>{ui.wa}</a>
              <a href="#contact">{s.cta}</a>
            </div>
          </section>
          <section aria-label={ui.examples} className={styles.gallery}>
            <div className={styles.stage}>
              {active.video ? (
                <video key={active.video} aria-label={active.alt} src={active.video}
                  preload="none" poster={active.image} controls playsInline>
                  <track kind="captions" src={active.video.replace(/\.mp4$/, ".en.vtt")} srcLang="en" label="English" />
                </video>
              ) : (
                <a href={active.image}>
                  <Image src={active.image} alt={active.alt} fill
                    sizes="(min-width: 1180px) 600px, (min-width: 820px) 53vw, 94vw" loading="eager" />
                </a>
              )}
            </div>
            <div className={styles.caption} aria-live="polite"><span>{active.alt}</span>
              <bdi dir="ltr">0{selection+1} / 03</bdi>
            </div>
            <div className={styles.thumbs}>
              {gallery.map((item,i) => (
                <a key={item.image} href={item.watch ?? item.image}
                  aria-current={selection===i ? "true":undefined}
                  onClick={(ev)=>{
                    if(ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
                    ev.preventDefault();
                    setSelection(i);
                  }}>
                  <Image src={item.image} alt={item.alt} fill sizes="100px" />
                </a>
              ))}
            </div>
            <a href={original} hrefLang="en-GB" className={styles.more}>{ui.more}</a>
          </section>
        </div>
        <div className={styles.scope}>
          <section><h2>{ui.brief}</h2><p>{s.brief}</p></section>
          <section><h2>{ui.scope}</h2><p>{s.scope}</p></section>
          <section id="pricing"><h2>{ui.rate}</h2><p>{s.price}</p></section>
        </div>
        <section id="contact" className={styles.contact}>
          <h2>{ui.contact}</h2><p>{ui.intro}</p>
          <div className={styles.actions}>
            <a className={styles.wa} href={props.whatsapp}>{ui.wa}</a>
            <a href={props.mail}>{ui.email}</a>
          </div>
          <p className={styles.small}>{ui.privacy} {ui.fallback} <bdi dir="ltr">{props.email}</bdi></p>
        </section>
      </main>
      <footer className={styles.footer}>
        <nav aria-label={ui.nav}>{others.map(({href,label})=>
          <a key={href} href={href}>{label}</a>)}</nav>
        <p>{ui.studio}</p>
        <nav>
          <Link prefetch={false} href="/legal/privacy" hrefLang="en-GB">{ui.privacyLink}</Link>
          <Link prefetch={false} href="/legal/terms" hrefLang="en-GB">{ui.terms}</Link>
        </nav>
      </footer>
    </div>
  );
}
