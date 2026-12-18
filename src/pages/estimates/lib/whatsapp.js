import { DOC_TYPES } from './defaults.js'
import { formatINR, formatDate } from './format.js'
import { normalizeWhatsApp } from './validation.js'

export function buildWhatsAppMessage(doc, totals) {
  const kind = DOC_TYPES[doc.type].label
  const lower = kind.toLowerCase()
  const name = doc.client.name.trim() || 'there'
  const project = doc.project.name.trim() || 'your project'

  const lines = [
    `Hello ${name},`,
    '',
    `Please find your ${lower} for ${project}.`,
    '',
    `${kind} Number: ${doc.number}`,
    `Total Amount: ${formatINR(totals.grandTotal)}`
  ]

  if (totals.advance > 0) {
    lines.push(`Confirmation Advance: ${formatINR(totals.advance)}`)
    if (totals.advanceReceived > 0) lines.push(`Advance Received: ${formatINR(totals.advanceReceived)}`)
  }
  lines.push('', `${totals.advance > 0 ? 'Remaining ' + formatINR(totals.remainingAfterAdvance) + ' in installments' : 'Installments'}:`)
  totals.installments.forEach((it) => lines.push(`• ${it.label} (${it.pct}%): ${formatINR(it.amount)}`))
  lines.push('')
  if (totals.received > 0) lines.push(`Total Received: ${formatINR(totals.received)}`)
  lines.push(`Remaining Project Balance: ${formatINR(totals.balanceDue)}`)
  if (doc.project.validUntil)
    lines.push(`${doc.type === 'invoice' ? 'Due Date' : 'Valid Until'}: ${formatDate(doc.project.validUntil)}`)

  lines.push(
    '',
    doc.type === 'invoice'
      ? 'Kindly arrange the payment at your earliest convenience and let me know if you have any questions.'
      : `Please review the ${lower} and let me know if you have any questions.`
  )

  lines.push('', 'Thank you.', doc.business.name, doc.business.website)
  return lines.filter((l, i, a) => !(l === undefined || (l === '' && a[i - 1] === ''))).join('\n').trim()
}

export function whatsAppTarget(doc) {
  return normalizeWhatsApp(doc.client.whatsapp) || normalizeWhatsApp(doc.client.phone)
}

export function whatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
