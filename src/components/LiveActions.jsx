import { useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { Globe, Copy, Check, QrCode, ArrowUpRight } from 'lucide-react'

/**
 * A compact "Live demo" action bar giving visitors several easy ways to reach
 * a deployed project:
 *   1. Open        — launches the live site in a new tab
 *   2. Copy link   — copies the URL (with "Copied!" feedback)
 *   3. QR          — reveals a scannable code to open it on a phone
 */
export default function LiveActions({ href, label }) {
  const [copied, setCopied] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — no-op */
    }
  }

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
      {/* Header row: status + domain */}
      <div className="mb-3 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
          Live demo
        </span>
        <span className="ml-auto truncate font-mono text-[11px] text-white/60">{label}</span>
      </div>

      {/* Action buttons */}
      <div className="flex items-stretch gap-2">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#f3f2ee] px-4 py-2.5 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#d4ff3a]"
        >
          <Globe size={15} />
          Open
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <button
          type="button"
          onClick={copy}
          aria-label="Copy live link"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06]"
        >
          {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
          <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowQR((v) => !v)}
          aria-label="Show QR code"
          aria-pressed={showQR}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
            showQR ? 'bg-white/10 text-white border border-white/20' : 'border border-white/[0.08] bg-white/[0.02] text-white/80 hover:bg-white/[0.06]'
          }`}
        >
          <QrCode size={15} />
          <span className="hidden sm:inline">QR</span>
        </button>
      </div>

      {/* QR panel */}
      <AnimatePresence initial={false}>
        {showQR && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="rounded-lg bg-white p-2">
                <QRCodeSVG value={href} size={76} bgColor="#ffffff" fgColor="#0A0A0A" level="M" />
              </div>
              <div className="text-xs leading-relaxed text-white/60">
                <div className="mb-0.5 font-semibold text-white/80">Open on your phone</div>
                Point your camera at the code to launch the live site instantly.
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
