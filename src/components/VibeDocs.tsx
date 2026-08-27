import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeader } from './TypeOnView'
import { useDissolveOnScroll } from './useDissolveOnScroll'

// Git commit log — simulates the build history of this website
// Dates: 2026.04.20 ~ 2026.08.21, times between 20:00–02:00
type Commit = { hash: string; date: string; time: string; msg: string }

const commitLog: Commit[] = [
  { hash: 'a3f1b2c', date: '2026-04-20', time: '21:14', msg: 'feat: init vite + react + ts project scaffold' },
  { hash: '7e2d4f1', date: '2026-04-22', time: '23:47', msg: 'feat: add MatrixRain canvas background' },
  { hash: 'c8a9e0b', date: '2026-04-25', time: '01:33', msg: 'feat: build Navbar with active section tracking' },
  { hash: 'f4b2c7d', date: '2026-05-01', time: '22:05', msg: 'feat: Hero section with multilingual typing loop' },
  { hash: '2d8e6a1', date: '2026-05-08', time: '20:41', msg: 'feat: About section with stats, timeline, skills' },
  { hash: '9b3f5e0', date: '2026-05-20', time: '00:52', msg: 'feat: SectionHeader with typed title + Loading desc' },
  { hash: 'e7c1a4f', date: '2026-06-03', time: '23:18', msg: 'feat: Projects gallery with card hover effects' },
  { hash: '5a9d2b8', date: '2026-06-15', time: '01:27', msg: 'feat: Contact terminal + social links' },
  { hash: 'b6e0f3c', date: '2026-07-02', time: '21:55', msg: 'feat: add particle dissolve on scroll' },
  { hash: '1f7a3e9', date: '2026-07-19', time: '00:14', msg: 'feat: idle glitch on active navbar tab' },
  { hash: '8c4b2d6', date: '2026-08-05', time: '22:38', msg: 'refactor: hide scrollbar, polish global styles' },
  { hash: 'd0a6f1e', date: '2026-08-21', time: '01:46', msg: 'feat: git commit log + prompt showcase' },
]

// Component/effect prompts — independent from commit log
type PromptItem = { nameEn: string; nameZh: string; promptEn: string; promptZh: string }

const promptList: PromptItem[] = [
  {
    nameEn: 'MatrixRain',
    nameZh: '矩阵雨背景',
    promptEn: 'Create a MatrixRain component using canvas. Green falling characters, full-screen, low opacity, pointer-events none. Sit behind all content.',
    promptZh: '创建一个基于 canvas 的 MatrixRain 矩阵雨组件。绿色下落字符，全屏覆盖，低透明度，pointer-events none，位于所有内容之下。',
  },
  {
    nameEn: 'Navbar Glitch',
    nameZh: '导航栏抖动',
    promptEn: 'Fixed navbar with 4 nav links. On section change, active tab text glitches to random chars with RGB text-shadow for 300ms. Every 5s idle, active tab briefly glitches to random chars then restores. Fixed min-width to prevent layout shift.',
    promptZh: '固定导航栏，4 个导航链接。切换模块时激活 tab 文字变成随机乱码，带 RGB 色偏，持续 300ms。停留时每 5 秒自动抖动一次再恢复。固定 min-width 防止布局抖动。',
  },
  {
    nameEn: 'Hero Multilingual Typing',
    nameZh: '首页多语言打字',
    promptEn: 'Two-line title with typewriter effect. Cycle through English, French, Spanish, Japanese, Chinese. Type fast (35-55ms), delete, switch language, repeat. Terminal window with line-by-line typed output.',
    promptZh: '双行标题打字机效果。循环切换英文、法文、西班牙语、日语、中文。快速打字（35-55ms）→删除→切换语言→重复。终端窗口逐行打字输出。',
  },
  {
    nameEn: 'SectionHeader Type + Loading',
    nameZh: '模块标题打字+加载',
    promptEn: 'Type title char-by-char when scrolled into view. Show ...Loading with accent green glow + cursor while typing. After 1s delay, reveal full description. Re-trigger on re-entering viewport.',
    promptZh: '滚入视口时逐字打字显示标题。打字期间显示 ...Loading 带绿色发光和光标。标题打完后延迟 1 秒再显示完整描述。滚走再滚回来重新触发。',
  },
  {
    nameEn: 'About Timeline',
    nameZh: '关于-时间轴',
    promptEn: 'Horizontal timeline with glowing dots on a gradient line. edu tags purple, work tags green. Education and experience interleaved by date. Each item slides up on scroll.',
    promptZh: '水平时间轴，发光圆点在渐变线上。edu 标签紫色，work 标签绿色。教育和工作经验按日期穿插排列。每项滚入时上滑动画。',
  },
  {
    nameEn: 'MBTI Color Letters',
    nameZh: 'MBTI彩色字母',
    promptEn: 'Stat card showing INTP with each letter in a different personality color: I=purple, N=indigo, T=blue, P=green. Each letter has matching glow text-shadow.',
    promptZh: '数据卡片显示 INTP，每个字母用不同人格颜色：I=紫色，N=靛蓝，T=蓝色，P=绿色。每个字母带对应颜色的发光效果。',
  },
  {
    nameEn: 'Particle Dissolve',
    nameZh: '粒子散开',
    promptEn: 'useDissolveOnScroll hook. When section bottom passes viewport center, content blurs + fades + scales down. 0.6s CSS transition. Restores to clear on scroll back.',
    promptZh: 'useDissolveOnScroll hook。当模块底部滑过视口中线时，内容模糊+淡出+缩小。0.6 秒 CSS 过渡。滚回时恢复清晰。',
  },
  {
    nameEn: 'Projects Cards',
    nameZh: '项目卡片',
    promptEn: '4 project cards in a 2-column grid. Each has gradient orb visual, tech tags, status badge with pulsing dot. Hover lifts card with colored border glow.',
    promptZh: '4 张项目卡片，2 列网格布局。每张有渐变光球、技术标签、带脉冲圆点的状态徽章。悬浮上浮，带彩色边框发光。',
  },
  {
    nameEn: 'Git Log + Prompts',
    nameZh: '提交日志+提示词',
    promptEn: 'Two-column layout. Left: terminal showing git commit history with hashes, dates, times, messages. Right: prompts for each component/effect with EN/ZH toggle button.',
    promptZh: '左右分栏布局。左侧：终端展示 git 提交历史（hash、日期、时间、提交信息）。右侧：各组件特效的生成 prompt，带中英文切换按钮。',
  },
]

export default function VibeDocs() {
  const dissolving = useDissolveOnScroll('docs')
  const [promptLang, setPromptLang] = useState<'en' | 'zh'>('en')

  return (
    <section id="docs" className={`section docs ${dissolving ? 'dissolving' : ''}`}>
      <div className="container">
        <SectionHeader
          tag="// cat vibe_docs.md"
          titleText="Vibe"
          titleSuffix="_Docs"
          desc="The build history and generation prompts behind every component and effect on this site. Explore how vibes become code."
        />

        {/* Two-column: git log (left) + prompts (right) */}
        <motion.div
          className="gitlog-prompt-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Left: git log terminal */}
          <div className="gitlog-block">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="terminal-title">git log --oneline — zsh</span>
            </div>
            <div className="gitlog-body">
              {commitLog.map((c, i) => (
                <div key={i} className="commit">
                  <span className="commit-hash">{c.hash}</span>
                  <span className="commit-date">{c.date} {c.time}</span>
                  <div className="commit-msg">{c.msg}</div>
                </div>
              ))}
              <div className="term-line term-cmd gitlog-end">$ _</div>
            </div>
          </div>

          {/* Right: prompts */}
          <div className="prompt-block">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="terminal-title">prompts.md</span>
              <button
                className="lang-toggle"
                onClick={() => setPromptLang((l) => (l === 'en' ? 'zh' : 'en'))}
              >
                {promptLang === 'en' ? 'EN / 中' : '中 / EN'}
              </button>
            </div>
            <div className="prompt-body">
              {promptList.map((p, i) => (
                <div key={i} className="prompt-item">
                  <h4 className="prompt-name">{promptLang === 'en' ? p.nameEn : p.nameZh}</h4>
                  <p className="prompt-text">
                    {promptLang === 'en' ? p.promptEn : p.promptZh}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .docs {
          background: transparent;
        }

        .gitlog-prompt-wrapper {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .gitlog-block,
        .prompt-block {
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid var(--border-bright);
          border-radius: 8px;
          overflow: hidden;
          backdrop-filter: blur(8px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4),
                      0 0 0 1px rgba(0, 255, 157, 0.12);
        }

        .terminal-header {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          background: rgba(0, 0, 0, 0.6);
          border-bottom: 1px solid var(--border-bright);
          position: relative;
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

        .prompt-block .terminal-header {
          position: relative;
        }

        .lang-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--accent);
          background: var(--accent-dim);
          border: 1px solid var(--border-bright);
          padding: 3px 10px;
          border-radius: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .lang-toggle:hover {
          background: var(--accent);
          color: var(--bg-primary);
        }

        .gitlog-body {
          padding: 20px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          line-height: 1.7;
          background: rgba(17, 17, 17, 0.45);
          max-height: 520px;
          overflow-y: auto;
        }

        .gitlog-body::-webkit-scrollbar,
        .prompt-body::-webkit-scrollbar {
          width: 0;
          display: none;
        }

        .commit {
          padding: 8px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        .commit:last-of-type {
          border-bottom: none;
        }

        .commit-hash {
          color: var(--accent);
          font-weight: 700;
          font-size: 0.76rem;
          margin-right: 10px;
        }

        .commit-date {
          color: var(--text-dim);
          font-size: 0.7rem;
        }

        .commit-msg {
          color: var(--text-primary);
          font-size: 0.78rem;
          margin-top: 2px;
        }

        .gitlog-end {
          color: var(--accent);
          margin-top: 8px;
        }

        .prompt-body {
          padding: 20px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          line-height: 1.7;
          background: rgba(17, 17, 17, 0.45);
          max-height: 520px;
          overflow-y: auto;
        }

        .prompt-item {
          padding: 10px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        .prompt-item:last-child {
          border-bottom: none;
        }

        .prompt-name {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--accent);
          margin-bottom: 4px;
          text-shadow: 0 0 8px var(--accent-glow);
        }

        .prompt-text {
          color: var(--text-secondary);
          font-size: 0.76rem;
          line-height: 1.6;
          margin-top: 4px;
        }

        @media (max-width: 768px) {
          .gitlog-prompt-wrapper {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
