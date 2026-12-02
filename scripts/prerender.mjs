// Runs after the Vite build (`npm run build`) and makes dist/index.html fast to show:
//
// 1. Pre-rendering (static site generation): puts the page's HTML inside <div id="root">.
//    Without it the browser gets an empty page and shows nothing until the JavaScript has
//    downloaded and run. React then "hydrates" the existing HTML (attaches event handlers).
//
// 2. Inline CSS: the stylesheet is small (~10 KB gzipped), so it goes straight into a
//    <style> tag. That saves a render-blocking network round-trip before the first paint.
//
// 3. Preload the first hero photo, the page's largest element (LCP), so the browser
//    starts downloading it while it is still reading the HTML.

import { readFile, rm, writeFile } from 'node:fs/promises'

const SSR_DIR = 'dist-ssr' // temporary server build made by `vite build --ssr`
const ROOT = '<div id="root"></div>'

const { render } = await import(`../${SSR_DIR}/entry-server.js`)
let html = await readFile('dist/index.html', 'utf8')

// 1. Pre-render
if (!html.includes(ROOT)) throw new Error(`${ROOT} not found in dist/index.html`)
html = html.replace(ROOT, () => `<div id="root">${render()}</div>`)

// 2. Inline the stylesheet
const stylesheet = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
if (stylesheet) {
  const css = await readFile(`dist${stylesheet[1]}`, 'utf8')
  html = html.replace(stylesheet[0], () => `<style>${css}</style>`)
}

// 3. Preload the LCP image (must match the first slide's srcset/sizes in src/sections/Hero.jsx)
const { heroSlides } = await import('../src/data/content.js')
const slug = heroSlides[0].slug
const preload = `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesrcset="/images/hero/${slug}-440.avif 440w, /images/hero/${slug}-880.avif 880w" imagesizes="(max-width: 760px) 280px, 440px">`
html = html.replace('</title>', () => `</title>\n    ${preload}`)

// 4. Link previews need absolute URLs: WhatsApp, Facebook, LinkedIn & co. ignore a relative og:image.
//    SITE_URL can be set by hand (e.g. a custom domain); on Vercel the production domain is
//    provided automatically as VERCEL_PROJECT_PRODUCTION_URL.
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL
if (host) {
  const origin = (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '')
  // every og:/twitter: image tag whose content is a site path
  html = html.replace(/(<meta (?:property|name)="(?:og:image(?::secure_url)?|twitter:image)" content=")\//g, `$1${origin}/`)
  // canonical URL, og:url and structured data (Google uses the logo for the brand)
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Snapzo', url: `${origin}/`, logo: `${origin}/icon-512.png` })
  html = html.replace('<meta property="og:type"', () =>
    `<link rel="canonical" href="${origin}/" />\n    <meta property="og:url" content="${origin}/" />\n    <script type="application/ld+json">${jsonLd}</script>\n    <meta property="og:type"`)
} else {
  console.warn('! SITE_URL not set: link-preview image URLs stay relative (fine locally; set SITE_URL when hosting outside Vercel)')
}

await writeFile('dist/index.html', html)
await rm(SSR_DIR, { recursive: true, force: true })

console.log('✓ pre-rendered, inlined CSS and preloaded the hero photo in dist/index.html')
