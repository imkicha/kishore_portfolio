import { useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import { projects } from './projectsData.js'
import { slugify } from './workItems.js'
import './experience.css'

const byYear = (y) => projects.filter((p) => p.year === y)

// Built from the work already on this page — role, location and years come
// from the existing portfolio copy; shipped projects are grouped by year.
const timeline = [
  {
    period: 'Now',
    role: 'Freelance Full Stack Developer',
    org: 'Independent · Bengaluru, India · Remote',
    text:
      'Helping founders and teams design, ship and scale production-grade web products end to end — data models, APIs, interfaces, deployment and the weekly demos that keep everyone aligned.',
    work: byYear('2026')
  },
  {
    period: '2025',
    role: 'Multi-tenant SaaS & commerce',
    org: 'Freelance · client & product work',
    text:
      'A year of multi-tenant platforms — workforce attendance, retail POS & inventory, a no-code invitation studio — alongside a multi-vendor marketplace and a healthcare clinic with online booking.',
    work: byYear('2025')
  },
  {
    period: '2024',
    role: 'Marketplace foundations',
    org: 'Freelance',
    text:
      'Launched Pokisham — a full-stack handcrafted-gifts marketplace with Razorpay checkout, Cloudinary media and an admin panel for products, orders and inventory.',
    work: byYear('2024')
  },
  {
    period: 'Earlier',
    role: 'Full-stack & product engineering',
    org: '5+ years in total',
    text:
      'The years behind the work above: web apps, REST APIs and cloud deployments across the React, Node.js and database stack every project here is built on.',
    work: []
  }
]

export default function Experience() {
  const root = useRef(null)

  useScrollReveal(root, ({ q }) => {
    const list = q('.exp__list')[0]
    // Progress line fills as the timeline scrolls past the middle of the screen
    gsap.fromTo(
      q('.exp__progress'),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: true }
      }
    )
    // Each node lights up once the line reaches it
    q('.exp__item').forEach((item) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 60%',
        toggleClass: { targets: item, className: 'is-active' }
      })
    })
  })

  return (
    <section id="experience" ref={root} className="k-section exp">
      <div className="k-wrap">
        <div className="k-section-head">
          <span className="k-label">
            <span className="k-label__num">(04)</span>
            <span className="k-label__rule" />
            Experience
          </span>
          <h2 className="k-title" data-split>
            Shipping real products, <em>year after year.</em>
          </h2>
        </div>

        <div className="exp__list">
          <span className="exp__line" aria-hidden>
            <span className="exp__progress" />
          </span>
          <ol className="exp__items">
          {timeline.map((t) => (
            <li key={t.period} className="exp__item">
              <span className="exp__node" aria-hidden />
              <div className="exp__period" data-reveal>
                {t.period}
              </div>
              <div className="exp__content" data-reveal>
                <h3 className="exp__role">{t.role}</h3>
                <p className="exp__org">{t.org}</p>
                <p className="exp__text">{t.text}</p>
                {t.work.length > 0 && (
                  <ul className="exp__work">
                    {t.work.map((p) => (
                      <li key={p.name}>
                        <a href={`#work-${slugify(p.name)}`} className="exp__work-link">
                          {p.name}
                          {p.status && <span className="exp__work-status"> · {p.status}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
