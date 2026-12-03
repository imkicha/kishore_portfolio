import { m } from 'framer-motion'
import { Star, MapPin, Calendar, MessageCircle, Stethoscope } from 'lucide-react'

const reviews = [
  { name: 'Priya R.', text: 'Painless treatment, spotless clinic.' },
  { name: 'Arun K.', text: 'Best dental care in Madurai.' }
]

export default function AmuthamPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#12161f] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">amutham-dental.care</span>
        <Stethoscope size={12} className="text-secondary-400" />
      </div>

      <div className="p-4 h-[calc(100%-32px)] flex flex-col gap-2.5">
        {/* Clinic header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm font-semibold text-white leading-tight">
              Amutham Dental Care
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[10px] font-mono text-white/50">
              <MapPin size={10} className="text-accent-400" />
              Madurai, Tamil Nadu
            </div>
          </div>
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-lg bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 px-2 py-1 text-right"
          >
            <div className="flex items-center gap-0.5 text-[11px] font-semibold text-white">
              5.0 <Star size={10} className="fill-accent text-accent" />
            </div>
            <div className="text-[8px] font-mono text-white/50">322 reviews</div>
          </m.div>
        </div>

        {/* Booking card */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-2.5 flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-mono uppercase text-white/40">
              Book appointment
            </div>
            <Calendar size={12} className="text-primary-400" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-white/[0.05] border border-white/[0.06] px-2 py-1 text-[9px] text-white/70">
              Root Canal
            </span>
            <span className="rounded-md bg-white/[0.05] border border-white/[0.06] px-2 py-1 text-[9px] text-white/40">
              10:30 AM
            </span>
            <div className="ml-auto rounded-md bg-gradient-to-br from-primary to-secondary px-2.5 py-1 text-[9px] font-medium text-white">
              Book
            </div>
          </div>
        </m.div>

        {/* WhatsApp confirmation */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="rounded-xl bg-gradient-to-br from-emerald-500/12 to-emerald-500/5 border border-emerald-500/25 p-2 flex items-center gap-2"
        >
          <MessageCircle size={13} className="text-emerald-400" />
          <div className="text-[9px] font-mono text-white/60">
            Confirmation sent on WhatsApp
          </div>
        </m.div>

        {/* Live Google Reviews */}
        <div className="grid grid-cols-2 gap-1.5">
          {reviews.map((r, i) => (
            <m.div
              key={r.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 + i * 0.15 }}
              className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-1.5"
            >
              <div className="flex items-center gap-0.5 mb-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={7} className="fill-accent text-accent" />
                ))}
              </div>
              <div className="text-[8px] text-white/60 leading-snug line-clamp-2">
                {r.text}
              </div>
              <div className="mt-0.5 text-[7px] font-mono text-white/35">{r.name}</div>
            </m.div>
          ))}
        </div>
      </div>
    </div>
  )
}
