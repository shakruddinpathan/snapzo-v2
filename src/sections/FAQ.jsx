import { useState } from 'react'
import { faqs } from '../data/content'
import Icon from '../components/Icon'
import './FAQ.css'

// Only the first two questions are shown here; the rest are for the "View all" page.
const VISIBLE = 2

export default function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section className="section faq" id="faq">
      <div className="container faq-inner">
        <div className="faq-head reveal">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <a href="#faq">View all <Icon name="arrowRight" size={15} /></a>
        </div>
        <div className="faq-list">
          {faqs.slice(0, VISIBLE).map((f, i) => (
            <div key={f.q} className={`faq-item reveal ${open === i ? 'open' : ''}`} style={{ '--d': `${i * 60}ms` }}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {f.q}<span className="faq-toggle"><Icon name="plus" size={18} /></span>
              </button>
              <div className="faq-answer"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
