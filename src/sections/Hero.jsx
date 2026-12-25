import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown, ArrowRight } from 'lucide-react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { onIntroDone } from '../lib/intro.js'
import { scrollToTarget } from '../lib/scroll.js'
import './hero.css'

const stack = ['React.js', 'Node.js', 'SaaS', 'Software Engineer']

// Two portraits of the same person, same 1122×1402 frame
const PORTRAIT_SIZES = '(max-width: 599px) 40vw, (max-width: 1023px) 34vw, 28vw'
const PORTRAITS = {
  normal: { srcSet: '/hero-normal-700.webp 700w, /hero-normal-1122.webp 1122w', src: '/kishore-Nishaanth-normal.png' },
  hi: { srcSet: '/hero-hi-700.webp 700w, /hero-hi-1122.webp 1122w', src: '/kishore-nishaanth-hi.png' }
}

export default function Hero() {
  const root = useRef(null)
  const portrait = useRef(null) // press / zoom target
  const normal = useRef(null)
  const hi = useRef(null)
  const ctx = useRef(null)
  const busy = useRef(false)
  const greetRef = useRef(false)
  const [greet, setGreet] = useState(false)

  // Context for the click-driven timelines (reverted on unmount)
  useEffect(() => {
    ctx.current = gsap.context(() => {}, root.current)
    return () => ctx.current.revert()
  }, [])

  /** Crossed-arms portrait ⇄ waving portrait + greeting. */
  const toggleGreeting = () => {
    if (busy.current || !ctx.current) return
    busy.current = true
    const toGreet = !greetRef.current
    greetRef.current = toGreet
    const [imgOut, imgIn] = toGreet ? [normal.current, hi.current] : [hi.current, normal.current]
    const [textOut, textIn] = toGreet ? ['.hero__role', '.hero__greet'] : ['.hero__greet', '.hero__role']
    const unlock = () => {
      busy.current = false
    }

    ctx.current.add(() => {
      if (prefersReducedMotion()) {
        gsap.set([imgOut, textOut], { autoAlpha: 0 })
        gsap.set([imgIn, textIn], { autoAlpha: 1 })
        gsap.set([`${textIn} > *`, '.hero__greet-word'], { clearProps: 'all' })
        setGreet(toGreet)
        gsap.delayedCall(0.4, unlock) // still ignore an immediate double tap
        return
      }
      const tl = gsap.timeline({ onComplete: unlock })
      tl.to(imgOut, { autoAlpha: 0, scale: 0.95, xPercent: toGreet ? -4 : 4, duration: 0.8, ease: 'power2.inOut' }, 0)
        .fromTo(
          '.hero__sweep',
          { xPercent: -130, autoAlpha: 1 },
          { xPercent: 130, duration: 1.3, ease: 'power2.inOut' },
          0.05
        )
        .fromTo(
          imgIn,
          { autoAlpha: 0, scale: 0.94, xPercent: 0, y: 30 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 1.2, ease: 'expo.out' },
          0.4
        )
        .to(`${textOut} > *`, { y: -18, autoAlpha: 0, duration: 0.4, ease: 'power2.in', stagger: 0.05 }, 0)
        .set(textOut, { autoAlpha: 0 }, 0.45)
        .set(textIn, { autoAlpha: 1 }, 0.45)
        .call(() => setGreet(toGreet), null, 0.45)
        .fromTo(
          `${textIn} > *`,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.09 },
          0.5
        )
        .fromTo('.hero__cta-main', { scale: 0.94 }, { scale: 1, duration: 0.7, ease: 'back.out(2.2)' }, 0.55)
      if (toGreet) tl.from('.hero__greet-word', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.07 }, 0.5)
    })
  }

  /** "Let's explore": a short zoom + light sweep, then glide to the projects. */
  const onMainCta = (e) => {
    if (!greetRef.current) return // "View Projects": the normal anchor scroll
    e.preventDefault()
    if (busy.current) return
    const work = document.getElementById('work')
    if (!work) return
    const go = () => {
      scrollToTarget(work)
      window.history.replaceState(window.history.state, '', '#work')
    }
    if (prefersReducedMotion() || !ctx.current) {
      go()
      return
    }
    busy.current = true
    ctx.current.add(() => {
      gsap
        .timeline({ onComplete: () => (busy.current = false) })
        .to(portrait.current, { scale: 1.07, y: -12, duration: 0.55, ease: 'power2.in' }, 0)
        .fromTo(
          '.hero__sweep',
          { xPercent: -130, autoAlpha: 1 },
          { xPercent: 130, duration: 1, ease: 'power2.inOut' },
          0
        )
        .call(go, null, 0.4)
        .to(portrait.current, { scale: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 1.2)
    })
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px) and (pointer: fine)' },
        (ctx) => {
          const { motion, desktop } = ctx.conditions
          if (!motion) return

          // ---- Entrance (paused until the loader lifts) ----
          const split = SplitText.create('.hero__line', { type: 'chars', mask: 'chars', charsClass: 'hero__char' })
          const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
          tl.from(split.chars, { yPercent: 120, duration: 1.5, stagger: 0.035 })
            .from('.hero__glow', { autoAlpha: 0, scale: 0.6, duration: 2.4, ease: 'power2.out' }, 0)
            .from('.hero__meta > *', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.35)
            .from('.hero__bottom > *', { y: 60, autoAlpha: 0, duration: 1.3, stagger: 0.1 }, 0.55)
            .from('.hero__badge', { scale: 0.4, rotate: -90, autoAlpha: 0, duration: 1.6 }, 0.7)
            .from('.hero__scroll', { y: 30, autoAlpha: 0, duration: 1 }, 1)
            .from('.hero__character', { y: 70, autoAlpha: 0, duration: 1.6 }, 0.45)
            .from('.hero__hint', { y: 12, autoAlpha: 0, duration: 0.8 }, 1.3)
          const unsubscribe = onIntroDone(() => tl.play())

          // ---- Scroll out: name drifts up, content fades ----
          gsap
            .timeline({
              scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
            })
            .to('.hero__name', { yPercent: desktop ? -28 : -14, ease: 'none' }, 0)
            .to('.hero__bottom', { y: desktop ? -80 : -30, autoAlpha: 0.15, ease: 'none' }, 0)
            .to('.hero__glow', { yPercent: 40, scale: 1.25, ease: 'none' }, 0)
            .to('.hero__character', { yPercent: desktop ? -10 : -5, ease: 'none' }, 0)
            .to('.hero__scroll', { autoAlpha: 0, ease: 'none', duration: 0.2 }, 0)

          // ---- Portrait: slow float ----
          gsap.to('.hero__character-float', { y: -8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })

          // ---- Ambient drift + cursor parallax (desktop) ----
          gsap.to('.hero__glow-inner', {
            xPercent: 12,
            yPercent: -10,
            duration: 9,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
          })
          if (desktop) {
            const glowX = gsap.quickTo('.hero__glow', 'x', { duration: 1.6, ease: 'power3.out' })
            const glowY = gsap.quickTo('.hero__glow', 'y', { duration: 1.6, ease: 'power3.out' })
            const gridX = gsap.quickTo('.hero__grid', 'x', { duration: 2, ease: 'power3.out' })
            const gridY = gsap.quickTo('.hero__grid', 'y', { duration: 2, ease: 'power3.out' })
            const onMove = (e) => {
              const nx = e.clientX / window.innerWidth - 0.5
              const ny = e.clientY / window.innerHeight - 0.5
              glowX(nx * 120)
              glowY(ny * 90)
              gridX(nx * -24)
              gridY(ny * -18)
            }
            window.addEventListener('pointermove', onMove, { passive: true })
            return () => {
              unsubscribe()
              window.removeEventListener('pointermove', onMove)
            }
          }
          return unsubscribe
        }
      )
    },
    { scope: root }
  )

  return (
    <section id="top" ref={root} className="hero">
      <div className="hero__bg" aria-hidden>
        <div className="hero__grid" />
        <div className="hero__glow">
          <div className="hero__glow-inner" />
        </div>
        <div className="hero__sweep" />
      </div>

      <div className="k-wrap hero__inner">
        <div className="hero__meta">
          <span className="hero__avail">
            <span className="k-dot" /> Available for new projects · 2026
          </span>
          <span className="hero__loc">Based in Bengaluru, India — working worldwide</span>
        </div>

        <div className="hero__headline">
          {/* Clicking the name or the portrait swaps to the greeting */}
          <h1 className="hero__name" onClick={toggleGreeting}>
            <span className="hero__line">Kishore</span>
            <span className="hero__line hero__line--serif">Nishaanth</span>
          </h1>

          <div className="hero__character">
            <div className="hero__character-float">
              <button
                ref={portrait}
                type="button"
                className="hero__portrait"
                onClick={toggleGreeting}
                aria-pressed={greet}
                aria-label={greet ? 'Show the professional portrait' : 'Say hi to Kishore'}
              >
                <span ref={normal} className="hero__photo">
                  <picture>
                    <source type="image/webp" srcSet={PORTRAITS.normal.srcSet} sizes={PORTRAIT_SIZES} />
                    <img
                      src={PORTRAITS.normal.src}
                      alt="Kishore Nishaanth, arms crossed, in a navy suit"
                      width="1122"
                      height="1402"
                      fetchpriority="high"
                      decoding="async"
                      draggable="false"
                    />
                  </picture>
                </span>
                <span ref={hi} className="hero__photo hero__photo--hi">
                  <picture>
                    <source type="image/webp" srcSet={PORTRAITS.hi.srcSet} sizes={PORTRAIT_SIZES} />
                    <img
                      src={PORTRAITS.hi.src}
                      alt="Kishore Nishaanth smiling and waving hello"
                      width="1122"
                      height="1402"
                      fetchpriority="low"
                      decoding="async"
                      draggable="false"
                    />
                  </picture>
                </span>
              </button>
            </div>
            {/* outside the masked layer so it is never clipped; decorative (the button is labelled) */}
            <span className={`hero__hint${greet ? ' is-greet' : ''}`} aria-hidden>
              <span className="hero__hint-dot" />
              <span className="hero__hint-text">{greet ? 'Hi there!' : 'Tap to say hi'}</span>
            </span>
          </div>
        </div>

        <div className="hero__bottom">
          <div className="hero__role-swap">
            <div className="hero__role" aria-hidden={greet}>
              <p className="hero__role-title">
                Full Stack <span className="k-serif">Developer</span>
              </p>
              <ul className="hero__stack" aria-label="Focus areas">
                {stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="hero__greet" aria-hidden={!greet} aria-live="polite">
              <p className="hero__greet-title">
                <span className="hero__greet-mask">
                  <span className="hero__greet-word">Hi!</span>
                </span>{' '}
                <span className="hero__greet-mask">
                  <span className="hero__greet-word">I&apos;m</span>
                </span>{' '}
                <span className="hero__greet-mask">
                  <span className="hero__greet-word hero__greet-word--accent">Kishore</span>
                </span>
              </p>
              <p className="hero__greet-sub">
                Welcome to my <span className="k-serif">digital world.</span>
              </p>
            </div>
          </div>

          <p className="hero__intro">
            I'm a freelance software developer helping founders and teams design, ship and scale
            production-grade web products — from multi-vendor marketplaces to internal SaaS
            dashboards. Apple-grade craft, startup speed.
          </p>

          <div className="hero__ctas">
            <a href="#work" className="k-btn k-btn--accent hero__cta-main" onClick={onMainCta}>
              {greet ? (
                <>
                  Let&apos;s explore <ArrowRight size={17} />
                </>
              ) : (
                <>
                  View Projects <ArrowUpRight size={17} />
                </>
              )}
            </a>
            <a href="#contact" className="k-btn">
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__badge" aria-label="Scroll to about section" tabIndex={-1}>
        <svg viewBox="0 0 200 200" className="hero__badge-ring" aria-hidden>
          <defs>
            <path id="hero-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text>
            <textPath href="#hero-circle">
              Full Stack Developer • React • Node • SaaS •
            </textPath>
          </text>
        </svg>
        <span className="hero__badge-core">
          <ArrowDown size={22} />
        </span>
      </a>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
        <span>Scroll</span>
        <span className="hero__scroll-track">
          <span className="hero__scroll-thumb" />
        </span>
      </a>
    </section>
  )
}
