import { shots } from '../data/content'
import './Shots.css'

// Two rows scrolling in opposite directions; each row is doubled so the loop is seamless.
const rows = [shots, [...shots].reverse()]

export default function Shots() {
  return (
    <section className="section shots" id="gallery">
      <img src="/images/leaf.webp" alt="" className="leaf" width="100" height="82" loading="lazy" decoding="async" />
      <div className="container">
        <h2 className="section-title reveal">Some of our adorable shots</h2>
      </div>
      <div className="shots-track">
        {rows.map((row, r) => (
          <div key={r} className={`shots-row ${r === 1 ? 'reverse' : ''}`}>
            {[...row, ...row].map((s, i) => (
              <article className={`shot-card ${(i % row.length) % 2 ? 'wide' : ''}`} key={i} aria-hidden={r === 1 || i >= row.length}>
                <img src={s.img} alt={r === 0 && i < row.length ? s.tag : ""} width="300" height="278" loading="lazy" decoding="async" />
                <span className="shot-tag">{s.tag}</span>
                <h3>{s.title}</h3>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
