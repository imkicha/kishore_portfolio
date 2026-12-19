import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { WORK_ITEMS } from '../sections/workItems.js'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { onIntroDone } from '../lib/intro.js'
import { lockScroll } from '../lib/scroll.js'
import './navbar.css'

// Hash links point at the home route ("/#…") so they also work from /pricingK.
const links = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work', dropdown: true },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Process', href: '/#process' }
]

export default function Navbar() {
  const header = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [workOpen, setWorkOpen] = useState(false)

  // Condensed style once scrolled; slide away while scrolling down, return on
  // scroll up. setState bails out when the value is unchanged, so this only
  // re-renders on actual transitions.
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480)
        lastY = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: lock page scroll + close on Escape
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Entrance after the loader
  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return
      // Animate the inner bar: <header> itself has a CSS transform transition
      // (hide on scroll) that would fight a GSAP transform tween.
      const bar = header.current.querySelector('.site-nav__bar')
      gsap.set(bar, { yPercent: -150, autoAlpha: 0 })
      return onIntroDone(
        contextSafe(() =>
          gsap.to(bar, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', delay: 0.6, clearProps: 'all' })
        )
      )
    },
    { scope: header }
  )

  const close = () => setOpen(false)

  return (
    <>
      <header
        ref={header}
        className={`site-nav${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}
      >
        <div className="site-nav__bar">
          <a href="/#top" className="site-nav__brand" onClick={close} aria-label="Kishore Nishaanth — home">
            <span className="site-nav__mark">KN</span>
            <span className="site-nav__id">
              <span className="site-nav__name">Kishore Nishaanth</span>
              <span className="site-nav__role">Full Stack Developer</span>
            </span>
          </a>

          <nav className="site-nav__links" aria-label="Primary">
            {links.map((l) =>
              l.dropdown ? (
                <div key={l.href} className="site-nav__drop">
                  <a href={l.href} className="site-nav__link">
                    {l.label}
                    <ChevronDown size={13} className="site-nav__chev" />
                  </a>
                  <div className="site-nav__panel">
                    <div className="site-nav__panel-inner">
                      {WORK_ITEMS.map((w) => (
                        <a key={w.slug} href={`/#work-${w.slug}`} className="site-nav__panel-item">
                          <span>{w.n}</span>
                          {w.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a key={l.href} href={l.href} className="site-nav__link">
                  {l.label}
                </a>
              )
            )}
          </nav>

          <div className="site-nav__actions">
            <a href="/#contact" className="k-btn k-btn--accent k-btn--small site-nav__cta">
              Let's talk <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="site-nav__burger"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`m-menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
        <nav className="m-menu__nav" aria-label="Mobile">
          {links.map((l, i) => (
            <div key={l.href} className="m-menu__row" style={{ '--i': i }}>
              {l.dropdown ? (
                <>
                  <button
                    type="button"
                    className="m-menu__link"
                    onClick={() => setWorkOpen((v) => !v)}
                    aria-expanded={workOpen}
                  >
                    <span className="m-menu__num">0{i + 1}</span>
                    {l.label}
                    <ChevronDown size={22} className={`m-menu__chev${workOpen ? ' is-up' : ''}`} />
                  </button>
                  <div className={`m-menu__sub${workOpen ? ' is-open' : ''}`}>
                    <div>
                      {WORK_ITEMS.map((w) => (
                        <a key={w.slug} href={`/#work-${w.slug}`} onClick={close} className="m-menu__sub-item">
                          <span>{w.n}</span>
                          {w.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <a href={l.href} onClick={close} className="m-menu__link">
                  <span className="m-menu__num">0{i + 1}</span>
                  {l.label}
                </a>
              )}
            </div>
          ))}
        </nav>
        <div className="m-menu__foot" style={{ '--i': links.length }}>
          <a href="/#contact" onClick={close} className="k-btn k-btn--accent">
            Let's talk <ArrowUpRight size={16} />
          </a>
          <a href="mailto:kishorenishaanth.work@gmail.com" className="m-menu__mail">
            kishorenishaanth.work@gmail.com
          </a>
        </div>
      </div>
    </>
  )
}
