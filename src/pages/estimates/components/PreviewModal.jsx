import { useEffect, useRef, useState } from 'react'
import { X, Printer, Download, MessageCircle, ZoomIn, Maximize2 } from 'lucide-react'
import ScaledDoc from './ScaledDoc.jsx'
import { Segmented } from './ui.jsx'
import { TEMPLATES } from '../lib/defaults.js'

export default function PreviewModal({ doc, totals, busy, onClose, onTemplate, onPrint, onDownload, onWhatsApp }) {
  const [zoom, setZoom] = useState('fit')
  const closeRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="est-modal" role="dialog" aria-modal="true" aria-label="Document preview">
      <div className="est-modal-bar">
        <div className="est-modal-title">
          Preview <span>{doc.number}</span>
        </div>
        <div className="est-modal-tools">
          <Segmented
            small
            label="Template"
            value={doc.template}
            onChange={onTemplate}
            options={TEMPLATES.map((t) => ({ value: t.id, label: t.label }))}
          />
          <Segmented
            small
            label="Zoom"
            value={zoom}
            onChange={setZoom}
            options={[
              { value: 'fit', label: <><Maximize2 size={13} /> Fit</> },
              { value: 1, label: <><ZoomIn size={13} /> 100%</> }
            ]}
          />
        </div>
        <div className="est-modal-actions">
          <button type="button" className="est-btn est-btn-ghost" onClick={onPrint} disabled={busy}>
            <Printer size={15} /> <span>Print</span>
          </button>
          <button type="button" className="est-btn est-btn-ghost" onClick={onDownload} disabled={busy}>
            <Download size={15} /> <span>PDF</span>
          </button>
          <button type="button" className="est-btn est-btn-wa" onClick={onWhatsApp} disabled={busy}>
            <MessageCircle size={15} /> <span>WhatsApp</span>
          </button>
          <button ref={closeRef} type="button" className="est-icon-btn" onClick={onClose} aria-label="Close preview">
            <X size={18} />
          </button>
        </div>
      </div>
      <div className="est-modal-body">
        <div className="est-paper-stage">
          <ScaledDoc doc={doc} totals={totals} zoom={zoom} />
        </div>
      </div>
    </div>
  )
}
