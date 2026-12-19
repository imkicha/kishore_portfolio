import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { markIntroDone } from '../lib/intro.js'
import './loader.css'

/**
 * First-visit curtain: the name rises, a counter runs to 100, then the panel
 * lifts away. markIntroDone() fires as the curtain starts moving so the hero
 * entrance overlaps it.
 */
export default function Loader({ onDone }) {
  const root = useRef(null)
  const count = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        markIntroDone()
        onDone()
        return
      }
      const counter = { v: 0 }
      gsap
        .timeline({ onComplete: onDone })
        .from('.loader__word', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.08 })
        .to(
          counter,
          {
            v: 100,
            duration: 1.2,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
            }
          },
          0
        )
        .fromTo('.loader__bar span', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 0)
        .to('.loader__inner', { yPercent: -40, autoAlpha: 0, duration: 0.6, ease: 'power3.in' })
        .call(markIntroDone)
        .to(root.current, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '<')
    },
    { scope: root }
  )

  return (
    <div ref={root} className="loader" role="status" aria-label="Loading">
      <div className="loader__inner">
        <div className="loader__name" aria-hidden>
          <span className="loader__mask"><span className="loader__word">Kishore</span></span>
          <span className="loader__mask"><span className="loader__word loader__word--serif">Nishaanth</span></span>
        </div>
        <div className="loader__meta" aria-hidden>
          <span>Full Stack Developer</span>
          <span ref={count} className="loader__count">000</span>
        </div>
        <div className="loader__bar" aria-hidden><span /></div>
      </div>
    </div>
  )
}
