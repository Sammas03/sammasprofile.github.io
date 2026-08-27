import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />
      <style jsx>{`
        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--accent), #4d9fff);
          transform-origin: 0%;
          z-index: 200;
          box-shadow: 0 0 8px var(--accent-glow);
        }
      `}</style>
    </>
  )
}
