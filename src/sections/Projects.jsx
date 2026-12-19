import { useRef } from 'react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import LiveActions from '../components/LiveActions.jsx'
import { slugify } from './workItems.js'
import { projects } from './projectsData.js'
import './work.css'

const COUNT_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']

function CaseStudy({ project, index }) {
  const Preview = project.PreviewComponent
  const flip = index % 2 === 1
  const slug = slugify(project.name)

  const frame = (
    <div className="case__stage">
      <div className="case__preview">
        <Preview />
      </div>
    </div>
  )

  return (
    <article id={`work-${slug}`} className={`case${flip ? ' case--flip' : ''}`}>
      <header className="case__head">
        <span className="case__bignum" aria-hidden>
          {project.n}
        </span>
        <div className="case__meta" data-reveal>
          <span className="case__num">{project.n}</span>
          <span>{project.sector}</span>
          <span className="case__year">{project.year}</span>
          {project.category && <span className="case__badge">{project.category}</span>}
          {project.status && (
            <span className="case__badge case__badge--status">
              <span className="k-dot" /> {project.status}
            </span>
          )}
        </div>
        <h3 className="case__title" data-split>
          {project.name}
        </h3>
      </header>

      <div className="case__body">
        <div className="case__media" data-clip>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="case__frame"
              data-clip-inner
              data-cursor="Visit site"
              aria-label={`Open ${project.name} live site (${project.liveLabel || project.liveUrl})`}
            >
              {frame}
            </a>
          ) : (
            <div className="case__frame" data-clip-inner>
              {frame}
            </div>
          )}
        </div>

        <div className="case__aside">
          <p className="case__tagline" data-reveal>
            {project.tagline}
          </p>

          {project.logos && (
            <div className="case__logos" data-reveal>
              {project.logos.map((l) => (
                <span key={l.src} className={`case__logo${l.wide ? ' case__logo--wide' : ''}`}>
                  <img src={l.src} alt={l.alt} width="40" height="40" loading="lazy" decoding="async" />
                </span>
              ))}
            </div>
          )}

          <div className="case__results" data-stagger>
            {project.results.map((r) => (
              <div key={r.label} className="case__result">
                <span className="case__kpi">{r.kpi}</span>
                <span className="case__kpi-label">{r.label}</span>
              </div>
            ))}
          </div>

          <div className="case__links" data-reveal>
            {project.liveUrl ? (
              <>
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="k-btn k-btn--accent k-btn--small">
                  <span className="case__live-dot" /> {project.liveLabel || 'Live site'} <ArrowUpRight size={15} />
                </a>
                {project.extraLinks?.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="k-btn k-btn--small">
                    {l.label} <ArrowUpRight size={15} />
                  </a>
                ))}
              </>
            ) : (
              <a href="#contact" className="k-btn k-btn--small">
                {project.status ? 'No public demo yet — ask for a walkthrough' : 'Inquire about a similar build'}
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>

          {project.liveUrl && (
            <div data-reveal>
              <LiveActions href={project.liveUrl} label={project.liveLabel || 'open site'} />
            </div>
          )}
        </div>
      </div>

      <div className="case__details" data-stagger>
        <div className="case__block">
          <h4 className="case__h">Problem</h4>
          <p>{project.problem}</p>
        </div>
        <div className="case__block">
          <h4 className="case__h">Solution</h4>
          <p>{project.solution}</p>
          {project.highlights && (
            <div className="case__highlights">
              {project.highlights.map(({ icon: Icon, title, text }) => (
                <div key={title} className="case__highlight">
                  <Icon size={16} />
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="case__block">
          <h4 className="case__h">Technology</h4>
          <ul className="case__chips">
            {project.technologies.map((t) => (
              <li key={t} className="k-chip">
                {t}
              </li>
            ))}
          </ul>
          <h4 className="case__h case__h--gap">Features</h4>
          <ul className="case__features">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {project.screenshots && (
            <>
              <h4 className="case__h case__h--gap">Key screens</h4>
              <ol className="case__screens">
                {project.screenshots.map((s, i) => (
                  <li key={s}>
                    <span>0{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const root = useRef(null)
  const cursor = useRef(null)

  useScrollReveal(root, ({ q, desktop }) => {
    if (!desktop) return
    // Each preview grows into place as it approaches — a soft hand-off
    // between consecutive case studies.
    q('.case__media').forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.9 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true }
        }
      )
    })
    // Big outlined index numbers drift against the scroll
    q('.case__bignum').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 40 },
        {
          yPercent: -40,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('.case'), start: 'top bottom', end: 'bottom top', scrub: true }
        }
      )
    })
  })

  // Cursor-follow label over [data-cursor] targets (desktop, fine pointer)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const section = root.current
        const el = cursor.current
        const label = el.querySelector('span')
        section.classList.add('has-cursor')
        gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 })
        const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' })
        let active = null
        let lastX = -999
        let lastY = -999

        const update = (target) => {
          const t = target?.closest?.('[data-cursor]') ?? null
          if (t === active) return
          active = t
          if (t) {
            label.textContent = t.dataset.cursor
            gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(1.6)', overwrite: 'auto' })
          } else {
            gsap.to(el, { scale: 0, autoAlpha: 0, duration: 0.3, ease: 'power2.in', overwrite: 'auto' })
          }
        }
        const onMove = (e) => {
          lastX = e.clientX
          lastY = e.clientY
          xTo(lastX)
          yTo(lastY)
          update(e.target)
        }
        // Content moves under a still pointer while scrolling
        const onScroll = () => {
          if (lastX < 0) return
          update(document.elementFromPoint(lastX, lastY))
        }
        const onLeave = () => update(null)

        section.addEventListener('pointermove', onMove, { passive: true })
        section.addEventListener('pointerleave', onLeave)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => {
          section.classList.remove('has-cursor')
          section.removeEventListener('pointermove', onMove)
          section.removeEventListener('pointerleave', onLeave)
          window.removeEventListener('scroll', onScroll)
        }
      })
    },
    { scope: root }
  )

  return (
    <section id="work" ref={root} className="k-section work">
      <div className="k-wrap">
        <div className="k-section-head">
          <span className="k-label">
            <span className="k-label__num">(02)</span>
            <span className="k-label__rule" />
            Selected work
          </span>
          <div className="work__intro">
            <h2 className="k-title" data-split>
              Case studies, <em>not screenshots.</em>
            </h2>
            <p className="k-lead" data-reveal>
              {COUNT_WORDS[projects.length] ?? projects.length} deep dives into recent work — the
              problem, the architecture, and what shipped.
            </p>
          </div>
        </div>

        <ol className="work-index" data-stagger aria-label="Project index">
          {projects.map((p) => (
            <li key={p.name}>
              <a href={`#work-${slugify(p.name)}`} className="work-index__row" data-cursor="View case">
                <span className="work-index__num">{p.n}</span>
                <span className="work-index__name">{p.name}</span>
                <span className="work-index__sector">{p.sector}</span>
                <span className="work-index__year">{p.year}</span>
                <ArrowDownRight className="work-index__arrow" size={22} />
              </a>
            </li>
          ))}
        </ol>

        <div className="work__list">
          {projects.map((p, i) => (
            <CaseStudy key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>

      <div ref={cursor} className="work-cursor" aria-hidden>
        <span />
      </div>
    </section>
  )
}
