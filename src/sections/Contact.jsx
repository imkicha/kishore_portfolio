import { useRef } from 'react'
import { ArrowUpRight, Mail, Calendar, Download, Github, Linkedin } from 'lucide-react'
import { gsap } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './contact.css'

const EMAIL = 'kishorenishaanth.work@gmail.com'

const channels = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
  {
    label: 'LinkedIn',
    value: 'kishore-nishaanth',
    href: 'https://www.linkedin.com/in/kishore-nishaanth-845502270',
    icon: Linkedin,
    external: true
  },
  { label: 'GitHub', value: 'imkicha', href: 'https://github.com/imkicha', icon: Github, external: true }
]

const facts = [
  { label: 'Response', value: 'Within 24 hours' },
  { label: 'Based in', value: 'Bengaluru · Remote' }
]

export default function Contact() {
  const root = useRef(null)

  useScrollReveal(root, ({ q, desktop }) => {
    if (!desktop) return
    // Magnetic pull on the primary actions
    const cleanups = q('[data-magnetic]').map((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3)
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
    return () => cleanups.forEach((fn) => fn())
  })

  return (
    <section id="contact" ref={root} className="k-section contact">
      <div className="k-wrap">
        <div className="contact__top">
          <span className="k-label">
            <span className="k-label__num">(07)</span>
            <span className="k-label__rule" />
            Contact
          </span>
          <span className="contact__avail" data-reveal>
            <span className="k-dot" /> Accepting 2 new projects for Q3 2026
          </span>
        </div>

        <h2 className="contact__title" data-split>
          Have a product worth <em>building right?</em>
        </h2>

        <div className="contact__grid">
          <p className="k-lead" data-reveal>
            Tell me about your idea, your team, and where you want to be in six months. I'll respond
            within 24 hours with a frank read on fit and next steps.
          </p>

          <div className="contact__ctas" data-reveal>
            <a href={`mailto:${EMAIL}`} className="k-btn k-btn--accent contact__cta" data-magnetic>
              <Mail size={17} /> Start the conversation <ArrowUpRight size={17} />
            </a>
            <a
              href="https://wa.me/918682821273?text=Hi%20Kishore%2C%20I%27d%20like%20to%20book%20a%2030-min%20intro%20call"
              target="_blank"
              rel="noreferrer"
              className="k-btn contact__cta"
              data-magnetic
            >
              <Calendar size={17} /> Book a 30-min intro call
            </a>
          </div>
        </div>

        <a href={`mailto:${EMAIL}`} className="contact__mail" data-reveal>
          <span className="contact__mail-text">{EMAIL}</span>
          <span className="contact__mail-arrow" aria-hidden>
            <ArrowUpRight size={36} strokeWidth={1.5} />
          </span>
        </a>

        <ul className="contact__channels" data-stagger>
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="contact__channel"
              >
                <span className="contact__channel-label">
                  <c.icon size={15} /> {c.label}
                </span>
                <span className="contact__channel-value">{c.value}</span>
                <ArrowUpRight size={18} className="contact__channel-arrow" />
              </a>
            </li>
          ))}
          {facts.map((f) => (
            <li key={f.label} className="contact__channel contact__channel--static">
              <span className="contact__channel-label">{f.label}</span>
              <span className="contact__channel-value">{f.value}</span>
            </li>
          ))}
        </ul>

        <div className="contact__foot" data-reveal>
          <a href="/KN_visiting_card.jpeg" download="Kishore-Nishaanth-visiting-card.jpeg" className="k-btn k-btn--small">
            <Download size={15} /> Download visiting card
          </a>
          <span className="contact__note">No NDAs needed for the first call · No bots, just me</span>
        </div>
      </div>
    </section>
  )
}
