import { useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import ClientLogos from '../components/ClientLogos.jsx'
import './trust.css'

const stats = [
  { value: 30, suffix: '+', label: 'Projects shipped', sub: 'Production-grade products' },
  { value: 25, suffix: '+', label: 'Technologies mastered', sub: 'React · Node · AWS · more' },
  { value: 5, suffix: '+', label: 'Years of experience', sub: 'Full-stack & product' },
  { value: 98, suffix: '%', label: 'Client satisfaction', sub: '5-star feedback average' }
]

const band = ['Marketplaces', 'SaaS dashboards', 'Booking systems', 'Internal tools', 'Payments', 'Realtime apps']

export default function Trust() {
  const root = useRef(null)

  useScrollReveal(root, ({ q, desktop }) => {
    q('[data-count]').forEach((el) => {
      gsap.from(el, {
        textContent: 0,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      })
    })
    // Two rows drift in opposite directions as the page scrolls
    const rows = q('.trust-band__row')
    rows.forEach((row, i) => {
      gsap.fromTo(
        row,
        { xPercent: i % 2 ? -25 : 0 },
        {
          xPercent: i % 2 ? 0 : -25,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.trust-band')[0],
            start: 'top bottom',
            end: 'bottom top',
            scrub: desktop ? 0.6 : true
          }
        }
      )
    })
  })

  return (
    <section ref={root} className="trust" aria-label="Highlights">
      <div className="k-wrap">
        <div className="trust__stats" data-stagger>
          {stats.map((s, i) => (
            <div key={s.label} className="trust__stat">
              <span className="trust__idx">0{i + 1}</span>
              <p className="trust__value">
                <span data-count>{s.value}</span>
                <span className="trust__suffix">{s.suffix}</span>
              </p>
              <p className="trust__label">{s.label}</p>
              <span className="trust__sub">{s.sub}</span>
            </div>
          ))}
        </div>

        <ClientLogos />
      </div>

      <div className="trust-band" aria-hidden>
        {[0, 1].map((r) => (
          <div key={r} className={`trust-band__row${r ? ' trust-band__row--alt' : ''}`}>
            {[...band, ...band, ...band].map((t, i) => (
              <span key={i} className="trust-band__item">
                {t}
                <span className="trust-band__star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
