import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, SplitText } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import EyeTracker from '../components/EyeTracker.jsx'
import './about.css'

const facts = [
  { label: 'Currently', value: 'Building Yosai' },
  { label: 'Based in', value: 'Bengaluru · IN' },
  { label: 'Fueled by', value: 'Filter coffee' }
]

const tags = ['<dev/>', '5y+ shipping', 'React · Node', '4.9 / 5.0']

export default function About() {
  const root = useRef(null)
  const portrait = useRef(null)

  useScrollReveal(root, ({ q }) => {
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
          <figure ref={portrait} className="about__portrait" data-clip>
            <div className="about__frame" data-clip-inner>
              <div className="about__photo" data-speed="0.06">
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
                <EyeTracker areaRef={portrait} />
              </div>
            </div>
            <span className="about__status">
              <span className="k-dot" /> Open to work
            </span>
            <figcaption className="about__caption">
              <span>Hi, I'm</span>
              <strong>Kishore Nishaanth</strong>
            </figcaption>
          </figure>

          <div className="about__copy">
            <p className="about__lead" data-reveal>
              I care about the boring parts — clean data models, fast TTI, and weekly demos that
              build trust. The result: <span className="k-serif">products that scale without surprises.</span>
            </p>

            <p className="about__code" data-reveal aria-hidden>
              <span className="about__kw">const</span> approach = <span className="about__str">'ship + iterate'</span>;
            </p>

            <dl className="about__facts" data-stagger>
              {facts.map((f) => (
                <div key={f.label} className="about__fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="about__tags" data-stagger>
              {tags.map((t) => (
                <li key={t} className="k-chip">
                  {t}
                </li>
              ))}
            </ul>

            <div className="about__ctas" data-reveal>
              <a href="#work" className="k-btn">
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
