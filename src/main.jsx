import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

// Fonts are bundled with the site (no request to Google Fonts, which would block rendering).
// Only the Latin character set is loaded for each font.
import '@fontsource-variable/outfit'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'

// Global styles: design tokens → base → motion. Each component imports its own CSS.
import './styles/tokens.css'
import './styles/base.css'
import './styles/motion.css'

import App from './App'

// Decorative fonts used only further down the page ("Tarun"/"Varun" script, "no adv payment").
// Loaded after the page has finished loading, so they don't compete with the hero photo.
const loadDecorativeFonts = () => {
  import('@fontsource/great-vibes/latin-400.css')
  import('@fontsource/share-tech-mono/latin-400.css')
}
if (document.readyState === 'complete') loadDecorativeFonts()
else window.addEventListener('load', loadDecorativeFonts, { once: true })

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// In production the HTML is already pre-rendered (scripts/prerender.mjs), so React only
// attaches to it ("hydrate"). In `npm run dev` the page is empty and React renders it.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
