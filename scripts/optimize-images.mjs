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

// Favicons, app icons and link-preview images: all the same design, the logo centred on the
// brand green, so every place the site appears (browser tab, Google results, home screen,
// WhatsApp / Facebook / LinkedIn / X / Telegram / Slack previews) shows the same picture.
const GREEN = "#122b27";
const tile = async (width, height = width, logoShare = 0.86) => {
  const logo = await sharp(`${SRC}/logo.jpg`).resize({ width: Math.round(Math.min(width, height / 0.42) * logoShare) }).toBuffer();
  return sharp({ create: { width, height, channels: 3, background: GREEN } })
    .composite([{ input: logo, gravity: "centre" }]).png().toBuffer();
};
// Palette PNGs stay small (WhatsApp ignores preview images above ~300 KB).
const small = async (buffer) => sharp(buffer).png({ palette: true, quality: 90, effort: 10 }).toBuffer();

// favicon.ico: some apps and crawlers ask for /favicon.ico directly. An .ico file is a short
// header followed by PNG images (16, 32 and 48 px).
const ico = (pngs) => {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size, e); header.writeUInt8(size, e + 1); // width, height
    header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6); // colour planes, bits per pixel
    header.writeUInt32LE(data.length, e + 8); header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
};
const icoSizes = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await tile(size) })));
await writeFile("public/favicon.ico", ico(icoSizes));

await writeFile("public/favicon-48.png", await tile(48)); // Google search results use multiples of 48 px
await writeFile("public/apple-touch-icon.png", await tile(180)); // iPhone / iMessage
await writeFile("public/icon-192.png", await tile(192)); // Android home screen (site.webmanifest)
await writeFile("public/icon-512.png", await small(await tile(512)));
await writeFile("public/og-image.png", await small(await tile(1200, 630, 0.62))); // Facebook, LinkedIn, X, WhatsApp, Telegram…
await writeFile("public/og-image-square.png", await small(await tile(600))); // platforms that prefer a square
console.log("✓ favicons, app icons, link-preview images");
