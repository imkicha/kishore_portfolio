import { useRef } from 'react'
import { Search, ClipboardList, Code, Rocket } from 'lucide-react'
import { gsap } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './process.css'

const steps = [
  {
    n: '01',
    title: 'Discovery',
    icon: Search,
    description:
      'I start by understanding your users, goals, and constraints. Outputs: a one-pager scope, success metrics, and risks.',
    bullets: ['User & business goals', 'Tech audit', 'Scope alignment']
  },
  {
    n: '02',
    title: 'Planning',
    icon: ClipboardList,
    description:
      'Wireframes, data models and a milestone-based roadmap. You always know what ships next and why.',
    bullets: ['Information architecture', 'Tech stack & infra', 'Milestone roadmap']
  },
  {
    n: '03',
    title: 'Development',
    icon: Code,
    description:
      'Weekly demos in a real environment. Clean code, typed APIs, design tokens, and tests where they actually matter.',
    bullets: ['Weekly demos', 'PR-based delivery', 'Continuous QA']
  },
  {
    n: '04',
    title: 'Deployment',
    icon: Rocket,
    description:
      'Production-grade deploys with monitoring, observability, and a runbook. Handover that doesn’t end on day one.',
    bullets: ['CI/CD pipelines', 'Monitoring & alerts', 'Post-launch support']
  }
]

export default function Process() {
  const root = useRef(null)

  useScrollReveal(root, ({ q, desktop }) => {
    if (!desktop) return
    // Desktop: pin the section and move the steps horizontally with scroll
    const track = q('.process__track')[0]
    const viewport = q('.process__viewport')[0]
    const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
    gsap
      .timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      })
      .to(track, { x: () => -distance(), ease: 'none' }, 0)
      .fromTo(q('.process__bar span'), { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
  })

  return (
    <section id="process" ref={root} className="process">
      <div className="k-wrap process__head">
        <span className="k-label">
          <span className="k-label__num">(05)</span>
          <span className="k-label__rule" />
          How we work
        </span>
        <div className="process__intro">
          <h2 className="k-title" data-split>
            A calm, focused process — <em>built for shipping.</em>
          </h2>
          <p className="k-lead" data-reveal>
            Four phases, weekly demos, zero surprises. Designed so engineering moves at the speed of
            product.
          </p>
        </div>
      </div>

      <div className="process__viewport">
        <ol className="process__track" data-stagger>
          {steps.map((s) => (
            <li key={s.n} className="process__step">
              <div className="process__top">
                <span className="process__n">{s.n}</span>
                <s.icon size={22} strokeWidth={1.5} className="process__icon" />
              </div>
              <h3 className="process__title">{s.title}</h3>
              <p className="process__desc">{s.description}</p>
              <ul className="process__bullets">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="k-wrap">
        <div className="process__bar" aria-hidden>
          <span />
        </div>
      </div>
    </section>
  )
}
