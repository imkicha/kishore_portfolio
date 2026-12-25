import { useEffect, useRef } from 'react'
import './eyeTracker.css'

/**
 * Makes the portrait's irises follow the cursor (or a finger on touch).
 *
 * A photo has no separate pupil layer, so each eye is rebuilt from two
 * copies of the portrait, layered exactly over the <img> and clipped to the
 * eye opening:
 *   1. a static copy with the iris painted out (sclera + lid shading only)
 *   2. a copy masked to just the iris disc (soft edge), which is what moves
 * The layers fade in only while the eyes are off-centre; at rest the
 * untouched <img> shows, so the photo is exactly as before.
 *
 * All coordinates are in the source image's own pixels (447×558). The layers
 * use the same cover / top positioning as the <img>, so they scale with it.
 */
const IMG_W = 447
const IMG_H = 558
const SRC = '/kishoreNishaanth-profile-removebg.webp'
const SRC_NO_IRIS = '/kishoreNishaanth-profile-eyes.webp'

const EYES = [
  // iris centre + radius, and the visible eye opening (ellipse)
  { cx: 199.5, cy: 193, r: 7.2, open: { cx: 199.5, cy: 193.8, rx: 13.5, ry: 4.9 } },
  { cx: 272, cy: 193.5, r: 7.2, open: { cx: 272, cy: 194, rx: 14, ry: 4.9 } }
]

// Maximum iris travel in source pixels (~4.5px / ~2px on a 460px-wide photo):
// enough to read as "looking", small enough to stay inside the eye.
const MAX_X = 4.4
const MAX_Y = 1.9
// Cursor distance (as a fraction of photo width) at which the gaze is full
const REACH = 0.42
const pct = (v, total) => `${(v / total) * 100}%`

// Soft-edged iris disc (a hard clip reads as a pasted-on sticker)
const irisMask = (eye) =>
  `radial-gradient(ellipse ${pct(eye.r, IMG_W)} ${pct(eye.r, IMG_H)} at ${pct(eye.cx, IMG_W)} ${pct(eye.cy, IMG_H)}, #000 0%, #000 72%, transparent 100%)`

export default function EyeTracker({ areaRef }) {
  const root = useRef(null)
  const irisRefs = useRef([])

  useEffect(() => {
    const area = areaRef.current
    const box = root.current
    if (!area || !box) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const current = EYES.map(() => ({ x: 0, y: 0 }))
    const target = EYES.map(() => ({ x: 0, y: 0 }))
    let raf = 0
    let last = 0
    let releaseTimer = 0

    const apply = () => {
      const scale = box.clientWidth / IMG_W // source px → screen px
      current.forEach((c, i) => {
        const el = irisRefs.current[i]
        if (el) el.style.transform = `translate3d(${(c.x * scale).toFixed(2)}px, ${(c.y * scale).toFixed(2)}px, 0)`
      })
    }

    // Frame-rate independent easing towards the target; the loop stops once
    // the eyes have settled, so nothing runs while the cursor is still.
    const tick = (now) => {
      const dt = last ? Math.min(64, now - last) : 16
      last = now
      const k = 1 - Math.exp(-dt / 110)
      let moving = false
      current.forEach((c, i) => {
        const t = target[i]
        c.x += (t.x - c.x) * k
        c.y += (t.y - c.y) * k
        if (Math.abs(t.x - c.x) > 0.01 || Math.abs(t.y - c.y) > 0.01) moving = true
        else {
          c.x = t.x
          c.y = t.y
        }
      })
      apply()
      raf = moving ? requestAnimationFrame(tick) : 0
      if (!moving) {
        last = 0
        // Back at rest: hand over to the untouched <img> (pixel-identical)
        if (current.every((c) => c.x === 0 && c.y === 0)) box.classList.remove('is-active')
      }
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    // Aim each eye from its own centre, so both move together but converge
    // very slightly when the cursor is close to the face.
    const lookAt = (clientX, clientY) => {
      const rect = box.getBoundingClientRect()
      const sx = rect.width / IMG_W
      const sy = rect.height / IMG_H
      EYES.forEach((eye, i) => {
        const dx = clientX - (rect.left + eye.cx * sx)
        const dy = clientY - (rect.top + eye.cy * sy)
        const dist = Math.hypot(dx, dy) || 1
        const strength = Math.min(1, dist / (rect.width * REACH))
        const eased = strength * (2 - strength) // ease-out: responsive near the face
        target[i].x = (dx / dist) * eased * MAX_X
        target[i].y = (dy / dist) * eased * MAX_Y
      })
      box.classList.add('is-active')
      kick()
    }
    const recentre = () => {
      target.forEach((t) => {
        t.x = 0
        t.y = 0
      })
      kick()
    }

    // Mouse / pen
    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      lookAt(e.clientX, e.clientY)
    }
    const onPointerLeave = (e) => {
      if (e.pointerType !== 'touch') recentre()
    }
    // Touch: follow the finger while it's on the photo, then drift back.
    // Listeners are passive, so page scrolling is never blocked.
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
    // Keep the offset correct if the photo is resized mid-glance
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
        <div
          key={i}
          className="eyes__eye"
          style={{
            clipPath: `ellipse(${pct(eye.open.rx, IMG_W)} ${pct(eye.open.ry, IMG_H)} at ${pct(eye.open.cx, IMG_W)} ${pct(eye.open.cy, IMG_H)})`
          }}
        >
          <div className="eyes__layer" style={{ backgroundImage: `url(${SRC_NO_IRIS})` }} />
          <div
            ref={(el) => (irisRefs.current[i] = el)}
            className="eyes__layer eyes__iris"
            style={{ backgroundImage: `url(${SRC})`, WebkitMaskImage: irisMask(eye), maskImage: irisMask(eye) }}
          />
        </div>
      ))}
    </div>
  )
}
