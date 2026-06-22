import { m } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter.js'

const floatingBadges = [
  { label: 'React',      top: '8%',  left: '4%',  delay: 0,   tone: 'cyan' },
  { label: 'Node.js',    top: '18%', right: '6%', delay: 0.3, tone: 'violet' },
  { label: 'TypeScript', top: '62%', left: '2%',  delay: 0.6, tone: 'cyan' },
  { label: 'PostgreSQL', bottom: '12%', right: '4%', delay: 0.9, tone: 'amber' },
  { label: 'AWS',        top: '40%', left: '0%',  delay: 1.2, tone: 'amber' },
  { label: 'Next.js',    bottom: '24%', left: '6%', delay: 1.5, tone: 'violet' },
  { label: 'MongoDB',    top: '36%', right: '2%', delay: 1.8, tone: 'cyan' },
  { label: 'Tailwind',   bottom: '38%', right: '10%', delay: 2.1, tone: 'violet' }
]

const toneToClasses = {
  cyan:   'from-secondary/20 to-secondary/5 border-secondary/30 text-secondary-400',
  violet: 'from-primary/20 to-primary/5 border-primary/30 text-primary-400',
  amber:  'from-accent/20 to-accent/5 border-accent/30 text-accent-400'
}

export default function Hero() {
  const typed = useTypewriter(
    ['Full Stack Developer', 'React Engineer', 'Product Builder', 'API Architect'],
    { typeSpeed: 75, deleteSpeed: 35, pause: 1600 }
  )

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20">
      {/* Floating tech badges */}
      <div className="absolute inset-0 hidden md:block">
        {floatingBadges.map((b, i) => (
          <m.div
            key={b.label}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1 + b.delay * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ top: b.top, bottom: b.bottom, left: b.left, right: b.right }}
            className="absolute"
          >
            <m.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
              className={`inline-flex items-center gap-2 rounded-full border bg-gradient-to-br ${toneToClasses[b.tone]} px-4 py-1.5 text-xs font-mono backdrop-blur-md`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
              {b.label}
            </m.div>
          </m.div>
        ))}
      </div>

      <div className="container-x px-6 md:px-10 lg:px-16 relative">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
              Available for new projects · 2026
            </span>
          </m.div>

          {/* Headline */}
          <m.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white"
          >
            Building{' '}
            <span className="relative inline-block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_auto] animate-gradient">
                premium
              </span>
              <m.span
                aria-hidden
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-2 left-0 h-[3px] rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </span>
            <br />
            digital products that scale.
          </m.h1>

          {/* Typing line */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-2 font-mono text-sm sm:text-base text-white/60"
          >
            <Sparkles size={14} className="text-accent" />
            <span>I'm Kishore, a&nbsp;</span>
            <span className="text-white font-semibold">{typed}</span>
            <span className="inline-block w-[2px] h-5 bg-secondary animate-blink" />
          </m.div>

          {/* Description */}
          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-white/60"
          >
            I help founders and teams design, ship and scale production-grade
            web products — from multi-vendor marketplaces to internal SaaS
            dashboards. Apple-grade craft, startup speed.
          </m.p>

          {/* CTAs */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <a href="#work" className="btn-primary">
              View case studies
              <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Start a project
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </a>
          </m.div>
        </div>

        {/* Scroll indicator */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
            Scroll
          </span>
          <m.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1"
          >
            <span className="h-2 w-[2px] rounded-full bg-white/60" />
          </m.div>
        </m.div>
      </div>
    </section>
  )
}
