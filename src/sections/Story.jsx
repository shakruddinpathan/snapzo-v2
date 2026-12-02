import { storyTarun, storyVarun } from '../data/content'
import Icon from '../components/Icon'
import './Story.css'

const List = ({ items, icon }) => (
  <ul>
    {items.map((t, i) => (
      <li key={t} style={{ '--i': i }}><span><Icon name={icon} size={14} /></span>{t}</li>
    ))}
  </ul>
)

export default function Story() {
  return (
    <section className="section story">
      <div className="container">
        <h2 className="section-title reveal">The Story of Tarun &amp; Varun</h2>
        <div className="story-grid">
          <article className="story-card bad reveal">
            <div className="story-head">
              <span className="script">Tarun</span>
              <h3>Used traditional methods</h3>
            </div>
            <List items={storyTarun} icon="x" />
            <div className="story-img"><img src="/images/story/tarun.webp" alt="Tarun" width="468" height="372" loading="lazy" decoding="async" /></div>
          </article>

          <span className="story-switch" aria-hidden="true"><Icon name="arrowRight" size={24} /></span>

          <article className="story-card good reveal" style={{ '--d': '150ms' }}>
            <div className="story-head">
              <span className="script">Varun</span>
              <h3>Booked through <b className="snapzo-word">snapzo</b></h3>
            </div>
            <List items={storyVarun} icon="check" />
            <div className="story-img"><img src="/images/story/varun.webp" alt="Varun" width="472" height="384" loading="lazy" decoding="async" /></div>
          </article>
        </div>
      </div>
    </section>
  )
}
