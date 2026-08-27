import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useDissolveOnScroll } from './useDissolveOnScroll'

// Title is typed segment by segment: each segment is a text fragment + style class
// type: 'plain' normal text | 'accent' accent color
type TitleSegment = { text: string; type: 'plain' | 'accent' }

// Multi-language title variants — loop order: en → fr → es → ja → zh
const titleLinesByLang: TitleSegment[][][] = [
  // English
  [
    [{ text: "Hi, I'm ", type: 'plain' }, { text: 'Sammas', type: 'accent' }],
    [{ text: "I'm a ", type: 'plain' }, { text: 'coder', type: 'accent' }],
  ],
  // Français
  [
    [{ text: 'Salut, je suis ', type: 'plain' }, { text: 'Sammas', type: 'accent' }],
    [{ text: 'Je suis ', type: 'plain' }, { text: 'coder', type: 'accent' }],
  ],
  // Español
  [
    [{ text: 'Hola, soy ', type: 'plain' }, { text: 'Sammas', type: 'accent' }],
    [{ text: 'Soy ', type: 'plain' }, { text: 'coder', type: 'accent' }],
  ],
  // 日本語
  [
    [{ text: 'やあ、', type: 'plain' }, { text: 'Sammas', type: 'accent' }, { text: ' だよ', type: 'plain' }],
    [{ text: 'coder', type: 'accent' }, { text: ' なんだ', type: 'plain' }],
  ],
  // 中文
  [
    [{ text: '你好，我是 ', type: 'plain' }, { text: 'Sammas', type: 'accent' }],
    [{ text: '是一个 ', type: 'plain' }, { text: 'coder', type: 'accent' }],
  ],
]

// Helper: join segments of one language into plain strings
const langFullText = (langIdx: number) =>
  titleLinesByLang[langIdx].map((line) => line.map((s) => s.text).join(''))

// Terminal lines to type out (once, no loop)
const terminalLines: { text: string; cls: string }[] = [
  { text: '$ whoami 🧑‍💻', cls: 'term-cmd' },
  { text: '> sammas.liu 👋', cls: 'term-out' },
  { text: '$ cat profile.json 📄', cls: 'term-cmd' },
  { text: '{', cls: 'term-json' },
  { text: '  "role": "Full-Stack Developer 🛠️",', cls: 'term-json' },
  { text: '  "focus": ["Web 🌐", "SRE 🔧", "AI 🤖"],', cls: 'term-json' },
  { text: '  "location": "Earth 🌍",', cls: 'term-json' },
  { text: '  "vibe": "coding_with_feelings 💜"', cls: 'term-json' },
  { text: '}', cls: 'term-json' },
  { text: '$ ./start_vibe --mode=geek 🚀', cls: 'term-cmd' },
  { text: '> [OK] Vibe coding engine started ✨🔥', cls: 'term-out' },
]

export default function Hero() {
  const dissolving = useDissolveOnScroll('hero')

  // Current language index in the loop
  const [langIdx, setLangIdx] = useState(0)
  // The lines currently being displayed (depends on language)
  const titleLines = titleLinesByLang[langIdx]
  const fullLinesText = langFullText(langIdx)

  // Number of characters typed per line
  const [lineProgress, setLineProgress] = useState<number[]>([0, 0])
  // Whether typing is done (first round only — controls description fade-in)
  const [typingDone, setTypingDone] = useState(false)
  // Current loop phase: 'typing' | 'pausing' | 'deleting'
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing')

  // Terminal typing: index of line currently being typed + chars typed so far
  // termLineIdx === -1 means not started yet; >= length means all done
  const [termLineIdx, setTermLineIdx] = useState(-1)
  const [termCharIdx, setTermCharIdx] = useState(0)

  // Interactive terminal: user input history + current input
  // Each entry: { input: string, output: string }
  const MAX_INPUTS = 3
  const [interactiveHistory, setInteractiveHistory] = useState<{ input: string; output: string }[]>([])
  const [currentInput, setCurrentInput] = useState('')
  const [termDone, setTermDone] = useState(false) // whether the auto-typing intro finished
  const inputRef = useRef<HTMLInputElement>(null)
  const termBodyRef = useRef<HTMLDivElement>(null)

  // Terminal typing effect (runs once on mount, after a delay)
  useEffect(() => {
    let li = 0
    let ci = 0
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      if (li >= terminalLines.length) {
        // All done — mark final line as complete
        setTermLineIdx(terminalLines.length)
        setTermDone(true)
        return
      }
      const lineText = terminalLines[li].text

      if (ci === 0) {
        // Starting a new line — commit state so it renders with cursor
        setTermLineIdx(li)
        setTermCharIdx(0)
      }

      if (ci >= lineText.length) {
        // Line fully typed — advance after a brief pause
        li += 1
        ci = 0
        timer = setTimeout(tick, 250)
        return
      }
      ci += 1
      setTermLineIdx(li)
      setTermCharIdx(ci)
      const ch = lineText[ci - 1]
      const baseDelay = ch === ' ' || /[',:{}\[\]]/.test(ch) ? 20 : 35
      timer = setTimeout(tick, baseDelay + Math.random() * 15)
    }

    // Start terminal typing after the title has begun
    timer = setTimeout(tick, 800)
    return () => clearTimeout(timer)
  }, [])

  // Typing / deleting loop effect — re-runs when language changes
  useEffect(() => {
    // Reset progress for the new language (lines may have different lengths)
    setLineProgress(titleLines.map(() => 0))
    setPhase('typing')

    let lineIdx = 0
    let charIdx = 0
    let timer: ReturnType<typeof setTimeout>

    const typeNext = () => {
      if (lineIdx >= titleLines.length) {
        // All lines typed — pause, then start deleting
        if (!typingDone) setTypingDone(true)
        setPhase('pausing')
        timer = setTimeout(startDeleting, 1200)
        return
      }
      const currentLineText = fullLinesText[lineIdx]
      if (charIdx >= currentLineText.length) {
        // Current line done, move to next line (brief pause)
        lineIdx += 1
        charIdx = 0
        timer = setTimeout(typeNext, 200)
        return
      }
      charIdx += 1
      setLineProgress((prev) => {
        const next = [...prev]
        next[lineIdx] = charIdx
        return next
      })
      // Slightly random char interval to mimic keyboard rhythm
      // Punctuation/space faster, letters slower
      const ch = currentLineText[charIdx - 1]
      const baseDelay = ch === ' ' || /[',]/.test(ch) ? 35 : 55
      timer = setTimeout(typeNext, baseDelay + Math.random() * 25)
    }

    const startDeleting = () => {
      setPhase('deleting')
      lineIdx = titleLines.length - 1
      charIdx = fullLinesText[lineIdx].length
      deleteNext()
    }

    const deleteNext = () => {
      if (lineIdx < 0) {
        // Fully cleared — advance to next language and restart typing
        setPhase('typing')
        setLangIdx((prev) => (prev + 1) % titleLinesByLang.length)
        return
      }
      const currentLineTextLen = fullLinesText[lineIdx].length
      if (charIdx <= 0) {
        // Current line cleared, move up to previous line
        lineIdx -= 1
        if (lineIdx >= 0) {
          charIdx = fullLinesText[lineIdx].length
        }
        timer = setTimeout(deleteNext, 80)
        return
      }
      charIdx -= 1
      setLineProgress((prev) => {
        const next = [...prev]
        next[lineIdx] = charIdx
        return next
      })
      timer = setTimeout(deleteNext, 20)
    }

    // Brief opening delay so the particle background appears first
    timer = setTimeout(typeNext, 300)
    return () => clearTimeout(timer)
  }, [langIdx])

  // Compute segments to render per line based on progress (with truncation)
  const renderLine = (lineIdx: number) => {
    const progress = lineProgress[lineIdx]
    const segments = titleLines[lineIdx]
    const result: { text: string; type: string }[] = []
    let consumed = 0

    for (const seg of segments) {
      if (progress <= consumed) break
      const take = Math.min(seg.text.length, progress - consumed)
      if (take > 0) {
        result.push({ text: seg.text.slice(0, take), type: seg.type })
      }
      consumed += seg.text.length
    }
    return result
  }

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Handle interactive terminal input
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const trimmed = currentInput.trim()
      if (!trimmed) return
      // Add entry with the universal reply
      setInteractiveHistory((prev) => {
        const next = [...prev, { input: trimmed, output: 'Hi, I am Sammas' }]
        // Keep at most MAX_INPUTS entries
        return next.slice(-MAX_INPUTS)
      })
      setCurrentInput('')
      // Scroll terminal body to bottom after new entry
      requestAnimationFrame(() => {
        if (termBodyRef.current) {
          termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight
        }
      })
    }
  }

  // Focus the hidden input when clicking on terminal (after intro done)
  const handleTerminalClick = () => {
    if (termDone && interactiveHistory.length < MAX_INPUTS) {
      inputRef.current?.focus()
    }
  }

  const inputLimitReached = interactiveHistory.length >= MAX_INPUTS

  return (
    <section id="hero" className={`hero ${dissolving ? 'dissolving' : ''}`}>
      {/* Glows */}
      <div className="glow glow-1" />
      <div className="glow glow-2" />

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="tag">{'// coding_init()'}</span>
          <h1 className="hero-title">
            {titleLines.map((_, lineIdx) => (
              <div className="title-line" key={lineIdx}>
                {renderLine(lineIdx).map((seg, i) => (
                  <span key={i} className={seg.type === 'accent' ? 'accent' : ''}>
                    {seg.text}
                  </span>
                ))}
                {/* Cursor at the end of the line currently being typed/deleted */}
                {phase === 'typing' &&
                  lineProgress[lineIdx] > 0 &&
                  lineProgress[lineIdx] < fullLinesText[lineIdx].length && (
                    <span className="type-cursor">▋</span>
                  )}
                {/* Cursor on the active line during deleting */}
                {phase === 'deleting' &&
                  lineProgress[lineIdx] > 0 &&
                  lineProgress[lineIdx] <= fullLinesText[lineIdx].length && (
                    <span className="type-cursor">▋</span>
                  )}
                {/* After the last line is done, keep the cursor while pausing */}
                {phase === 'pausing' &&
                  lineIdx === titleLines.length - 1 &&
                  lineProgress[lineIdx] === fullLinesText[lineIdx].length && (
                    <span className="type-cursor">▋</span>
                  )}
              </div>
            ))}
          </h1>
          {/* Description — always visible */}
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Full-Stack Developer / AI Explorer
            <br />
            Expressing ideas through code, creating driven by vibes.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <button className="btn-primary" onClick={scrollToAbout}>
              <span>Start Exploring</span>
              <span className="btn-arrow">→</span>
            </button>
            <a className="btn-ghost" href="#projects" onClick={(e) => { e.preventDefault(); scrollToAbout() }}>
              <span>View Projects</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Terminal window */}
        <motion.div
          className="terminal"
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <span className="terminal-title">vibe-coding — zsh</span>
          </div>
          <div
            className="terminal-body"
            ref={termBodyRef}
            onClick={handleTerminalClick}
            style={{ cursor: termDone && !inputLimitReached ? 'text' : 'default' }}
          >
            {/* Typed terminal lines (intro animation) */}
            {terminalLines.map((line, i) => {
              if (i > termLineIdx) return null // not yet reached
              const isCurrent = i === termLineIdx
              const text = isCurrent
                ? line.text.slice(0, termCharIdx)
                : line.text
              return (
                <div key={i} className={`term-line ${line.cls}`}>
                  {text}
                  {isCurrent && (
                    <span className="cursor">▋</span>
                  )}
                </div>
              )
            })}
            {/* Interactive mode — shown after intro animation completes */}
            {termDone && (
              <>
                {interactiveHistory.map((entry, i) => (
                  <div key={i}>
                    <div className="term-line term-cmd">
                      $ {entry.input}
                    </div>
                    <div className="term-line term-out">
                      {'> '}{entry.output}
                    </div>
                  </div>
                ))}
                {/* Active input line or limit message */}
                {inputLimitReached ? (
                  <div className="term-line term-out" style={{ opacity: 0.5 }}>
                    {">"} session limit reached — refresh to try again
                  </div>
                ) : (
                  <div className="term-line term-cmd interactive-input-line">
                    <span>$ </span>
                    <span className="term-input-cursor">▋</span>
                    {currentInput ? (
                      <span className="term-input-text">{currentInput}</span>
                    ) : (
                      <span className="term-input-placeholder">type anything...</span>
                    )}
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="term-input"
                      autoFocus
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll down hint */}
      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToAbout}
      >
        <span className="scroll-text">scroll_down</span>
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </motion.div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 80px 24px 40px;
        }

        .glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 0;
          pointer-events: none;
        }

        .glow-1 {
          width: 500px;
          height: 500px;
          background: rgba(0, 255, 157, 0.08);
          top: -100px;
          right: -100px;
          animation: float1 12s ease-in-out infinite;
        }

        .glow-2 {
          width: 400px;
          height: 400px;
          background: rgba(0, 200, 255, 0.05);
          bottom: -100px;
          left: -100px;
          animation: float2 15s ease-in-out infinite;
        }

        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-50px, 50px); }
        }

        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(50px, -50px); }
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          max-width: 1200px;
          width: 100%;
          position: relative;
          z-index: 10;
          transition: filter 0.6s ease, opacity 0.5s ease, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero.dissolving .hero-content,
        .hero.dissolving .scroll-hint {
          filter: blur(8px);
          opacity: 0.15;
          transform: scale(0.96);
        }

        .hero-title {
          font-family: var(--font-mono);
          font-size: 2.8rem;
          font-weight: 700;
          line-height: 1.3;
          margin: 16px 0 20px;
          letter-spacing: -0.02em;
        }

        .title-line {
          display: block;
          min-height: 1.3em;
        }

        .hero-title .accent {
          color: var(--accent);
          text-shadow: 0 0 20px var(--accent-glow);
        }

        /* Typing cursor */
        .type-cursor {
          display: inline-block;
          color: var(--accent);
          font-weight: 400;
          margin-left: 2px;
          animation: blink 0.8s step-end infinite;
          text-shadow: 0 0 8px var(--accent-glow);
        }

        .hero-desc {
          color: var(--text-secondary);
          font-size: 1.05rem;
          margin-bottom: 32px;
          line-height: 1.8;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          background: var(--accent);
          color: var(--bg-primary);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.9rem;
          border-radius: 4px;
          transition: all 0.25s ease;
          box-shadow: 0 0 0 var(--accent-glow);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px var(--accent-glow);
          color: var(--bg-primary);
        }

        .btn-arrow {
          transition: transform 0.2s ease;
        }

        .btn-primary:hover .btn-arrow {
          transform: translateX(4px);
        }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          padding: 14px 28px;
          border: 1px solid var(--border);
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 0.9rem;
          border-radius: 4px;
          transition: all 0.25s ease;
        }

        .btn-ghost:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--accent-dim);
        }

        /* Terminal */
        .terminal {
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid var(--border-bright);
          border-radius: 8px;
          overflow: hidden;
          backdrop-filter: blur(8px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5),
                      0 0 40px rgba(0, 255, 157, 0.08),
                      0 0 0 1px rgba(0, 255, 157, 0.15);
        }

        .terminal-header {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          background: rgba(0, 0, 0, 0.6);
          border-bottom: 1px solid var(--border-bright);
        }

        .terminal-dots {
          display: flex;
          gap: 8px;
          margin-right: 16px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .dot-red { background: #ff5f57; }
        .dot-yellow { background: #ffbd2e; }
        .dot-green { background: #28ca42; }

        .terminal-title {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-dim);
        }

        .terminal-body {
          padding: 20px;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          line-height: 1.7;
          min-height: 320px;
          max-height: 400px;
          overflow-y: auto;
          background: rgba(17, 17, 17, 0.45);
        }

        .terminal-body::-webkit-scrollbar {
          width: 6px;
        }

        .terminal-body::-webkit-scrollbar-track {
          background: transparent;
        }

        .terminal-body::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 157, 0.2);
          border-radius: 3px;
        }

        .term-line {
          white-space: pre-wrap;
          word-break: break-all;
        }

        .term-cmd { color: var(--accent); }
        .term-out { color: var(--text-secondary); }
        .term-json { color: #88aabb; }

        .interactive-input-line {
          display: inline-flex;
          align-items: center;
          position: relative;
        }

        .term-input-text {
          color: var(--accent);
          white-space: pre;
          display: inline-flex;
          align-items: center;
        }

        .term-input-cursor {
          display: inline-block;
          color: var(--accent);
          animation: blink 1s step-end infinite;
          text-shadow: 0 0 8px var(--accent-glow);
        }

        .term-input-placeholder {
          color: var(--text-dim);
          opacity: 0.4;
          white-space: pre;
        }

        .term-input {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: transparent;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          line-height: 1.7;
          padding: 0;
          caret-color: transparent;
        }

        .cursor {
          display: inline-block;
          color: var(--accent);
          animation: blink 1s step-end infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .scroll-hint {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          z-index: 10;
        }

        .scroll-text {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-dim);
          letter-spacing: 0.1em;
        }

        .scroll-arrow {
          color: var(--accent);
          font-size: 1.2rem;
        }

        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .hero-title {
            font-size: 1.9rem;
          }

          .terminal-body {
            min-height: 260px;
          }
        }

        @media (max-width: 600px) {
          .hero-title {
            font-size: 1.55rem;
          }
          .hero-desc {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  )
}
