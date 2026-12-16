import Link from "next/link";
import { workbookPath } from "@/lib/portfolio";
import { Breadcrumbs, Container, JsonLd } from "@/components/ui/primitives";
import { getSpecialism, specialismBreadcrumbTrail } from "@/lib/specialisms";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { getServicePricing } from "@/lib/pricing";
import { getService } from "@/lib/services";
import { rendersByFile, renderVisuals } from "@/lib/visuals";
import { cadImages } from "@/lib/service-visuals";
import { ImageGrid } from "@/components/media/viewers";
import { Quote } from "./Studio";

export function Specialist({
  path,
  intro,
  sections,
}: {
  path: string;
  intro: string;
  sections: [string, string][];
}) {
  const spec = getSpecialism(path)!;
  const parent = getService(spec.parent)!;
  const trail = specialismBreadcrumbTrail(spec);
  const cad = spec.parent === "cad-technical-production";
  const gulf = spec.parent === "b2b-lead-generation";
  const rate = getServicePricing(spec.parent)[0];
  const items = cad
    ? cadImages().slice(0, 6)
    : gulf
      ? []
      : path.includes("furniture")
        ? renderVisuals()
            .filter((item) => item.group === "product-furniture")
            .slice(0, 6)
        : rendersByFile([
            "vis-41.webp",
            "vis-21.webp",
            "render-1.webp",
            "vis-43.webp",
            "vis-19.webp",
            "vis-6.webp",
          ]);
  return (
    <Container className="studio-page">
      <JsonLd data={serviceSchema({ name: spec.name, path, description: spec.summary })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />
      <div className="studio-split">
        <div>
          <p className="label">{parent.shortName}</p>
          <h1>{spec.name}</h1>
          <p className="intro">{intro}</p>
          <Quote slug={spec.parent} project={path.split("/").pop()} />
          <p className="text-sm text-ink-muted my-5">
            {cad ? (
              "Quoted by sheet, drawing complexity and revision stages."
            ) : gulf ? (
              "Quoted by territory, buyer profile and verification depth."
            ) : (
              <>
                From USD ${rate.amount} per image for a simple view. Additional modelling, finishes and crops are
                quoted separately.
              </>
            )}
          </p>
        </div>
        {gulf ? (
          <div className="report">
            <p>Example selection rule · UAE</p>
            <h2 className="mt-6">Who specifies the finish?</h2>
            <p>
              Include a practice with a relevant fit-out portfolio and a documented role in specifying materials.
              Flag distributors separately. Exclude unrelated retail outlets.
            </p>
            <a href={workbookPath("electronics-middle-east-selected-leads")} className="studio-link mt-4">
              See a redacted Gulf sample
            </a>
          </div>
        ) : (
          <ImageGrid items={items.slice(0, 1)} columns={1} fit={cad ? "contain" : "cover"} zoomable />
        )}
      </div>
      {items.length > 1 && (
        <section className="mt-5">
          <h2>{cad ? "Drawing details" : "Selected views"}</h2>
          <ImageGrid items={items.slice(1, 4)} fit={cad ? "contain" : "cover"} zoomable />
        </section>
      )}
      <div className="study-notes">
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
      <Link className="studio-link" href={"/services/" + spec.parent}>
        See {parent.name.toLowerCase()} scope
      </Link>
    </Container>
  );
}
