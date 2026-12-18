import { useEffect, useRef, useState } from 'react'
import { Eraser, Upload, Trash2 } from 'lucide-react'
import { INK, trimCanvas, typedSignature, processUpload } from '../lib/signature.js'
import { Field, Segmented } from './ui.jsx'

const MODES = [
  { value: 'none', label: 'No signature' },
  { value: 'draw', label: 'Draw' },
  { value: 'type', label: 'Type' },
  { value: 'upload', label: 'Upload' }
]

/** Freehand signature pad (mouse, pen or touch). */
function SignaturePad({ initial, onChange }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const [empty, setEmpty] = useState(!initial)

  useEffect(() => {
    const canvas = canvasRef.current
    const ratio = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = Math.round(rect.width * ratio)
    canvas.height = Math.round(rect.height * ratio)
    const ctx = canvas.getContext('2d')
    ctx.scale(ratio, ratio)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = INK
    if (initial) {
      const img = new Image()
      img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height)
      img.src = initial
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const point = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, p: e.pressure > 0 ? e.pressure : 0.5 }
  }

  const down = (e) => {
    e.preventDefault()
    canvasRef.current.setPointerCapture(e.pointerId)
    drawing.current = true
    last.current = point(e)
    const ctx = canvasRef.current.getContext('2d')
    ctx.beginPath()
    ctx.fillStyle = INK
    ctx.arc(last.current.x, last.current.y, 1.2, 0, Math.PI * 2)
    ctx.fill()
  }

  const move = (e) => {
    if (!drawing.current) return
    const p = point(e)
    const ctx = canvasRef.current.getContext('2d')
    ctx.lineWidth = 1.6 + p.p * 1.6
    ctx.beginPath()
    ctx.moveTo(last.current.x, last.current.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    last.current = p
  }

  const up = () => {
    if (!drawing.current) return
    drawing.current = false
    const canvas = canvasRef.current
    const image = trimCanvas(canvas, 6)
    setEmpty(!image)
    onChange({ image, drawn: image ? canvas.toDataURL('image/png') : '' })
  }

  const clear = () => {
    const canvas = canvasRef.current
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    setEmpty(true)
    onChange({ image: '', drawn: '' })
  }

  return (
    <div className="est-sigpad">
      <canvas
        ref={canvasRef}
        className="est-sigpad-canvas"
        aria-label="Signature drawing pad"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      />
      {empty && <span className="est-sigpad-hint">Sign here with your mouse, finger or stylus</span>}
      <button type="button" className="est-btn est-btn-ghost est-btn-sm est-sigpad-clear" onClick={clear}>
        <Eraser size={14} /> Clear
      </button>
    </div>
  )
}

export default function SignatureEditor({ doc, update }) {
  const sig = doc.signature
  const [uploadError, setUploadError] = useState('')
  const fileRef = useRef(null)

  const set = (patch) => update('signature', { ...sig, ...patch })

  const changeMode = (mode) => {
    setUploadError('')
    if (mode === 'type') set({ mode, image: typedSignature(sig.typed || doc.business.name), typed: sig.typed || doc.business.name })
    else if (mode === 'draw') set({ mode, image: sig.drawn ? sig.image : '' })
    else set({ mode, image: '' })
  }

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const image = await processUpload(file)
      setUploadError('')
      set({ mode: 'upload', image })
    } catch (err) {
      setUploadError(err.message)
    }
  }

  return (
    <>
      <Segmented label="Signature type" value={sig.mode} options={MODES} onChange={changeMode} />

      {sig.mode === 'draw' && (
        <SignaturePad initial={sig.drawn} onChange={(p) => set(p)} />
      )}

      {sig.mode === 'type' && (
        <div className="est-grid est-sig-grid">
          <Field name="signature.typed" label="Type your name">
            <input
              id="f-signature-typed"
              className="est-input"
              value={sig.typed}
              maxLength={40}
              onChange={(e) => set({ typed: e.target.value, image: typedSignature(e.target.value) })}
            />
          </Field>
        </div>
      )}

      {sig.mode === 'upload' && (
        <div className="est-sig-upload">
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={onFile} hidden />
          <button type="button" className="est-btn est-btn-ghost est-btn-sm" onClick={() => fileRef.current?.click()}>
            <Upload size={14} /> {sig.image ? 'Replace image' : 'Choose signature image'}
          </button>
          <span className="est-hint">PNG, JPG or WebP up to 3 MB. A photo of your signature on white paper works; the background is removed automatically.</span>
          {uploadError && <div className="est-error" role="alert">{uploadError}</div>}
        </div>
      )}

      {sig.mode !== 'none' && sig.mode !== 'draw' && sig.image && (
        <div className="est-sig-preview">
          <img src={sig.image} alt="Signature preview" />
          {sig.mode === 'upload' && (
            <button type="button" className="est-icon-btn is-small is-danger" onClick={() => set({ image: '' })} aria-label="Remove signature image">
              <Trash2 size={14} />
            </button>
          )}
        </div>
      )}

      {sig.mode !== 'none' && (
        <div className="est-grid est-sig-grid">
          <Field name="signature.signedBy" label="Signed by" hint={`Defaults to ${doc.business.name || 'your name'}`}>
            <input
              id="f-signature-signedBy"
              className="est-input"
              value={sig.signedBy}
              placeholder={doc.business.name}
              maxLength={60}
              onChange={(e) => set({ signedBy: e.target.value })}
            />
          </Field>
          <div className="est-field">
            <span className="est-label">Signature stamp</span>
            <label className="est-check">
              <input type="checkbox" checked={sig.showStamp} onChange={(e) => set({ showStamp: e.target.checked })} />
              Show “Digitally signed by … on (document date)”
            </label>
          </div>
        </div>
      )}

      <p className="est-note">
        The signature is printed on both estimates and invoices, carries over to new documents in this session, and is never uploaded or saved.
      </p>
    </>
  )
}
