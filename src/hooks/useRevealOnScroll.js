import { useEffect } from 'react'

// Fades in every `.reveal` element the first time it enters the screen (styles in src/styles/motion.css).
// IntersectionObserver does the watching, so there is no scroll listener and no work while idle.
// It marks elements with a `data-in` attribute rather than a class: React rewrites `className`
// when a component re-renders, which would otherwise hide an element again.
export function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const show = (el) => el.setAttribute('data-in', '')

    if (!('IntersectionObserver' in window)) {
      elements.forEach(show)
      return
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        show(entry.target)
        observer.unobserve(entry.target) // reveal once, then stop watching
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
