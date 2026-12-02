import { useEffect, useRef, useState } from 'react'
import { stats } from '../data/content'
import Icon from '../components/Icon'
import './StatsVideo.css'

// Counts up to a value like "4.8" or "1500+" once it scrolls into view. Final text is unchanged.
function CountUp({ value }) {
  const ref = useRef(null)
  const match = value.match(/^([\d.]+)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0
  const suffix = match ? match[2] : ''
  const [n, setN] = useState(target)

  useEffect(() => {
    const el = ref.current
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min((t - start) / 1600, 1)
        setN(target * (1 - Math.pow(1 - p, 3)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      setN(0)
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span>{value}</span>
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>
}

export default function StatsVideo() {
  const [playing, setPlaying] = useState(false)
  return (
    <section className="section stats-video">
      <div className="sv-bg" aria-hidden="true" />
      <div className="container sv-grid">
        <div className="petals-wrap reveal">
          <span className="petals-ring" aria-hidden="true" />
          <div className="petals">
            {stats.map((s, i) => (
              <div key={s.label} className={`petal petal-${i}`}>
                {s.value
                  ? (<><span className="petal-value"><CountUp value={s.value} /></span><span className="petal-label">{s.label}</span></>)
                  : <span className="mono">{s.label}</span>}
              </div>
            ))}
          </div>
          <span className="petals-core" aria-hidden="true"><Icon name="camera" size={26} /></span>
        </div>

        <div className="video-frame reveal" style={{ '--d': '120ms' }}>
          <div className="video-card">
            {/* Replace the poster with a real <video src="..."> when the file is available */}
            <img
              src="/images/video-poster-912.webp" srcSet="/images/video-poster-480.webp 480w, /images/video-poster-912.webp 912w"
              sizes="(max-width: 960px) 92vw, 640px" width="912" height="384" alt="Snapzo video" loading="lazy" decoding="async"
            />
            <span className="vf vf-tl" /><span className="vf vf-tr" /><span className="vf vf-bl" /><span className="vf vf-br" />
            <button className={`video-play ${playing ? 'is-playing' : ''}`} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}>
              <Icon name={playing ? 'pause' : 'play'} size={24} fill="currentColor" />
            </button>
            <div className="video-controls">
              <span className="bar"><i className={playing ? 'run' : ''} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
