import Image from "next/image";
import Link from "next/link";
import { concepts, webPath } from "@/lib/web-work";
import { projectImages, ReadingCard } from "./ReadingCard";
import { Rail } from "./Rail";
export function ShopBoard({ slug }: { slug: string }) {
  const d = concepts.find((p) => p.slug === slug);
  if (!d || !["collection-04", "ritual-09", "edition-03"].includes(slug))
    return null;
  return (
    <article className="shop-board">
      <div className="shop-title">
        <h3>
          {d.title} <small>· XIYÀTO concept</small>
        </h3>
        <Link href={webPath(slug)} className="studio-link">
          {slug === "edition-03" ? "Open catalogue" : "Try the shop"}
        </Link>
      </div>
      <div className="shop-views">
        {d.tabs.map((label, i) => (
          <Link key={label} href={webPath(slug) + "?view=" + i}>
            <Image
              src={"/media/web/" + slug + (i ? "-" + i : "") + ".jpg"}
              width={1088}
              height={750}
              alt={d.title + " · " + label + " website layout"}
              unoptimized
            />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </article>
  );
}
export function ShopCredits() {
  const ids = (["c3", "c15", "c9", "c10"] as const).filter(
    (id) => projectImages(id).length > 0,
  );
  if (!ids.length) return null;
  return (
    <Rail title="Independent shop designs" className="shelves shop-samples">
      {ids.map((id) => (
        <ReadingCard key={id} id={id} />
      ))}
    </Rail>
  );
}
