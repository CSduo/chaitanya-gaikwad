import Link from "next/link";
import Image from "next/image";
import { reading, creatorPath, type CitationId } from "@/lib/design-index";
import { conceptImage } from "@/lib/web-work";
import plates from "@/lib/creator-images.json";

type Plate = { src: string; width: number; height: number; alt: string };
const media: Partial<Record<CitationId, Plate[]>> = plates;
export function projectImages(id: CitationId): Plate[] {
  return media[id] ?? [];
}
export function ReadingCard({ id }: { id: CitationId }) {
  const item = reading[id];
  const images = projectImages(id);
  const front = images[0] ?? conceptImage(item.cover);
  return (
    <article className={"reading-card " + id}>
      <Link href={creatorPath(id)} prefetch={false} className="reading-art">
        <span className="reading-picture">
          <Image
            src={front.src}
            alt={front.alt}
            fill
            unoptimized
            className="object-cover"
          />
          {!images.length && (
            <span className="illustration">XIYÀTO illustration</span>
          )}
        </span>
        <span className="reading-meta">{item.category}</span>
        <h3>{item.name}</h3>
      </Link>
      <p>
        By{" "}
        <Link href={creatorPath(id)} prefetch={false}>
          {item.author}
        </Link>
      </p>
    </article>
  );
}
