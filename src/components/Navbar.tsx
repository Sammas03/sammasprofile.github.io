import { useState, useEffect, useRef } from 'react'

const navItems = [
  { id: 'hero', label: '~/home' },
  { id: 'about', label: '~/about' },
  { id: 'projects', label: '~/projects' },
  { id: 'docs', label: '~/docs' },
  { id: 'contact', label: '~/contact' },
]

// Characters used for the glitch effect
const glitchChars = '01!@#$%&*<>?/\\|+='

// Given a target string, produce a glitched version (same length)
function glitchString(str: string) {
  return str
    .split('')
    .map((ch) => {
      if (ch === ' ' || ch === '~' || ch === '/') return ch
      return glitchChars[Math.floor(Math.random() * glitchChars.length)]
    })
    .join('')
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  // Glitch display text per nav item id (switch glitch)
  const [glitchText, setGlitchText] = useState<Record<string, string>>({})
  // Idle glitch: active tab briefly shows a random emoji
  const [idleEmoji, setIdleEmoji] = useState<string | null>(null)
  const glitchTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>[]>>({})
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const idleRestoreRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navItems.map((item) => item.id)
      const current = sections.find((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top <= 100 && rect.bottom >= 100
      })
      if (current) setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Trigger glitch effect when active section changes (debounced)
  useEffect(() => {
    // Debounce: wait 150ms after last change before starting glitch
    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(() => {
      const item = navItems.find((n) => n.id === activeSection)
      if (!item) return

      const label = item.label
      const id = activeSection

      // Clear any previous timers for this id
      if (glitchTimersRef.current[id]) {
        glitchTimersRef.current[id].forEach(clearTimeout)
      }
      const timers: ReturnType<typeof setTimeout>[] = []
      glitchTimersRef.current[id] = timers

      // Glitch for ~300ms: several rapid random frames, then restore
      const glitchFrames = 5
      const frameDelay = 50
      for (let i = 0; i < glitchFrames; i++) {
        const t = setTimeout(() => {
          setGlitchText((prev) => ({ ...prev, [id]: glitchString(label) }))
        }, i * frameDelay)
        timers.push(t)
      }
      // Restore original text — always runs, guaranteed cleanup
      const restoreTimer = setTimeout(() => {
        setGlitchText((prev) => {
          const next = { ...prev }
          delete next[id]
          return next
        })
      }, glitchFrames * frameDelay + 50)
      timers.push(restoreTimer)
    }, 150)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [activeSection])

  // Safety net: clear any lingering glitch text on unmount
  useEffect(() => {
    return () => {
      Object.values(glitchTimersRef.current).forEach((timers) =>
        timers.forEach(clearTimeout)
      )
      setGlitchText({})
    }
  }, [])

  // Idle glitch: every 5s the active tab briefly shows glitch chars, then restores
  useEffect(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (idleRestoreRef.current) clearTimeout(idleRestoreRef.current)
    setIdleEmoji(null)

    const item = navItems.find((n) => n.id === activeSection)
    if (!item) return

    const label = item.label

    const scheduleNext = () => {
      idleTimerRef.current = setTimeout(() => {
        // Show glitch chars for ~1s, then restore
        setGlitchText((prev) => ({ ...prev, [activeSection]: glitchString(label) }))

        idleRestoreRef.current = setTimeout(() => {
          setGlitchText((prev) => {
            const next = { ...prev }
            delete next[activeSection]
            return next
          })
          scheduleNext()
        }, 1000)
      }, 5000)
    }

    scheduleNext()

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      if (idleRestoreRef.current) clearTimeout(idleRestoreRef.current)
    }
  }, [activeSection])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <div className="navbar-logo" onClick={() => scrollTo('hero')}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">MyCoding</span>
          <span className="logo-bracket">/&gt;</span>
        </div>
        <div className="navbar-links">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            const isGlitching = !!glitchText[item.id]
            const displayLabel = isGlitching ? glitchText[item.id] : item.label
            return (
              <button
                key={item.id}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                <span className={`nav-label ${isGlitching ? 'glitching' : ''}`}>
                  {displayLabel}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          transition: all 0.3s ease;
          padding: 20px 0;
          background: rgba(10, 10, 10, 0.9);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }

        .navbar.scrolled {
          padding: 12px 0;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }

        .navbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 2px;
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .navbar-logo:hover {
          transform: scale(1.05);
        }

        .logo-bracket {
          color: var(--accent);
        }

        .logo-text {
          color: var(--text-primary);
        }

        .navbar-links {
          display: flex;
          gap: 8px;
        }

        .nav-link {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          padding: 8px 14px;
          border-radius: 4px;
          transition: color 0.2s ease, background 0.2s ease;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .nav-link:hover {
          color: var(--accent);
          background: var(--accent-dim);
        }

        .nav-link.active {
          color: var(--accent);
          background: var(--accent-dim);
          box-shadow: 0 0 12px var(--accent-glow);
        }

        .nav-label {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 70px;
          text-align: center;
        }

        .nav-label.glitching {
          text-shadow: 1px 0 var(--accent), -1px 0 #ff00ff;
          animation: glitch-shake 0.05s step-end infinite;
        }

        @keyframes glitch-shake {
          0% { transform: translateX(0); }
          25% { transform: translateX(-1px); }
          50% { transform: translateX(1px); }
          75% { transform: translateX(-1px); }
          100% { transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .navbar-links {
            gap: 4px;
          }
          .nav-link {
            padding: 8px 10px;
          }
        }

        @media (max-width: 600px) {
          .navbar-logo .logo-text {
            display: none;
          }
        }
      `}</style>
    </nav>
  )
}
