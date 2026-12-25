import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

// Eye geometry of /kishore-nishaanth-hi.png in its natural pixels (1122×1402),
// measured from the image: iris centre/radius, the catchlight on it, and the
// visible eye opening (traced just under the upper lash line, so a moving iris
// slides under the lids instead of over them).
const NATURAL = { w: 1122, h: 1402 }
const PATCH = { x: 600, y: 362, width: 200, height: 44 } // area covered by the eye patches
const GAZE = { x: 699, y: 384 } // midpoint between the eyes: both eyes aim from here
const EYES = [
  {
    iris: { cx: 631, cy: 391.5, r: 12.8 },
    open: '611.5,399.5 614.5,395.5 618.5,392 624,390 631,389.2 638,388.8 645,388.6 651,389.6 656,391 661,392.8 665,394.6 660,396 654,397.5 648,399 642,400.5 634,401.6 624,401.6 617,401'
  },
  {
    iris: { cx: 767.8, cy: 377, r: 12.6 },
    open: '742.5,386.3 746,383 750.5,378.6 756,375.2 763,374 771,373.8 778,373.9 783,374.4 788,376.2 794.5,379 790,380.5 786,382.5 781,384.2 774,385.8 764,386.8 754,386.9 747,387'
  }
]

const MAX_X = 5.5 // natural px (≈3 screen px at the usual display size)
const MAX_Y = 2.2
const GLINT_FOLLOW = 0.3 // the catchlight is a reflection: it barely moves
const REACH = 0.5 // full deflection once the pointer is half a figure-height away
const TAU = 95 // ms, easing time constant

/**
 * Pupil overlay for the welcome portrait. At rest it is hidden, so the photo
 * shows untouched; while the gaze is off-centre it draws the iris-free eye
 * patch, the moving iris and the (barely moving) catchlight, clipped to the
 * eye openings. Driven from the parent via ref.lookAt(x, y) / ref.reset().
 */
const WelcomeEyes = forwardRef(function WelcomeEyes(_, ref) {
  const svg = useRef(null)
  const irises = useRef([])
  const glints = useRef([])
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, last: 0, active: false })

  useEffect(() => {
    const s = state.current
    return () => cancelAnimationFrame(s.raf)
  }, [])

  useImperativeHandle(ref, () => {
    const s = state.current

    const apply = () => {
      irises.current.forEach((g) => g?.setAttribute('transform', `translate(${s.x.toFixed(2)} ${s.y.toFixed(2)})`))
      const gx = (s.x * GLINT_FOLLOW).toFixed(2)
      const gy = (s.y * GLINT_FOLLOW).toFixed(2)
      glints.current.forEach((g) => g?.setAttribute('transform', `translate(${gx} ${gy})`))
    }
    const setActive = (on) => {
      if (s.active === on || !svg.current) return
      s.active = on
      svg.current.classList.toggle('is-active', on)
    }
    const tick = (now) => {
      const dt = Math.min(64, now - (s.last || now))
      s.last = now
      const k = 1 - Math.exp(-dt / TAU)
      s.x += (s.tx - s.x) * k
      s.y += (s.ty - s.y) * k
      const settled = Math.abs(s.tx - s.x) < 0.01 && Math.abs(s.ty - s.y) < 0.01
      if (settled) {
        s.x = s.tx
        s.y = s.ty
      }
      apply()
      if (settled) {
        s.raf = 0
        s.last = 0
        if (s.tx === 0 && s.ty === 0) setActive(false)
        return
      }
      s.raf = requestAnimationFrame(tick)
    }
    const run = () => {
      if (!s.raf) s.raf = requestAnimationFrame(tick)
    }

    return {
      lookAt(clientX, clientY) {
        const el = svg.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (!rect.width) return
        const scale = rect.width / NATURAL.w
        const dx = clientX - (rect.left + GAZE.x * scale)
        const dy = clientY - (rect.top + GAZE.y * scale)
        const dist = Math.hypot(dx, dy)
        if (dist < 0.5) {
          s.tx = 0
          s.ty = 0
        } else {
          const t = Math.min(1, dist / (REACH * rect.height))
          const strength = t * (2 - t)
          s.tx = (dx / dist) * strength * MAX_X
          s.ty = (dy / dist) * strength * MAX_Y
        }
        setActive(true)
        run()
      },
      reset() {
        s.tx = 0
        s.ty = 0
        run()
      }
    }
  }, [])

  return (
    <svg
      ref={svg}
      className="welcome-eyes"
      viewBox={`0 0 ${NATURAL.w} ${NATURAL.h}`}
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id="welcome-eyes-soft">
          <stop offset="0.8" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        {EYES.map((e, i) => (
          <clipPath key={i} id={`welcome-eyes-open-${i}`}>
            <polygon points={e.open} />
          </clipPath>
        ))}
        {EYES.map((e, i) => (
          <mask key={i} id={`welcome-eyes-iris-${i}`} maskUnits="userSpaceOnUse">
            <circle cx={e.iris.cx} cy={e.iris.cy} r={e.iris.r + 0.6} fill="url(#welcome-eyes-soft)" />
          </mask>
        ))}
      </defs>
      {EYES.map((e, i) => (
        <g key={i} clipPath={`url(#welcome-eyes-open-${i})`}>
          <image href="/welcome-eyes-base.webp" {...PATCH} />
          <g ref={(el) => (irises.current[i] = el)}>
            <image href="/welcome-eyes-iris.webp" {...PATCH} mask={`url(#welcome-eyes-iris-${i})`} />
          </g>
          <g ref={(el) => (glints.current[i] = el)}>
            <image href="/welcome-eyes-glint.webp" {...PATCH} />
          </g>
        </g>
      ))}
    </svg>
  )
})

export default WelcomeEyes
