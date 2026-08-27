import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeader } from './TypeOnView'
import { useDissolveOnScroll } from './useDissolveOnScroll'

type Project = {
  id: string
  nameEn: string
  nameZh: string
  descEn: string
  descZh: string
  typeEn: string
  typeZh: string
  tags: string[]
  color: string
  status: 'live' | 'beta' | 'archived'
  url: string
}

const projects: Project[] = [
  {
    id: '01',
    nameEn: 'Product Marketing Design',
    nameZh: '产品营销设计',
    descEn: 'A product marketing design portfolio covering visual campaigns, brand storytelling, promotional assets and conversion-focused landing page design.',
    descZh: '产品营销设计作品集，涵盖视觉广告、品牌叙事、推广素材及以转化为核心的落地页设计。',
    typeEn: 'Design',
    typeZh: '设计',
    tags: ['Figma', 'Marketing', 'Branding', 'Visual'],
    color: '#a259ff',
    status: 'archived',
    url: 'https://www.figma.com/design/6PxSveV3rWYlnUqwTU0a8m/Figma-basics?node-id=601-9&t=yFgnqtc6xKG6eaUP-1',
  },
  {
    id: '02',
    nameEn: 'Yuanbao Alert Ops',
    nameZh: '元宝告警运营平台',
    descEn: 'An alert operations platform — unified alert ingestion, intelligent noise reduction, on-call scheduling and incident response for Yuanbao high availability.',
    descZh: '告警运营平台 — 统一告警接入、智能降噪、值班排班与应急响应，助力元宝业务高可用。',
    typeEn: 'Ops Platform',
    typeZh: '运维平台',
    tags: ['Go', 'React', 'Grafana', 'SRE'],
    color: '#4d9fff',
    status: 'live',
    url: '#',
  },
  {
    id: '03',
    nameEn: 'DevOps Toolkit',
    nameZh: '个人运维工具平台',
    descEn: 'A personal DevOps toolkit — integrating CI/CD pipelines, log search, config management and multi-cluster inspection in one place.',
    descZh: '个人运维工具平台 — 集成 CI/CD 流水线、日志检索、配置管理与多集群巡检的一站式工具箱。',
    typeEn: 'DevTool',
    typeZh: '运维工具',
    tags: ['Python', 'Vue', 'Docker', 'K8s'],
    color: '#ffb000',
    status: 'live',
    url: '#',
  },
]

export default function Projects() {
  const dissolving = useDissolveOnScroll('projects')
  const [lang, setLang] = useState<'en' | 'zh'>('en')
  const [phase, setPhase] = useState<'idle' | 'converting' | 'done'>('idle')
  const [animKey, setAnimKey] = useState(0)

  const handleToggleLang = () => {
    if (phase === 'converting') return
    const nextLang = lang === 'en' ? 'zh' : 'en'
    setLang(nextLang)
    setPhase('converting')
    setAnimKey((k) => k + 1)
    setTimeout(() => {
      setPhase('done')
    }, 750)
  }

  return (
    <section id="projects" className={`section projects ${dissolving ? 'dissolving' : ''}`}>
      <div className="container">
        <SectionHeader
          tag="// ls -la ~/projects"
          titleText="Projects"
          titleSuffix="_Gallery"
          desc="Experimental projects built the vibe coding way, covering Web, 3D, AI tools and more."
        />

        <div className="lang-toggle-row">
          {phase === 'converting' && (
            <span className="lang-status">
              <span className="accent">{'> '}</span>
              {lang === 'zh' ? '转换为中文中' : 'Converting to English'}
              <span className="loading-cursor">▋</span>
            </span>
          )}
          {phase === 'done' && (
            <span className="lang-status">
              <span className="accent">{'> '}</span>
              <span style={{ color: 'var(--accent)' }}>✓</span>{' '}
              {lang === 'zh' ? '转换完成' : 'Conversion done'}
            </span>
          )}
          <button
            className={`lang-toggle ${phase === 'converting' ? 'converting' : ''}`}
            onClick={handleToggleLang}
            disabled={phase === 'converting'}
          >
            EN / 中
          </button>
        </div>

        <div className={`projects-grid ${phase === 'converting' ? 'lang-converting' : ''}`} key={animKey}>
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              className="project-card"
              href={project.url}
              target={project.url && project.url !== '#' ? '_blank' : undefined}
              rel={project.url && project.url !== '#' ? 'noopener noreferrer' : undefined}
              initial={phase !== 'idle' ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: phase !== 'idle' ? i * 0.1 : 0 }}
              whileHover={{ y: -6 }}
              style={{ '--card-color': project.color } as React.CSSProperties}
            >
              <div className="project-header">
                <span className="project-id">#{project.id}</span>
                <span className={`project-status status-${project.status}`}>
                  <span className="status-dot" />
                  {project.status}
                </span>
              </div>

              <span className="project-type">{lang === 'en' ? project.typeEn : project.typeZh}</span>

              <h3 className="project-name">{lang === 'en' ? project.nameEn : project.nameZh}</h3>
              <p className="project-desc">{lang === 'en' ? project.descEn : project.descZh}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

              <div className="project-footer">
                <span className="project-link">
                  {project.url && project.url !== '#' ? 'open_project ↗' : 'coming_soon'}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      <style jsx>{`
        .projects {
          background: transparent;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .lang-converting {
          opacity: 0.6;
          transition: opacity 0.3s ease;
        }

        .project-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 24px;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          display: block;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--card-color);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .project-card:hover {
          border-color: rgba(255, 255, 255, 0.15);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4),
                      0 0 0 1px var(--card-color);
        }

        .project-card:hover::before {
          opacity: 1;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .project-id {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-dim);
        }

        .project-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 3px 8px;
          border-radius: 3px;
        }

        .status-live {
          color: var(--accent);
          background: var(--accent-dim);
        }

        .status-beta {
          color: var(--warning);
          background: rgba(255, 176, 0, 0.1);
        }

        .status-archived {
          color: var(--text-dim);
          background: rgba(255, 255, 255, 0.06);
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          box-shadow: 0 0 6px currentColor;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .project-type {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--card-color);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 12px;
        }

        .project-name {
          font-family: var(--font-mono);
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: var(--text-primary);
        }

        .project-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 16px;
        }

        .project-tag {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border);
          padding: 3px 8px;
          border-radius: 3px;
        }

        .project-footer {
          padding-top: 12px;
          border-top: 1px solid var(--border);
        }

        .project-link {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--card-color);
          transition: transform 0.2s ease;
          display: inline-block;
        }

        .project-card:hover .project-link {
          transform: translateX(4px);
        }

        .lang-toggle-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .lang-toggle {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent);
          background: var(--accent-dim);
          border: 1px solid var(--border-bright);
          padding: 6px 14px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .lang-toggle:hover:not(.converting) {
          background: var(--accent);
          color: var(--bg-primary);
        }

        .lang-toggle.converting {
          opacity: 0.7;
          cursor: wait;
          color: var(--text-dim);
        }

        .lang-status {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .lang-status .accent {
          color: var(--accent);
        }

        .loading-cursor {
          color: var(--accent);
          margin-left: 2px;
        }

        @media (max-width: 968px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}