import { m } from 'framer-motion'
import { Gift, ShoppingCart, ShieldCheck } from 'lucide-react'

const products = [
  { name: 'Custom Photo Frame', price: '₹699', tone: 'from-primary/40 to-secondary/20' },
  { name: 'Resin Keepsake Box', price: '₹1,249', tone: 'from-secondary/40 to-accent/20' },
  { name: 'Handmade Candle Set', price: '₹549',  tone: 'from-accent/40 to-primary/20' },
  { name: 'Engraved Gift Card',  price: '₹399',  tone: 'from-primary/40 to-accent/20' }
]

export default function PokishamPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#14101c] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">pokisham.com · shop</span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent-400">
          <Gift size={10} /> Handcrafted
        </span>
      </div>

      <div className="p-4 h-[calc(100%-32px)] flex flex-col gap-3">
        {/* Brand row */}
        <div className="flex items-center justify-between">
          <div>
            <div className="font-display text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Pokisham
            </div>
            <div className="text-[9px] font-mono uppercase tracking-widest text-white/40">
              Handcrafted gifts · since 2024
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] px-2.5 py-1">
            <ShoppingCart size={10} className="text-secondary-400" />
            <span className="font-mono text-[10px] text-white/80">3 items</span>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 gap-2 flex-1">
          {products.map((p, i) => (
            <m.div
              key={p.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="relative overflow-hidden rounded-lg bg-white/[0.03] border border-white/[0.05] p-2.5 flex flex-col gap-2"
            >
              <div className={`aspect-[5/3] rounded-md bg-gradient-to-br ${p.tone} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Gift size={18} className="text-white/40" />
                </div>
                <div className="absolute top-1 right-1 inline-flex items-center justify-center h-4 px-1.5 rounded-full bg-bg/70 backdrop-blur-sm border border-white/10 font-mono text-[8px] text-white/80">
                  New
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/85 leading-tight truncate pr-1">
                  {p.name}
                </span>
                <span className="font-mono text-[10px] font-semibold text-white">
                  {p.price}
                </span>
              </div>
            </m.div>
          ))}
        </div>

        {/* Checkout strip */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="rounded-xl bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/10 border border-primary/30 p-2.5 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.05] border border-white/[0.06]">
              <ShieldCheck size={12} className="text-emerald-400" />
            </div>
            <div className="leading-tight">
              <div className="text-[10px] font-medium text-white">Razorpay checkout</div>
              <div className="text-[9px] font-mono text-white/50">UPI · Cards · Netbanking</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[9px] font-mono uppercase text-white/40">Total</div>
            <div className="font-display text-sm font-bold text-white">₹2,497</div>
          </div>
        </m.div>
      </div>
    </div>
  )
}
