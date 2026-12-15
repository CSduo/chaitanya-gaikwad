import type { Metadata } from "next";
import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { pageMetadata, articleSchema, breadcrumbSchema } from "@/lib/seo";
import { HIRE_PATH, GUIDE_PATH, GUIDE_PUBLISHED } from "@/lib/hire";

const TITLE = "Freelancer vs 3D Studio: How to Choose a Visualiser | XIYÀTO";
const HEADLINE = "Should you hire a freelance 3D visualiser or a studio?";
const DESCRIPTION =
  "Compare freelance and studio quotes for interior or product renders. Check revisions, availability and usage rights before booking the first view.";
const SERVICE_PATH = "/services/visualisation-image-production";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: GUIDE_PATH,
  type: "article",
});

const TRAIL = [
  { name: "Home", path: "/" },
  { name: "Freelancer or Studio Guide", path: GUIDE_PATH },
];

const PUBLISHED_LABEL = new Date(`${GUIDE_PUBLISHED}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const COMPARISON: { factor: string; freelancer: string; studio: string }[] = [
  {
    factor: "Cost",
    freelancer:
      "Often lower per image, because overheads are lower. Check what is included: revision rounds, resolution and file formats.",
    studio:
      "Often higher per image, because the price includes coordination and review time. Usually quoted against a written scope.",
  },
  {
    factor: "Risk and continuity",
    freelancer:
      "Depends on one person's availability. Illness, holidays or a bigger client can stall a project with no one to take over.",
    studio:
      "Work can usually be covered by someone else, and files are normally kept so a set can be extended later.",
  },
  {
    factor: "Quality and consistency",
    freelancer:
      "Can be outstanding, and is as consistent as that individual. Quality varies widely between freelancers, so the portfolio is the evidence.",
    studio:
      "Depends on the studio's review process. Consistency across large sets is easier to hold when the rules are written down.",
  },
  {
    factor: "Turnaround",
    freelancer: "Fast when they are free, slow when they are booked. A single calendar sets the pace.",
    studio:
      "Can split a deadline across people, but you may queue behind other projects. Ask for a delivery date in writing either way.",
  },
  {
    factor: "Communication",
    freelancer: "Direct: you talk to the person doing the work, which keeps feedback loops short.",
    studio: "Can involve an account manager between you and the artist. Ask who you will actually speak to.",
  },
  {
    factor: "IP and usage rights",
    freelancer: "Set by your agreement, or by the marketplace's terms if you hire through one. Read them.",
    studio:
      "Set by the studio's terms or your contract. Either way, get ownership, usage and portfolio rights in writing.",
  },
];

const CHECKLIST: { title: string; body: string }[] = [
  {
    title: "Relevant portfolio",
    body: "Look for your kind of project: interiors, exteriors, products or furniture, at the quality you need, not just images that look impressive.",
  },
  {
    title: "Proof of what is real",
    body: "Ask which portfolio images were client commissions and which were personal or concept studies.",
  },
  {
    title: "Who does the work",
    body: "Ask who will produce your images, who checks them before you see them, and who you will speak to day to day.",
  },
  {
    title: "A written scope",
    body: "Number of views, ratios, resolution, file formats, revision rounds and the delivery date, agreed before production starts.",
  },
  {
    title: "An inputs list",
    body: "A good visualiser tells you exactly what they need: plans, dimensions, finishes, references and where each image will be used.",
  },
  {
    title: "Review stages",
    body: "Find out what you will see before the final render, such as camera angles, a draft or a set of options, and when.",
  },
  {
    title: "How revisions are counted",
    body: "What counts as a revision, how many rounds are included, and what a change to the design itself costs.",
  },
  {
    title: "File standards",
    body: "Delivery formats, colour profile and print resolution, and whether working files are kept so the set can be extended later.",
  },
  {
    title: "Rights",
    body: "Who owns the final images and working files, where you may use them, and whether the visualiser may show the work in a portfolio.",
  },
  {
    title: "Confidentiality",
    body: "Whether confidentiality terms can be agreed before you share unreleased designs.",
  },
  {
    title: "Communication and time zones",
    body: "Which channel, how quickly they reply, and how much of their working day overlaps with yours for reviews.",
  },
  {
    title: "A plan B",
    body: "What happens if the person producing your images becomes unavailable mid-project.",
  },
];

const RED_FLAGS: { title: string; body: string }[] = [
  {
    title: "A firm price before they have seen your inputs",
    body: "Without drawings and references, a fixed price is a guess, and the difference usually comes back later as extras.",
  },
  {
    title: '"Unlimited revisions" instead of a scope',
    body: "Revisions work best against agreed direction. An unlimited offer often means the direction was never defined.",
  },
  {
    title: "A portfolio with no context",
    body: "No clients, sectors or dates, and no way to tell commissioned work from stock images or personal studies.",
  },
  {
    title: "No one can say who does the work",
    body: "If the person quoting cannot tell you who will produce and check your images, nobody may be accountable for them.",
  },
  {
    title: "Nothing to review until the end",
    body: "If the first thing you will see is a finished render, every correction costs a full re-render.",
  },
  {
    title: "Vague answers about files",
    body: 'If formats, resolution, colour profile and working files are "whatever you need", agree them in writing before you start.',
  },
  {
    title: "Reluctance to put rights in writing",
    body: "Ownership and usage of the images should never be left to assumption, especially for marketing material.",
  },
];

export default function Guide() {
  return (
    <Container className="studio-page">
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          path: GUIDE_PATH,
          datePublished: GUIDE_PUBLISHED,
        })}
      />
      <JsonLd data={breadcrumbSchema(TRAIL)} />
      <Breadcrumbs trail={TRAIL} />
      <article>
        <p className="label">
          Buying guide · XIYÀTO · <time dateTime={GUIDE_PUBLISHED}>{PUBLISHED_LABEL}</time>
        </p>
        <h1>{HEADLINE}</h1>
        <p className="intro">
          For two views of a finished design, start with the artist whose work fits the room. For a hotel with
          weekly plan changes and dozens of views, ask who keeps the drawings, finishes and feedback in sync.
        </p>
        <div className="studio-section">
          <h2>Compare the same brief</h2>
          <p className="intro mb-8">
            Send both suppliers the same plan, camera list, finish schedule and deadline. Ask for the cost of one
            extra revision after sign-off. That answer often explains the gap between two quotes.
          </p>
          {COMPARISON.map((row) => (
            <section key={row.factor} className="grid gap-5 border-t border-rule py-5 sm:grid-cols-[1fr_2fr_2fr]">
              <h3 className="font-medium">{row.factor}</h3>
              <p>
                <span className="label block">Freelancer</span>
                {row.freelancer}
              </p>
              <p>
                <span className="label block">Studio</span>
                {row.studio}
              </p>
            </section>
          ))}
        </div>
        {(
          [
            ["Before you book", CHECKLIST],
            ["When to ask more questions", RED_FLAGS],
          ] as const
        ).map(([label, list]) => (
          <section className="studio-section" key={label}>
            <h2>{label}</h2>
            {list.map((item) => (
              <details key={item.title}>
                <summary>{item.title}</summary>
                <p>{item.body}</p>
              </details>
            ))}
          </section>
        ))}
        <section className="studio-section">
          <h2>Try a paid first view</h2>
          <p className="intro">
            Pick a camera that shows the trickiest material junction or lighting condition. Agree on one round of
            comments, check the revised file at delivery size and decide whether to commission the rest.
          </p>
          <div className="filter-list">
            <Link href={HIRE_PATH}>Hire a visualiser</Link>
            <Link href={SERVICE_PATH}>Rendering scope and fees</Link>
            <Link href="/work">Selected projects</Link>
          </div>
        </section>
      </article>
    </Container>
  );
}
