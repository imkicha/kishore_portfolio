// Short payment-terms wording generated from the calculated totals, so the
// text in the document always matches the numbers. The full breakdown is in
// the Payment Summary schedule table.
import { formatINR } from './format.js'

export function scheduleTerms(totals) {
  const n = totals.installments.length
  const plan = totals.installments.map((it) => `${it.pct}%`).join(' / ')
  const lines = []
  if (totals.advance > 0) {
    lines.push(`A confirmation advance of ${formatINR(totals.advance)} is required to confirm the project.`)
    lines.push(
      `The remaining ${formatINR(totals.remainingAfterAdvance)} is payable in ${n} installment${n > 1 ? 's' : ''} (${plan}) as per the payment schedule.`
    )
  } else {
    lines.push(`The total project cost is payable in ${n} installment${n > 1 ? 's' : ''} (${plan}) as per the payment schedule.`)
  }
  return lines
}
