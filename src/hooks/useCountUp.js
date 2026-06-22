import { useEffect, useRef, useState } from 'react'

export function useCountUp(end, { duration = 1800, startWhen = true, decimals = 0 } = {}) {
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!startWhen || started.current) return
    started.current = true
    const startTime = performance.now()
    const tick = (now) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(end * eased)
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [end, duration, startWhen])

  return decimals === 0 ? Math.round(value) : value.toFixed(decimals)
}
