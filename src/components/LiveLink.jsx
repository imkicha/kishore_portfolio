import { m } from 'framer-motion'
import { Globe, ArrowUpRight, Sparkles } from 'lucide-react'

/**
 * A high-attention "LIVE · domain.com" pill — designed to make a client
 * actually click through to the deployed site.
 *
 * - Floating cartoon-style "Try it live!" sticky-note callout that wiggles
 * - Sparkles drifting around the pill
 * - Pulsing emerald status dot
 * - Hover: scale, click feedback
 */
export default function LiveLink({ href, label }) {
  return (
    <div className="relative inline-flex pt-7">
      {/* Floating "Try it live!" sticky-note callout */}
      <m.div
        initial={{ opacity: 0, y: 8, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -top-1 right-2 z-30 pointer-events-none select-none"
      >
        <m.div
          animate={{ rotate: [-6, -2, -6], y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative inline-flex items-center gap-1 rounded-xl bg-accent text-bg px-2.5 py-1 font-bold text-[10px] shadow-lg shadow-accent/40 origin-bottom-right"
        >
          <m.span
            animate={{ y: [0, 2, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            className="text-sm leading-none"
          >
            👇
          </m.span>
          <span className="font-mono uppercase tracking-wider">Try it live!</span>

          {/* Sticky-note "tail" pointing down toward the pill */}
          <span
            aria-hidden
            className="absolute -bottom-1 right-3 h-2 w-2 rotate-45 bg-accent"
          />
        </m.div>
      </m.div>

      {/* Drifting sparkles */}
      <m.div
        aria-hidden
        className="pointer-events-none absolute -top-1 left-0 z-20"
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.1, 0.7], rotate: [0, 30, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sparkles size={11} className="text-accent fill-accent/60" />
      </m.div>
      <m.div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-3 z-20"
        animate={{ opacity: [0.15, 0.9, 0.15], y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      >
        <Sparkles size={9} className="text-secondary-400 fill-secondary-400/60" />
      </m.div>
      <m.div
        aria-hidden
        className="pointer-events-none absolute -bottom-2 right-12 z-20"
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.6, 1, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1.3 }}
      >
        <Sparkles size={8} className="text-primary-400 fill-primary-400/60" />
      </m.div>

      {/* The LIVE pill — clean, no background motion */}
      <m.a
        href={href}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="group relative inline-flex items-center rounded-full bg-bg/85 border border-white/15 px-4 py-2 text-xs font-mono text-white backdrop-blur-md gap-2 hover:border-white/30 transition-colors"
      >
        {/* Pulsing live dot — status indicator stays */}
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        </span>

        <Globe size={12} className="text-secondary-400" />

        <span className="uppercase tracking-[0.2em] text-[10px] font-semibold text-white">
          Live
        </span>
        <span className="text-white/40">·</span>
        <span className="font-semibold">{label}</span>

        <ArrowUpRight
          size={12}
          className="text-white/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
        />
      </m.a>
    </div>
  )
}
