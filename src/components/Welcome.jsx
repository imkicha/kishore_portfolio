import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'
import { markIntroDone } from '../lib/intro.js'
import { scrollToTarget } from '../lib/scroll.js'
import './welcome.css'

const SIZES = '(max-width: 760px) 92vw, 46vw'
const NORMAL = {
  srcSet: '/welcome-normal-700.webp 700w, /welcome-normal-1122.webp 1122w',
  fallback: '/kishore-Nishaanth-normal.png'
}
const HI = {
  srcSet: '/welcome-hi-700.webp 700w, /welcome-hi-1122.webp 1122w',
  fallback: '/kishore-nishaanth-hi.png'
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
      img.addEventListener('load', () => img.decode().then(done, done), { once: true })
      img.addEventListener('error', done, { once: true })
    }
  })

/** Wait (up to `ms`) for a lazily mounted element to exist. */
const waitFor = (id, ms) =>
  new Promise((resolve) => {
    const started = performance.now()
    const check = () => {
      const el = document.getElementById(id)
      if (el || performance.now() - started > ms) resolve(el)
      else setTimeout(check, 50)
    }
    check()
  })

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()))

/**
 * Home-page intro, layered above the portfolio:
 *   1. professional portrait + name  → "Tap to meet me"
 *   2. waving portrait + greeting     → "Let's explore"
 *   3. cinematic zoom into the projects section (#work), whose cards then
 *      reveal with their own scroll animations.
 * markIntroDone() hands over to the navbar / page exactly like the loader.
 */
export default function Welcome({ onDone }) {
  const root = useRef(null)
  const motion = useRef(null) // idle float (both steps)
  const tilt = useRef(null) // pointer tilt + hover scale
  const normal = useRef(null)
  const hi = useRef(null)
  const normalImg = useRef(null)
  const hiImg = useRef(null)
  const meetBtn = useRef(null)
  const exploreBtn = useRef(null)
  const ctx = useRef(null)
  const busyRef = useRef(true) // locked until the entrance finishes
  const stepRef = useRef(1)
  const [step, setStep] = useState(1)
  const [busy, setBusy] = useState(true)

  const lock = (on) => {
    busyRef.current = on
    setBusy(on)
  }

  // Focus the current step's button once it is enabled (after the re-render;
  // a disabled button cannot take focus)
  useEffect(() => {
    if (busy) return
    const btn = step === 1 ? meetBtn.current : step === 2 ? exploreBtn.current : null
    btn?.focus({ preventScroll: true })
  }, [busy, step])

  // ---- Entrance, idle float, pointer / touch response ----
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const el = root.current
    let cancelled = false
    ctx.current = gsap.context(() => {}, el)

    if (reduce) {
      lock(false)
      return () => {
        cancelled = true
        ctx.current.revert()
      }
    }

    ctx.current.add(() => {
      gsap.set(normal.current, { autoAlpha: 0, y: 40, scale: 0.96 })
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.welcome__glow', { autoAlpha: 0, scale: 0.6, duration: 2.2, ease: 'power2.out' }, 0)
        .from('.welcome__floor', { autoAlpha: 0, scaleX: 0.4, duration: 1.8 }, 0.2)
        .from('.welcome__step--1 .welcome__word', { yPercent: 115, duration: 1.2, stagger: 0.08 }, 0.15)
        .from('.welcome__step--1 .welcome__reveal', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.5)
        .call(() => lock(false), null, 1.1)
    })
    ready(normalImg.current, 2500).then(() => {
      if (cancelled) return
      ctx.current.add(() => {
        gsap.to(normal.current, { autoAlpha: 1, y: 0, scale: 1, duration: 1.4, ease: 'expo.out' })
        gsap.to(motion.current, { y: -12, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })
    })

    // Pointer: the portrait leans gently toward the cursor and lifts on hover
    let rotY, rotX, moveX, scaleTo
    ctx.current.add(() => {
      gsap.set(tilt.current, { transformPerspective: 1100, transformOrigin: '50% 60%' })
      rotY = gsap.quickTo(tilt.current, 'rotationY', { duration: 1.2, ease: 'power3.out' })
      rotX = gsap.quickTo(tilt.current, 'rotationX', { duration: 1.2, ease: 'power3.out' })
      moveX = gsap.quickTo(tilt.current, 'x', { duration: 1.4, ease: 'power3.out' })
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
    }
    const settle = () => {
      if (busyRef.current) return
      rotY(0)
      rotX(0)
      moveX(0)
      scaleTo(1)
    }
    const onPointerMove = (e) => {
      if (e.pointerType !== 'touch') follow(e.clientX, e.clientY, isOverFigure(e.clientX, e.clientY))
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
    el.addEventListener('pointermove', onPointerMove, { passive: true })
    el.addEventListener('pointerleave', onPointerLeave)
    el.addEventListener('touchstart', onTouch, { passive: true })
    el.addEventListener('touchmove', onTouch, { passive: true })
    el.addEventListener('touchend', onTouchEnd)
    el.addEventListener('touchcancel', onTouchEnd)

    return () => {
      cancelled = true
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      el.removeEventListener('touchstart', onTouch)
      el.removeEventListener('touchmove', onTouch)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
      clearTimeout(touchTimer)
      ctx.current.revert()
    }
  }, [])

  // ---- Step 1 → 2: professional portrait hands over to the greeting ----
  const meet = async () => {
    if (busyRef.current || stepRef.current !== 1) return
    lock(true)
    stepRef.current = 2
    await ready(hiImg.current, 1500)
    if (!root.current) return
    setStep(2)

    ctx.current.add(() => {
      const finish = () => lock(false)
      if (prefersReducedMotion()) {
        gsap
          .timeline({ onComplete: finish })
          .to(['.welcome__step--1', normal.current], { autoAlpha: 0, duration: 0.3, ease: 'none' })
          .to(['.welcome__step--2', hi.current], { autoAlpha: 1, duration: 0.3, ease: 'none' })
        return
      }
      gsap
        .timeline({ onComplete: finish })
        .to(
          tilt.current,
          { rotationX: 0, rotationY: 0, x: 0, scaleX: 1, scaleY: 1, duration: 0.8, ease: 'power3.inOut' },
          0
        )
        .to(
          '.welcome__step--1 .welcome__copy-item',
          { y: -36, autoAlpha: 0, duration: 0.55, ease: 'power3.in', stagger: 0.05 },
          0
        )
        // the professional portrait drifts back and dissolves…
        .to(normal.current, { scale: 0.94, xPercent: -3, autoAlpha: 0, duration: 0.9, ease: 'power2.inOut' }, 0.1)
        // …a lime light sweeps across the stage…
        .fromTo(
          '.welcome__light',
          { xPercent: -100, autoAlpha: 1 },
          { xPercent: 100, duration: 1.2, ease: 'power2.inOut' },
          0.2
        )
        // …and the waving portrait steps in
        .fromTo(
          hi.current,
          { autoAlpha: 0, scale: 0.92, y: 50, rotation: -1.5, transformOrigin: '50% 100%' },
          { autoAlpha: 1, scale: 1, y: 0, rotation: 0, duration: 1.3, ease: 'expo.out' },
          0.55
        )
        .set('.welcome__step--1', { autoAlpha: 0 }, 0.7)
        .set('.welcome__step--2', { autoAlpha: 1 }, 0.7)
        .from(
          '.welcome__step--2 .welcome__word',
          { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.08 },
          0.75
        )
        .from(
          '.welcome__step--2 .welcome__reveal',
          { y: 24, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 },
          1.05
        )
    })
  }

  // ---- Step 2 → projects: zoom through, land on #work, reveal ----
  const explore = async () => {
    if (busyRef.current || stepRef.current !== 2) return
    lock(true)
    stepRef.current = 3
    const reduce = prefersReducedMotion()

    // Hand over to the page and jump to the projects while the intro still
    // covers everything; their own scroll-reveal animations play as it lifts.
    const land = async () => {
      markIntroDone() // starts the navbar entrance and re-enables scrolling
      const work = await waitFor('work', 3000)
      await nextFrame()
      if (work) {
        ScrollTrigger.refresh()
        scrollToTarget(work, { immediate: true })
        window.history.replaceState(window.history.state, '', '#work')
        ScrollTrigger.update()
      }
      await nextFrame()
    }

    if (reduce) {
      await land()
      ctx.current.add(() => {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.35, ease: 'none', onComplete: onDone })
      })
      return
    }

    ctx.current.add(() => {
      gsap.killTweensOf(motion.current)
      gsap
        .timeline({
          onComplete: async () => {
            await land()
            if (!root.current) return
            ctx.current.add(() => {
              gsap
                .timeline({ onComplete: onDone })
                .to('.welcome__light', { autoAlpha: 0, duration: 0.4 }, 0)
                .to(root.current, { autoAlpha: 0, duration: 0.75, ease: 'power2.out' }, 0.05)
            })
          }
        })
        .to(
          '.welcome__step--2 .welcome__copy-item',
          { y: -36, autoAlpha: 0, duration: 0.5, ease: 'power3.in', stagger: 0.05 },
          0
        )
        .to(tilt.current, { rotationX: 0, rotationY: 0, x: 0, duration: 0.6, ease: 'power3.inOut' }, 0)
        // zoom toward the portrait…
        .to(motion.current, { y: 0, scale: 1.55, transformOrigin: '50% 32%', duration: 1.25, ease: 'power3.in' }, 0.1)
        .to(hi.current, { autoAlpha: 0, duration: 0.55, ease: 'power1.in' }, 0.8)
        .to('.welcome__glow', { scale: 2.2, autoAlpha: 0.9, duration: 1.3, ease: 'power2.in' }, 0.1)
        .to('.welcome__grid', { scale: 1.6, autoAlpha: 0, duration: 1.3, ease: 'power2.in' }, 0.1)
        // …through a final lime sweep
        .fromTo(
          '.welcome__light',
          { xPercent: -100, autoAlpha: 1 },
          { xPercent: 100, duration: 0.9, ease: 'power2.inOut' },
          0.55
        )
    })
  }

  return (
    <div
      ref={root}
      className={`welcome welcome--step-${step}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={step === 1 ? 'welcome-name' : 'welcome-greeting'}
    >
      <div className="welcome__bg" aria-hidden>
        <div className="welcome__grid" />
        <div className="welcome__glow" />
        <div className="welcome__floor" />
      </div>

      <div className="welcome__inner k-wrap">
        {/* Step 1 — professional intro */}
        <div className="welcome__copy welcome__step welcome__step--1" aria-hidden={step !== 1}>
          <p className="welcome__eyebrow welcome__reveal welcome__copy-item">
            <span className="k-dot" /> Available for new projects
          </p>
          <h2 id="welcome-name" className="welcome__title welcome__copy-item">
            <span className="welcome__mask">
              <span className="welcome__word">Kishore</span>
            </span>
            <span className="welcome__mask">
              <span className="welcome__word welcome__word--accent">Nishaanth</span>
            </span>
          </h2>
          <p className="welcome__role welcome__reveal welcome__copy-item">Full Stack Developer</p>
          <div className="welcome__reveal welcome__copy-item welcome__action">
            <button
              ref={meetBtn}
              type="button"
              className="k-btn k-btn--accent welcome__cta"
              onClick={meet}
              disabled={busy || step !== 1}
              tabIndex={step === 1 ? 0 : -1}
            >
              Tap to meet me <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </div>

        {/* Step 2 — greeting */}
        <div className="welcome__copy welcome__step welcome__step--2" aria-hidden={step !== 2}>
          <h2 id="welcome-greeting" className="welcome__title welcome__copy-item">
            <span className="welcome__mask">
              <span className="welcome__word">Hey!</span>
            </span>{' '}
            <span className="welcome__mask">
              <span className="welcome__word">I&apos;m</span>
            </span>
            <span className="welcome__mask">
              <span className="welcome__word welcome__word--accent">Kishore</span>
            </span>
          </h2>
          <p className="welcome__sub welcome__reveal welcome__copy-item">
            Welcome to my <span className="k-serif">digital world.</span>
          </p>
          <div className="welcome__reveal welcome__copy-item welcome__action">
            <button
              ref={exploreBtn}
              type="button"
              className="k-btn k-btn--accent welcome__cta"
              onClick={explore}
              disabled={busy || step !== 2}
              tabIndex={step === 2 ? 0 : -1}
            >
              Let&apos;s explore <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div className="welcome__stage">
        <div ref={motion} className="welcome__motion">
          {/* The portrait itself is also a tap target in step 1 (the button is the accessible control) */}
          <div ref={tilt} className="welcome__figure" onClick={meet} aria-hidden>
            <div ref={normal} className="welcome__photo">
              <picture>
                <source type="image/webp" srcSet={NORMAL.srcSet} sizes={SIZES} />
                <img
                  ref={normalImg}
                  src={NORMAL.fallback}
                  alt=""
                  width="1122"
                  height="1402"
                  fetchpriority="high"
                  decoding="async"
                  draggable="false"
                />
              </picture>
            </div>
            <div ref={hi} className="welcome__photo welcome__photo--next">
              <picture>
                <source type="image/webp" srcSet={HI.srcSet} sizes={SIZES} />
                <img
                  ref={hiImg}
                  src={HI.fallback}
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

      <span className="welcome__light" aria-hidden />
    </div>
  )
}
