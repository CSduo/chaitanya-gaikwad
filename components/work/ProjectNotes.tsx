import Link from "next/link";
import { creditIds, creatorPath, reading, type CitationId } from "@/lib/design-index";
import { getServiceWhatsAppHref } from "@/lib/site";
import { projectImages } from "./ReadingCard";
import { InlineGallery } from "./InlineGallery";

const sites: Partial<Record<CitationId, string>> = {
  c0: "https://polinakreneva.com/horizon",
  c2: "https://www.nii.design/",
  c8: "https://dotsenko.design/works/edifier-w830nb",
};

function serviceFor(id: CitationId) {
  if (id === "c11") return "data-analytics";
  if (id === "c8") return "ai-video-production";
  if (id === "c12") return "visualisation-image-production";
  if (["c3", "c9", "c10", "c15"].includes(id)) return "ecommerce-development";
  if (id === "c6" || id === "c14") return "graphic-design";
  return "website-design-development";
}

export function ProjectNotes({ area }: { area: (typeof reading)[CitationId]["section"] }) {
  const ids = creditIds.filter(id => reading[id].section === area);
  return (
    <div className="project-notes" id={"credits-" + area}>
      <p className="label">Design references</p>
      <div className="reference-list">
        {ids.map(id => (
          <a key={id} href={creatorPath(id)}>
            <strong>{reading[id].name}</strong>
            <span>by {reading[id].author}</span>
          </a>
        ))}
      </div>
      {ids.map(id => {
        const project = reading[id], images = projectImages(id), service = serviceFor(id);
        const anchor = "project-" + project.slug;
        const message = getServiceWhatsAppHref(service) + encodeURIComponent(
          " My reference is " + project.name + " by " + project.author + ". Can we discuss an original design for my business?",
        );
        return (
          <article key={id} tabIndex={-1} id={anchor} aria-labelledby={anchor + "-title"} data-service={service} className="project-note">
            <div className="note-title">
              <h3 id={anchor + "-title"}>{project.name}</h3>
              <a className="studio-link" href={"#credits-" + area}>Close</a>
            </div>
            <p className="note-byline">{project.role} by <a href={project.profile} target="_blank" rel="noreferrer">{project.author}</a>{" "}<span className="whitespace-nowrap">· {project.year}</span></p>
            {images.length > 0 && <InlineGallery anchor={anchor} items={images.map(image => ({...image, title:project.name + " · " + project.author}))} />}
            <p className="note-copy">{project.note}</p>
            <div className="note-links">
              <a href={project.url} className="studio-link" target="_blank" rel="noreferrer">View on Behance</a>
              {sites[id] && <a className="studio-link" href={sites[id]} target="_blank" rel="noreferrer">Creator’s website</a>}
              <Link href={"/contact?service=" + service + "&project=" + anchor} className="studio-link">Brief XIYÀTO</Link>
              <a href={message} target="_blank" rel="noreferrer">Discuss on WhatsApp</a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
