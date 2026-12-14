// Encodes every original in images/ to AVIF and WebP at a few widths in public/images/,
// copies SVGs there unchanged, and writes content/images.json with each image's size and generated widths.
import { copyFile, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SRC = "images";
const OUT = "public/images";
const MANIFEST = "content/images.json";
const WIDTHS = [800, 1200, 1600];
const ENCODERS = {
  avif: (s) => s.avif({ quality: 60, effort: 6 }),
  webp: (s) => s.webp({ quality: 82 }),
};

async function mtime(path) {
  try {
    return (await stat(path)).mtimeMs;
  } catch {
    return 0;
  }
}

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp|tiff?|svg)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const src = join(SRC, file);
  const { name } = parse(file);
  const meta = await sharp(src).metadata();
  const [width, height] = (meta.orientation ?? 1) >= 5 ? [meta.height, meta.width] : [meta.width, meta.height];
  if (file.endsWith(".svg")) {
    await copyFile(src, join(OUT, file));
    manifest[file] = { width, height, widths: [] };
    continue;
  }
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
  const srcTime = await mtime(src);

  for (const w of widths) {
    for (const [ext, encode] of Object.entries(ENCODERS)) {
      const out = join(OUT, `${name}-${w}.${ext}`);
      if ((await mtime(out)) > srcTime) continue;
      await encode(sharp(src).rotate().resize({ width: w })).toFile(out);
      console.log(`images: ${out}`);
    }
  }
  manifest[file] = { width, height, widths };
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
