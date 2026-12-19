import { useRef } from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { gsap, SplitText, useGSAP } from '../lib/gsap.js'
import { onIntroDone } from '../lib/intro.js'
import './hero.css'

const stack = ['React.js', 'Node.js', 'SaaS', 'Software Engineer']

export default function Hero() {
  const root = useRef(null)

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
          const unsubscribe = onIntroDone(() => tl.play())

          // ---- Scroll out: name drifts up, content fades ----
          gsap
            .timeline({
              scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
            })
            .to('.hero__name', { yPercent: desktop ? -28 : -14, ease: 'none' }, 0)
            .to('.hero__bottom', { y: desktop ? -80 : -30, autoAlpha: 0.15, ease: 'none' }, 0)
            .to('.hero__glow', { yPercent: 40, scale: 1.25, ease: 'none' }, 0)
            .to('.hero__scroll', { autoAlpha: 0, ease: 'none', duration: 0.2 }, 0)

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
      </div>

      <div className="k-wrap hero__inner">
        <div className="hero__meta">
          <span className="hero__avail">
            <span className="k-dot" /> Available for new projects · 2026
          </span>
          <span className="hero__loc">Based in Bengaluru, India — working worldwide</span>
        </div>

        <h1 className="hero__name">
          <span className="hero__line">Kishore</span>
          <span className="hero__line hero__line--serif">Nishaanth</span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__role">
            <p className="hero__role-title">
              Full Stack <span className="k-serif">Developer</span>
            </p>
            <ul className="hero__stack" aria-label="Focus areas">
              {stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <p className="hero__intro">
            I'm a freelance software developer helping founders and teams design, ship and scale
            production-grade web products — from multi-vendor marketplaces to internal SaaS
            dashboards. Apple-grade craft, startup speed.
          </p>

          <div className="hero__ctas">
            <a href="#work" className="k-btn k-btn--accent">
              View Projects <ArrowUpRight size={17} />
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
