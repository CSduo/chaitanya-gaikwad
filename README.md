# XIYÀTO — Website

Marketing and business website for XIYÀTO, a production studio delivering websites, CAD, images, films and data services for businesses.

**Production:** https://xiyato.uk

---

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript, `strict` enabled |
| Styling | Tailwind CSS v4 (tokens declared in `app/globals.css`) |
| Fonts | `next/font` — Newsreader, IBM Plex Sans, IBM Plex Mono (self-hosted at build) |
| Rendering | Static prerendering; every route returns crawlable HTML |
| Hosting | Vercel |

Public pages are prerendered. `/api/enquiry` is a dynamic route handler.

---

## Getting started

```bash
npm ci
npm run dev          # http://localhost:3000
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

---

## Project structure

```
app/                      Routes (App Router)
  page.tsx                Home
  work/                   Work index + [slug] case studies
  services/               Services overview + [slug] service pages
  data-technology/        Technical services and studies
  company/                Company, people, locations
  careers/  contact/      Careers and contact
  legal/[slug]/           Legal pages, gated by publication flags
  api/enquiry/            Enquiry submission handler
  sitemap.ts robots.ts    Generated from the route data
  opengraph-image.png     Shared social card
components/
  site/                   Header, Footer, MobileNav, CTA, legacy hash shim
  work/                   Case-study cards, drawing set, gallery, video, filter
  forms/                  Enquiry and talent forms, field primitives
  ui/                     Layout and typographic primitives
lib/
  site.ts                 Brand, navigation, contact channels
  services.ts             Service registry, divisions and proof gates
  case-studies.ts         Case-study data model and records
  company.ts              People, locations, careers, legal publication state
  enquiry.ts              Shared form validation
  seo.ts                  Metadata and structured-data builders
public/media/             Curated production assets only
```

---

## Publishing and maintenance

- The 15 services draw their scope from `lib/offers.ts` and prices from `lib/pricing.ts`. The original six home chapters keep their fragment IDs. The data division includes the existing automation URL.
- Keep confidential source files, translations awaiting review and permissions outside this checkout. Publish only approved derivatives. The build checks proof IDs, caption files and concept assets in `scripts/check-publication.ts`. Review publication rights separately.
- The seven noindex research examples remain available under `/work/research`. Do not put raw records in public media. Web concepts use local state. They submit no payments or messages.
- English is the only routed locale. Provide reviewed copy, route rendering, native navigation and reciprocal language links before changing the registry. A language flag alone cannot publish a route.
- After a content commit use a full-history clone and run `npm run content:dates`. Commit the generated date file separately. Use `npm run content:dates:check` on CI.

## Configuration

Project and talent enquiries share a validated handler and use separate service lines. Configure ENQUIRY_PROVIDER_API_KEY, ENQUIRY_FROM_EMAIL, ENQUIRY_TO_EMAIL and ENQUIRY_TO_EMAIL_CAREERS in the hosting dashboard. Set DATABASE_URL for PostgreSQL persistence. A transient memory record cannot confirm a submission. The provider ID proves API acceptance only. Test actual receipt and reply routing with approved test inboxes.

Private attachments depend on STORAGE_BUCKET, STORAGE_ACCESS_KEY_ID, STORAGE_SECRET_ACCESS_KEY, STORAGE_ENDPOINT where applicable, STORAGE_REGION and the database. Configure CRON_SECRET and verify the 30-day purge. The filesystem fallback is for local development. Confirm the deployed request size limit before promising larger files.

Vercel Analytics and Speed Insights use redacted URLs. NEXT_PUBLIC_GA_MEASUREMENT_ID enables optional GA4 after analytics consent. Record qualified buyers, proposals and wins after manual review. A click or submitted form does not qualify a buyer.

## Release

Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Verify a protected preview, using Vercel Deployment Protection in addition to its noindex header. Check keyboard, mobile, attachments, email, provider ID and durable records. Record the current production deployment for rollback. Use an authorized release only after rights, privacy and delivery checks pass.

The discovery workflow runs an audit against the live canonical domain before notifications. Only use `npm run submit:indexnow -- --dry-run` in a preview. Set Search Console credentials in the protected production integration. Never commit them. Read `docs/SEARCH_AUTOMATION.md` for the production integration. Confirm the live version matches the deployment, monitor coverage and verify the original domain after rollback.

### Production discovery

Review the canonical diff against the previous successful release. Run `npm run submit:indexnow -- --dry-run` for a simulation, optionally followed by changed absolute URLs. A live run requires a reviewed list. For Actions set `INDEXNOW_REVIEWED_SHA` to the approved full production revision and `INDEXNOW_CHANGED_URLS` to the matching whitespace-separated list of changed sitemap URLs. Run the workflow only after the live audit succeeds and check the dispatch history before retrying. Clear the variables after use. Manual deletion notices need separate verification of the old status. On 429 pause and observe provider backoff. Weekly checks only audit. Provider receipt does not establish indexing.
