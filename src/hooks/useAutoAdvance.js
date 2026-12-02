import { useEffect } from 'react'

// Moves a slider/stepper to the next item every `ms` milliseconds, looping at the end.
// Stops while `paused` is true (e.g. on hover) and for visitors who prefer reduced motion.
export function useAutoAdvance(index, setIndex, total, ms, paused = false) {
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), ms)
    return () => clearTimeout(id)
  }, [index, setIndex, total, ms, paused])
}
