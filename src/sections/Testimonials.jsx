import { useState } from 'react'
import { testimonials } from '../data/content'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import Icon from '../components/Icon'
import './Testimonials.css'

const DURATION = 7000
const pad = (n) => String(n).padStart(2, '0')

const Avatar = ({ t, className = '' }) => (
  t.img
    ? <img src={t.img} alt={t.name} className={`t-avatar ${className}`} width="200" height="200" loading="lazy" decoding="async" />
    : <div className={`t-avatar t-initials ${className}`}>{t.initials}</div>
)

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = testimonials.length
  const t = testimonials[i]

  useAutoAdvance(i, setI, n, DURATION, paused)

  return (
    <section className="section testimonials">
      <div className="t-glow" aria-hidden="true" />
      <div className="container">
        <div
          className={`t-card reveal ${paused ? 'is-paused' : ''}`}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          style={{ '--dur': `${DURATION}ms` }}
        >
          <Icon name="quote" size={220} fill="currentColor" className="t-bigquote" />

          <div className="t-left">
            <div className="t-photo" key={`p${i}`}>
              <span className="t-ring" aria-hidden="true" />
              <Avatar t={t} />
            </div>
            <div className="t-thumbs">
              {testimonials.map((x, k) => (
                <button key={x.name} className={k === i ? 'active' : ''} onClick={() => setI(k)} aria-label={x.name}>
                  <Avatar t={x} className="sm" />
                </button>
              ))}
            </div>
          </div>

          <div className="t-right">
            <Icon name="quote" size={44} fill="currentColor" className="t-quote" />
            <div className="t-body" key={`b${i}`}>
              <p>{t.text}</p>
              <strong className="t-name">{t.name}</strong>
            </div>
            <div className="t-nav">
              <span className="t-count"><b>{pad(i + 1)}</b> / {pad(n)}</span>
              <span className="t-progress"><i key={`r${i}`} /></span>
              <button className="t-btn" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous"><Icon name="chevronLeft" size={20} /></button>
              <button className="t-btn" onClick={() => setI((i + 1) % n)} aria-label="Next"><Icon name="chevronRight" size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
