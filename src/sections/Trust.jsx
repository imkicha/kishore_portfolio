import { useState } from 'react'
import { m, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useCountUp } from '../hooks/useCountUp.js'
import { Briefcase, Layers, Clock, Heart } from 'lucide-react'
import ClientLogos from '../components/ClientLogos.jsx'

const stats = [
  { value: 30, suffix: '+',  label: 'Projects shipped',     sub: 'Production-grade products', icon: Briefcase, tone: 'from-primary/30 to-transparent' },
  { value: 25, suffix: '+',  label: 'Technologies mastered', sub: 'React · Node · AWS · more',  icon: Layers,    tone: 'from-secondary/30 to-transparent' },
  { value: 5,  suffix: '+',  label: 'Years of experience',   sub: 'Full-stack & product',        icon: Clock,     tone: 'from-accent/30 to-transparent' },
  { value: 98, suffix: '%',  label: 'Client satisfaction',   sub: '5-star feedback average',     icon: Heart,     tone: 'from-primary/30 to-transparent' }
]

function StatCard({ s, inView, index }) {
  const count = useCountUp(s.value, { startWhen: inView, duration: 1600 + index * 100 })
  return (
    <m.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-3xl glass glass-hover p-5 sm:p-6 md:p-8 gradient-border"
    >
      <div className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${s.tone} blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100`} />
      <div className="relative flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <s.icon size={18} className="text-white/80" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
            0{index + 1}
          </span>
        </div>
        <div>
          <div className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            {count}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              {s.suffix}
            </span>
          </div>
          <div className="mt-3 text-sm font-medium text-white">{s.label}</div>
          <div className="mt-1 text-xs text-white/50">{s.sub}</div>
        </div>
      </div>
    </m.div>
  )
}

export default function Trust() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <section ref={ref} className="section-pad relative">
      <div className="container-x">
        <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} s={s} inView={inView} index={i} />
          ))}
        </div>

        <ClientLogos />

        {/* trust marquee */}
        <div className="mt-20 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 z-10 bg-gradient-to-r from-bg to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 z-10 bg-gradient-to-l from-bg to-transparent" />
          <div className="marquee-track gap-10 font-display text-2xl md:text-3xl font-semibold text-white/30">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ['Marketplaces', '·', 'SaaS dashboards', '·', 'Booking systems', '·', 'Internal tools', '·', 'Payments', '·', 'Realtime apps', '·'].map(
                (t, i) => <span key={`${k}-${i}`} className="whitespace-nowrap">{t}</span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
