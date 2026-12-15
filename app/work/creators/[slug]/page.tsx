import { getServiceWhatsAppHref } from "@/lib/site";
import { Rail } from "@/components/work/Rail";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, Breadcrumbs, JsonLd } from "@/components/ui/primitives";
import { creditIds, reading, creatorPath } from "@/lib/design-index";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { CreatorGallery } from "@/components/work/CreatorGallery";
import { projectImages, ReadingCard } from "@/components/work/ReadingCard";
import { conceptImage } from "@/lib/web-work";
import "@/components/work/WorkIndex.css";
export const dynamicParams = false;
export function generateStaticParams() {
  return creditIds.map((id) => ({ slug: reading[id].slug }));
}
type Props = { params: Promise<{ slug: string }> };
function bySlug(slug: string) {
  return creditIds.find((id) => reading[id].slug === slug);
}
export async function generateMetadata({ params }: Props) {
  const key = bySlug((await params).slug);
  if (!key) return {};
  const project = reading[key];
  return pageMetadata({
    title: project.name + " by " + project.author,
    description: project.note.split(". ")[0] + ".",
    path: creatorPath(key),
    noIndex: true,
  });
}
export default async function Profile({ params }: Props) {
  const key = bySlug((await params).slug);
  if (!key) notFound();
  const p = reading[key],
    images = projectImages(key);
  const fallback = conceptImage(p.cover);
  const items = images.length
    ? images
    : [
        {
          ...fallback,
          alt: "XIYÀTO editorial illustration. Original project images are unavailable.",
        },
      ];
  const service =
    key === "c11"
      ? "data-analytics"
      : key === "c8"
        ? "ai-video-production"
        : key === "c12"
          ? "visualisation-image-production"
          : ["c3", "c9", "c10", "c15"].includes(key)
            ? "ecommerce-development"
            : ["c6", "c14"].includes(key)
              ? "graphic-design"
              : "website-design-development";
  const message =
    getServiceWhatsAppHref(service) +
    encodeURIComponent(
      " I like " +
        p.name +
        " by " +
        p.author +
        ". Could you quote an original project for my business?",
    );
  const trail = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: p.author, path: creatorPath(key) },
  ];
  const more = creditIds.filter(
    (id) => id !== key && projectImages(id).length > 0,
  );
  const choices = more.length ? more : creditIds.filter((id) => id !== key);
  const related = choices
    .sort(
      (a, b) =>
        Number(reading[b].section === p.section) -
        Number(reading[a].section === p.section),
    )
    .slice(0, 2);
  return (
    <Container width="page" className="creator-profile pt-6">
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />
      <header>
        <div>
          <p className="label">
            {p.category}　/　{p.year}
          </p>
          <h1>{p.name}</h1>
          <h2>{p.author}</h2>
          <p>{p.role}</p>
        </div>
        <div className="creator-note">
          <a
            className="studio-button wa-prime"
            href={message}
            target="_blank"
            rel="noreferrer"
          >
            Discuss on WhatsApp
          </a>
          {!images.length && (
            <p className="credit-notice">
              Cover by XIYÀTO. The original artwork is unavailable here.
            </p>
          )}
          <div>
            <a href={p.profile} target="_blank" rel="noreferrer">
              Creator on Behance
            </a>
            <a href={p.url} target="_blank" rel="noreferrer">
              Original project
            </a>
            {key === "c0" && (
              <a
                href="https://polinakreneva.com/horizon"
                target="_blank"
                rel="noreferrer"
              >
                Designer’s site
              </a>
            )}
            {key === "c8" && (
              <a
                href="https://dotsenko.design/works/edifier-w830nb"
                target="_blank"
                rel="noreferrer"
              >
                Director’s site
              </a>
            )}
            {key === "c2" && (
              <a
                href="https://www.nii.design/"
                target="_blank"
                rel="noreferrer"
              >
                Designer’s site
              </a>
            )}
          </div>
        </div>
      </header>
      <CreatorGallery
        items={items.map((image) => ({
          ...image,
          title: images.length
            ? p.name + " · " + p.author
            : "XIYÀTO illustration",
        }))}
      />
      <p className="creator-description">{p.note}</p>
      <div className="creator-end">
        <Link className="studio-link" href={"/work#" + p.section}>
          Back to work
        </Link>
        <Link className="studio-button" href={"/contact?service=" + service}>
          Brief XIYÀTO
        </Link>
      </div>
      <h2>More to explore</h2>
      <Rail title="More creators" className="related-credits">
        {related.map((id) => (
          <ReadingCard key={id} id={id} />
        ))}
      </Rail>
    </Container>
  );
}
