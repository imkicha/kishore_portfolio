import { useEffect, useState } from 'react'
import { m, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const springX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.4 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.4 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isTouch = matchMedia('(hover: none)').matches
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduceMotion) return
    setEnabled(true)
    let raf = 0
    let lastX = 0
    let lastY = 0
    let queued = false
    const move = (e) => {
      lastX = e.clientX
      lastY = e.clientY
      if (queued) return
      queued = true
      raf = requestAnimationFrame(() => {
        mouseX.set(lastX)
        mouseY.set(lastY)
        queued = false
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
    }
  }, [mouseX, mouseY])

  if (!enabled) return null

  return (
    <>
      <m.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen"
        style={{
          x: springX,
          y: springY,
          background:
            'radial-gradient(circle, rgba(124,58,237,0.35) 0%, rgba(6,182,212,0.15) 40%, transparent 70%)',
          filter: 'blur(20px)'
        }}
      />
      <m.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[61] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{ x: mouseX, y: mouseY }}
      />
    </>
  )
}
