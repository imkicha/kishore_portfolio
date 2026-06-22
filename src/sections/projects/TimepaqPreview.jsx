import { m } from 'framer-motion'
import { Building2, Clock, UserCheck, CheckCircle2 } from 'lucide-react'

export default function TimepaqPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d141c] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">timepaq.app · dashboard</span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-secondary-400">
          <Building2 size={10} /> multi-tenant
        </span>
      </div>

      <div className="p-4 h-[calc(100%-32px)] flex flex-col gap-3">
        {/* Tenant switcher row */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-lg bg-white/[0.04] border border-white/[0.06] px-2.5 py-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-gradient-to-br from-primary to-secondary font-bold text-[9px] text-white">
              A
            </span>
            <div className="leading-tight">
              <div className="text-[10px] font-medium text-white">Acme Corp</div>
              <div className="text-[8px] font-mono text-white/40">Tenant · 58 employees</div>
            </div>
            <span className="text-white/40 text-[10px]">▾</span>
          </div>
          <div className="text-right">
            <div className="text-[9px] font-mono uppercase text-white/40">Today</div>
            <div className="text-[10px] text-white">Mon, 22 Jun</div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Present', value: '42', total: '/58', icon: UserCheck, tone: 'text-secondary-400', bar: 'from-secondary to-primary', pct: 72 },
            { label: 'On leave', value: '6',  total: '',   icon: Clock,     tone: 'text-accent-400',   bar: 'from-accent to-primary',   pct: 10 },
            { label: 'Avg hrs', value: '8.2', total: 'h',  icon: Clock,     tone: 'text-primary-400',  bar: 'from-primary to-secondary', pct: 82 }
          ].map((s, i) => (
            <m.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-2.5"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-mono uppercase text-white/40">
                  {s.label}
                </span>
                <s.icon size={10} className={s.tone} />
              </div>
              <div className="font-display text-base font-bold text-white leading-none">
                {s.value}
                <span className="text-[9px] font-mono text-white/40 ml-0.5">{s.total}</span>
              </div>
              <div className="mt-2 h-0.5 w-full rounded-full bg-white/5 overflow-hidden">
                <m.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.08 }}
                  className={`h-full bg-gradient-to-r ${s.bar}`}
                />
              </div>
            </m.div>
          ))}
        </div>

        {/* Live check-ins */}
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-2.5 flex-1 overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono uppercase text-white/40">
              Live check-ins
            </span>
            <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-400">
              <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" /> realtime
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            {[
              { name: 'Ananya R.', team: 'Engineering', status: 'in',  time: 'just now' },
              { name: 'Rahul M.',  team: 'Sales',       status: 'in',  time: '4m ago'   },
              { name: 'Sneha K.',  team: 'Ops',         status: 'out', time: '12m ago'  }
            ].map((row, i) => (
              <m.div
                key={row.name}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center justify-between rounded-md bg-white/[0.02] px-2 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      row.status === 'in' ? 'bg-emerald-400' : 'bg-white/30'
                    }`}
                  />
                  <span className="text-[10px] text-white/85">{row.name}</span>
                  <span className="text-[9px] font-mono text-white/40">· {row.team}</span>
                </div>
                <span className="font-mono text-[9px] text-white/40">{row.time}</span>
              </m.div>
            ))}
          </div>
        </div>

        {/* Leave approval strip */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.85 }}
          className="rounded-xl bg-gradient-to-r from-accent/15 via-primary/10 to-secondary/10 border border-accent/30 px-2.5 py-2 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 size={14} className="text-accent-400" />
            <div className="leading-tight">
              <div className="text-[10px] font-medium text-white">Leave request approved</div>
              <div className="text-[9px] font-mono text-white/50">A. Roy · 2 days · sick</div>
            </div>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400">
            done
          </span>
        </m.div>
      </div>
    </div>
  )
}
