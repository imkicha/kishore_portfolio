import { useLayoutEffect, useRef, useState } from 'react'
import DocumentView from './DocumentView.jsx'

export const A4_WIDTH_PX = 794 // 210mm at 96 dpi

/**
 * Shows the real A4 document scaled to fit its container (zoom = 'fit'),
 * or at a fixed zoom with scrolling.
 */
export default function ScaledDoc({ doc, totals, zoom = 'fit' }) {
  const wrapRef = useRef(null)
  const innerRef = useRef(null)
  const [box, setBox] = useState({ scale: 1, height: 0, offset: 0 })

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const inner = innerRef.current
    if (!wrap || !inner) return undefined
    const measure = () => {
      const w = wrap.clientWidth
      const scale = zoom === 'fit' ? Math.min(1, w / A4_WIDTH_PX) : zoom
      const offset = Math.max(0, (w - A4_WIDTH_PX * scale) / 2)
      setBox({ scale, height: inner.offsetHeight * scale, offset })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    ro.observe(inner)
    return () => ro.disconnect()
  }, [zoom])

  return (
    <div ref={wrapRef} className={`est-scaled ${zoom === 'fit' ? 'is-fit' : 'is-zoom'}`}>
      <div
        className="est-scaled-inner"
        style={{
          width: A4_WIDTH_PX * box.scale,
          height: box.height || undefined,
          marginLeft: box.offset
        }}
      >
        <div style={{ transform: `scale(${box.scale})`, transformOrigin: 'top left', width: A4_WIDTH_PX }}>
          <DocumentView ref={innerRef} doc={doc} totals={totals} />
        </div>
      </div>
    </div>
  )
}
