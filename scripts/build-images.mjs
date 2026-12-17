// Makes the smaller WebP copies of the site's photos, and the list the pages read.
// Run after adding or replacing a photo: node scripts/build-images.mjs
// The copies are committed, so the Netlify build does no image work. The original
// JPG stays: schema, link previews and older browsers still use it.
import { existsSync, globSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";

export const WIDTHS = [160, 320, 480, 640, 828, 1080, 1600];
const FOLDERS = ["team/*.jpg", "blog/*/*.jpg", "guides/*.webp", "real/{hero-home,hero-mobile,v4-}*.jpg"];

const files = FOLDERS.flatMap((g) => globSync(`public/assets/${g}`)).map((f) => f.replaceAll("\\", "/")).sort();
if (existsSync("public/assets/sized")) rmSync("public/assets/sized", { recursive: true });

const list = {};
for (const file of files) {
  const src = file.replace("public", "");
  const { width } = await sharp(file).metadata();
  // Every step below the photo's own width, then its own width. Never scaled up.
  const widths = [...WIDTHS.filter((w) => w < width), width];
  for (const w of widths) {
    const out = `public${src.replace("/assets/", "/assets/sized/").replace(/\.\w+$/, `-${w}.webp`)}`;
    mkdirSync(dirname(out), { recursive: true });
    await sharp(file).resize({ width: w }).webp({ quality: 76 }).toFile(out);
  }
  list[src] = widths;
}
writeFileSync("src/lib/image-sizes.json", `${JSON.stringify(list, null, 2).replace(/\[\s+([\d,\s]+?)\s+\]/g, (_, n) => `[${n.replace(/\s+/g, " ")}]`)}\n`);
console.log(`${files.length} photos done`);
