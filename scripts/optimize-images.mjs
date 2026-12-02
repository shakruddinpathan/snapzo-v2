// Turns the original photos in source-images/ into small, optimised WebP files in public/images/.
// Run it whenever a photo changes:  npm run images
//
// Why: the originals are large JPEGs (the hero photos alone were ~3 MB). WebP at the exact sizes
// the layout needs is several times smaller, and the browser picks the right size via srcset.

import { mkdir, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { heroSlides } from "../src/data/content.js";

const SRC = "source-images";
const OUT = "public/images";
const QUALITY = 74;

const webp = (input, resize, quality = QUALITY) => sharp(`${SRC}/${input}`).resize(resize).webp({ quality });

await rm(OUT, { recursive: true, force: true });
for (const dir of ["hero", "shots", "categories", "story"]) await mkdir(`${OUT}/${dir}`, { recursive: true });

// Hero: pre-cropped to the arch frame (440 × 540). 440 px for phones, 880 px for retina / desktop.
// Each size is saved as AVIF (about half the size of WebP; used by all current browsers) and WebP
// (fallback). Must match HERO_WIDTHS in src/sections/Hero.jsx.
const HERO_WIDTHS = [440, 880];
for (const slide of heroSlides) {
  for (const width of HERO_WIDTHS) {
    const height = Math.round((width * 540) / 440);
    // The 880 px file is only used on high-density screens, where a lower quality is not visible.
    const crop = { width, height, fit: "cover", position: slide.crop ?? sharp.strategy.attention };
    await webp(`hero-${slide.slug}.jpg`, crop, width > 440 ? 58 : 72).toFile(`${OUT}/hero/${slide.slug}-${width}.webp`);
    await sharp(`${SRC}/hero-${slide.slug}.jpg`).resize(crop).avif({ quality: width > 440 ? 42 : 50, effort: 6 })
      .toFile(`${OUT}/hero/${slide.slug}-${width}.avif`);
  }
  console.log("✓ hero", slide.slug);
}

// Gallery photos: originals are ~294 px wide, so keep their size (never upscale).
for (let i = 1; i <= 5; i++) await webp(`shot${i}.jpg`, { width: 300, withoutEnlargement: true }).toFile(`${OUT}/shots/shot${i}.webp`);
console.log("✓ shots");

// Category icons (shown at 68 px).
for (const name of ["event", "product", "food", "realestate", "prewedding", "portrait", "proposal", "maternity", "kids", "video"]) {
  await webp(`cat-${name}.jpg`, { width: 136, withoutEnlargement: true }, 82).toFile(`${OUT}/categories/${name}.webp`);
}
console.log("✓ categories");

// Story, video poster, app screens, avatar, decoration, logo.
await webp("tarun.jpg", { width: 480, withoutEnlargement: true }).toFile(`${OUT}/story/tarun.webp`);
await webp("varun.jpg", { width: 480, withoutEnlargement: true }).toFile(`${OUT}/story/varun.webp`);
await webp("video.jpg", { width: 480 }).toFile(`${OUT}/video-poster-480.webp`);
await webp("video.jpg", { width: 912 }).toFile(`${OUT}/video-poster-912.webp`);
await webp("phones.jpg", { width: 300 }, 80).toFile(`${OUT}/phones.webp`);
await webp("avatar.jpg", { width: 280 }).toFile(`${OUT}/avatar.webp`);
await webp("leaf.jpg", { width: 100 }).toFile(`${OUT}/leaf.webp`);
await webp("logo.jpg", { height: 84 }, 90).toFile(`${OUT}/logo.webp`);
console.log("✓ story, video, phones, avatar, leaf, logo");

// Favicons: the logo centred on the brand green.
const icon = async (size) => {
  const logo = await sharp(`${SRC}/logo.jpg`).resize({ width: Math.round(size * 0.86) }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 3, background: "#122b27" } })
    .composite([{ input: logo, gravity: "centre" }]).png().toBuffer();
};
await writeFile("public/favicon.png", await icon(64));
await writeFile("public/apple-touch-icon.png", await icon(180));
console.log("✓ favicons");
