import { useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import {
  Code2,
  Server,
  Database,
  Cloud,
  Plug,
  Sparkles
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'

const categories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Code2,
    accent: 'from-primary to-secondary',
    description: 'Pixel-perfect, accessible interfaces with motion.',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 92 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion', level: 88 },
      { name: 'Redux / Zustand', level: 85 }
    ]
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    accent: 'from-secondary to-accent',
    description: 'Performant APIs, clean architecture, scalable services.',
    skills: [
      { name: 'Node.js', level: 93 },
      { name: 'Express', level: 90 },
      { name: 'NestJS', level: 80 },
      { name: 'GraphQL', level: 78 },
      { name: 'REST APIs', level: 95 },
      { name: 'WebSockets', level: 82 }
    ]
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    accent: 'from-accent to-primary',
    description: 'SQL & NoSQL design, indexing, and migrations.',
    skills: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 92 },
      { name: 'MySQL', level: 86 },
      { name: 'Redis', level: 80 },
      { name: 'Prisma', level: 88 },
      { name: 'Firebase', level: 82 }
    ]
  },
  {
    id: 'cloud',
    label: 'Cloud',
    icon: Cloud,
    accent: 'from-primary to-accent',
    description: 'Modern deploys, CI/CD, observability.',
    skills: [
      { name: 'AWS', level: 85 },
      { name: 'Vercel', level: 95 },
      { name: 'Docker', level: 84 },
      { name: 'GitHub Actions', level: 88 },
      { name: 'Cloudflare', level: 80 },
      { name: 'Linux', level: 82 }
    ]
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: Plug,
    accent: 'from-secondary to-primary',
    description: 'Payments, logistics, auth — wired to ship.',
    skills: [
      { name: 'Stripe', level: 90 },
      { name: 'Razorpay', level: 92 },
      { name: 'Shiprocket', level: 95 },
      { name: 'Twilio', level: 80 },
      { name: 'Auth0 / Clerk', level: 85 },
      { name: 'OpenAI APIs', level: 88 }
    ]
  }
]

export default function Skills() {
  const [active, setActive] = useState(categories[0].id)
  const current = categories.find((c) => c.id === active)

  return (
    <section id="skills" className="section-pad relative">
      <div className="container-x flex flex-col gap-16">
        <SectionHeader
          eyebrow="Toolbox"
          title={
            <>
              A full-stack arsenal,
              <br />
              <span className="gradient-text">battle-tested in production.</span>
            </>
          }
          description="Every product I ship is built with this stack. Click a category to explore."
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Category selector */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {categories.map((c) => {
              const isActive = c.id === active
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={`group relative w-full overflow-hidden rounded-2xl border text-left transition-all duration-500 ${
                    isActive
                      ? 'border-white/15 bg-white/[0.04]'
                      : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-4 p-4">
                    <div
                      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.accent} p-[1px]`}
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-bg">
                        <c.icon size={18} className="text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-white">
                        {c.label}
                      </div>
                      <div className="text-xs text-white/50">{c.description}</div>
                    </div>
                    <m.div
                      animate={{
                        rotate: isActive ? 90 : 0,
                        opacity: isActive ? 1 : 0.4
                      }}
                      className="text-white/60"
                    >
                      ›
                    </m.div>
                  </div>
                  {isActive && (
                    <m.div
                      layoutId="skillRail"
                      className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${c.accent}`}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Skills detail */}
          <div className="lg:col-span-8 relative rounded-3xl glass p-6 md:p-10 overflow-hidden">
            <div
              className={`pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-gradient-to-br ${current.accent} opacity-20 blur-3xl`}
            />
            <AnimatePresence mode="wait">
              <m.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex items-center gap-3 mb-8">
                  <Sparkles size={16} className="text-accent" />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                    {current.label} stack
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
                  {current.skills.map((s, i) => (
                    <m.div
                      key={s.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-white">
                          {s.name}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                          {s.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                        <m.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.level}%` }}
                          transition={{
                            delay: 0.1 + i * 0.05,
                            duration: 1,
                            ease: [0.22, 1, 0.36, 1]
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${current.accent}`}
                        />
                      </div>
                    </m.div>
                  ))}
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
