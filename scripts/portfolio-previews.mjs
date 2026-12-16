// Run when adding or replacing a portfolio image. Keep full files for zoom and downloads.
// The content hash in every preview URL makes the immutable cache safe on updates.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
const folder = "public/media/previews";
const manifest = {};
const widths = {
  cad: [240, 768, 1536],
  visual: [240, 432, 768, 1024],
  web: [384, 768],
  "web/lookbook-v2": [384, 768],
};
await mkdir(folder, { recursive: true });
for (const base of ["web/showcases", "design"]) {
  const slugs = await readdir(join("public/media", base)).catch(() => []);
  for (const slug of slugs.sort()) {
    const s = await stat(join("public/media", base, slug)).catch(() => null);
    if (s?.isDirectory()) widths[`${base}/${slug}`] = [384, 768];
  }
}
for (const group of Object.keys(widths)) {
  const names = (await readdir("public/media/" + group)).sort();
  for (const name of names) {
    if (group === "cad" && !/^(mb-plan|cl-layout|mbr-plan|tw-plan|sw-joinery-detail|va-site-concept)\.png$/.test(name)) continue;
    if (group === "visual" && !/^(collection-|berlin-|product-headphones-).*\.webp$/.test(name)) continue;
    if (group.startsWith("web") && !/\.(jpg|webp)$/.test(name)) continue;
    if (group.startsWith("design/") && !/\.webp$/.test(name)) continue;
    const src = "/media/" + group + "/" + name;
    const data = await readFile("public" + src);
    const original = sharp(data);
    const {width} = await original.metadata();
    const renditions = {};
    for (const w of widths[group]) {
      if (width <= w) continue;
      const preview = await original.clone().resize({width:w, withoutEnlargement:true})
        .webp({quality:group === "cad" ? 94 : 90, effort:4, smartSubsample:true}).toBuffer();
      if (preview.length >= data.length && group !== "cad") continue;
      const filename = createHash("sha256").update(preview).digest("hex").slice(0,16) + ".webp";
      const path = join(folder, filename);
      if (!await stat(path).catch(()=>null)) await writeFile(path, preview);
      renditions[w] = filename;
    }
    if (Object.keys(renditions).length) manifest[src] = {width, renditions};
  }
  console.log(group, Object.keys(manifest).length, "photos and sheets processed so far");
}
await writeFile("lib/preview-sizes.json", JSON.stringify(manifest,null,2)+"\n");
