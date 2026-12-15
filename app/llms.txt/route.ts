import { SITE, WHATSAPP } from "@/lib/site";
import { ALL_SERVICES } from "@/lib/services";
import { getServicePricing } from "@/lib/pricing";
import { studies, studyUrl } from "@/lib/studies";
import { VIDEOS, filmPath } from "@/lib/portfolio";
import { webProjects, webPath } from "@/lib/web-work";
export const dynamic = "force-static";

const link = (title: string, path: string) => "- [" + title + "](" + SITE.url + path + ")";
export function GET() {
  const lines = [
    "# " + SITE.name + " (Xiyato)",
    "",
    "Founder-led remote production studio. UK contact line and production in India. Project scope, revisions, usage and delivery are agreed in writing.",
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
    "## Website work",
    ...webProjects.map(
      (p) =>
        link(p.title, webPath(p.slug)) + " " + ("tabs" in p ? "Independent interactive concept." : p.role + "."),
    ),
    "",
    "## Independent data studies",
    "These examples are technical demonstrations. Results describe the sample only.",
    ...studies.map((s) => link(s.title, studyUrl(s.slug)) + " " + s.question + " " + s.limit),
    "",
    "## Films",
    ...VIDEOS.map((f) => link(f.title, filmPath(f.slug)) + " " + f.description),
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
