import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, JsonLd } from "@/components/ui/primitives";
import { Quote, Trail } from "@/components/services/Studio";
import { flows, flowPath } from "@/lib/automations";
import { FlowArt } from "@/components/work/AutomationShelf";
import { FlowDemo } from "@/components/work/FlowDemo";
import { pageMetadata, webPageSchema, serviceId } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return flows.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  const flow = flows.find((x) => x.slug === slug);
  if (!flow) notFound();
  return flow;
}
export async function generateMetadata(props: Props) {
  const f = await find(props);
  return pageMetadata({
    title: f.meta,
    description: f.summary,
    path: flowPath(f.slug),
  });
}
export default async function Demo(props: Props) {
  const f = await find(props);
  const next = flows[(flows.indexOf(f) + 1) % flows.length];
  return (
    <Container className="studio-page">
      <JsonLd data={webPageSchema({
        name: f.title,
        description: f.summary,
        path: flowPath(f.slug),
        aboutId: serviceId("/services/automation-workflow-systems"),
      })} />
      <Trail
        items={[
          ["Work", "/work"],
          [f.title, flowPath(f.slug)],
        ]}
      />
      <div className="studio-split">
        <div>
          <p className="label">XIYÀTO · {f.label}</p>
          <h1>{f.title}</h1>
          <p className="intro">{f.summary}</p>
          <FlowArt flow={f} />
        </div>
        <div>
          <FlowDemo slug={f.slug} />
          <Quote slug="automation-workflow-systems" project={f.slug} />
        </div>
      </div>
      <section className="studio-section">
        <h2>Where AI can help</h2>
        <p className="intro">{f.role}</p>
        <p className="mt-4">
          This demonstration uses local rules. No data leaves your browser.
        </p>
        <div className="quote-row">
          <Link className="studio-link" href={flowPath(next.slug)}>
            Next demo · {next.title}
          </Link>
          <Link
            className="studio-link"
            href="/services/automation-workflow-systems"
          >
            Automation services
          </Link>
          <Link className="studio-link" href="/services/b2b-lead-generation">
            Lead generation
          </Link>
        </div>
      </section>
    </Container>
  );
}
