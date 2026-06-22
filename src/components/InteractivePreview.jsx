import { useEffect, useRef, useState } from 'react'
import { m, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

/**
 * Wraps a case-study preview with:
 *   - 3D mouse-tilt (parallax)
 *   - Cursor-following light "shine" overlay
 *   - Soft glow that follows the cursor
 * Falls back to a static card on touch / reduced-motion devices.
 */
export default function InteractivePreview({ children, className = '' }) {
  const ref = useRef(null)
  const [interactive, setInteractive] = useState(false)

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [9, -9]), {
    stiffness: 150,
    damping: 20,
    mass: 0.5
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-9, 9]), {
    stiffness: 150,
    damping: 20,
    mass: 0.5
  })

  const shineX = useTransform(mouseX, (v) => `${v * 100}%`)
  const shineY = useTransform(mouseY, (v) => `${v * 100}%`)
  const shineBg = useMotionTemplate`radial-gradient(circle at ${shineX} ${shineY}, rgba(255,255,255,0.18), transparent 45%)`
  const glowBg = useMotionTemplate`radial-gradient(circle at ${shineX} ${shineY}, rgba(124,58,237,0.35), rgba(6,182,212,0.15) 35%, transparent 60%)`

  useEffect(() => {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = matchMedia('(hover: none)').matches
    setInteractive(!reduceMotion && !isTouch)
  }, [])

  const onMove = (e) => {
    if (!interactive) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const reset = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <m.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1200,
              transformStyle: 'preserve-3d'
            }
          : undefined
      }
      className={`relative will-change-transform ${className}`}
    >
      {/* Trailing color glow that follows cursor */}
      {interactive && (
        <m.div
          aria-hidden
          className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] blur-2xl opacity-70"
          style={{ background: glowBg }}
        />
      )}
      {children}
      {/* Light "shine" sliver that follows cursor over the card */}
      {interactive && (
        <m.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl mix-blend-overlay"
          style={{ background: shineBg }}
        />
      )}
    </m.div>
  )
}
