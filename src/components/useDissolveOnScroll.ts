import { useState, useEffect, useRef } from 'react'

/**
 * Adds `dissolving` class to the section when it has scrolled 
 * well past the viewport center (i.e. user has moved on to next section).
 * The CSS then blurs + scatters the content like particles dispersing.
 */
export function useDissolveOnScroll(sectionId: string) {
  const [dissolving, setDissolving] = useState(false)
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = document.getElementById(sectionId)
    if (!el) return

    let rafId = 0

    const check = () => {
      const rect = el.getBoundingClientRect()
      const winMid = window.innerHeight / 2
      // Dissolve when section bottom is above viewport center 
      // (user has scrolled to the next section)
      const shouldDissolve = rect.bottom < winMid - 50
      setDissolving((prev) => (prev !== shouldDissolve ? shouldDissolve : prev))
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(check)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    check()

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [sectionId])

  return dissolving
}
