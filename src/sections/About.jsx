import { useRef } from 'react'
import { ArrowUpRight, Hammer, MapPin, Coffee } from 'lucide-react'
import { gsap, SplitText } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './about.css'

const facts = [
  { label: 'Currently', value: 'Building Yosai', Icon: Hammer },
  { label: 'Based in', value: 'Bengaluru · IN', Icon: MapPin },
  { label: 'Fueled by', value: 'Filter coffee', Icon: Coffee }
]

// Chips that float around the portrait card (position classes in about.css)
const tags = ['<dev/>', '5y+ shipping', 'React · Node', '4.9 / 5.0']

// Terminal: commands are typed, their output appears like a real shell
const terminal = [
  { cmd: 'whoami', out: <>kishore-nishaanth · full stack developer</> },
  {
    cmd: 'cat approach.js',
    out: (
      <>
        <span className="about__kw">const</span> approach = <span className="about__str">'ship + iterate'</span>;
      </>
    )
  },
  {
    cmd: 'status',
    out: (
      <>
        <span className="about__ok">●</span> open to work
      </>
    )
  }
]

export default function About() {
  const root = useRef(null)

  useScrollReveal(root, ({ q, desktop }) => {
    // Statement lights up word by word as it scrolls through the viewport
    const statement = q('.about__statement')[0]
    SplitText.create(statement, {
      type: 'words',
      wordsClass: 'about__word',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: statement, start: 'top 82%', end: 'bottom 45%', scrub: true }
          }
        )
    })

    // Floating chips around the card, each on its own rhythm
    q('.about__orbit-chip').forEach((chip, i) => {
      gsap.to(chip, {
        y: i % 2 ? 9 : -9,
        x: i % 3 ? 4 : -4,
        duration: 2.6 + i * 0.45,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      })
    })

    // Terminal types itself out once it scrolls into view
    const cmds = q('.about__cmd')
    const outs = q('.about__out')
    const last = q('.about__prompt--idle')[0]
    const lines = cmds.map((el) => el.closest('.about__line'))
    cmds.forEach((el) => (el.textContent = ''))
    gsap.set([...outs, ...lines.slice(1), last], { autoAlpha: 0 })
    const typing = gsap.timeline({
      scrollTrigger: { trigger: q('.about__terminal')[0], start: 'top 80%', once: true }
    })
    cmds.forEach((el, i) => {
      const full = el.dataset.text
      const line = lines[i]
      const state = { n: 0 }
      typing
        .set(line, { autoAlpha: 1 })
        .call(() => line.classList.add('is-typing'))
        .to(state, {
          n: full.length,
          duration: full.length * 0.055,
          ease: 'none',
          onUpdate: () => (el.textContent = full.slice(0, Math.round(state.n)))
        })
        .call(() => line.classList.remove('is-typing'))
        .to(outs[i], { autoAlpha: 1, duration: 0.15 }, '+=0.18')
        .to({}, { duration: 0.3 })
    })
    typing.to(last, { autoAlpha: 1, duration: 0.15 })

    // Portrait card tilts toward the cursor, with a moving glare (mouse only)
    const card = q('.about__card')[0]
    if (!desktop || !card || !window.matchMedia('(pointer: fine)').matches) {
      return () => cmds.forEach((el) => (el.textContent = el.dataset.text))
    }
    gsap.set(card, { transformPerspective: 900 })
    const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' })
    const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' })
    const chips = q('.about__orbit')[0]
    const chipX = gsap.quickTo(chips, 'x', { duration: 0.9, ease: 'power3.out' })
    const chipY = gsap.quickTo(chips, 'y', { duration: 0.9, ease: 'power3.out' })
    const onMove = (e) => {
      const r = card.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      rotY((px - 0.5) * 12)
      rotX((0.5 - py) * 10)
      chipX((px - 0.5) * -18)
      chipY((py - 0.5) * -14)
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
    }
    const onLeave = () => {
      rotX(0)
      rotY(0)
      chipX(0)
      chipY(0)
    }
    const stage = q('.about__stage')[0]
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      card.style.removeProperty('--gx')
      card.style.removeProperty('--gy')
      cmds.forEach((el) => (el.textContent = el.dataset.text))
    }
  })

  return (
    <section id="about" ref={root} className="k-section about">
      <div className="k-wrap">
        <div className="k-section-head">
          <span className="k-label">
            <span className="k-label__num">(01)</span>
            <span className="k-label__rule" />
            About me
          </span>
          <h2 className="k-title" data-split>
            I build the product <em>most engineers won't.</em>
          </h2>
        </div>

        <p className="about__statement">
          Five years in, I've shipped marketplaces, healthcare workflows, and internal SaaS for
          teams of 1 to 50 — as a full stack developer who owns the whole product, from data model
          to deploy.
        </p>

        <div className="about__grid">
          {/* ---- Portrait: tilting card, running lime border, floating chips ---- */}
          <div className="about__stage" data-reveal>
            <figure className="about__card">
              <div className="about__card-inner">
                <div className="about__frame">
                  <img
                    src="/kishoreNishaanth-profile-removebg.webp"
                    alt="Kishore Nishaanth — full stack developer"
                    loading="lazy"
                    decoding="async"
                    width="447"
                    height="558"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = '/kishoreNishaanth-profile-removebg-preview.png'
                    }}
                  />
                </div>
                <span className="about__corners" aria-hidden />
                <span className="about__glare" aria-hidden />
                <span className="about__status">
                  <span className="k-dot" /> Open to work
                </span>
                <figcaption className="about__caption">
                  <span>Hi, I'm</span>
                  <strong>Kishore Nishaanth</strong>
                </figcaption>
              </div>
            </figure>

            <ul className="about__orbit" aria-label="At a glance">
              {tags.map((t, i) => (
                <li key={t} className={`k-chip about__orbit-chip about__orbit-chip--${i + 1}`}>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Copy: lead, typing terminal, fact tiles, CTAs ---- */}
          <div className="about__copy">
            <p className="about__lead" data-reveal>
              I care about the boring parts — clean data models, fast TTI, and weekly demos that
              build trust. The result: <span className="k-serif">products that scale without surprises.</span>
            </p>

            <div className="about__terminal" data-reveal>
              <div className="about__terminal-bar" aria-hidden>
                <i />
                <i />
                <i />
                <span>~/kishore — zsh</span>
              </div>
              <div className="about__terminal-body">
                {terminal.map((t) => (
                  <div key={t.cmd} className="about__block">
                    <p className="about__line">
                      <span className="about__prompt">$</span>{' '}
                      <span className="about__cmd" data-text={t.cmd}>
                        {t.cmd}
                      </span>
                    </p>
                    <p className="about__out">{t.out}</p>
                  </div>
                ))}
                <p className="about__line about__prompt--idle is-typing" aria-hidden>
                  <span className="about__prompt">$</span>
                </p>
              </div>
            </div>

            <dl className="about__facts" data-stagger>
              {facts.map(({ label, value, Icon }) => (
                <div key={label} className="about__fact">
                  <span className="about__fact-icon" aria-hidden>
                    <Icon size={16} />
                  </span>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="about__ctas" data-reveal>
              <a href="#work" className="k-btn k-btn--accent">
                See what I've built <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="k-link about__hello">
                or — say hello →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
