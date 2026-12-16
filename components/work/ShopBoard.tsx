import { PreviewImage } from "@/components/media/PreviewImage";
import Link from "next/link";
import { concepts, webPath } from "@/lib/web-work";
export function ShopBoard({ slug }: { slug: string }) {
  const d = concepts.find((p) => p.slug === slug);
  if (!d || !["collection-04", "ritual-09", "edition-03"].includes(slug))
    return null;
  return (
    <article className="shop-board" data-service="ecommerce-development">
      <div className="shop-title">
        <h3>
          {d.title} <small>· XIYÀTO concept</small>
        </h3>
        <Link href={webPath(slug)} className="studio-link">
          {slug === "edition-03" ? "Open catalogue" : "View concept"}
        </Link>
      </div>
      <div className="shop-views">
        {d.tabs.map((label, i) => (
          <Link key={label} href={webPath(slug, i)}>
            <PreviewImage
              src={"/media/web/lookbook-v2/" + slug + (i ? "-" + i : "") + ".jpg"}
              width={1500}
              height={988}
              alt={d.title + " · " + label + " website layout"}
              sizes={i === 0 ? "(max-width: 760px) 92vw, 52vw" : "(max-width: 760px) 46vw, 26vw"}
            />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </article>
  );
}
