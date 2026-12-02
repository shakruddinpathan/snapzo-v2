// Used only at build time by scripts/prerender.mjs: renders the page to an HTML string,
// so visitors get real content in the first response instead of an empty page.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
