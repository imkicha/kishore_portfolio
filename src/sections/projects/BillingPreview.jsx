import { m } from 'framer-motion'
import { ScanLine, Store } from 'lucide-react'

const tiles = ['Milk', 'Bread', 'Eggs', 'Rice', 'Sugar', 'Oil']
const cart = [
  ['Bread', '₹40'],
  ['Eggs ×12', '₹84'],
  ['Rice 5kg', '₹320']
]

export default function BillingPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f1a17] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">billing.pokisham.com</span>
        <Store size={12} className="text-secondary-400" />
      </div>

      <div className="grid h-[calc(100%-32px)] grid-cols-5 gap-3 p-4">
        {/* Product tiles */}
        <div className="col-span-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">
              Products
            </span>
            <ScanLine size={12} className="text-emerald-400" />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1.5">
            {tiles.map((t, i) => (
              <m.div
                key={t}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i + 0.1 }}
                className="flex items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-[9px] text-white/70"
              >
                {t}
              </m.div>
            ))}
          </div>
        </div>

        {/* Cart / bill */}
        <div className="col-span-2 flex flex-col rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5">
          <div className="font-mono text-[9px] uppercase tracking-widest text-white/40">
            Current bill
          </div>
          <div className="mt-2 flex flex-1 flex-col gap-1.5">
            {cart.map(([name, price], i) => (
              <m.div
                key={name}
                initial={{ opacity: 0, x: 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i + 0.3 }}
                className="flex items-center justify-between text-[9px]"
              >
                <span className="text-white/60">{name}</span>
                <span className="font-mono text-white/80">{price}</span>
              </m.div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2">
            <span className="text-[9px] text-white/50">Total</span>
            <span className="font-mono text-xs font-semibold text-white">₹444</span>
          </div>
          <m.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            className="mt-2 flex gap-1"
          >
            {['Cash', 'UPI', 'Card'].map((p, i) => (
              <span
                key={p}
                className={`flex-1 rounded-md py-1 text-center text-[8px] ${
                  i === 1
                    ? 'bg-gradient-to-br from-primary to-secondary text-white'
                    : 'border border-white/[0.08] text-white/50'
                }`}
              >
                {p}
              </span>
            ))}
          </m.div>
        </div>
      </div>
    </div>
  )
}
