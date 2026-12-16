import Link from "next/link";
import Image from "next/image";
import {
  SITE,
  SOCIAL_CHANNELS,
  DIRECT_CHANNELS,
  publishedChannels,
} from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { hubCaseStudies, WORK_HUB_PATH } from "@/lib/case-studies";
import { HIRE_PATH, GUIDE_PATH, CAD_HIRE_PATH } from "@/lib/hire";
import {
  publishedLegalPages,
  publishedLocations,
  COMPANY_REGISTRATION,
} from "@/lib/company";
import { ConsentSettingsButton } from "@/components/analytics/SiteAnalytics";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[30px] items-center py-0.5 text-xs sm:text-sm text-ink-soft transition-colors hover:text-accent"
    >
      {children}
    </Link>
  );
}

export function Footer() {
  const legal = publishedLegalPages();
  const locations = publishedLocations();
  const emailChannels = publishedChannels();
  // Owner-specified copyright year (see SITE.copyrightYear), not the current year.

  return (
    <footer className="site-end border-t border-rule bg-paper">
      <div className="mx-auto w-full max-w-(--container-wide) px-5 sm:px-8 lg:px-12">
        {/* ---- Band 1: brand ---- */}
        <div className="flex flex-col gap-2 pt-5 lg:flex-row lg:items-start lg:justify-between lg:pb-4">
          <div className="max-w-md">
            <div className="flex items-center gap-3.5">
              <Image
                src="/brand/emblem-mark-256.png"
                alt=""
                width={38}
                height={38}
                className="media-clean h-9 w-9 shrink-0 sm:h-11 sm:w-11"
              />
              <div>
                <p className="display text-xl sm:text-2xl tracking-[0.14em] text-ink">{SITE.name}</p>
                {/* The plain spelling people type into search, shown once on every page. */}
                <p className="mt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-ink-muted">Xiyato · UK &amp; India</p>
              </div>
            </div>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ink-muted">{SITE.descriptor}</p>
          </div>
          {SOCIAL_CHANNELS.length > 0 ? (
            <details>
              <summary>Channels</summary>
              <ul className="space-y-0.5">
                {SOCIAL_CHANNELS.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[30px] items-center py-0.5 text-xs sm:text-sm text-ink-soft transition-colors hover:text-accent"
                    >
                      {c.label} — {c.value}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </div>

        {/* ---- Band 2: navigation (2x2 grid on mobile, 4 columns on desktop) ---- */}
        <div className="end-links border-t border-rule">
          <details>
            <summary>Work &amp; Portfolio</summary>
            <ul className="space-y-0.5">
              <li>
                <FooterLink href={WORK_HUB_PATH}>Portfolio overview</FooterLink>
              </li>
              {hubCaseStudies().map((study) => (
                <li key={study.slug}>
                  <FooterLink href={`/work/${study.slug}`}>{study.shortName}</FooterLink>
                </li>
              ))}
              <li><FooterLink href={`${WORK_HUB_PATH}#websites`}>Website builds</FooterLink></li>
              <li><FooterLink href="/work/data-technology">Data studies</FooterLink></li>
              <li><FooterLink href={`${WORK_HUB_PATH}#research`}>Archived samples</FooterLink></li>
            </ul>
          </details>

          <details>
            <summary>Services</summary>
            <ul className="space-y-0.5">
              <li>
                <FooterLink href="/services">Overview</FooterLink>
              </li>
              <li><FooterLink href="/data-technology">Data &amp; Technology</FooterLink></li>
              {SERVICES.filter(s=>s.division==="creative").map((s) => (
                <li key={s.slug}>
                  <FooterLink href={`/services/${s.slug}`}>{s.shortName}</FooterLink>
                </li>
              ))}
              <li><FooterLink href={HIRE_PATH}>Hire a 3D visualiser</FooterLink></li>
              <li><FooterLink href={CAD_HIRE_PATH}>Hire a CAD drafter</FooterLink></li>
              <li><FooterLink href={GUIDE_PATH}>Freelancer or studio guide</FooterLink></li>
            </ul>
          </details>

          <details>
            <summary>Company</summary>
            <ul className="space-y-0.5">
              <li>
                <FooterLink href="/company">Company</FooterLink>
              </li>
              <li>
                <FooterLink href="/company/people">Founder &amp; People</FooterLink>
              </li>
              <li>
                <FooterLink href="/company/locations">Locations</FooterLink>
              </li>
            </ul>
          </details>

          <details>
            <summary>Connect</summary>
            <ul className="space-y-0.5">
              <li>
                <FooterLink href="/contact">Contact</FooterLink>
              </li>
              <li>
                <FooterLink href="/careers">Careers</FooterLink>
              </li>
              {Array.from(new Set(emailChannels.map((c) => c.email).filter(Boolean))).map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex min-h-[30px] items-center py-0.5 text-xs sm:text-sm text-ink-soft transition-colors hover:text-accent"
                  >
                    {email}
                  </a>
                </li>
              ))}
              {DIRECT_CHANNELS.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[30px] items-center py-0.5 text-xs sm:text-sm text-ink-soft transition-colors hover:text-accent"
                  >
                    WhatsApp · {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>

        {/* ---- Band 3: locations ---- */}
        <div className="end-address border-t border-rule">
          {locations.map((loc) => (
            <details key={loc.slug}>
              <summary>{loc.name}</summary>
              {/* Address lines render only when a verified address exists. */}
              {loc.addressLines.length > 0 ? (
                <address className="not-italic text-xs sm:text-sm leading-relaxed text-ink-soft">
                  {loc.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              ) : (
                <p className="text-xs sm:text-sm leading-relaxed text-ink-muted">{loc.summary}</p>
              )}
              {loc.phone.map((p) => (
                <p key={p} className="mt-2 text-xs sm:text-sm text-ink-soft">
                  {p}
                </p>
              ))}
              {loc.timezone ? <p className="meta mt-1.5">{loc.timezone}</p> : null}
            </details>
          ))}
        </div>

        {/* ---- Band 4: legal ---- */}
        <div className="end-legal border-t border-rule py-3">
          {legal.length > 0 ? (
            <ul className="grid gap-0 sm:flex sm:gap-x-6">
              {legal.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/legal/${p.slug}`}
                    className="inline-flex min-h-[44px] lg:min-h-[32px] items-center text-xs text-ink-muted transition-colors hover:text-accent"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
              {/* Only rendered when GA4 is configured (it is the only cookie-setting tool). */}
              <li className="empty:hidden">
                <ConsentSettingsButton className="inline-flex min-h-[44px] lg:min-h-[32px] items-center text-xs text-ink-muted transition-colors hover:text-accent" />
              </li>
            </ul>
          ) : null}

          <p className="meta mt-3">
            &copy; {SITE.copyrightYear} {SITE.name}
          </p>

          {/*
            Reserved legal / company information area.
            Renders nothing at all until formal registration details exist.
          */}
          {COMPANY_REGISTRATION ? (
            <div className="mt-6 max-w-2xl border-t border-rule pt-6">
              <p className="meta leading-relaxed">
                {COMPANY_REGISTRATION.legalName}
                {COMPANY_REGISTRATION.registrationNumber
                  ? ` · Registered number ${COMPANY_REGISTRATION.registrationNumber}`
                  : null}
                {COMPANY_REGISTRATION.vatNumber
                  ? ` · VAT ${COMPANY_REGISTRATION.vatNumber}`
                  : null}
              </p>
              {COMPANY_REGISTRATION.registeredOffice.length > 0 ? (
                <address className="meta mt-2 not-italic leading-relaxed">
                  {COMPANY_REGISTRATION.registeredOffice.join(", ")}
                </address>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
