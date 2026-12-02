import { useState, useSyncExternalStore } from 'react'
import { heroSlides } from '../data/content'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { LINKS } from '../config'
import Icon from '../components/Icon'
import './Hero.css'

const DURATION = 4500
const HERO_WIDTHS = [440, 880] // sizes made by scripts/optimize-images.mjs
const pad = (n) => String(n).padStart(2, '0')

// true in the browser after hydration, false during pre-rendering (no effect + setState needed).
const noop = () => () => {}
const useHydrated = () => useSyncExternalStore(noop, () => true, () => false)

const srcSet = (slug, ext) => HERO_WIDTHS.map((w) => `/images/hero/${slug}-${w}.${ext} ${w}w`).join(', ')
const SIZES = '(max-width: 760px) 280px, 440px'

// Highlights the last word of the title ("Photography") without changing the text.
// Only the first slide's title is the page's <h1>; the others are <h2>.
function Title({ text, first }) {
  const words = text.split(' ')
  const last = words.pop()
  const Tag = first ? 'h1' : 'h2'
  return <Tag className="hero-title">{words.join(' ')} <span className="hl">{last}</span></Tag>
}

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // false in the pre-rendered HTML and the first (hydration) render, so both match exactly.
  const hydrated = useHydrated()
  const total = heroSlides.length
  const go = (dir) => setIndex((i) => (i + dir + total) % total)

  useAutoAdvance(index, setIndex, total, DURATION, paused)

  // Photos are fetched only when needed: the current slide, the next one (so it is ready when the
  // slide changes) and the previous one (still fading out; not needed before the first change).
  // The pre-rendered HTML contains only the first photo, so a first visit downloads one or two
  // photos instead of eleven.
  const mounted = new Set([index])
  if (hydrated) {
    mounted.add((index + 1) % total)
    if (index > 0) mounted.add(index - 1)
  }

  return (
    <section
      className={`hero ${paused ? 'is-paused' : ''}`}
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ '--dur': `${DURATION}ms` }}
    >
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-left">
          <div className="hero-texts">
            {heroSlides.map((s, i) => (
              <div key={s.title} className={`hero-text ${i === index ? 'active' : ''}`} aria-hidden={i !== index}>
                <Title text={s.title} first={i === 0} />
                <p>{s.subtitle}</p>
                <div className="hero-cta">
                  <a href={LINKS.book} className="btn btn-lime btn-lg" tabIndex={i === index ? 0 : -1}>
                    Book Now <Icon name="arrowRight" size={18} />
                  </a>
                  <span className="hero-price">Starting from Rs.1999</span>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-controls">
            <button className="hero-arrow" onClick={() => go(-1)} aria-label="Previous slide"><Icon name="chevronLeft" size={20} /></button>
            <button className="hero-arrow" onClick={() => go(1)} aria-label="Next slide"><Icon name="chevronRight" size={20} /></button>
            <span className="hero-count" aria-live="polite"><b>{pad(index + 1)}</b> / {pad(total)}</span>
            <div className="hero-dots" aria-hidden="true">
              {heroSlides.map((s, i) => (
                <span key={s.title} className={`${i === index ? 'active' : ''} ${i < index ? 'done' : ''}`}><i /></span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-right" aria-hidden="true">
          <span className="deco deco-ring" />
          <span className="deco deco-dots" />
          <span className="deco deco-blob" />
          <div className="hero-arch">
            {heroSlides.map((s, i) => (
              <div key={s.title} className={`hero-media ${i === index ? 'active' : ''}`}>
                {mounted.has(i) && (
                  <picture>
                    <source type="image/avif" srcSet={srcSet(s.slug, 'avif')} sizes={SIZES} />
                    <img
                      src={`/images/hero/${s.slug}-880.webp`} srcSet={srcSet(s.slug, 'webp')} sizes={SIZES}
                      width="440" height="540" alt="" fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async"
                    />
                  </picture>
                )}
              </div>
            ))}
          </div>
          <span className="deco deco-spark"><Icon name="camera" size={26} /></span>
        </div>
      </div>
    </section>
  )
}
