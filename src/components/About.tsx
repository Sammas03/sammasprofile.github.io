import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeader } from './TypeOnView'
import { useDissolveOnScroll } from './useDissolveOnScroll'

const skills = [
  { name: 'TypeScript', level: 90, category: 'lang' },
  { name: 'React / Next.js', level: 92, category: 'fe' },
  { name: 'Node.js / Bun', level: 85, category: 'be' },
  { name: 'Three.js / WebGL', level: 75, category: '3d' },
  { name: 'Python', level: 80, category: 'lang' },
  { name: 'Docker / K8s', level: 70, category: 'ops' },
  { name: 'PostgreSQL', level: 78, category: 'db' },
  { name: 'AI / LLM', level: 72, category: 'ai' },
]

const stats = [
  { value: '5+', label: 'Years Coding' },
  { value: 'INTP', label: 'MBTI', mbti: true },
  { value: '∞', label: 'Coffees Consumed' },
  { value: '100%', label: 'Vibe Level' },
]

// MBTI letter colors: I=N=S=T each personality dimension color
const mbtiLetters = [
  { char: 'I', color: '#a259ff' }, // Introversion — Purple
  { char: 'N', color: '#6c5ce7' }, // Intuition — Indigo
  { char: 'T', color: '#4d9fff' }, // Thinking — Blue
  { char: 'P', color: '#00ff9d' }, // Perceiving — Green
]

const philosophy = [
  { icon: '01', title: 'Code with Feelings', desc: 'Code is more than logic — it carries feeling. Every line is an expression.' },
  { icon: '02', title: 'Build in Public', desc: 'Build in the open, grow through sharing. Vibe coding is an attitude.' },
  { icon: '03', title: 'Ship Fast, Iterate', desc: 'Ship fast, iterate continuously. Perfection is the enemy of speed.' },
]

// Combined resume timeline — terminal git-log style
// Each entry has EN and ZH versions
type ResumeEntry = { type: 'edu' | 'work'; tagEn: string; tagZh: string; period: string; orgEn: string; orgZh: string; detailEn: string; detailZh: string }

const resume: ResumeEntry[] = [
  { type: 'edu', tagEn: 'edu', tagZh: '教育', period: '2016–2020', orgEn: 'Shanghai Ocean University', orgZh: '上海海洋大学', detailEn: 'B.Sc. Marine Resources & Environment', detailZh: '本科 · 海洋资源与环境' },
  { type: 'work', tagEn: 'work', tagZh: '工作', period: '2019–2020', orgEn: 'Amazon', orgZh: '亚马逊', detailEn: 'Intern · Database Operations', detailZh: '实习生 · 数据库运维' },
  { type: 'edu', tagEn: 'edu', tagZh: '教育', period: '2023–2025', orgEn: 'Hunan Univ. of Technology & Business', orgZh: '湖南工商大学', detailEn: 'M.Eng. Software Engineering', detailZh: '硕士 · 软件工程' },
  { type: 'work', tagEn: 'work', tagZh: '工作', period: '2024–2025', orgEn: 'Lychee AI', orgZh: '荔枝 AI', detailEn: 'Backend Development', detailZh: '后台开发' },
  { type: 'work', tagEn: 'work', tagZh: '工作', period: '2025–now', orgEn: 'Tencent', orgZh: '腾讯', detailEn: 'SRE · Tencent Meeting / Yuanbao', detailZh: 'SRE · 腾讯会议 / 元宝' },
]

export default function About() {
  const dissolving = useDissolveOnScroll('about')
  const [lang, setLang] = useState<'en' | 'zh'>('en')
  // phase: 'idle' | 'converting' | 'done'
  const [phase, setPhase] = useState<'idle' | 'converting' | 'done'>('idle')
  const [animKey, setAnimKey] = useState(0)

  const handleToggleLang = () => {
    if (phase === 'converting') return
    const nextLang = lang === 'en' ? 'zh' : 'en'
    setLang(nextLang)
    setPhase('converting')
    setAnimKey((k) => k + 1)
    // After animation (0.75s), switch to "转换完成" and stay
    setTimeout(() => {
      setPhase('done')
    }, 750)
  }

  return (
    <section id="about" className={`section about ${dissolving ? 'dissolving' : ''}`}>
      <div className="container">
        <SectionHeader
          tag="// whoami --verbose"
          titleText="About"
          titleSuffix="_Me"
          desc="A developer who believes code carries feeling. Focused on Web, 3D interactive, and AI apps. Loving the vibe coding way: create driven by vibes, express through code."
        />

        {/* Stats */}
        <motion.div
          className="stats-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-card"
              whileHover={{ y: -4, borderColor: 'rgba(0,255,157,0.4)' }}
              transition={{ delay: i * 0.1 }}
            >
              {s.mbti ? (
                <div className="stat-value mbti-value">
                  {mbtiLetters.map((l, idx) => (
                    <span key={idx} style={{ color: l.color, textShadow: `0 0 16px ${l.color}66` }}>
                      {l.char}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="stat-value">{s.value}</div>
              )}
              <div className="stat-label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Resume — vertical timeline */}
        <motion.div
          className="resume-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="skills-heading timeline-heading">
            <span className="accent">{'>'}</span> cat timeline.log
            <button
              className={`lang-toggle-timeline ${phase === 'converting' ? 'converting' : ''}`}
              onClick={handleToggleLang}
              disabled={phase === 'converting'}
            >
              EN / 中
            </button>
          </h3>

          {/* Status line — persists after converting */}
          {phase === 'converting' && (
            <div className="timeline-converting">
              <span className="accent">{'> '}</span>
              {lang === 'zh' ? '转换为中文中' : 'Converting to English'}
              <span className="loading-cursor">▋</span>
            </div>
          )}
          {phase === 'done' && (
            <div className="timeline-converting">
              <span className="accent">{'> '}</span>
              <span style={{ color: 'var(--accent)' }}>✓</span>
              {' '}
              {lang === 'zh' ? '转换完成' : 'Conversion done'}
            </div>
          )}

          {/* Timeline — always visible, re-animates on animKey change */}
          <div className="timeline" key={animKey}>
            <div className={`timeline-line ${phase !== 'idle' ? 'timeline-line-anim' : ''}`} />
            {resume.map((r, i) => (
              <motion.div
                key={i}
                className={`timeline-item ${r.type}`}
                initial={phase !== 'idle' ? { opacity: 0, x: -30 } : { opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: phase !== 'idle' ? i * 0.15 : 0 }}
              >
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className={`timeline-type type-${r.type}`}>
                    {lang === 'en' ? r.tagEn : r.tagZh}
                  </span>
                  <span className="timeline-period">{r.period}</span>
                  <h4 className="timeline-org">
                    {lang === 'en' ? r.orgEn : r.orgZh}
                  </h4>
                  <p className="timeline-detail">
                    {lang === 'en' ? r.detailEn : r.detailZh}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill bars */}
        <motion.div
          className="skills-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="skills-heading">
            <span className="accent">{'>'}</span> tech_stack.json
          </h3>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                className="skill-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.08 + 0.3, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .about {
          background: transparent;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 60px;
        }

        .stat-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 24px 20px;
          text-align: center;
          transition: all 0.25s ease;
        }

        .stat-value {
          font-family: var(--font-mono);
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--accent);
          text-shadow: 0 0 16px var(--accent-glow);
        }

        .mbti-value {
          letter-spacing: 0.15em;
        }

        .stat-label {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 4px;
        }

        .stat-cn {
          font-size: 0.85rem;
          color: var(--text-dim);
          margin-top: 2px;
        }

        .philosophy-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 60px;
        }

        .resume-block {
          margin-bottom: 60px;
        }

        .timeline {
          position: relative;
          display: flex;
          gap: 0;
          padding: 30px 0 20px;
        }

        .timeline-line {
          position: absolute;
          top: 36px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(to right,
            var(--accent) 0%,
            rgba(108, 92, 231, 0.5) 50%,
            var(--accent) 100%);
          opacity: 0.35;
        }

        .timeline-item {
          position: relative;
          flex: 0 0 240px;
          padding-top: 30px;
          padding-right: 28px;
        }

        .timeline-dot {
          position: absolute;
          top: 4px;
          left: 0;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 2px solid var(--accent);
          box-shadow: 0 0 10px var(--accent-glow);
          z-index: 1;
        }

        .timeline-item.edu .timeline-dot {
          border-color: #6c5ce7;
          box-shadow: 0 0 10px rgba(108, 92, 231, 0.4);
        }

        .timeline-content {
          padding-left: 4px;
        }

        .timeline-type {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 3px;
          text-transform: uppercase;
          margin-right: 10px;
          vertical-align: middle;
        }

        .type-edu {
          color: #6c5ce7;
          background: rgba(108, 92, 231, 0.12);
        }

        .type-work {
          color: var(--accent);
          background: var(--accent-dim);
        }

        .timeline-period {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-dim);
          vertical-align: middle;
        }

        .timeline-org {
          font-family: var(--font-mono);
          font-size: 1.05rem;
          font-weight: 700;
          margin: 6px 0 4px;
          color: var(--text-primary);
        }

        .timeline-detail {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .skills-block {
          background: var(--bg-tertiary);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 32px;
        }

        .skills-heading {
          font-family: var(--font-mono);
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .skills-heading .accent {
          color: var(--accent);
        }

        .timeline-heading {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .lang-toggle-timeline {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--accent);
          background: var(--accent-dim);
          border: 1px solid var(--border-bright);
          padding: 3px 10px;
          border-radius: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .lang-toggle-timeline:hover:not(.converting) {
          background: var(--accent);
          color: var(--bg-primary);
        }

        .lang-toggle-timeline.converting {
          opacity: 0.7;
          cursor: wait;
          color: var(--text-dim);
        }

        .timeline-converting {
          font-family: var(--font-mono);
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .timeline-converting .accent {
          color: var(--accent);
          font-weight: 400;
        }

        .loading-cursor {
          color: var(--accent);
          margin-left: 2px;
        }

        .timeline-line-anim {
          animation: line-grow 0.75s ease-out forwards;
          transform-origin: left;
        }

        .timeline-line-disappear {
          animation: line-shrink 0.75s ease-in forwards;
          transform-origin: right;
        }

        @keyframes line-grow {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }

        @keyframes line-shrink {
          0% { transform: scaleX(1); }
          100% { transform: scaleX(0); }
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px 40px;
        }

        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .skill-name {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .skill-level {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--accent);
        }

        .skill-bar-bg {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
          overflow: hidden;
        }

        .skill-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), rgba(0, 255, 157, 0.6));
          border-radius: 3px;
          box-shadow: 0 0 8px var(--accent-glow);
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .philosophy-grid {
            grid-template-columns: 1fr;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .skills-block {
            padding: 24px 20px;
          }

          .resume-row {
            font-size: 0.78rem;
          }
        }
      `}</style>
    </section>
  )
}
