import sharp from "sharp";
import { mkdir, readdir, writeFile } from "node:fs/promises";

const dir = "public/media/v1";
await mkdir(dir, {recursive:true});
const photos = {};
for (const group of ["hero", "selected-works", "about"]) {
  for (const file of await readdir("public/images/" + group)) {
    if (!file.endsWith(".jpg") || file.startsWith("parisa-nami-")) continue;
    const source = "/images/" + group + "/" + file;
    const image = sharp("public" + source);
    const { width } = await image.metadata();
    const widths = width <= 400 ? [400] : [640, Math.min(960,width), ...(width > 960 ? [1600] : [])];
    const base = "/media/v1/" + file.slice(0,-4);
    for (const w of widths) {
      await image.clone().resize(w).webp({quality:84}).toFile("public" + base + "-" + w + ".webp");
    }
    const preview = await image.clone().resize(16).webp({quality:45}).toBuffer();
    photos[source] = { base, widths, blur: "data:image/webp;base64," + preview.toString("base64") };
  }
}
await writeFile("lib/photos.json", JSON.stringify(photos,null,2)+"\n");
