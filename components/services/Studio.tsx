import Link from "next/link";
import { getServiceWhatsAppHref } from "@/lib/site";
import { getServicePricing } from "@/lib/pricing";
import { SERVICES } from "@/lib/services";
import { offerDetails, type OfferSlug } from "@/lib/offers";
import { Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { breadcrumbSchema } from "@/lib/seo";
export function Trail({ items }: { items: [string, string][] }) {
  const trail = [{ name: "Home", path: "/" }, ...items.map(([name, path]) => ({ name, path }))];
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />
    </>
  );
}
export function Quote({ slug, project = "", label }: { slug: string; project?: string; label?: string }) {
  const d = offerDetails[slug as OfferSlug];
  const href = "/contact?service=" + slug + (project ? "&project=" + encodeURIComponent(project) : "");
  return (
    <div className="quote-row" data-service={slug}>
      <Link href={href} className="studio-button">
        {label || d?.action || "Request a quote"}
      </Link>
      <a
        className="studio-button wa-prime"
        href={getServiceWhatsAppHref(slug) + (project ? encodeURIComponent(" Reference: " + project + ".") : "")}
        target="_blank"
        rel="noopener noreferrer"
      >
        Chat on WhatsApp
      </a>
    </div>
  );
}
export function Directory({ division, group }: { division: "creative" | "data"; group?: string }) {
  return (
    <div className="directory">
      {SERVICES.filter((s) => s.division === division)
        .filter((s) => {
          const d = offerDetails[s.slug as OfferSlug];
          return !group || ("group" in d && d.group === group);
        })
        .map((s) => {
          const prices = getServicePricing(s.slug);
          return (
            <Link key={s.slug} href={"/services/" + s.slug}>
              <h3>
                {s.name}
              </h3>
              <p>{s.summary}</p>
              <small>
                {prices.length
                  ? prices
                      .map(
                        (p) =>
                          (prices.length > 1 ? p.name + " " : "") +
                          "from USD $" +
                          p.amount +
                          (p.unit && p.unit !== "project" ? " / " + p.unit : ""),
                      )
                      .join(" · ")
                  : "Quote by scope"}
              </small>
            </Link>
          );
        })}
    </div>
  );
}
