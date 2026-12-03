import { m } from 'framer-motion'
import { Printer, UploadCloud, FileText, Image as ImageIcon, CreditCard, CheckCircle2 } from 'lucide-react'

const files = [
  { name: 'thesis.pdf', meta: '42 pg · B/W', Icon: FileText },
  { name: 'resume.docx', meta: '2 pg · Color', Icon: FileText },
  { name: 'photo.jpg', meta: '4×6 · Glossy', Icon: ImageIcon }
]

const steps = ['Placed', 'Paid', 'Printing', 'Ready']

export default function SmartXeroxPreview() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#17140d] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">elitexerox.net</span>
        <Printer size={12} className="text-secondary-400" />
      </div>

      <div className="grid h-[calc(100%-32px)] grid-cols-5 gap-3 p-4">
        {/* Upload + files */}
        <div className="col-span-3 flex flex-col gap-2">
          <m.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-accent/30 bg-accent/[0.04] py-2.5"
          >
            <UploadCloud size={16} className="text-accent-400" />
            <div className="text-[9px] text-white/70">Drop documents to print</div>
            <div className="flex gap-1">
              {['PDF', 'DOCX', 'JPG', 'PNG'].map((t) => (
                <span
                  key={t}
                  className="rounded border border-white/[0.08] px-1 py-px font-mono text-[7px] text-white/50"
                >
                  {t}
                </span>
              ))}
            </div>
          </m.div>

          <div className="flex flex-1 flex-col gap-1.5">
            {files.map(({ name, meta, Icon }, i) => (
              <m.div
                key={name}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex items-center gap-2 rounded-lg border border-white/[0.05] bg-white/[0.03] px-2 py-1.5"
              >
                <Icon size={11} className="text-primary-400 shrink-0" />
                <span className="truncate text-[9px] text-white/75">{name}</span>
                <span className="ml-auto whitespace-nowrap font-mono text-[8px] text-white/40">
                  {meta}
                </span>
              </m.div>
            ))}
          </div>
        </div>

        {/* Order summary + payment + tracking */}
        <div className="col-span-2 flex flex-col rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5">
          <div className="font-mono text-[9px] uppercase tracking-widest text-white/40">
            Your order
          </div>
          <div className="mt-2 flex flex-col gap-1 text-[9px]">
            <div className="flex justify-between">
              <span className="text-white/55">3 files</span>
              <span className="font-mono text-white/80">₹96</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/55">Binding</span>
              <span className="font-mono text-white/80">₹40</span>
            </div>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-white/[0.06] pt-1.5">
            <span className="text-[9px] text-white/50">Total</span>
            <span className="font-mono text-xs font-semibold text-white">₹136</span>
          </div>

          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-2 flex items-center justify-center gap-1 rounded-md bg-gradient-to-br from-primary to-secondary py-1 text-[8px] font-medium text-white"
          >
            <CreditCard size={9} /> Pay via Razorpay
          </m.div>

          {/* Status tracker */}
          <div className="mt-auto pt-2 flex flex-col gap-1">
            {steps.map((s, i) => (
              <m.div
                key={s}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 + i * 0.15 }}
                className="flex items-center gap-1.5 text-[8px]"
              >
                {i < 3 ? (
                  <CheckCircle2 size={9} className="text-emerald-400" />
                ) : (
                  <span className="h-[9px] w-[9px] rounded-full border border-white/25" />
                )}
                <span className={i < 3 ? 'text-white/70' : 'text-white/35'}>{s}</span>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
