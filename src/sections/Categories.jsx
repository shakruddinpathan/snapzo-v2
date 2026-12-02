import { categories } from '../data/content'
import { LINKS } from '../config'
import Icon from '../components/Icon'
import './Categories.css'

// Soft background tint per category card.
const tints = ['#fff1e6', '#eaf3ff', '#fff7dc', '#e6f6ee', '#fdeef4', '#f1ecfe', '#ffeceb', '#fff0f6', '#e4f8fa', '#eff6dc']

// Moves a soft spotlight with the cursor inside the card.
const onMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Categories() {
  return (
    <section className="section categories">
      <div className="container">
        <div className="title-wrap reveal">
          <h2 className="pill-title">CLICK BELOW FOR YOUR NEXT</h2>
        </div>
        <div className="cat-grid">
          {categories.map((c, i) => (
            <a
              href={LINKS.book} key={c.name} className="cat-item reveal" onMouseMove={onMove}
              style={{ '--d': `${i * 40}ms`, '--tint': tints[i % tints.length] }}
            >
              <span className="cat-icon-wrap"><img src={c.icon} alt="" className="cat-icon" width="68" height="64" loading="lazy" decoding="async" /></span>
              <strong>{c.name}</strong>
              <small><span>Starting from</span> <b>Rs.{c.price}.00</b></small>
              <span className="cat-go"><Icon name="arrowRight" size={18} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
