import { m } from 'framer-motion'
import { Sparkles, Heart } from 'lucide-react'

const themes = ['#D4AF37', '#7C3AED', '#06B6D4', '#E11D48', '#0EA5E9']

export default function OccasiaPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1420] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">occasia.app · editor</span>
        <Sparkles size={12} className="text-accent-400" />
      </div>

      <div className="grid h-[calc(100%-32px)] grid-cols-5 gap-3 p-4">
        {/* Invitation canvas */}
        <div className="col-span-3">
          <m.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-xl border border-accent/25 bg-gradient-to-b from-[#241a2e] to-[#140f1a] p-4 text-center"
          >
            {/* Ornament */}
            <div className="pointer-events-none absolute inset-0 opacity-20 [background:radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.5),transparent_60%)]" />
            <div className="font-mono text-[7px] uppercase tracking-[0.35em] text-accent-400/80">
              Together with their families
            </div>
            <div
              className="mt-2 text-lg text-white"
              style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}
            >
              Aarav &amp; Meera
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-accent-400">
              <span className="h-px w-6 bg-accent/50" />
              <Heart size={9} className="fill-accent text-accent" />
              <span className="h-px w-6 bg-accent/50" />
            </div>
            <div className="mt-2 font-mono text-[8px] uppercase tracking-widest text-white/50">
              12 · 12 · 2025 · Chennai
            </div>
            <m.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-3 rounded-full border border-accent/40 px-3 py-1 text-[8px] font-semibold text-accent-300"
            >
              RSVP
            </m.div>
          </m.div>
        </div>

        {/* Editor rail */}
        <div className="col-span-2 flex flex-col gap-2.5">
          <div className="font-mono text-[9px] uppercase tracking-widest text-white/40">
            Theme
          </div>
          <div className="flex flex-wrap gap-1.5">
            {themes.map((c, i) => (
              <m.span
                key={c}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i + 0.2 }}
                className={`h-5 w-5 rounded-full border ${i === 0 ? 'border-white/70' : 'border-white/10'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          <div className="mt-1 font-mono text-[9px] uppercase tracking-widest text-white/40">
            Sections
          </div>
          <div className="flex flex-col gap-1.5">
            {['Hero', 'Story', 'Gallery', 'Schedule', 'RSVP'].map((s, i) => (
              <m.div
                key={s}
                initial={{ opacity: 0, x: 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i + 0.35 }}
                className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 text-[9px] text-white/70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                {s}
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
