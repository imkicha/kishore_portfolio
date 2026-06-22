import { m } from 'framer-motion'
import { Search, ClipboardList, Code, Rocket } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'

const steps = [
  {
    n: '01',
    title: 'Discovery',
    icon: Search,
    description:
      'I start by understanding your users, goals, and constraints. Outputs: a one-pager scope, success metrics, and risks.',
    bullets: ['User & business goals', 'Tech audit', 'Scope alignment'],
    accent: 'from-primary/30 to-transparent'
  },
  {
    n: '02',
    title: 'Planning',
    icon: ClipboardList,
    description:
      'Wireframes, data models and a milestone-based roadmap. You always know what ships next and why.',
    bullets: ['Information architecture', 'Tech stack & infra', 'Milestone roadmap'],
    accent: 'from-secondary/30 to-transparent'
  },
  {
    n: '03',
    title: 'Development',
    icon: Code,
    description:
      'Weekly demos in a real environment. Clean code, typed APIs, design tokens, and tests where they actually matter.',
    bullets: ['Weekly demos', 'PR-based delivery', 'Continuous QA'],
    accent: 'from-accent/30 to-transparent'
  },
  {
    n: '04',
    title: 'Deployment',
    icon: Rocket,
    description:
      'Production-grade deploys with monitoring, observability, and a runbook. Handover that doesn’t end on day one.',
    bullets: ['CI/CD pipelines', 'Monitoring & alerts', 'Post-launch support'],
    accent: 'from-primary/30 to-transparent'
  }
]

export default function Process() {
  return (
    <section id="process" className="section-pad relative">
      <div className="container-x flex flex-col gap-16">
        <SectionHeader
          eyebrow="How we work"
          title={
            <>
              A calm, focused process —
              <br />
              <span className="gradient-text">built for shipping.</span>
            </>
          }
          description="Four phases, weekly demos, zero surprises. Designed so engineering moves at the speed of product."
        />

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {steps.map((s, i) => (
            <m.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl glass glass-hover p-6 md:p-7"
            >
              <div className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${s.accent} blur-3xl opacity-50 transition-opacity duration-500 group-hover:opacity-90`} />

              <div className="relative">
                {/* Numbered icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                    <s.icon size={18} className="text-white/85" />
                    <span className="absolute -bottom-1 -right-1 inline-flex h-5 px-1.5 items-center justify-center rounded-full bg-bg border border-white/10 font-mono text-[9px] text-white/70">
                      {s.n}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-xl font-semibold text-white mb-2.5">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/55">
                  {s.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.bullets.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60"
                    >
                      <span className="h-1 w-1 rounded-full bg-secondary/80" />
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}
