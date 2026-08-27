import { motion } from 'framer-motion'
import { SectionHeader } from './TypeOnView'
import { useDissolveOnScroll } from './useDissolveOnScroll'

const projects = [
  {
    id: '01',
    name: 'Product Marketing Design',
    desc: 'A product marketing design portfolio covering visual campaigns, brand storytelling, promotional assets and conversion-focused landing page design.',
    tags: ['Figma', 'Marketing', 'Branding', 'Visual'],
    type: 'Design',
    color: '#a259ff',
    status: 'live',
    url: 'https://www.figma.com/design/6PxSveV3rWYlnUqwTU0a8m/Figma-basics?node-id=601-9&t=yFgnqtc6xKG6eaUP-1',
  },
  {
    id: '02',
    name: 'VibeFM',
    desc: 'A tool that auto-generates lo-fi background music based on your coding rhythm, making coding more vibey.',
    tags: ['Next.js', 'WebAudio', 'AI', 'MusicGen'],
    type: 'Web App',
    color: '#ff6b9d',
    status: 'live',
    url: '#',
  },
  {
    id: '03',
    name: 'DataDrift',
    desc: 'A 3D data visualization platform that makes data "flow" using particle systems and Three.js.',
    tags: ['Three.js', 'D3', 'React', 'WebGL'],
    type: '3D Visualization',
    color: '#4d9fff',
    status: 'beta',
    url: '#',
  },
  {
    id: '04',
    name: 'PromptForge',
    desc: 'An LLM prompt engineering toolkit supporting prompt versioning, A/B testing, and performance evaluation.',
    tags: ['Node.js', 'TypeScript', 'OpenAI', 'Docker'],
    type: 'DevTool',
    color: '#ffb000',
    status: 'live',
    url: '#',
  },
]

export default function Projects() {
  const dissolving = useDissolveOnScroll('projects')
  return (
    <section id="projects" className={`section projects ${dissolving ? 'dissolving' : ''}`}>
      <div className="container">
        <SectionHeader
          tag="// ls -la ~/projects"
          titleText="Projects"
          titleSuffix="_Gallery"
          desc="Experimental projects built the vibe coding way, covering Web, 3D, AI tools and more."
        />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              className="project-card"
              href={project.url}
              target={project.url && project.url !== '#' ? '_blank' : undefined}
              rel={project.url && project.url !== '#' ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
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

              <div className="project-visual">
                <div className="visual-grid" />
                <div className="visual-orb" />
                <span className="visual-type">{project.type}</span>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.desc}</p>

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
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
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

        .project-visual {
          height: 140px;
          background: var(--bg-primary);
          border-radius: 6px;
          margin-bottom: 20px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .visual-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .visual-orb {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--card-color);
          filter: blur(20px);
          opacity: 0.6;
          animation: orbFloat 4s ease-in-out infinite;
        }

        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(10px, -10px); }
        }

        .visual-type {
          position: absolute;
          bottom: 8px;
          right: 12px;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--text-dim);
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

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
