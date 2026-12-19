import { m } from 'framer-motion'
import { MessageCircle, ShieldCheck, Check } from 'lucide-react'

// Illustrative mock of Poki's web chat demo: tenants on the left, one
// tenant's config-driven bot conversation on the right.
const tenants = [
  { name: 'Occasia', sub: 'Invitations', active: false },
  { name: 'Smart Xerox', sub: 'Printing', active: true },
  { name: 'Property', sub: 'Template', active: false }
]

const chat = [
  { from: 'user', text: 'Hi! Price for 40 pages, B/W?' },
  { from: 'bot', text: 'B/W single-side · 40 pages — instant quote ready ✅' },
  { from: 'user', text: 'Great, colour cover too' },
  { from: 'bot', text: 'Added. Want to place the order?' }
]

export default function PokiPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f1a14] to-[#0a0a0a] border border-white/[0.06]">
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">poki · web chat demo</span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
          <ShieldCheck size={10} /> isolated
        </span>
      </div>

      <div className="grid h-[calc(100%-32px)] grid-cols-5 gap-3 p-4">
        <div className="col-span-2 flex flex-col gap-1.5">
          <div className="font-mono text-[9px] uppercase tracking-widest text-white/40">Businesses</div>
          {tenants.map((t, i) => (
            <m.div
              key={t.name}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${
                t.active ? 'border-emerald-400/40 bg-emerald-400/10' : 'border-white/[0.06] bg-white/[0.03]'
              }`}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-500/80 text-[9px] font-bold text-black">
                {t.name[0]}
              </span>
              <div className="leading-tight">
                <div className="text-[10px] font-medium text-white">{t.name}</div>
                <div className="font-mono text-[8px] text-white/40">{t.sub}</div>
              </div>
            </m.div>
          ))}
          <div className="mt-auto rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
            <div className="font-mono text-[8px] uppercase tracking-widest text-white/40">Own number</div>
            <div className="mt-0.5 text-[10px] text-white/80">Embedded Signup</div>
          </div>
        </div>

        <div className="col-span-3 flex flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-[#0b1410]">
          <div className="flex items-center gap-2 border-b border-white/5 px-2.5 py-1.5">
            <MessageCircle size={11} className="text-emerald-400" />
            <span className="text-[10px] font-medium text-white">Smart Xerox bot</span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-1.5 p-2.5">
            {chat.map((c, i) => (
              <m.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.18 }}
                className={`max-w-[85%] rounded-lg px-2 py-1 text-[9px] leading-snug ${
                  c.from === 'user'
                    ? 'self-end bg-emerald-600/80 text-white'
                    : 'self-start bg-white/[0.07] text-white/85'
                }`}
              >
                {c.text}
                {c.from === 'user' && <Check size={8} className="ml-1 inline text-white/70" />}
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
