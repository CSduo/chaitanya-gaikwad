import Link from "next/link";
import { Container, JsonLd } from "@/components/ui/primitives";
import { Trail } from "@/components/services/Studio";
import { ImageGrid } from "@/components/media/viewers";
import { pageMetadata, webPageSchema, serviceId } from "@/lib/seo";
import { rendersByFile } from "@/lib/visuals";
import { getServicePricing } from "@/lib/pricing";
import { HIRE_PATH, GUIDE_PATH } from "@/lib/hire";
const path = "/services/visualisation-image-production";
const description =
  "Hire a 3D visualiser for a single view or a series of interiors and products. See production renders, starting prices, review stages and handover.";
export const metadata = pageMetadata({
  title: "Hire a Freelance 3D Visualiser for Interiors",
  description,
  path: HIRE_PATH,
  image: "/media/visual/vis-21.webp",
});
export default function Hire() {
  const renders = rendersByFile([
    "vis-41.webp",
    "vis-21.webp",
    "render-1.webp",
    "vis-43.webp",
    "vis-19.webp",
    "vis-6.webp",
  ]);
  const price = getServicePricing("visualisation-image-production")[0];
  return (
    <Container className="studio-page">
      <Trail items={[["Hire a 3D visualiser", HIRE_PATH]]} />
      <JsonLd
        data={webPageSchema({
          name: "Hire a 3D visualiser",
          description,
          path: HIRE_PATH,
          aboutId: serviceId(path),
        })}
      />
      <p className="label">External production support</p>
      <h1>Hire a 3D visualiser.</h1>
      <p className="intro">
        Need an extra pair of hands for a presentation? Work directly with the studio founder on one view or a
        coordinated set of rooms.
      </p>
      <div className="quote-row mb-9">
        <Link className="studio-button" href="/contact?service=visualisation-image-production">
          Request a render quote ↗
        </Link>
        <span>From USD ${price.amount} per image</span>
      </div>
      <ImageGrid items={renders} columns={3} />
      <div className="study-notes">
        <section>
          <h2>One view or a series?</h2>
          <p>
            For a single room, mark the camera position on your plan and tell us what the client needs to approve.
            For a series, choose one room to set the light, materials and level of detail. We agree the remaining
            views once that sample works.
          </p>
        </section>
        <section>
          <h2>What to send</h2>
          <p>
            A dimensioned plan or model, reference photographs, finishes and the presentation deadline. For
            furniture, include overall dimensions, fabric swatches and any details that must stay visible. Flag
            missing information so we can agree assumptions before modelling.
          </p>
        </section>
        <section>
          <h2>Review and handover</h2>
          <p>
            We agree camera previews, revision rounds, file sizes, usage rights and the final quote before
            production. Consolidate feedback in one marked-up image per view. Tell us early if you also need
            source scenes, alternate crops or layered files.
          </p>
        </section>
        <section>
          <h2>Recurring capacity</h2>
          <p>
            For a run of rooms or product launches, send a typical week’s volume. We can scope a pilot and agree
            who approves each batch, how files are named and when the next batch starts.
          </p>
        </section>
      </div>
      <div className="filter-list">
        <Link href={GUIDE_PATH}>Freelancer or studio?</Link>
        <Link href={path}>All rendering services</Link>
        <Link href="/work">Selected work</Link>
      </div>
    </Container>
  );
}
