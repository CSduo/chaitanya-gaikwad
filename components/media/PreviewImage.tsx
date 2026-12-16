import Image, { type ImageProps } from "next/image";
import previews from "@/lib/preview-sizes.json";

type Variants = { width: number; renditions: Record<string, string> };
const media: Record<string, Variants> = previews;

/** Pre-sized static copies keep the full original for the viewer and high-DPI fallback. */
export function PreviewImage({ src, alt, sizes, ...props }: ImageProps & { src: string; sizes: string }) {
  const item = media[src];
  if (!item) return <Image src={src} alt={alt} sizes={sizes} {...props} />;
  const candidates = Object.entries(item.renditions).map(
    ([width, file]) => "/media/previews/" + file + " " + width + "w",
  );
  // Technical originals are several thousand pixels wide. Zoom is the place to load these.
  if (!src.startsWith("/media/cad/")) candidates.push(src + " " + item.width + "w");
  return (
    <picture className="contents">
      <source srcSet={candidates.join(", ")} sizes={sizes} />
      <Image src={src} alt={alt} {...props} unoptimized />
    </picture>
  );
}
