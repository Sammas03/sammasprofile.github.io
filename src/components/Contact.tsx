import { motion } from 'framer-motion'
import { SectionHeader } from './TypeOnView'
import { useDissolveOnScroll } from './useDissolveOnScroll'

const socials = [
  { name: 'GitHub', handle: '@sammasliu', url: 'https://github.com', cmd: 'git remote add origin' },
  { name: 'X / Twitter', handle: '@sammasliu', url: 'https://x.com', cmd: 'follow --target' },
  { name: 'Email', handle: 'hi@vibecoding.dev', url: 'mailto:hi@vibecoding.dev', cmd: 'echo "hi" | mail' },
  { name: 'Xiaohongshu', handle: 'VibeCoding', url: '#', cmd: 'open xhs://app' },
]

export default function Contact() {
  const dissolving = useDissolveOnScroll('contact')

  return (
    <section id="contact" className={`section contact ${dissolving ? 'dissolving' : ''}`}>
      <div className="container">
        <SectionHeader
          tag="// ./connect --mode=geek"
          titleText="Say"
          titleSuffix="_Hi"
          desc="Got an idea to chat about? Or want to vibe code together? I'm easy to reach — all channels below are open."
        />

        <motion.div
          className="terminal-connect"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <span className="terminal-title">connect.sh — zsh</span>
          </div>
          <div className="terminal-body">
            <div className="term-line term-cmd">$ ./find_me --all</div>
            <div className="term-line term-out">&gt; Scanning network...</div>
            <div className="term-line term-out">&gt; Found 4 channels:</div>
            <div className="social-list">
              {socials.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 8 }}
                >
                  <span className="social-cmd">
                    <span className="prompt">$</span> {s.cmd}
                  </span>
                  <span className="social-name">{s.name}</span>
                  <span className="social-handle">{s.handle}</span>
                  <span className="social-arrow">→</span>
                </motion.a>
              ))}
            </div>
            <div className="term-line term-out">&gt; All channels online ✓</div>
            <div className="term-line term-cmd">$ _</div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-left">
              <span className="footer-logo">
                <span className="accent">&lt;</span>VibeCoding<span className="accent">/&gt;</span>
              </span>
              <span className="footer-desc">
                Built with vibes, code & coffee.
              </span>
            </div>
            <div className="footer-right">
              <span className="footer-copy">
                © 2026 Sammas Liu · MIT Vibe
              </span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .contact {
          background: transparent;
          padding-bottom: 0;
        }

        .terminal-connect {
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid var(--border-bright);
          border-radius: 8px;
          overflow: hidden;
          backdrop-filter: blur(8px);
          margin-bottom: 40px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4),
                      0 0 0 1px rgba(0, 255, 157, 0.12);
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
          line-height: 1.8;
          background: rgba(17, 17, 17, 0.45);
        }

        .term-line { white-space: pre-wrap; }
        .term-cmd { color: var(--accent); }
        .term-out { color: var(--text-secondary); }

        .social-list {
          margin: 12px 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .social-item {
          display: grid;
          grid-template-columns: 220px 1fr 1fr 40px;
          align-items: center;
          gap: 16px;
          padding: 12px 16px;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .social-item:hover {
          background: var(--accent-dim);
          border-color: var(--border-bright);
        }

        .social-cmd {
          color: var(--text-dim);
          font-size: 0.8rem;
        }

        .prompt {
          color: var(--accent);
        }

        .social-name {
          color: var(--text-primary);
          font-weight: 500;
        }

        .social-handle {
          color: var(--accent);
        }

        .social-arrow {
          color: var(--accent);
          text-align: right;
          transition: transform 0.2s ease;
        }

        .social-item:hover .social-arrow {
          transform: translateX(4px);
        }

        .footer {
          border-top: 1px solid var(--border);
          padding: 24px 0;
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .footer-left {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .footer-logo {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 1rem;
        }

        .footer-logo .accent {
          color: var(--accent);
        }

        .footer-desc {
          font-size: 0.8rem;
          color: var(--text-dim);
        }

        .footer-copy {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-dim);
        }

        @media (max-width: 768px) {
          .social-item {
            grid-template-columns: 1fr 40px;
            grid-template-areas:
              'cmd arrow'
              'name arrow'
              'handle arrow';
            gap: 4px;
          }

          .social-cmd { grid-area: cmd; font-size: 0.7rem; }
          .social-name { grid-area: name; }
          .social-handle { grid-area: handle; }
          .social-arrow { grid-area: arrow; align-self: center; }
        }
      `}</style>
    </section>
  )
}
