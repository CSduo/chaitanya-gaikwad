import styles from "./LanguageLinks.module.css";

export type Languages = { lang: string; name: string; href: string }[];

export function LanguageLinks({ links, current, label }: {
  links: Languages; current: string; label: string;
}) {
  // Native document navigations let each destination set its own lang and dir.
  return (
    <nav aria-label={label} className={styles.languages} dir="ltr">
      {links.map(({lang, href, name}) =>
        lang === current
          ? <span key={lang} lang={lang} aria-current="page">{name}</span>
          : <a key={lang} lang={lang} hrefLang={lang} href={href}>{name}</a>
      )}
    </nav>
  );
}
