import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * Typewriter hook that starts when the element scrolls into view.
 * When `once` is false, the typing re-triggers each time the element
 * re-enters the viewport (i.e. scroll away and back).
 */
export function useTypeOnView(text: string, opts?: { speed?: number; startDelay?: number; once?: boolean; onDone?: () => void }) {
  const { speed = 45, startDelay = 200, once = false, onDone } = opts || {}
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const ref = useRef<HTMLElement | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const startTyping = () => {
      // Clear any pending timer from a previous cycle
      if (timerRef.current) clearTimeout(timerRef.current)
      setDisplayed('')
      setDone(false)
      let i = 0
      const tick = () => {
        if (i >= text.length) {
          setDone(true)
          onDoneRef.current?.()
          return
        }
        i++
        setDisplayed(text.slice(0, i))
        timerRef.current = setTimeout(tick, speed)
      }
      timerRef.current = setTimeout(tick, startDelay)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startTyping()
            if (once) observer.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [text, speed, startDelay, once])

  return { displayed, done, ref }
}

/**
 * Component wrapper: renders typed text with an optional cursor.
 * `text` is the full string to type out.
 * Typing re-triggers every time the element scrolls back into view.
 */
export default function TypeOnView({
  text,
  speed,
  startDelay,
  className,
  showCursor = true,
  onDone,
  as: Tag = 'span',
}: {
  text: string
  speed?: number
  startDelay?: number
  className?: string
  showCursor?: boolean
  onDone?: () => void
  as?: React.ElementType
}) {
  const { displayed, done, ref } = useTypeOnView(text, { speed, startDelay, onDone })

  return (
    <Tag ref={ref as any} className={className}>
      {displayed}
      {showCursor && !done && <span className="type-cursor-inline">▋</span>}
      <style>{`
        .type-cursor-inline {
          display: inline-block;
          color: var(--accent);
          animation: blink 0.8s step-end infinite;
          margin-left: 2px;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </Tag>
  )
}

/**
 * SectionHeader: types out the title, shows "...Loading" for the description
 * while the title is being typed, then reveals the full description at once
 * after a `descDelay` (ms) once the title is done. Re-triggers on every
 * scroll-into-view.
 */
export function SectionHeader({
  tag,
  titleText,
  titleSuffix,
  desc,
  speed = 70,
  descDelay = 1000,
}: {
  tag: string
  titleText: string
  titleSuffix: string
  desc: string
  speed?: number
  descDelay?: number
}) {
  const [titleDone, setTitleDone] = useState(false)
  const [descVisible, setDescVisible] = useState(false)
  const descTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Reset when the section scrolls back into view — handled via key remount
  const [cycle, setCycle] = useState(0)
  const headerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTitleDone(false)
            setDescVisible(false)
            if (descTimerRef.current) clearTimeout(descTimerRef.current)
            setCycle((c) => c + 1)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (descTimerRef.current) clearTimeout(descTimerRef.current)
    }
  }, [])

  // When language changes, reset typing state and re-trigger
  // (no-op removed)

  const handleTitleDone = () => {
    setTitleDone(true)
    descTimerRef.current = setTimeout(() => setDescVisible(true), descDelay)
  }

  return (
    <motion.div
      ref={headerRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <span className="tag">{tag}</span>
      <h2 className="section-title">
        <TypeOnView
          key={cycle}
          text={titleText}
          speed={speed}
          onDone={handleTitleDone}
        />
        <span className="accent">{titleSuffix}</span>
      </h2>
      <p className="section-subtitle desc-reveal">
        {!titleDone || !descVisible ? (
          <span className="desc-loading">
            ...Loading
            <span className="loading-cursor">▋</span>
          </span>
        ) : (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {desc}
          </motion.span>
        )}
      </p>
      <style>{`
        .desc-loading {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-family: var(--font-mono);
          font-size: 1rem;
          font-weight: 700;
          color: var(--accent);
          text-shadow: 0 0 12px var(--accent-glow);
          animation: loading-pulse 1s ease-in-out infinite;
        }
        .loading-cursor {
          color: var(--accent);
          animation: loading-blink 0.6s step-end infinite;
        }
        @keyframes loading-pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes loading-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </motion.div>
  )
}
