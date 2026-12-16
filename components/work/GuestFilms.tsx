import Link from "next/link";
import { creditIds, reading, creatorPath } from "@/lib/design-index";
import { projectImages } from "./ReadingCard";
export const guestFilms = creditIds.flatMap((id) =>
  projectImages(id)
    .filter((v) => v.src.endsWith(".mp4"))
    .map((clip, i) => ({
      id,
      clip,
      i,
      poster: projectImages(id).find((v) => !v.src.endsWith(".mp4"))?.src,
    })),
);
export function GuestFilm({ item }: { item: (typeof guestFilms)[number] }) {
  const { id, clip, i, poster } = item;
  const work = reading[id];
  return (
    <figure>
      <div className="aspect-[4/5] bg-black">
        <video
          controls
          playsInline
          preload="none"
          className="h-full w-full object-contain"
          aria-label={clip.alt}
          poster={poster}
        >
          <source src={clip.src} type="video/mp4" />
          <track
            src={clip.src + ".vtt"}
            kind="captions"
            default
            srcLang="en"
            label="English"
          />
        </video>
      </div>
      <figcaption className="mt-3 text-sm">
        {work.name} · {i + 1}
        <br />
        <Link className="underline" href={creatorPath(id)}>
          {work.author}
        </Link>
      </figcaption>
    </figure>
  );
}
