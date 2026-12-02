import { useState } from 'react'
import { stepsLeft, stepsRight, pricing } from '../data/content'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import Icon from '../components/Icon'
import './HowItWorks.css'

const STEP_MS = 1600

// Moves a soft spotlight with the cursor inside a card.
const onMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const Step = ({ s, n, active, side, onHover }) => (
  <div
    className={`step ${side} reveal ${active === n ? 'is-active' : ''} ${n < active ? 'is-done' : ''}`}
    style={{ '--d': `${n * 50}ms` }}
    onMouseEnter={() => onHover(n)}
  >
    <span className="step-icon"><Icon name={s.icon} size={18} /></span>{s.label}
  </div>
)

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = stepsLeft.length + stepsRight.length

  useAutoAdvance(active, setActive, total, STEP_MS, paused)

  return (
    <section className="section how">
      <div className="container">
        <div className="how-grid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="steps left">{stepsLeft.map((s, i) => <Step key={s.label} s={s} n={i} active={active} side="left" onHover={setActive} />)}</div>
          <div className="phones-wrap reveal">
            <span className="phones-ring" aria-hidden="true" />
            <img src="/images/phones.webp" alt="Snapzo app" className="phones" width="300" height="292" loading="lazy" decoding="async" />
          </div>
          <div className="steps right">{stepsRight.map((s, i) => <Step key={s.label} s={s} n={i + 4} active={active} side="right" onHover={setActive} />)}</div>
        </div>

        <div className="pricing">
          <div className="price-card intro reveal" onMouseMove={onMove}>
            <span className="intro-deco" aria-hidden="true" />
            <h3>Save Money with us</h3>
            <p>Select the service that you need and contact us for further details</p>
            <button className="btn btn-dark">Get started <Icon name="arrowRight" size={16} /></button>
          </div>
          {pricing.map((p, i) => (
            <div key={p.type} className={`price-card reveal ${p.dark ? 'dark' : ''}`} style={{ '--d': `${(i + 1) * 100}ms` }} onMouseMove={onMove}>
              <div className="price-inner">
                <div className="price-head"><span className="price-icon"><Icon name={p.icon} size={20} /></span><b>{p.type}</b></div>
                <small>Start At</small>
                <div className="price">₹ {p.price}</div>
                <ul>{p.notes.map((n) => <li key={n}><Icon name="check" size={15} />{n}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
