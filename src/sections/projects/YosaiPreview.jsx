import { m } from 'framer-motion'
import { ShoppingBag, Wallet, Store } from 'lucide-react'

export default function YosaiPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f0f15] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        <span className="ml-3 text-[10px] font-mono text-white/40">
          yosai-admin.app · dashboard
        </span>
      </div>

      {/* Sidebar + content */}
      <div className="flex h-[calc(100%-32px)]">
        <div className="hidden sm:flex w-1/4 border-r border-white/5 flex-col gap-1 p-3">
          {['Vendors', 'Orders', 'Wallet', 'Commission', 'Shipping'].map((item, i) => (
            <m.div
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] ${
                i === 0 ? 'bg-white/[0.06] text-white' : 'text-white/50'
              }`}
            >
              <span className="h-1 w-1 rounded-full bg-primary" />
              {item}
            </m.div>
          ))}
        </div>

        <div className="flex-1 p-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'GMV', value: '₹4.2M', icon: ShoppingBag, color: 'text-primary-400' },
              { label: 'Vendors', value: '128', icon: Store, color: 'text-secondary-400' },
              { label: 'Wallet', value: '₹612K', icon: Wallet, color: 'text-accent-400' }
            ].map((kpi, i) => (
              <m.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase text-white/40">
                    {kpi.label}
                  </span>
                  <kpi.icon size={10} className={kpi.color} />
                </div>
                <div className="mt-1.5 font-display text-base font-bold text-white">
                  {kpi.value}
                </div>
              </m.div>
            ))}
          </div>

          {/* Chart */}
          <div className="mt-3 rounded-lg bg-white/[0.03] border border-white/[0.05] p-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono text-white/50">Revenue · 30d</span>
              <span className="text-[10px] font-mono text-emerald-400">+38%</span>
            </div>
            <svg viewBox="0 0 200 60" className="w-full h-12">
              <defs>
                <linearGradient id="yosaiArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>
              </defs>
              <m.path
                d="M0 45 L20 38 L40 42 L60 30 L80 32 L100 22 L120 26 L140 14 L160 18 L180 10 L200 6 L200 60 L0 60 Z"
                fill="url(#yosaiArea)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
              />
              <m.path
                d="M0 45 L20 38 L40 42 L60 30 L80 32 L100 22 L120 26 L140 14 L160 18 L180 10 L200 6"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          {/* Vendor rows */}
          <div className="mt-3 flex flex-col gap-1.5">
            {[
              { name: 'Lotus Crafts', amt: '₹84K' },
              { name: 'Urban Bazaar', amt: '₹61K' },
              { name: 'Heritage Co.', amt: '₹52K' }
            ].map((v, i) => (
              <m.div
                key={v.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center justify-between rounded-md bg-white/[0.02] border border-white/[0.04] px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-gradient-to-br from-primary to-secondary" />
                  <span className="text-[10px] text-white/70">{v.name}</span>
                </div>
                <span className="font-mono text-[10px] text-white">{v.amt}</span>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
