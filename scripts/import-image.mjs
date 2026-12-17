// Converts a downloaded image into a web-ready WebP under public/visuals/<slug>/ and prints its entry.
// Usage: node scripts/import-image.mjs <input file> <slug> <name> [--max 1400] [--quality 80]
// Add the printed src, width and height to the guide's visuals data, with a credit to where the image came from.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? Number(args.splice(i, 2)[1]) : fallback;
};
const max = opt("max", 1400);
const quality = opt("quality", 80);
const [input, slug, name] = args;
if (!input || !slug || !name || !/^[a-z0-9-]+$/.test(slug) || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Usage: node scripts/import-image.mjs <input file> <slug> <name> [--max 1400] [--quality 80]  (slug and name: a-z, 0-9, -)");
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "visuals", slug);
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${name}.webp`);

const info = await sharp(input, { limitInputPixels: 64e6 })
  .rotate()
  .resize({ width: max, withoutEnlargement: true })
  .webp({ quality })
  .toFile(out);

console.log(JSON.stringify({ src: `/visuals/${slug}/${name}.webp`, width: info.width, height: info.height, kb: Math.round(info.size / 1024) }));
