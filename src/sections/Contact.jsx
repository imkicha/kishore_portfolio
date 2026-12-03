import { m } from 'framer-motion'
import { Mail, ArrowUpRight, Calendar, Sparkles, Download } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative">
      <div className="container-x">
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] glass p-7 sm:p-10 md:p-16 lg:p-24 gradient-border"
        >
          {/* Mesh background */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 left-1/3 h-[420px] w-[420px] rounded-full bg-primary/30 blur-[120px]" />
            <div className="absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-secondary/25 blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[260px] w-[260px] rounded-full bg-accent/15 blur-[100px]" />
          </div>

          <div className="relative flex flex-col items-center text-center">
            <m.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                Accepting 2 new projects for Q3 2026
              </span>
            </m.div>

            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tight text-white max-w-3xl">
              Have a product worth
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_auto] animate-gradient">
                building right?
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base md:text-lg text-white/60">
              Tell me about your idea, your team, and where you want to be in
              six months. I'll respond within 24 hours with a frank read on fit
              and next steps.
            </p>

            <div className="mt-12 flex w-full max-w-md flex-col sm:flex-row sm:w-auto sm:max-w-none items-stretch sm:items-center gap-3">
              <a
                href="mailto:kishorenishaanth.work@gmail.com"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-bg transition-all hover:scale-[1.03] hover:shadow-glow"
              >
                <Mail size={16} />
                Start the conversation
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="https://wa.me/918682821273?text=Hi%20Kishore%2C%20I%27d%20like%20to%20book%20a%2030-min%20intro%20call"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full glass glass-hover px-7 py-3.5 text-sm font-semibold text-white"
              >
                <Calendar size={16} />
                Book a 30-min intro call
              </a>
            </div>

            {/* contact channels */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl">
              {[
                { label: 'Email',    value: 'kishorenishaanth.work@gmail.com', tone: 'text-primary-400' },
                { label: 'Response', value: 'Within 24 hours',      tone: 'text-secondary-400' },
                { label: 'Based in', value: 'Bengaluru · Remote',   tone: 'text-accent-400' }
              ].map((c) => (
                <div
                  key={c.label}
                  className="min-w-0 rounded-2xl glass p-4 text-left"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    {c.label}
                  </div>
                  <div className={`mt-1.5 text-sm font-semibold leading-snug break-words ${c.tone}`}>
                    {c.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Visiting card */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-14 flex w-full flex-col items-center"
            >
              {/* Animated download button */}
              <m.a
                href="/KN_visiting_card.jpeg"
                download="Kishore-Nishaanth-visiting-card.jpeg"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full glass glass-hover px-6 py-3 text-sm font-semibold text-white"
              >
                {/* sweeping shine on hover */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <m.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-secondary-400 group-hover:text-secondary-300"
                >
                  <Download size={16} />
                </m.span>
                Download visiting card
              </m.a>
            </m.div>

            <div className="mt-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/40">
              <Sparkles size={12} className="text-accent" />
              No NDAs needed for the first call · No bots, just me
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}
