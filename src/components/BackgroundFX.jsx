import { useEffect, useState } from 'react'

export default function BackgroundFX() {
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setAnimate(!mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Soft mesh gradients */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-60" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)'
        }}
      />

      {/* Slow drifting orbs (GPU-accelerated, paused if user prefers reduced motion) */}
      <div
        className={`absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[120px] ${animate ? 'animate-float-slow' : ''}`}
        style={{ willChange: 'transform' }}
      />
      <div
        className={`absolute top-1/3 -right-32 h-[520px] w-[520px] rounded-full bg-secondary/15 blur-[140px] ${animate ? 'animate-float' : ''}`}
        style={{ willChange: 'transform' }}
      />
      <div
        className={`absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-accent/10 blur-[120px] ${animate ? 'animate-float-slow' : ''}`}
        style={{ willChange: 'transform' }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  )
}
