import { useEffect, useRef, useState } from 'react'
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Coffee, Code2, Sparkles, Star, Terminal, Zap } from 'lucide-react'

const stats = [
  { label: 'Currently', value: 'Building Yosai', icon: Code2,    accent: 'text-primary-400' },
  { label: 'Based in',  value: 'Bengaluru · IN', icon: Sparkles, accent: 'text-secondary-400' },
  { label: 'Fueled by', value: 'Filter coffee',  icon: Coffee,   accent: 'text-accent-400' }
]

const orbitChips = [
  {
    pos: '-top-2 -left-6 md:-top-4 md:-left-10',
    delay: 0,
    tone: 'from-primary/25 to-primary/5 border-primary/40 text-primary-400',
    content: (
      <>
        <Terminal size={11} />
        <span className="font-mono text-[10px]">{'<dev/>'}</span>
      </>
    )
  },
  {
    pos: '-top-4 -right-4 md:-top-6 md:-right-10',
    delay: 0.4,
    tone: 'from-accent/25 to-accent/5 border-accent/40 text-accent-400',
    content: (
      <>
        <Zap size={11} className="fill-accent-400" />
        <span className="font-mono text-[10px]">5y+ shipping</span>
      </>
    )
  },
  {
    pos: 'top-1/2 -right-10 md:-right-16 -translate-y-1/2',
    delay: 0.8,
    tone: 'from-secondary/25 to-secondary/5 border-secondary/40 text-secondary-400',
    content: (
      <>
        <span className="h-1.5 w-1.5 rounded-full bg-secondary-400" />
        <span className="font-mono text-[10px]">React · Node</span>
      </>
    )
  },
  {
    pos: '-bottom-2 -left-8 md:-bottom-4 md:-left-12',
    delay: 1.2,
    tone: 'from-amber-500/25 to-amber-500/5 border-amber-500/40 text-amber-400',
    content: (
      <>
        <Star size={11} className="fill-amber-400" />
        <span className="font-mono text-[10px]">4.9 / 5.0</span>
      </>
    )
  }
]

function ConstellationBG() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      viewBox="0 0 400 400"
      fill="none"
    >
      <defs>
        <radialGradient id="dotFade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* dot grid clipped by radial fade */}
      <mask id="fadeMask">
        <rect width="400" height="400" fill="url(#dotFade)" />
      </mask>
      <g mask="url(#fadeMask)">
        {Array.from({ length: 12 }).flatMap((_, r) =>
          Array.from({ length: 12 }).map((_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={20 + c * 32}
              cy={20 + r * 32}
              r="1"
              fill="white"
              opacity="0.5"
            />
          ))
        )}
      </g>
      {/* connecting lines */}
      <g stroke="white" strokeWidth="0.4" opacity="0.18">
        <line x1="80" y1="100" x2="180" y2="60" />
        <line x1="180" y1="60" x2="260" y2="120" />
        <line x1="260" y1="120" x2="320" y2="220" />
        <line x1="120" y1="260" x2="200" y2="320" />
        <line x1="200" y1="320" x2="300" y2="280" />
      </g>
    </svg>
  )
}

function useTilt() {
  const ref = useRef(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const [interactive, setInteractive] = useState(false)

  useEffect(() => {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = matchMedia('(hover: none)').matches
    setInteractive(!reduceMotion && !isTouch)
  }, [])

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [12, -12]), {
    stiffness: 140,
    damping: 18,
    mass: 0.4
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-12, 12]), {
    stiffness: 140,
    damping: 18,
    mass: 0.4
  })

  const onMove = (e) => {
    if (!interactive) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const reset = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return {
    ref,
    onMouseMove: onMove,
    onMouseLeave: reset,
    style: interactive
      ? {
          rotateX,
          rotateY,
          transformPerspective: 1000,
          transformStyle: 'preserve-3d'
        }
      : undefined
  }
}

export default function About() {
  const tilt = useTilt()
  return (
    <section id="about" className="relative px-4 sm:px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <div className="container-x">
        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-14 items-center rounded-[32px] md:rounded-[40px] glass p-6 sm:p-8 md:p-12 lg:p-16 overflow-hidden gradient-border">
          {/* Background graphics */}
          <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-secondary/15 blur-3xl" />

          {/* Section corner sparkles */}
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute top-6 right-6 text-white/10 hidden md:block"
            size={28}
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute bottom-6 left-6 text-white/10 hidden md:block"
            size={20}
          />

          {/* Portrait column */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Portrait box card — tilts on mouse-move (desktop only) */}
            <m.div
              ref={tilt.ref}
              onMouseMove={tilt.onMouseMove}
              onMouseLeave={tilt.onMouseLeave}
              style={tilt.style}
              className="relative w-[240px] sm:w-[280px] md:w-[320px] aspect-[4/5] will-change-transform"
            >
              {/* Constellation backdrop */}
              <div className="absolute -inset-10 hidden sm:block">
                <ConstellationBG />
              </div>

              {/* Halo behind the box */}
              <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/30 blur-3xl opacity-70" />

              {/* Animated shimmer border */}
              <m.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[2px] rounded-[2rem] opacity-90"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(124,58,237,0) 0deg, rgba(124,58,237,0.6) 80deg, rgba(6,182,212,0.6) 160deg, rgba(245,158,11,0.5) 220deg, rgba(124,58,237,0) 320deg)',
                  filter: 'blur(0.5px)'
                }}
              />

              {/* Gradient frame */}
              <div className="relative h-full w-full rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-accent p-[1.5px] shadow-2xl shadow-primary/20">
                <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-bg">
                  {/* Placeholder */}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-br from-primary/30 via-bg to-secondary/20 flex items-center justify-center"
                  >
                    <span className="font-display text-5xl font-bold gradient-text opacity-60">
                      K
                    </span>
                  </div>

                  {/* Portrait */}
                  <img
                    src="/kishoreNishaanth-profile-removebg.webp"
                    alt="Kishore Nishaanth — freelance software developer"
                    loading="lazy"
                    decoding="async"
                    width="447"
                    height="558"
                    className="absolute inset-0 h-full w-full object-cover object-top z-[1]"
                    onError={(e) => { e.currentTarget.src = '/kishoreNishaanth-profile-removebg-preview.png' }}
                  />

                  {/* Soft top vignette */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-20 bg-gradient-to-b from-black/40 to-transparent" />

                  {/* Bottom meta strip */}
                  <div className="absolute inset-x-0 bottom-0 z-[2]">
                    <div className="h-24 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white/70">
                          Hi, I'm
                        </div>
                        <div className="font-display text-base font-semibold text-white leading-tight drop-shadow-md">
                          Kishore
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1 rounded-full glass px-2 py-0.5 backdrop-blur-md">
                        <Sparkles size={9} className="text-secondary-400" />
                        <span className="font-mono text-[9px] text-white/85">Bengaluru</span>
                      </div>
                    </div>
                  </div>

                  {/* Top status pill */}
                  <div className="absolute top-3 left-3 z-[3] inline-flex items-center gap-1.5 rounded-full glass px-2.5 py-1 backdrop-blur-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white">
                      Open to work
                    </span>
                  </div>
                </div>
              </div>

              {/* Orbital chips */}
              {orbitChips.map((c, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.7, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    delay: 0.2 + c.delay * 0.3,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className={`absolute z-10 ${c.pos}`}
                >
                  <m.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4 + i * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: c.delay
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border bg-gradient-to-br ${c.tone} px-2.5 py-1.5 backdrop-blur-md shadow-lg shadow-black/40`}
                  >
                    {c.content}
                  </m.div>
                </m.div>
              ))}

            </m.div>
          </m.div>

          {/* Copy column */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-7 relative"
          >
            <span className="eyebrow mb-4 flex">
              <span className="eyebrow-dot" />
              About me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight text-white">
              I build the product
              <br />
              <span className="gradient-text">most engineers won't.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-white/65">
              Five years in, I've shipped marketplaces, healthcare workflows,
              and internal SaaS for teams of 1 to 50. I care about the boring
              parts — clean data models, fast TTI, and weekly demos that build
              trust. The result: products that scale without surprises.
            </p>

            {/* Decorative code line */}
            <div className="mt-6 hidden md:flex items-center gap-2 font-mono text-[11px] text-white/35">
              <span className="text-primary-400">const</span>
              <span className="text-white/70">approach</span>
              <span>=</span>
              <span className="text-accent-400">'ship + iterate'</span>
              <span className="text-white/30">;</span>
              <span className="ml-1 inline-block w-[2px] h-3 bg-secondary animate-blink" />
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-white/[0.12] hover:bg-white/[0.05] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <s.icon size={12} className={s.accent} />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                      {s.label}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 rounded-full glass glass-hover px-5 py-2.5 text-sm font-semibold text-white"
              >
                See what I've built
              </a>
              <a
                href="#contact"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                or — say hello →
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
