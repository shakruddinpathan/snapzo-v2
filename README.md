# Snapzo — landing page (v2)

Landing page for **Snapzo**, an on-demand photographer booking service.
Built with **React 19 + Vite**, plain CSS and no UI or animation libraries.
The production build is pre-rendered to static HTML and ready to deploy on Vercel.

| Lighthouse | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---|---|---|---|
| Performance | 69 | **92** | 80 | **100** |
| Accessibility | 94 | **100** | 98 | **100** |
| Best practices | 96 | **100** | 96 | **100** |
| SEO | 83 | **100** | 83 | **100** |
| Largest Contentful Paint | 21.3 s | **3.1 s** | 3.6 s | **0.7 s** |
| Page weight | 3,434 KB | **355 KB** | 3,434 KB | **344 KB** |

Measured with Lighthouse 12 on a local production build (`npm run build && npm run preview`).
Mobile scores vary by a few points between runs.

---

## Getting started

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/ (pre-rendered, see below)
npm run preview   # serve the production build locally at http://localhost:4173
npm run lint      # check the code with oxlint
npm run images    # re-create the optimised photos (only needed when a photo changes)
```

Requires Node 20 or newer.

### Deploy on Vercel

1. Push the project to a GitHub repository.
2. On [vercel.com](https://vercel.com) choose **Add New → Project** and import the repository.
3. Vercel reads `vercel.json` (framework, build command, output folder, cache headers): keep the
   defaults and click **Deploy**.

Or from the terminal: `npx vercel` (preview) and `npx vercel --prod` (production).

Before going live, set the real booking, login and app-store URLs in `src/config.js`.

**Link previews (WhatsApp, Facebook, Instagram, LinkedIn, X, Telegram, Slack, iMessage).** They all
show `public/og-image.png` (the favicon design). These apps need full `https://` image URLs, which
`scripts/prerender.mjs` writes at build time from Vercel's production domain. On a custom domain, add
the environment variable `SITE_URL=https://your-domain.com` in Vercel (Settings → Environment
Variables) and redeploy. Apps cache previews: when testing a link that was shared before, append
`?v=2`. Check a preview before sharing at [opengraph.xyz](https://www.opengraph.xyz).

---

## Folder structure

```
snapzo-v2/
├── index.html                 HTML shell: title, meta description, link previews, favicons
├── vercel.json                Vercel build settings and cache headers
├── source-images/             original photos (input for `npm run images`, not deployed)
├── public/                    files served as-is
│   ├── images/                optimised photos made by `npm run images`
│   │   ├── hero/              slider photos, AVIF + WebP, 440 and 880 px wide
│   │   ├── shots/  categories/  story/
│   │   └── logo, avatar, phones, video poster, leaf
│   ├── favicon.ico, favicon-48.png, apple-touch-icon.png, icon-192/512.png, site.webmanifest
│   ├── og-image.png (1200×630), og-image-square.png (600×600)   link-preview images
│   └── robots.txt
├── scripts/
│   ├── optimize-images.mjs    source-images/ → resized WebP/AVIF in public/images/
│   └── prerender.mjs          build step: pre-renders HTML, inlines CSS, preloads the hero photo
└── src/
    ├── main.jsx               entry point: fonts, global styles, mounts / hydrates React
    ├── entry-server.jsx       renders the page to HTML at build time
    ├── App.jsx                the page: header, eight sections, footer
    ├── config.js              where buttons link to (booking, login, app stores)
    ├── data/content.js        ALL text on the page, in one place
    ├── hooks/                 small reusable logic
    │   ├── useRevealOnScroll.js   fade sections in as they appear
    │   ├── useScrolled.js         "has the page scrolled?" (header shadow)
    │   └── useAutoAdvance.js      autoplay for the hero, steps and testimonials
    ├── components/            reusable building blocks
    │   ├── Header, Footer     (each with its own CSS)
    │   ├── Logo, Icon         logo image, inline SVG icons
    │   └── StoreBadges        Google Play / App Store buttons drawn in code
    ├── sections/              one component per page section, each with its own CSS
    │   ├── Hero               photo slider
    │   ├── Categories         "CLICK BELOW FOR YOUR NEXT"
    │   ├── StatsVideo         rating petals + video
    │   ├── Shots              "Some of our adorable shots" gallery
    │   ├── Story              "The Story of Tarun & Varun"
    │   ├── Testimonials
    │   ├── HowItWorks         steps + pricing
    │   └── FAQ
    └── styles/
        ├── tokens.css         colours, fonts, radii, shadows (CSS variables)
        ├── base.css           reset, typography, container, buttons
        └── motion.css         scroll-reveal, shared keyframes, reduced-motion support
```

**Rules of thumb:**

- **Content is separate from code.** Changing wording, prices, FAQs or testimonials only means
  editing `src/data/content.js`.
- **Each component owns its CSS.** `Hero.jsx` imports `Hero.css`; class names are prefixed with the
  section name (`hero-…`, `cat-…`, `t-…`), so styles don't collide.
- **Design tokens.** Components use CSS variables (`var(--green-900)`, `var(--lime)`), not raw colours.

### Changing a photo

Replace the file in `source-images/` (keep the name, e.g. `hero-kids.jpg`), run `npm run images`,
then commit the updated files in `public/images/`. To add a hero slide, add an entry to `heroSlides`
in `content.js` (with a `slug`) and a matching `source-images/hero-<slug>.jpg`.

---

## Performance decisions

| What | Why |
|---|---|
| **Pre-rendered HTML** | Content shows before any JavaScript runs; React then hydrates it (`hydrateRoot`). |
| **CSS inlined into the HTML** | ~9 KB gzipped; inlining removes a render-blocking request. |
| **Hero photos load on demand** | Only the visible slide and the next one are fetched — one photo on first visit instead of eleven (~3 MB → ~30–55 KB). |
| **AVIF + WebP, pre-cropped** | Hero photos are cropped to the arch frame and served as AVIF (half the size of WebP) with a WebP fallback; `srcset` + `sizes` pick 440 or 880 px. |
| **Preloaded hero photo** | `prerender.mjs` adds a `<link rel="preload">` so the largest element starts downloading immediately. |
| **Self-hosted fonts** (Fontsource) | No request to Google Fonts; Latin subset only. The two decorative fonts load after the page has loaded. |
| **Lazy loading + `width`/`height`** | Photos below the fold load when scrolled near; reserved space means no layout shift (CLS 0). |
| **Long cache headers** (`vercel.json`) | Hashed files in `/assets` are cached for a year, photos for a week. |
| **Meta description, Open Graph / X tags, canonical URL, JSON-LD logo, `robots.txt`** | SEO, and the same favicon-style preview image wherever the link is shared. |

## Accessibility

- One `h1` and headings in order; semantic `header`, `main`, `nav`, `section`, `footer`.
- "Skip to content" link for keyboard users; visible focus outlines.
- Icon-only buttons have accessible names; decorative images and icons are hidden from screen readers.
- Animations and autoplay are switched off for visitors with "reduce motion" turned on.
- Checked at widths from 320 px to 1920 px with no horizontal scrolling.
