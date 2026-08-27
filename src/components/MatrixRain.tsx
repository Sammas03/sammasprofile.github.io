import { useEffect, useRef } from 'react'

/**
 * Matrix-style "digital rain" background.
 *
 * Streams of 0/1 chunks (4-7 chars) fall slowly, no trailing ghosts.
 * Rendered on a single <canvas> for performance.
 */
export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const chars = '01'

    const fontSize = 14
    let columns = 0
    let drops: number[] = []
    let speeds: number[] = []
    let chunks: string[] = []
    let chunkLens: number[] = []

    const randomChunk = (): string => {
      const len = 4 + Math.floor(Math.random() * 4)
      let s = ''
      for (let i = 0; i < len; i++) s += chars.charAt(Math.floor(Math.random() * chars.length))
      return s
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      columns = Math.floor(window.innerWidth / fontSize)
      drops = new Array(columns)
        .fill(0)
        .map(() => Math.floor((Math.random() * -window.innerHeight) / fontSize))
      speeds = new Array(columns)
        .fill(0)
        .map(() => 0.15 + Math.random() * 0.25)
      chunks = new Array(columns).fill(0).map(() => randomChunk())
      chunkLens = chunks.map((c) => c.length)
    }

    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let lastTime = 0
    const frameInterval = 1000 / 24

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw)
      if (time - lastTime < frameInterval) return
      lastTime = time

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`
      ctx.textBaseline = 'top'

      for (let i = 0; i < columns; i++) {
        const x = i * fontSize
        const yTop = drops[i] * fontSize
        const chunk = chunks[i]
        const len = chunkLens[i]

        for (let j = 0; j < len; j++) {
          const y = yTop + j * fontSize
          if (y < -fontSize || y > window.innerHeight) continue

          const ch = chunk[j]
          if (j === 0) {
            ctx.fillStyle = 'rgba(180, 255, 220, 0.9)'
          } else {
            ctx.fillStyle = 'rgba(0, 255, 157, 0.55)'
          }
          ctx.fillText(ch, x, y)
        }

        drops[i] += speeds[i]

        if (yTop > window.innerHeight && Math.random() > 0.975) {
          drops[i] = Math.floor((Math.random() * -200) / fontSize)
          speeds[i] = 0.15 + Math.random() * 0.25
          chunks[i] = randomChunk()
          chunkLens[i] = chunks[i].length
        }
      }
    }

    raf = requestAnimationFrame(draw)

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
      } else {
        raf = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="matrix-rain"
      aria-hidden="true"
    />
  )
}
