import { useEffect, useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react'
import { WORK_ITEMS } from '../sections/workItems.js'

// Hash links point at the home route ("/#…") so they also work from /pricing.
const links = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work', dropdown: true },
  { label: 'Skills', href: '/#skills' },
  { label: 'Process', href: '/#process' }
]

const navLink =
  'rounded-full px-4 py-1.5 text-sm text-white/70 transition-colors hover:bg-white/[0.05] hover:text-white'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [workOpen, setWorkOpen] = useState(false)   // mobile "Work" sub-list

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <m.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="container-x px-6 md:px-10 lg:px-16">
          <div
            className={`flex items-center justify-between rounded-full transition-all duration-500 ${
              scrolled ? 'glass px-4 py-2 backdrop-blur-2xl' : 'px-2 py-2'
            }`}
          >
            <a href="/#top" className="flex items-center gap-2.5 pl-2">
              <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <span className="font-display text-sm font-bold text-white">K</span>
                <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-accent ring-2 ring-bg" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-white">Kishore</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                  Software Engineer
                </div>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-1 rounded-full glass px-1.5 py-1.5">
              {links.map((l) =>
                l.dropdown ? (
                  // "Work" — hover reveals a quick-access list of projects.
                  <div key={l.href} className="relative group">
                    <a href={l.href} className={`${navLink} inline-flex items-center gap-1`}>
                      {l.label}
                      <ChevronDown
                        size={13}
                        className="opacity-60 transition-transform group-hover:rotate-180"
                      />
                    </a>
                    <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100">
                      <div className="rounded-2xl border border-white/10 bg-[#0c0c14]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-2xl">
                        {WORK_ITEMS.map((w) => (
                          <a
                            key={w.slug}
                            href={`/#work-${w.slug}`}
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
                          >
                            <span className="font-mono text-[10px] text-white/40">{w.n}</span>
                            <span className="truncate">{w.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a key={l.href} href={l.href} className={navLink}>
                    {l.label}
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="/#contact"
                className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-bg transition-all hover:scale-[1.03] hover:shadow-glow"
              >
                Let's talk
                <ArrowUpRight size={14} />
              </a>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full glass"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden"
          >
            <div className="glass rounded-2xl p-4">
              <div className="flex flex-col">
                {links.map((l) =>
                  l.dropdown ? (
                    <div key={l.href}>
                      <button
                        onClick={() => setWorkOpen((v) => !v)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {l.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${workOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {workOpen && (
                          <m.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pl-3"
                          >
                            {WORK_ITEMS.map((w) => (
                              <a
                                key={w.slug}
                                onClick={() => setOpen(false)}
                                href={`/#work-${w.slug}`}
                                className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                              >
                                <span className="font-mono text-[10px] text-white/40">{w.n}</span>
                                <span className="truncate">{w.name}</span>
                              </a>
                            ))}
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      key={l.href}
                      onClick={() => setOpen(false)}
                      href={l.href}
                      className="rounded-xl px-4 py-3 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {l.label}
                    </a>
                  )
                )}
                <a
                  onClick={() => setOpen(false)}
                  href="/#contact"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-bg"
                >
                  Let's talk <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
