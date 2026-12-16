import Link from "next/link";
import Image from "next/image";
import { reading, creatorPath, type CitationId } from "@/lib/design-index";
import plates from "@/lib/creator-images.json";

type Plate = { src: string; width: number; height: number; alt: string };
const media: Partial<Record<CitationId, Plate[]>> = plates;
export function projectImages(id: CitationId): Plate[] {
  return media[id] ?? [];
}
export function ReadingCard({ id }: { id: CitationId }) {
  const item = reading[id];
  const images = projectImages(id);
  const front = images.find((image) => !/\.(mp4|gif)$/i.test(image.src));
  if (!front) return null;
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
        </span>

        {images.length > 1 && (
          <span className="web-extras guest-build">
            {images
              .filter((im) => im !== front && !/\.(mp4|gif)$/i.test(im.src))
              .slice(0, 2)
              .map((im) => (
                <Image
                  key={im.src}
                  src={im.src}
                  alt={im.alt}
                  width={im.width}
                  height={im.height}
                  unoptimized
                />
              ))}
          </span>
        )}
        <h3>{item.name}</h3>
        <span className="open-label">Open project</span>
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
