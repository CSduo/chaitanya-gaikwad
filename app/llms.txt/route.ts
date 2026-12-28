import { editions, localeNames } from "@/lib/localization";
import { SITE, WHATSAPP } from "@/lib/site";
import { ALL_SERVICES } from "@/lib/services";
import { getServicePricing } from "@/lib/pricing";
import { studies, studyUrl } from "@/lib/studies";
import { VIDEOS, filmPath } from "@/lib/portfolio";
import { flows, flowPath } from "@/lib/automations";
import { builtSites, webPath } from "@/lib/web-work";
import { WEB_SHOWCASES } from "@/lib/web-showcases";
import { DESIGN_COLLECTIONS } from "@/lib/design-work";
export const dynamic = "force-static";

const link = (title: string, path: string) => "- [" + title + "](" + SITE.url + path + ")";
export function GET() {
  const lines = [
    "# " + SITE.name + " (Xiyato)",
    "",
    "Founder-led remote production studio serving clients across Europe, the Middle East, UK, and international markets, with production in India. Project scope, revisions, usage and delivery are agreed in writing.",
    "",
    "## Services",
    ...ALL_SERVICES.map((s) => {
      const prices = getServicePricing(s.slug).map(
        (p) => p.name + " from USD $" + p.amount + (p.unit ? " per " + p.unit : "") + ". " + p.note,
      );
      return [
        link(s.name, "/services/" + s.slug),
        s.summary,
        ...(prices.length ? prices : ["Quoted by scope."]),
      ].join(" ");
    }),
    "",
    "## Service pages by language",
    ...editions.map(({locale, path, text}) => localeNames[locale] + " · " + link(text.title, path)),
    "",
    "## Website work",
    ...builtSites.map(
      (p) =>
        link(p.title, webPath(p.slug)) + " " + p.role + ". " + p.description,
    ),
    ...WEB_SHOWCASES.map(
      (s) => link(s.title, "/work/websites#" + s.slug) + " " + s.sector + ". " + s.summary,
    ),
    "",
    "## Workflow demonstrations",
    ...flows.map((f) => link(f.title, flowPath(f.slug)) + " " + f.summary + " " + f.limit),
    "",
    "## Independent data studies",
    "These examples are technical demonstrations. Results describe the sample only.",
    ...studies.map((s) => link(s.title, studyUrl(s.slug)) + " " + s.question + " " + s.limit),
    "",
    "## Films",
    ...VIDEOS.map((f) => link(f.title, filmPath(f.slug)) + " " + f.description),
    "",
    "## Editorial & print design",
    ...DESIGN_COLLECTIONS.map(
      (c) => link(c.title, "/services/graphic-design#" + c.slug) + " " + c.kind + ". " + c.summary,
    ),
    "",
    "## Studio and enquiries",
    link("Work", "/work"),
    link("Founder", "/company/people"),
    link("Project enquiries", "/contact"),
    "UK " + WHATSAPP.uk.number + " · India " + WHATSAPP.india.number + " · hello@xiyato.uk",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
