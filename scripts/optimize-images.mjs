// Converts heavy PNG/JPEG images in public/images/{hero,projects} to resized WebP.
// Run: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const jobs = [
  { dir: 'public/images/hero', width: 720, quality: 80 },
  { dir: 'public/images/projects', width: 960, quality: 72 },
];

for (const { dir, width, quality } of jobs) {
  for (const file of await readdir(dir)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;
    const src = path.join(dir, file);
    const out = path.join(dir, file.replace(/\.(png|jpe?g)$/i, '.webp').replace(/\s+/g, '-'));
    const info = await sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(out);
    console.log(`${file} -> ${path.basename(out)} (${Math.round(info.size / 1024)} KB)`);
  }
}
