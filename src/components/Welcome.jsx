import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'
import { markIntroDone } from '../lib/intro.js'
import WelcomeEyes from './WelcomeEyes.jsx'
import './welcome.css'

const SIZES = '(max-width: 760px) 92vw, 46vw'
const HI = {
  srcSet: '/welcome-hi-700.webp 700w, /welcome-hi-1122.webp 1122w',
  fallback: '/kishore-nishaanth-hi.png'
}
const NORMAL = {
  srcSet: '/welcome-normal-700.webp 700w, /welcome-normal-1122.webp 1122w',
  fallback: '/kishore-Nishaanth-normal.png'
}

/** Resolve once the image can paint, or after `ms` (never blocks the intro). */
const ready = (img, ms) =>
  new Promise((resolve) => {
    if (!img) return resolve()
    const timer = setTimeout(resolve, ms)
    const done = () => {
      clearTimeout(timer)
      resolve()
    }
    if (img.complete && img.naturalWidth) img.decode().then(done, done)
    else {
      img.addEventListener('load', () => img.decode().then(done, done), {
        once: true
      })
      img.addEventListener('error', done, { once: true })
    }
  })

/**
 * Home-page welcome screen: the waving portrait greets the visitor; "Let's
 * explore" crossfades it into the professional portrait, then the panel wipes
 * up to reveal the real hero (markIntroDone() starts the navbar / hero
 * entrance exactly like the old loader did).
 */
export default function Welcome({ onDone }) {
  const root = useRef(null)
  const motion = useRef(null) // float + sway (idle)
  const tilt = useRef(null) // pointer tilt + hover scale
  const hi = useRef(null)
  const normal = useRef(null)
  const hiImg = useRef(null)
  const normalImg = useRef(null)
  const button = useRef(null)
  const eyes = useRef(null)
  const ctx = useRef(null)
  const busyRef = useRef(false)
  const [busy, setBusy] = useState(false)

  // Entrance, idle animation and pointer / touch interaction
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const el = root.current
    let cancelled = false
    const cleanups = []
    ctx.current = gsap.context(() => {}, el)

    // ---- Entrance ----
    ctx.current.add(() => {
      if (reduce) return
      gsap.set(hi.current, { autoAlpha: 0, y: 40, scale: 0.96 })
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.welcome__glow', { autoAlpha: 0, scale: 0.6, duration: 2.2, ease: 'power2.out' }, 0)
        .from('.welcome__floor', { autoAlpha: 0, scaleX: 0.4, duration: 1.8 }, 0.2)
        .from('.welcome__word', { yPercent: 115, duration: 1.2, stagger: 0.08 }, 0.15)
        .from('.welcome__reveal', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.55)
        // focus once the button is visible (it can't take focus while hidden)
        .call(() => button.current?.focus({ preventScroll: true }), null, 1.2)
    })
    ready(hiImg.current, 2500).then(() => {
      if (cancelled || reduce) return
      ctx.current.add(() => {
        gsap.to(hi.current, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: 'expo.out'
        })
        // Idle: a slow float and a gentle sway from the base of the figure.
        // Whole-figure transforms only, so the face and hand never distort.
        gsap.to(motion.current, {
          y: -12,
          duration: 3.2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        })
        gsap.fromTo(
          motion.current,
          { rotation: -0.9 },
          {
            rotation: 0.9,
            duration: 4.2,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            transformOrigin: '50% 100%'
          }
        )
      })
    })
    if (reduce) {
      button.current?.focus({ preventScroll: true })
      return () => {
        cancelled = true
        ctx.current.revert()
      }
    }

    // ---- Pointer: tilt toward the cursor, eyes follow it, hover lifts ----
    let rotY, rotX, moveX, scaleTo
    ctx.current.add(() => {
      gsap.set(tilt.current, {
        transformPerspective: 1100,
        transformOrigin: '50% 60%'
      })
      rotY = gsap.quickTo(tilt.current, 'rotationY', {
        duration: 1.2,
        ease: 'power3.out'
      })
      rotX = gsap.quickTo(tilt.current, 'rotationX', {
        duration: 1.2,
        ease: 'power3.out'
      })
      moveX = gsap.quickTo(tilt.current, 'x', {
        duration: 1.4,
        ease: 'power3.out'
      })
      // quickTo needs real properties: `scale` is shorthand for scaleX + scaleY
      const sx = gsap.quickTo(tilt.current, 'scaleX', { duration: 0.7, ease: 'power3.out' })
      const sy = gsap.quickTo(tilt.current, 'scaleY', { duration: 0.7, ease: 'power3.out' })
      scaleTo = (v) => {
        sx(v)
        sy(v)
      }
    })

    const isOverFigure = (x, y) => {
      const r = tilt.current?.getBoundingClientRect()
      return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    }
    const follow = (x, y, hover) => {
      if (busyRef.current) return
      const nx = x / window.innerWidth - 0.5
      const ny = y / window.innerHeight - 0.5
      rotY(nx * 7)
      rotX(ny * -4)
      moveX(nx * 14)
      scaleTo(hover ? 1.03 : 1)
      eyes.current?.lookAt(x, y)
    }
    const settle = () => {
      if (busyRef.current) return
      rotY(0)
      rotX(0)
      moveX(0)
      scaleTo(1)
      eyes.current?.reset()
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      follow(e.clientX, e.clientY, isOverFigure(e.clientX, e.clientY))
    }
    const onPointerLeave = (e) => {
      if (e.pointerType !== 'touch') settle()
    }
    let touchTimer
    const onTouch = (e) => {
      const t = e.touches[0]
      if (!t) return
      clearTimeout(touchTimer)
      follow(t.clientX, t.clientY, false)
    }
    const onTouchEnd = () => {
      clearTimeout(touchTimer)
      touchTimer = setTimeout(settle, 700)
    }
    // A tap on the portrait gets a small "hello" bounce.
    const onTap = (e) => {
      if (busyRef.current || e.pointerType !== 'touch' || !isOverFigure(e.clientX, e.clientY)) return
      ctx.current.add(() => {
        gsap.fromTo(
          tilt.current,
          { scaleX: 1, scaleY: 1 },
          {
            scaleX: 1.04,
            scaleY: 1.04,
            duration: 0.25,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1
          }
        )
      })
    }

    el.addEventListener('pointermove', onPointerMove, { passive: true })
    el.addEventListener('pointerleave', onPointerLeave)
    el.addEventListener('pointerup', onTap)
    el.addEventListener('touchstart', onTouch, { passive: true })
    el.addEventListener('touchmove', onTouch, { passive: true })
    el.addEventListener('touchend', onTouchEnd)
    el.addEventListener('touchcancel', onTouchEnd)
    cleanups.push(() => {
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      el.removeEventListener('pointerup', onTap)
      el.removeEventListener('touchstart', onTouch)
      el.removeEventListener('touchmove', onTouch)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
      clearTimeout(touchTimer)
    })

    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
      ctx.current.revert()
    }
  }, [])

  const explore = async () => {
    if (busyRef.current) return
    busyRef.current = true
    setBusy(true)
    eyes.current?.reset()
    await ready(normalImg.current, 1500)
    if (!root.current) return
    const reduce = prefersReducedMotion()

    ctx.current.add(() => {
      if (reduce) {
        gsap
          .timeline({ onComplete: onDone })
          .to(hi.current, { autoAlpha: 0, duration: 0.35, ease: 'none' })
          .to(normal.current, { autoAlpha: 1, duration: 0.35, ease: 'none' }, 0)
          .call(markIntroDone, null, '+=0.35')
          .to(root.current, { autoAlpha: 0, duration: 0.4, ease: 'none' })
        return
      }

      gsap.killTweensOf(motion.current)
      gsap
        .timeline({ onComplete: onDone })
        // settle the figure and clear the stage
        .to(motion.current, { y: 0, rotation: 0, duration: 0.9, ease: 'power3.inOut' }, 0)
        .to(
          tilt.current,
          {
            rotationX: 0,
            rotationY: 0,
            x: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.9,
            ease: 'power3.inOut'
          },
          0
        )
        .to(
          '.welcome__copy > *',
          {
            y: -36,
            autoAlpha: 0,
            duration: 0.6,
            ease: 'power3.in',
            stagger: 0.06
          },
          0
        )
        // the waving portrait leans in and dissolves…
        .to(
          hi.current,
          {
            scale: 1.06,
            yPercent: -1.5,
            autoAlpha: 0,
            duration: 1.05,
            ease: 'power2.inOut'
          },
          0.15
        )
        // …as the professional portrait settles into place
        .fromTo(
          normal.current,
          { autoAlpha: 0, scale: 0.965, yPercent: 1.5 },
          {
            autoAlpha: 1,
            scale: 1,
            yPercent: 0,
            duration: 1.25,
            ease: 'power3.out'
          },
          0.5
        )
        .to('.welcome__glow', { scale: 1.2, autoAlpha: 0.75, duration: 1.4, ease: 'power2.inOut' }, 0.15)
        .fromTo('.welcome__sweep', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'expo.inOut' }, 1.15)
        // the panel wipes up to reveal the real hero, which animates in beneath it
        .addLabel('reveal', 1.85)
        .call(markIntroDone, null, 'reveal')
        .to(
          root.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 1.15,
            ease: 'expo.inOut'
          },
          'reveal'
        )
        .to('.welcome__inner', { yPercent: -14, duration: 1.15, ease: 'expo.inOut' }, 'reveal')
        .to('.welcome__sweep', { autoAlpha: 0, duration: 0.3 }, 'reveal+=0.85')
    })
  }

  return (
    <div
      ref={root}
      className="welcome"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-sub"
    >
      <div className="welcome__bg" aria-hidden>
        <div className="welcome__grid" />
        <div className="welcome__glow" />
        <div className="welcome__floor" />
      </div>

      <div className="welcome__inner k-wrap">
        <div className="welcome__copy">
          <p className="welcome__eyebrow welcome__reveal">
            <span className="k-dot" /> Kishore Nishaanth · Full Stack Developer
          </p>
          <h2 id="welcome-title" className="welcome__title">
            <span className="welcome__mask">
              <span className="welcome__word">Hey!</span>
            </span>{' '}
            <span className="welcome__mask">
              <span className="welcome__word">I&apos;m</span>
            </span>{' '}
            <span className="welcome__mask">
              <span className="welcome__word welcome__word--accent">Kishore</span>
            </span>
          </h2>
          <p id="welcome-sub" className="welcome__sub welcome__reveal">
            Welcome to my <span className="k-serif">digital world.</span>
          </p>
          <div className="welcome__reveal">
            <button
              ref={button}
              type="button"
              className="k-btn k-btn--accent welcome__cta"
              onClick={explore}
              disabled={busy}
              aria-busy={busy}
            >
              Let&apos;s explore <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div className="welcome__stage">
        <div ref={motion} className="welcome__motion">
          <div ref={tilt} className="welcome__figure">
            <div ref={hi} className="welcome__photo">
              <picture>
                <source type="image/webp" srcSet={HI.srcSet} sizes={SIZES} />
                <img
                  ref={hiImg}
                  src={HI.fallback}
                  alt="Kishore Nishaanth smiling and waving hello"
                  width="1122"
                  height="1402"
                  fetchpriority="high"
                  decoding="async"
                  draggable="false"
                />
              </picture>
              <WelcomeEyes ref={eyes} />
            </div>
            <div ref={normal} className="welcome__photo welcome__photo--normal">
              <picture>
                <source type="image/webp" srcSet={NORMAL.srcSet} sizes={SIZES} />
                <img
                  ref={normalImg}
                  src={NORMAL.fallback}
                  alt=""
                  width="1122"
                  height="1402"
                  fetchpriority="low"
                  decoding="async"
                  draggable="false"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>

      <span className="welcome__sweep" aria-hidden />
    </div>
  )
}
