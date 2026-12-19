import { useRef } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { gsap, SplitText, useGSAP } from '../lib/gsap.js'
import { scrollToTarget } from '../lib/scroll.js'
import './footer.css'

const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' }
]

const socials = [
  { label: 'GitHub', href: 'https://github.com/imkicha' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kishore-nishaanth-845502270' },
  { label: 'Email', href: 'mailto:kishorenishaanth.work@gmail.com' },
  { label: 'WhatsApp', href: 'https://wa.me/918682821273' }
]

export default function Footer() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Giant name: letters rise into place as the page reaches its end
        const split = SplitText.create('.site-footer__giant', { type: 'chars', mask: 'chars' })
        gsap.from(split.chars, {
          yPercent: 110,
          ease: 'none',
          stagger: 0.04,
          scrollTrigger: {
            trigger: '.site-footer__giant',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6
          }
        })
        gsap.from('.site-footer__col', {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.1,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: root.current, start: 'top 85%', once: true }
        })
      })
    },
    { scope: root }
  )

  return (
    <footer ref={root} className="site-footer">
      <div className="k-wrap">
        <div className="site-footer__cols">
          <div className="site-footer__col site-footer__col--lead">
            <p className="site-footer__pitch">
              Independent developer crafting premium digital products.{' '}
              <span className="k-serif">Available for select engagements in 2026.</span>
            </p>
            <a href="/#contact" className="k-btn k-btn--accent k-btn--small">
              Start a project <ArrowUpRight size={15} />
            </a>
          </div>

          <nav className="site-footer__col" aria-label="Footer">
            <span className="site-footer__h">Navigate</span>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="k-link">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <span className="site-footer__h">Connect</span>
            <ul>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="k-link"
                    {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {s.label} <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="site-footer__giant" aria-hidden>
          Kishore Nishaanth
        </p>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Kishore Nishaanth — Crafted with care</span>
          <span>Software Engineer · India</span>
          <button type="button" className="site-footer__top" onClick={() => scrollToTarget(0)}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
