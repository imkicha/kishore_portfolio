// Form validation. Returns a flat map of field-path → message, e.g.
// { 'client.name': 'Client name is required', 'items.0.qty': '…' }.
import { toNum, isBlankItem } from './calc.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const GSTIN_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/
const IFSC_RE = /^[A-Z]{4}0[A-Z0-9]{6}$/
const UPI_RE = /^[\w.\-]{2,}@[a-zA-Z]{2,}$/

/**
 * Normalises a phone number to WhatsApp's international digits-only format.
 * 10-digit Indian numbers get the 91 country code. Returns '' if invalid.
 */
export function normalizeWhatsApp(raw) {
  let d = String(raw || '').replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  if (d.length === 10) return /^[6-9]/.test(d) ? `91${d}` : ''
  if (d.length >= 11 && d.length <= 15) return d
  return ''
}

const isNumeric = (v) => String(v ?? '').trim() !== '' && Number.isFinite(Number(String(v).replace(/,/g, '')))

export function validateDocument(doc, totals) {
  const e = {}
  const c = doc.client
  const p = doc.project

  // Client
  if (!c.name.trim()) e['client.name'] = 'Client name is required'
  if (c.phone.trim() && !normalizeWhatsApp(c.phone)) e['client.phone'] = 'Enter a valid phone number'
  if (c.whatsapp.trim() && !normalizeWhatsApp(c.whatsapp))
    e['client.whatsapp'] = 'Enter a valid WhatsApp number (10 digits or with country code)'
  if (c.email.trim() && !EMAIL_RE.test(c.email.trim())) e['client.email'] = 'Enter a valid email address'
  if (c.gstin.trim() && !GSTIN_RE.test(c.gstin.trim().toUpperCase()))
    e['client.gstin'] = 'GSTIN must be 15 characters, e.g. 33ABCDE1234F1Z5'

  // Project / document
  if (!doc.number.trim()) e.number = 'Document number is required'
  if (!p.name.trim()) e['project.name'] = 'Project name is required'
  if (!p.date) e['project.date'] = 'Document date is required'
  if (p.validUntil && p.date && p.validUntil < p.date)
    e['project.validUntil'] = 'Must be on or after the document date'

  // Items
  const filled = doc.items.filter((it) => !isBlankItem(it))
  if (filled.length === 0) e.items = 'Add at least one item'
  doc.items.forEach((it, i) => {
    if (isBlankItem(it)) return
    if (!String(it.description).trim()) e[`items.${i}.description`] = 'Description is required'
    if (!isNumeric(it.qty) || toNum(it.qty) <= 0) e[`items.${i}.qty`] = 'Qty must be greater than 0'
    if (!isNumeric(it.unitPrice) || toNum(it.unitPrice) < 0) e[`items.${i}.unitPrice`] = 'Enter a valid price'
  })

  // Discount & GST
  if (String(doc.discountValue).trim()) {
    const d = toNum(doc.discountValue)
    if (!isNumeric(doc.discountValue) || d < 0) e.discountValue = 'Enter a valid discount'
    else if (doc.discountType === 'percent' && d > 100) e.discountValue = 'Discount cannot exceed 100%'
    else if (doc.discountType === 'amount' && d > totals.subtotal) e.discountValue = 'Discount cannot exceed the subtotal'
  }
  if (doc.gstEnabled) {
    if (!isNumeric(doc.gstRate) || toNum(doc.gstRate) < 0 || toNum(doc.gstRate) > 100)
      e.gstRate = 'GST rate must be between 0 and 100'
  }
  if (doc.business.gstin.trim() && !GSTIN_RE.test(doc.business.gstin.trim().toUpperCase()))
    e['business.gstin'] = 'Invalid GSTIN format'

  // Payment — step 1: confirmation advance
  if (String(doc.advanceValue ?? '').trim()) {
    const v = toNum(doc.advanceValue)
    if (!isNumeric(doc.advanceValue) || v < 0) e.advanceValue = 'Enter a valid amount'
    else if (doc.advanceType === 'percent' && v > 100) e.advanceValue = 'Cannot exceed 100%'
    else if (doc.advanceType !== 'percent' && v > totals.grandTotal)
      e.advanceValue = 'Advance cannot exceed the total project cost'
  }
  if (String(doc.advanceReceived ?? '').trim()) {
    if (!isNumeric(doc.advanceReceived) || toNum(doc.advanceReceived) < 0) e.advanceReceived = 'Enter a valid amount'
    else if (toNum(doc.advanceReceived) > totals.advance)
      e.advanceReceived = 'Cannot exceed the required confirmation advance'
  }

  // Payment — step 2: installments on the remaining amount
  if (doc.installments.length === 0) e.installments = 'Add at least one installment'
  else if (!totals.pctValid)
    e.installments = `Installment percentages must total exactly 100% (currently ${totals.pctSum}%)`
  doc.installments.forEach((it, i) => {
    if (!String(it.label).trim()) e[`installments.${i}.label`] = 'Name is required'
    if (!isNumeric(it.pct) || toNum(it.pct) <= 0 || toNum(it.pct) > 100)
      e[`installments.${i}.pct`] = 'Enter a % between 0 and 100'
    if (String(it.received ?? '').trim()) {
      if (!isNumeric(it.received) || toNum(it.received) < 0) e[`installments.${i}.received`] = 'Enter a valid amount'
      else if (totals.installments[i] && toNum(it.received) > totals.installments[i].amount)
        e[`installments.${i}.received`] = 'Cannot exceed this installment amount'
    }
  })

  // Bank / UPI (only when shown on the document)
  if (doc.bank.show) {
    const b = doc.bank
    if (b.ifsc.trim() && !IFSC_RE.test(b.ifsc.trim().toUpperCase())) e['bank.ifsc'] = 'Invalid IFSC code'
    if (b.accountNumber.trim() && !/^\d{9,18}$/.test(b.accountNumber.replace(/\s/g, '')))
      e['bank.accountNumber'] = 'Account number should be 9–18 digits'
    if (b.upiId.trim() && !UPI_RE.test(b.upiId.trim())) e['bank.upiId'] = 'Invalid UPI ID (e.g. name@okbank)'
  }

  return e
}

/** Human-readable labels for the error summary. */
export const FIELD_LABELS = {
  'client.name': 'Client name',
  'client.phone': 'Phone number',
  'client.whatsapp': 'WhatsApp number',
  'client.email': 'Email',
  'client.gstin': 'Client GSTIN',
  number: 'Document number',
  'project.name': 'Project name',
  'project.date': 'Document date',
  'project.validUntil': 'Valid until / due date',
  items: 'Items',
  discountValue: 'Discount',
  gstRate: 'GST rate',
  'business.gstin': 'Your GSTIN',
  advanceValue: 'Confirmation advance',
  advanceReceived: 'Advance amount received',
  installments: 'Installments',
  'bank.ifsc': 'IFSC',
  'bank.accountNumber': 'Account number',
  'bank.upiId': 'UPI ID'
}

export function labelFor(key) {
  const m = key.match(/^items\.(\d+)\.(\w+)$/)
  if (m) return `Item ${Number(m[1]) + 1} ${m[2] === 'unitPrice' ? 'unit price' : m[2]}`
  const n = key.match(/^installments\.(\d+)\.(\w+)$/)
  if (n) return `Installment ${Number(n[1]) + 1} ${n[2] === 'pct' ? '%' : n[2]}`
  return FIELD_LABELS[key] || key
}
