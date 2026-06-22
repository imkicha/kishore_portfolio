import { m } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <m.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
    >
      <div className="relative flex flex-col items-center gap-8">
        {/* Glowing orb behind logo */}
        <m.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0 -z-10 m-auto h-40 w-40 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent blur-3xl opacity-40"
        />

        {/* Logo mark */}
        <m.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <svg width="72" height="72" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="loaderG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <m.path
              d="M18 14 v36 M18 32 l18 -18 M18 32 l18 18"
              stroke="url(#loaderG)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </m.div>

        {/* Tagline */}
        <m.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary mr-2 align-middle animate-pulse" />
          Crafting experience
        </m.div>

        {/* Progress bar */}
        <div className="w-48 h-[2px] rounded-full bg-white/5 overflow-hidden">
          <m.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
          />
        </div>
      </div>
    </m.div>
  )
}
