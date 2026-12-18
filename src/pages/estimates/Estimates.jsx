import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  FilePlus2,
  ReceiptText,
  FileText,
  Files,
  PencilLine,
  CheckCircle2,
  Eye,
  Printer,
  Download,
  MessageCircle,
  Eraser,
  X,
  Copy,
  Trash2,
  ArrowRightLeft,
  ShieldCheck,
  Loader2,
  AlertCircle,
  Maximize2
} from 'lucide-react'
import Editor from './components/Editor.jsx'
import DocumentView from './components/DocumentView.jsx'
import ScaledDoc from './components/ScaledDoc.jsx'
import PreviewModal from './components/PreviewModal.jsx'
import ShareDialog from './components/ShareDialog.jsx'
import { fieldId } from './components/ui.jsx'
import { DOC_TYPES, newDocument, uid } from './lib/defaults.js'
import { calcTotals } from './lib/calc.js'
import { validateDocument, labelFor } from './lib/validation.js'
import { createPdf, downloadBlob } from './lib/pdf.js'
import { buildWhatsAppMessage, whatsAppTarget } from './lib/whatsapp.js'
import { formatINR, slugify, todayISO, addDaysISO } from './lib/format.js'
import './estimates.css'
import './document.css'

// NOTE: Everything on this page lives in React state only. No database, API,
// localStorage, sessionStorage, IndexedDB or cookies — a refresh clears it.

const setIn = (obj, [key, ...rest], value) =>
  rest.length === 0 ? { ...obj, [key]: value } : { ...obj, [key]: setIn(obj[key] ?? {}, rest, value) }

const formatNumber = (type, n) => `${DOC_TYPES[type].prefix}-${String(n).padStart(3, '0')}`

export default function Estimates() {
  const [docs, setDocs] = useState([])
  const [counters, setCounters] = useState({ estimate: 0, quotation: 0, invoice: 0 })
  const [activeId, setActiveId] = useState(null)
  const [touched, setTouched] = useState(() => new Set())
  const [attempted, setAttempted] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [share, setShare] = useState(null)
  const [busy, setBusy] = useState(null) // 'pdf' | 'whatsapp' | null
  const [toast, setToast] = useState(null)
  const printRef = useRef(null)
  const editorTopRef = useRef(null)

  const active = docs.find((d) => d.id === activeId) || null
  const totals = useMemo(() => (active ? calcTotals(active) : null), [active])
  const errors = useMemo(() => (active ? validateDocument(active, totals) : {}), [active, totals])
  const errorKeys = Object.keys(errors)

  // ---------- page setup: title, noindex, print scoping, unload warning ----------
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Estimates & Invoices — Kishore'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
    document.body.classList.add('est-route')
    return () => {
      document.title = prevTitle
      robots.remove()
      document.body.classList.remove('est-route')
    }
  }, [])

  useEffect(() => {
    if (docs.length === 0) return undefined
    const warn = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [docs.length])

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(null), toast.kind === 'error' ? 6000 : 3500)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    if (errorKeys.length === 0) setToast((t) => (t?.kind === 'error' ? null : t))
  }, [errorKeys.length])

  const notify = (message, kind = 'ok') => setToast({ message, kind, id: Date.now() })

  // ---------- numbering (separate sequence per type, session only) ----------
  const allocateNumber = (type, current = counters) => {
    const n = current[type] + 1
    return { number: formatNumber(type, n), counters: { ...current, [type]: n } }
  }

  // The most recently used business/bank details carry over to new documents.
  const profileFrom = () => {
    const src = active || docs[docs.length - 1]
    return src ? { business: src.business, bank: src.bank, signature: src.signature } : {}
  }

  const openDoc = (id) => {
    setActiveId(id)
    setTouched(new Set())
    setAttempted(false)
    requestAnimationFrame(() => editorTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const createDoc = (type) => {
    const { number, counters: next } = allocateNumber(type)
    const doc = newDocument({ type, number, ...profileFrom() })
    setCounters(next)
    setDocs((d) => [...d, doc])
    openDoc(doc.id)
    notify(`${DOC_TYPES[type].label} ${number} created`)
  }

  const copyDoc = (source, type = source.type) => {
    const { number, counters: next } = allocateNumber(type)
    const date = todayISO()
    const doc = {
      ...structuredClone(source),
      id: uid('doc'),
      type,
      number,
      numbers: { [type]: number },
      status: 'draft',
      createdAt: Date.now(),
      project: { ...source.project, date, validUntil: addDaysISO(date, type === 'invoice' ? 7 : 15) },
      items: source.items.map((it) => ({ ...it, id: uid('item') })),
      installments: source.installments.map((it) => ({ ...it, id: uid('inst') }))
    }
    setCounters(next)
    setDocs((d) => [...d, doc])
    openDoc(doc.id)
    notify(type !== source.type ? `Converted ${source.number} → ${number}` : `Duplicated as ${number}`)
  }

  const deleteDoc = (doc) => {
    if (!window.confirm(`Delete ${doc.number}? This cannot be undone.`)) return
    setDocs((d) => d.filter((x) => x.id !== doc.id))
    if (activeId === doc.id) setActiveId(null)
  }

  // ---------- editing ----------
  const updateActive = useCallback(
    (fn) => setDocs((ds) => ds.map((d) => (d.id === activeId ? fn(d) : d))),
    [activeId]
  )

  const update = useCallback((path, value) => updateActive((d) => setIn(d, path.split('.'), value)), [updateActive])

  const touch = useCallback((key) => setTouched((t) => (t.has(key) ? t : new Set(t).add(key))), [])

  const errorFor = (key) => ((attempted || touched.has(key)) && errors[key]) || null

  const changeType = (type) => {
    if (!active || type === active.type) return
    let number = active.numbers[type]
    if (!number) {
      const alloc = allocateNumber(type)
      number = alloc.number
      setCounters(alloc.counters)
    }
    const validDays = type === 'invoice' ? 7 : 15
    updateActive((d) => ({
      ...d,
      type,
      number,
      numbers: { ...d.numbers, [type]: number },
      project: { ...d.project, validUntil: addDaysISO(d.project.date, validDays) }
    }))
  }

  const clearForm = () => {
    if (!active) return
    if (!window.confirm(`Clear all fields of ${active.number}? Your business, bank and signature details are kept.`)) return
    const fresh = newDocument({ type: active.type, number: active.number, business: active.business, bank: active.bank, signature: active.signature })
    updateActive((d) => ({ ...fresh, id: d.id, numbers: d.numbers, template: d.template, createdAt: d.createdAt }))
    setTouched(new Set())
    setAttempted(false)
    notify('Form cleared')
  }

  const setStatus = (status) => updateActive((d) => ({ ...d, status }))

  // ---------- validation gate for output actions ----------
  const ensureValid = (extra = {}) => {
    setAttempted(true)
    const all = { ...errors, ...extra }
    const keys = Object.keys(all)
    if (keys.length === 0) return true
    setPreviewOpen(false)
    notify(`Please fix: ${keys.slice(0, 3).map(labelFor).join(', ')}${keys.length > 3 ? '…' : ''}`, 'error')
    const trigger = document.activeElement
    requestAnimationFrame(() => {
      // Skip if the user has already moved focus to another field.
      if (document.activeElement !== trigger && document.activeElement !== document.body) return
      const el = document.getElementById(fieldId(keys[0]))
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      if (el && 'focus' in el) el.focus({ preventScroll: true })
    })
    return false
  }

  const fileName = active
    ? `${active.number}${active.client.name ? '-' + slugify(active.client.name) : ''}.pdf`
    : 'document.pdf'

  const makePdf = async () =>
    createPdf(printRef.current, {
      fileName,
      title: `${DOC_TYPES[active.type].label} ${active.number} — ${active.project.name}`,
      footerLabel: `${active.number} · ${active.business.name}`
    })

  const handlePrint = () => {
    if (!ensureValid()) return
    setStatus('final')
    // Let React commit before the print dialog freezes the page.
    requestAnimationFrame(() => window.print())
  }

  const handleDownload = async () => {
    if (!ensureValid() || busy) return
    setBusy('pdf')
    try {
      const { blob, pages } = await makePdf()
      downloadBlob(blob, fileName)
      setStatus('final')
      notify(`Downloaded ${fileName} (${pages} page${pages > 1 ? 's' : ''})`)
    } catch (err) {
      console.error(err)
      notify('Could not generate the PDF. Please try again.', 'error')
    } finally {
      setBusy(null)
    }
  }

  const handleWhatsApp = async () => {
    if (!active || busy) return
    const number = whatsAppTarget(active)
    const extra = number ? {} : { 'client.whatsapp': "Add the client's WhatsApp (or phone) number to share" }
    if (!number) setTouched((t) => new Set(t).add('client.whatsapp'))
    if (!ensureValid(extra)) return
    setBusy('whatsapp')
    try {
      const { blob, file } = await makePdf()
      downloadBlob(blob, fileName)
      setStatus('final')
      setPreviewOpen(false)
      setShare({ number, file, blob, message: buildWhatsAppMessage(active, totals) })
    } catch (err) {
      console.error(err)
      notify('Could not generate the PDF. Please try again.', 'error')
    } finally {
      setBusy(null)
    }
  }

  // The WhatsApp-number error injected above should show inline too.
  const errorForWithShare = (key) =>
    errorFor(key) ||
    (key === 'client.whatsapp' && attempted && active && !whatsAppTarget(active) && touched.has('client.whatsapp')
      ? "Add the client's WhatsApp (or phone) number to share"
      : null)

  // ---------- dashboard numbers (this session only) ----------
  const stats = useMemo(() => {
    const est = docs.filter((d) => d.type !== 'invoice')
    return {
      estimates: est.length,
      invoices: docs.length - est.length,
      drafts: docs.filter((d) => d.status === 'draft').length,
      finals: docs.filter((d) => d.status === 'final').length
    }
  }, [docs])

  const docTotals = useMemo(() => Object.fromEntries(docs.map((d) => [d.id, calcTotals(d).grandTotal])), [docs])

  return (
    <main className="est-page">
      <div className="est-container">
        {/* ---------------- Header ---------------- */}
        <header className="est-header">
          <div className="est-eyebrow">
            <span className="est-eyebrow-dot" /> Billing tool
          </div>
          <h1 className="est-h1">
            Estimates <span className="est-gradient">&amp; Invoices</span>
          </h1>
          <p className="est-lead">
            Create estimates, quotations and invoices with services from your pricing page, then print, save as PDF or
            share them on WhatsApp.
          </p>
          <div className="est-privacy">
            <ShieldCheck size={14} />
            Nothing is saved or sent anywhere. Data lives in this tab only and is cleared on refresh.
          </div>
        </header>

        {/* ---------------- Dashboard ---------------- */}
        <section className="est-dash" aria-label="Dashboard">
          <div className="est-dash-actions">
            <button type="button" className="est-btn est-btn-primary est-btn-lg" onClick={() => createDoc('estimate')}>
              <FilePlus2 size={18} /> Create New Estimate
            </button>
            <button type="button" className="est-btn est-btn-ghost est-btn-lg" onClick={() => createDoc('invoice')}>
              <ReceiptText size={18} /> Create New Invoice
            </button>
          </div>
          <div className="est-stats">
            <div className="est-stat">
              <FileText size={16} className="c-violet" />
              <div className="est-stat-n">{stats.estimates}</div>
              <div className="est-stat-l">Estimates created</div>
            </div>
            <div className="est-stat">
              <ReceiptText size={16} className="c-cyan" />
              <div className="est-stat-n">{stats.invoices}</div>
              <div className="est-stat-l">Invoices created</div>
            </div>
            <div className="est-stat">
              <PencilLine size={16} className="c-amber" />
              <div className="est-stat-n">{stats.drafts}</div>
              <div className="est-stat-l">Drafts</div>
            </div>
            <div className="est-stat">
              <CheckCircle2 size={16} className="c-green" />
              <div className="est-stat-n">{stats.finals}</div>
              <div className="est-stat-l">Finalized</div>
            </div>
          </div>
          <p className="est-stat-note">Counts reflect this browser session only.</p>

          {docs.length > 0 && (
            <div className="est-docs">
              <div className="est-docs-title">
                <Files size={15} /> Session documents
              </div>
              <ul>
                {[...docs].reverse().map((d) => (
                  <li key={d.id} className={d.id === activeId ? 'is-active' : ''}>
                    <button type="button" className="est-doc-main" onClick={() => openDoc(d.id)}>
                      <span className={`est-doc-type t-${d.type}`}>{DOC_TYPES[d.type].label}</span>
                      <span className="est-doc-no">{d.number}</span>
                      <span className="est-doc-client">
                        {d.client.name || 'Untitled client'}
                        {d.project.name ? ` · ${d.project.name}` : ''}
                      </span>
                      <span className="est-doc-total">{formatINR(docTotals[d.id])}</span>
                      <span className={`est-doc-status s-${d.status}`}>{d.status === 'final' ? 'Final' : 'Draft'}</span>
                    </button>
                    <div className="est-doc-actions">
                      <button type="button" className="est-icon-btn is-small" onClick={() => copyDoc(d)} title="Duplicate" aria-label={`Duplicate ${d.number}`}>
                        <Copy size={14} />
                      </button>
                      {d.type !== 'invoice' && (
                        <button type="button" className="est-icon-btn is-small" onClick={() => copyDoc(d, 'invoice')} title="Convert to invoice" aria-label={`Convert ${d.number} to invoice`}>
                          <ArrowRightLeft size={14} />
                        </button>
                      )}
                      <button type="button" className="est-icon-btn is-small is-danger" onClick={() => deleteDoc(d)} title="Delete" aria-label={`Delete ${d.number}`}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* ---------------- Editor ---------------- */}
        <div ref={editorTopRef} className="est-anchor" />
        {active ? (
          <section className="est-workspace" aria-label={`Editing ${active.number}`}>
            <div className="est-workspace-head">
              <div>
                <div className="est-ws-kicker">
                  {DOC_TYPES[active.type].label} · {active.status === 'final' ? 'Final' : 'Draft'}
                </div>
                <h2 className="est-ws-title">{active.number}</h2>
              </div>
              <div className="est-ws-head-actions">
                {active.type !== 'invoice' && (
                  <button type="button" className="est-btn est-btn-ghost est-btn-sm" onClick={() => copyDoc(active, 'invoice')}>
                    <ArrowRightLeft size={14} /> Convert to invoice
                  </button>
                )}
                <button type="button" className="est-btn est-btn-ghost est-btn-sm" onClick={() => copyDoc(active)}>
                  <Copy size={14} /> Duplicate
                </button>
                <button type="button" className="est-icon-btn" onClick={() => setActiveId(null)} aria-label="Close editor">
                  <X size={18} />
                </button>
              </div>
            </div>

            {attempted && errorKeys.length > 0 && (
              <div className="est-alert" role="alert">
                <AlertCircle size={16} />
                <div>
                  <strong>
                    {errorKeys.length} field{errorKeys.length > 1 ? 's need' : ' needs'} attention:
                  </strong>{' '}
                  {errorKeys.map((k, i) => (
                    <button
                      key={k}
                      type="button"
                      className="est-link"
                      onClick={() => document.getElementById(fieldId(k))?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                    >
                      {labelFor(k)}
                      {i < errorKeys.length - 1 ? ',' : ''}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="est-layout">
              <Editor
                doc={active}
                totals={totals}
                errorFor={errorForWithShare}
                touch={touch}
                update={update}
                onTypeChange={changeType}
              />

              <aside className="est-live" aria-label="Live preview">
                <div className="est-live-head">
                  <span>Live preview</span>
                  <button type="button" className="est-link" onClick={() => setPreviewOpen(true)}>
                    <Maximize2 size={13} /> Expand
                  </button>
                </div>
                <div className="est-live-paper">
                  <ScaledDoc doc={active} totals={totals} />
                </div>
                <div className="est-live-total">
                  <span>Grand total</span>
                  <strong>{formatINR(totals.grandTotal)}</strong>
                </div>
              </aside>
            </div>

            {/* Sticky action bar */}
            <div className="est-actionbar">
              <div className="est-actionbar-total">
                <span>{active.number}</span>
                <strong>{formatINR(totals.grandTotal)}</strong>
              </div>
              <div className="est-actionbar-btns">
                <button type="button" className="est-btn est-btn-ghost" onClick={() => setPreviewOpen(true)}>
                  <Eye size={15} /> <span>Preview</span>
                </button>
                <button type="button" className="est-btn est-btn-ghost" onClick={handlePrint} disabled={!!busy}>
                  <Printer size={15} /> <span>Print</span>
                </button>
                <button type="button" className="est-btn est-btn-primary" onClick={handleDownload} disabled={!!busy}>
                  {busy === 'pdf' ? <Loader2 size={15} className="est-spin" /> : <Download size={15} />}
                  <span>{busy === 'pdf' ? 'Generating…' : 'Download PDF'}</span>
                </button>
                <button type="button" className="est-btn est-btn-wa" onClick={handleWhatsApp} disabled={!!busy}>
                  {busy === 'whatsapp' ? <Loader2 size={15} className="est-spin" /> : <MessageCircle size={15} />}
                  <span>WhatsApp</span>
                </button>
                <span className="est-actionbar-sep" />
                {active.status === 'draft' ? (
                  <button type="button" className="est-btn est-btn-ghost" onClick={() => setStatus('final')}>
                    <CheckCircle2 size={15} /> <span>Mark final</span>
                  </button>
                ) : (
                  <button type="button" className="est-btn est-btn-ghost" onClick={() => setStatus('draft')}>
                    <PencilLine size={15} /> <span>Back to draft</span>
                  </button>
                )}
                <button type="button" className="est-btn est-btn-ghost est-btn-danger" onClick={clearForm}>
                  <Eraser size={15} /> <span>Clear</span>
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="est-empty">
            <FileText size={28} />
            <p>
              {docs.length
                ? 'Select a document above to continue editing, or create a new one.'
                : 'Create an estimate or invoice to get started.'}
            </p>
          </div>
        )}
      </div>

      {/* Print / PDF source: a full-size copy of the document, off-screen on
          screen and the only thing visible when printing. */}
      {active &&
        createPortal(
          <div className="est-print-root" aria-hidden="true">
            <DocumentView ref={printRef} doc={active} totals={totals} />
          </div>,
          document.body
        )}
      {/* @page only applies while this page is mounted */}
      <style>{'@page { size: A4 portrait; margin: 12mm 12mm 14mm; }'}</style>

      {previewOpen && active && (
        <PreviewModal
          doc={active}
          totals={totals}
          busy={!!busy}
          onClose={() => setPreviewOpen(false)}
          onTemplate={(v) => update('template', v)}
          onPrint={handlePrint}
          onDownload={handleDownload}
          onWhatsApp={handleWhatsApp}
        />
      )}

      {share && (
        <ShareDialog share={share} onClose={() => setShare(null)} onDownloadAgain={() => downloadBlob(share.blob, share.file.name)} />
      )}

      {toast && (
        <div key={toast.id} className={`est-toast ${toast.kind === 'error' ? 'is-error' : ''}`} role="status" aria-live="polite">
          {toast.kind === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          {toast.message}
        </div>
      )}
    </main>
  )
}
