// Pure billing calculations. All money is rounded to paise (2 decimals) at
// each step so that the numbers on screen, in print and in the PDF agree and
// add up exactly.

export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100

/** Form values are strings; anything non-numeric counts as 0. */
export const toNum = (v) => {
  const n = typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/,/g, ''))
  return Number.isFinite(n) ? n : 0
}

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

/** An item row the user hasn't filled in at all — ignored everywhere. */
export const isBlankItem = (it) =>
  !String(it.description || '').trim() && !String(it.details || '').trim() && toNum(it.unitPrice) === 0

export const PAYMENT_STATUSES = ['Pending', 'Partially Paid', 'Paid']

export function deriveStatus(grandTotal, received) {
  if (received <= 0) return 'Pending'
  if (received >= grandTotal && grandTotal > 0) return 'Paid'
  return 'Partially Paid'
}

/** Status of a single payment stage (advance or installment). */
export function stageStatus(amount, received) {
  if (received <= 0) return amount > 0 ? 'Pending' : '—'
  if (received >= amount) return 'Paid'
  return 'Partially Paid'
}

export const CONFIRMATION_STATUSES = [
  'Awaiting Advance',
  'Advance Partially Received',
  'Advance Received',
  'Project Confirmed'
]

/**
 * Automatic status never returns 'Project Confirmed' — that is only ever set
 * manually, even when the full advance has been received.
 */
export function deriveConfirmation(advance, advanceReceived) {
  if (advanceReceived <= 0) return 'Awaiting Advance'
  if (advanceReceived >= advance) return 'Advance Received'
  return 'Advance Partially Received'
}

export function calcTotals(doc) {
  const lines = doc.items
    .filter((it) => !isBlankItem(it))
    .map((it) => {
      const qty = Math.max(0, toNum(it.qty))
      const unitPrice = Math.max(0, toNum(it.unitPrice))
      return { ...it, qtyNum: qty, unitPriceNum: unitPrice, total: round2(qty * unitPrice) }
    })

  const subtotal = round2(lines.reduce((s, l) => s + l.total, 0))

  // Discount — percentage of subtotal, or a fixed amount (never above subtotal)
  const discountInput = Math.max(0, toNum(doc.discountValue))
  const discountPct = doc.discountType === 'percent' ? clamp(discountInput, 0, 100) : null
  const discount =
    doc.discountType === 'percent'
      ? round2((subtotal * discountPct) / 100)
      : round2(Math.min(discountInput, subtotal))

  const taxable = round2(subtotal - discount)

  // GST on the discounted amount; optionally shown as CGST + SGST halves
  const gstRate = doc.gstEnabled ? clamp(toNum(doc.gstRate), 0, 100) : 0
  const gst = round2((taxable * gstRate) / 100)
  const cgst = round2(gst / 2)
  const sgst = round2(gst - cgst)

  const grandTotal = round2(taxable + gst)

  // ---- Step 1: project confirmation advance (fixed ₹ or % of total) ----
  const advance =
    doc.advanceType === 'percent'
      ? round2((grandTotal * clamp(toNum(doc.advanceValue), 0, 100)) / 100)
      : round2(clamp(toNum(doc.advanceValue), 0, grandTotal))
  const advancePct = grandTotal > 0 ? round2((advance / grandTotal) * 100) : 0
  const advanceReceived = round2(Math.max(0, toNum(doc.advanceReceived)))
  const remainingAdvance = round2(Math.max(0, advance - advanceReceived))

  // ---- Step 2: installments split the amount REMAINING after the advance ----
  // (the advance is deducted exactly once, here). When the percentages total
  // exactly 100%, the final installment absorbs any paise rounding difference
  // so the installments always add up to the remaining amount.
  const remainingAfterAdvance = round2(grandTotal - advance)
  const pctSum = Math.round(doc.installments.reduce((s, it) => s + toNum(it.pct), 0) * 10000) / 10000
  const pctValid = Math.abs(pctSum - 100) < 1e-9
  let allocated = 0
  const installments = doc.installments.map((it, i, arr) => {
    const pct = clamp(toNum(it.pct), 0, 100)
    const isLast = i === arr.length - 1
    const amount =
      pctValid && isLast
        ? round2(remainingAfterAdvance - allocated)
        : round2((remainingAfterAdvance * pct) / 100)
    allocated = round2(allocated + amount)
    const received = round2(Math.max(0, toNum(it.received)))
    return {
      ...it,
      pct,
      amount,
      received,
      balance: round2(Math.max(0, amount - received)),
      status: stageStatus(amount, received)
    }
  })
  const installmentsTotal = round2(installments.reduce((s, it) => s + it.amount, 0))

  // ---- Step 3: received payments are tracked per stage, separately from
  // what is required; the project balance is total minus everything received.
  const installmentsReceived = round2(installments.reduce((s, it) => s + it.received, 0))
  const received = round2(advanceReceived + installmentsReceived)
  const balanceDue = round2(Math.max(0, grandTotal - received))

  const paymentStatus =
    doc.paymentStatus && doc.paymentStatus !== 'auto'
      ? doc.paymentStatus
      : deriveStatus(grandTotal, received)
  const confirmationStatus =
    doc.confirmationStatus && doc.confirmationStatus !== 'auto'
      ? doc.confirmationStatus
      : deriveConfirmation(advance, advanceReceived)

  // The next amount the client should pay (advance first, then installments).
  const nextDue =
    remainingAdvance > 0
      ? { label: 'Confirmation advance', amount: remainingAdvance }
      : (() => {
          const n = installments.find((it) => it.balance > 0)
          return n ? { label: n.label, amount: n.balance } : null
        })()

  return {
    lines,
    subtotal,
    discount,
    discountPct,
    taxable,
    gstEnabled: !!doc.gstEnabled && gstRate > 0,
    gstRate,
    gst,
    cgst,
    sgst,
    grandTotal,
    advance,
    advancePct,
    advanceReceived,
    remainingAdvance,
    advanceStatus: stageStatus(advance, advanceReceived),
    confirmationStatus,
    remainingAfterAdvance,
    installments,
    installmentsTotal,
    installmentsReceived,
    pctSum,
    pctValid,
    received,
    balanceDue,
    paymentStatus,
    nextDue
  }
}
