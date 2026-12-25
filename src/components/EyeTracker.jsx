import { useEffect, useRef } from 'react'
import './eyeTracker.css'

/**
 * Makes the portrait's irises follow the cursor (or a finger on touch).
 *
 * A photo has no separate pupil layer, so each eye is rebuilt from layers
 * that sit exactly over the <img> (same cover/top fit), clipped to the eye
 * opening so the lids always occlude the iris:
 *   1. the portrait with the iris painted out (sclera + lid shadow), static
 *   2. the iris disc on its own, catchlight removed, soft edge — moves
 *   3. the original catchlight — moves only ~30% as far, like a reflection
 *      on the cornea, which is what keeps the eyes looking alive
 * The layers are only shown while the eyes are off-centre; at rest the
 * untouched <img> is what you see.
 *
 * All coordinates are in the source image's own pixels (447×558).
 */
const IMG_W = 447
const IMG_H = 558
const SRC = '/kishoreNishaanth-profile-removebg.webp'
const SRC_NO_IRIS = '/kishoreNishaanth-profile-eyes.webp'
const SRC_IRIS = '/kishoreNishaanth-profile-iris.webp'

const EYES = [
  {
    iris: { cx: 199.5, cy: 193, r: 7.2 },
    glint: { cx: 201.5, cy: 194, r: 2.8 },
    open: { cx: 199.5, cy: 193.8, rx: 13.5, ry: 4.9 }
  },
  {
    iris: { cx: 272, cy: 193.5, r: 7.2 },
    glint: { cx: 273.2, cy: 194, r: 2.8 },
    open: { cx: 272, cy: 194, rx: 14, ry: 4.9 }
  }
]
// Point between the eyes: both eyes aim from here so the gaze stays
// parallel (aiming each eye separately makes them cross over the face).
const GAZE_X = (EYES[0].iris.cx + EYES[1].iris.cx) / 2
const GAZE_Y = (EYES[0].iris.cy + EYES[1].iris.cy) / 2

// Maximum iris travel in source pixels (~3px / ~1.3px on a 460px photo)
const MAX_X = 3
const MAX_Y = 1.3
const GLINT_FOLLOW = 0.3
// Cursor distance (fraction of photo width) at which the gaze is at full
const REACH = 0.45
// Easing time constant (ms): smooth pursuit, no overshoot
const TAU = 95

const pct = (v, total) => `${(v / total) * 100}%`
const ellipseAt = ({ cx, cy }, rx, ry) => `${pct(rx, IMG_W)} ${pct(ry, IMG_H)} at ${pct(cx, IMG_W)} ${pct(cy, IMG_H)}`
const softDisc = (c, solid) => `radial-gradient(ellipse ${ellipseAt(c, c.r, c.r)}, #000 ${solid}%, transparent 100%)`

export default function EyeTracker({ areaRef }) {
  const root = useRef(null)
  const irisRefs = useRef([])
  const glintRefs = useRef([])

  useEffect(() => {
    const area = areaRef.current
    const box = root.current
    if (!area || !box) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cur = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let raf = 0
    let last = 0
    let releaseTimer = 0

    const apply = () => {
      const s = box.clientWidth / IMG_W // source px → screen px
      const iris = `translate3d(${(cur.x * s).toFixed(2)}px, ${(cur.y * s).toFixed(2)}px, 0)`
      const glint = `translate3d(${(cur.x * s * GLINT_FOLLOW).toFixed(2)}px, ${(cur.y * s * GLINT_FOLLOW).toFixed(2)}px, 0)`
      irisRefs.current.forEach((el) => el && (el.style.transform = iris))
      glintRefs.current.forEach((el) => el && (el.style.transform = glint))
    }

    // Frame-rate independent easing; the loop stops once settled, so
    // nothing runs while the cursor is still.
    const tick = (now) => {
      const dt = last ? Math.min(64, now - last) : 16
      last = now
      const k = 1 - Math.exp(-dt / TAU)
      cur.x += (target.x - cur.x) * k
      cur.y += (target.y - cur.y) * k
      const settled = Math.abs(target.x - cur.x) < 0.005 && Math.abs(target.y - cur.y) < 0.005
      if (settled) {
        cur.x = target.x
        cur.y = target.y
      }
      apply()
      if (settled) {
        raf = 0
        last = 0
        // Back at rest: hand over to the untouched <img>
        if (cur.x === 0 && cur.y === 0) box.classList.remove('is-active')
      } else {
        raf = requestAnimationFrame(tick)
      }
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const lookAt = (clientX, clientY) => {
      const rect = box.getBoundingClientRect()
      const dx = clientX - (rect.left + (GAZE_X / IMG_W) * rect.width)
      const dy = clientY - (rect.top + (GAZE_Y / IMG_H) * rect.height)
      const dist = Math.hypot(dx, dy)
      if (dist < 0.5) {
        target.x = 0
        target.y = 0
      } else {
        const t = Math.min(1, dist / (rect.width * REACH))
        const strength = t * (2 - t) // ease-out: responsive near the face, calm at the edges
        target.x = (dx / dist) * strength * MAX_X
        target.y = (dy / dist) * strength * MAX_Y
      }
      // At zero offset the layers match the photo, so switching them on is invisible
      box.classList.add('is-active')
      kick()
    }
    const recentre = () => {
      target.x = 0
      target.y = 0
      kick()
    }

    // Mouse / pen
    const onPointerMove = (e) => {
      if (e.pointerType !== 'touch') lookAt(e.clientX, e.clientY)
    }
    const onPointerLeave = (e) => {
      if (e.pointerType !== 'touch') recentre()
    }
    // Touch: follow the finger while it's on the photo, then drift back.
    // Passive listeners, so page scrolling is never blocked.
    const onTouch = (e) => {
      const t = e.touches[0]
      if (!t) return
      clearTimeout(releaseTimer)
      lookAt(t.clientX, t.clientY)
    }
    const onTouchEnd = () => {
      clearTimeout(releaseTimer)
      releaseTimer = setTimeout(recentre, 700)
    }
    const ro = new ResizeObserver(apply)

    area.addEventListener('pointermove', onPointerMove, { passive: true })
    area.addEventListener('pointerleave', onPointerLeave)
    area.addEventListener('touchstart', onTouch, { passive: true })
    area.addEventListener('touchmove', onTouch, { passive: true })
    area.addEventListener('touchend', onTouchEnd)
    area.addEventListener('touchcancel', onTouchEnd)
    ro.observe(box)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(releaseTimer)
      ro.disconnect()
      area.removeEventListener('pointermove', onPointerMove)
      area.removeEventListener('pointerleave', onPointerLeave)
      area.removeEventListener('touchstart', onTouch)
      area.removeEventListener('touchmove', onTouch)
      area.removeEventListener('touchend', onTouchEnd)
      area.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [areaRef])

  return (
    <div ref={root} className="eyes" aria-hidden>
      {EYES.map((eye, i) => (
        <div key={i} className="eyes__eye" style={{ clipPath: `ellipse(${ellipseAt(eye.open, eye.open.rx, eye.open.ry)})` }}>
          <div className="eyes__layer" style={{ backgroundImage: `url(${SRC_NO_IRIS})` }} />
          <div
            ref={(el) => (irisRefs.current[i] = el)}
            className="eyes__layer eyes__moving"
            style={{ backgroundImage: `url(${SRC_IRIS})`, WebkitMaskImage: softDisc(eye.iris, 80), maskImage: softDisc(eye.iris, 80) }}
          />
          <div
            ref={(el) => (glintRefs.current[i] = el)}
            className="eyes__layer eyes__moving"
            style={{ backgroundImage: `url(${SRC})`, WebkitMaskImage: softDisc(eye.glint, 45), maskImage: softDisc(eye.glint, 45) }}
          />
        </div>
      ))}
    </div>
  )
}
