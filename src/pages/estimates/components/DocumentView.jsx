import { forwardRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { DOC_TYPES } from '../lib/defaults.js'
import { formatINR, formatDate, amountInWords } from '../lib/format.js'
import { scheduleTerms } from '../lib/schedule.js'

const lines = (text) =>
  String(text || '')
    .split('\n')
    .map((l) => l.replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean)

const confirmClass = (s) =>
  s === 'Project Confirmed'
    ? 'is-paid'
    : s === 'Advance Received'
      ? 'is-received'
      : s === 'Advance Partially Received'
        ? 'is-partial'
        : 'is-pending'

const statusClass = (s) =>
  s === 'Paid' ? 'is-paid' : s === 'Partially Paid' ? 'is-partial' : 'is-pending'

/**
 * The printable A4 document. Rendered identically for the live preview, the
 * print copy and PDF capture. Elements marked [data-keep] are never split
 * across PDF pages.
 */
const DocumentView = forwardRef(function DocumentView({ doc, totals }, ref) {
  const sig = (doc.signature?.mode !== 'none' && doc.signature) || {}
  const signer = (doc.signature?.signedBy || '').trim() || doc.business.name
  const t = DOC_TYPES[doc.type]
  const { business: b, client: c, project: p, bank } = doc
  const isInvoice = doc.type === 'invoice'
  const payTerms = [...scheduleTerms(totals), ...lines(doc.paymentTerms)]
  const terms = lines(doc.terms)
  const hasBank = bank.show && (bank.accountName || bank.bankName || bank.accountNumber || bank.ifsc || bank.upiId)
  // Invoices: the full outstanding balance. Estimates: the next amount due.
  const qrAmount = isInvoice ? totals.balanceDue : totals.nextDue?.amount || 0
  const upiLink =
    bank.upiId && bank.showQr && qrAmount > 0
      ? `upi://pay?pa=${encodeURIComponent(bank.upiId.trim())}&pn=${encodeURIComponent(
          bank.accountName || b.name
        )}&am=${qrAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(doc.number)}`
      : null

  const showTaxable = totals.discount > 0 && totals.gstEnabled

  return (
    <article ref={ref} className={`inv-doc inv-${doc.template}`} aria-label={`${t.label} ${doc.number}`}>
      {/* ---------- Header ---------- */}
      <header className="inv-head" data-keep>
        <div className="inv-brand">
          <div className="inv-logo" aria-hidden>
            <span>{(b.name || 'K').trim().charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <div className="inv-brand-name">{b.name}</div>
            {b.tagline && <div className="inv-brand-tag">{b.tagline}</div>}
            <div className="inv-brand-contact">
              {b.website && <span>{b.website}</span>}
              {b.email && <span>{b.email}</span>}
              {b.phone && <span>{b.phone}</span>}
              {b.address && <span>{b.address}</span>}
              {b.gstin && <span>GSTIN: {b.gstin.toUpperCase()}</span>}
            </div>
          </div>
        </div>
        <div className="inv-title">
          <div className="inv-title-text">{t.title}</div>
          <dl className="inv-meta">
            <div>
              <dt>{t.label} No.</dt>
              <dd>{doc.number}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(p.date)}</dd>
            </div>
            {p.validUntil && (
              <div>
                <dt>{isInvoice ? 'Due Date' : 'Valid Until'}</dt>
                <dd>{formatDate(p.validUntil)}</dd>
              </div>
            )}
          </dl>
        </div>
      </header>
      <div className="inv-accent" aria-hidden />

      {/* ---------- Client & project ---------- */}
      <section className="inv-parties" data-keep>
        <div className="inv-party">
          <div className="inv-label">{isInvoice ? 'Bill To' : 'Prepared For'}</div>
          <div className="inv-party-name">{c.name || '—'}</div>
          {c.company && <div className="inv-party-strong">{c.company}</div>}
          {c.address && <div className="inv-pre">{c.address}</div>}
          {c.phone && <div>Phone: {c.phone}</div>}
          {c.whatsapp && c.whatsapp !== c.phone && <div>WhatsApp: {c.whatsapp}</div>}
          {c.email && <div>{c.email}</div>}
          {c.gstin && <div>GSTIN: {c.gstin.toUpperCase()}</div>}
        </div>
        <div className="inv-party">
          <div className="inv-label">Project</div>
          <div className="inv-party-name">{p.name || '—'}</div>
          {p.description && <div className="inv-pre inv-muted">{p.description}</div>}
          {p.duration && (
            <div className="inv-duration">
              <span>Duration:</span> {p.duration}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Items ---------- */}
      <table className="inv-table">
        <thead>
          <tr>
            <th className="c-n">#</th>
            <th>Description</th>
            <th className="c-num">Qty</th>
            <th className="c-num">Unit Price</th>
            <th className="c-num">Amount</th>
          </tr>
        </thead>
        <tbody>
          {totals.lines.length === 0 && (
            <tr data-keep>
              <td colSpan={5} className="inv-empty">No items added yet</td>
            </tr>
          )}
          {totals.lines.map((l, i) => (
            <tr key={l.id} data-keep>
              <td className="c-n">{String(i + 1).padStart(2, '0')}</td>
              <td>
                <div className="inv-item">{l.description || '—'}</div>
                {l.details && <div className="inv-item-sub">{l.details}</div>}
              </td>
              <td className="c-num">{l.qtyNum.toLocaleString('en-IN')}</td>
              <td className="c-num">{formatINR(l.unitPriceNum)}</td>
              <td className="c-num c-strong">{formatINR(l.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---------- Totals & project confirmation advance ---------- */}
      <section className="inv-summary" data-keep>
        <div className="inv-summary-left">
          {totals.advance > 0 && (
            <div className="inv-confirm">
              <div className="inv-box-head">
                <div className="inv-label">Project Confirmation</div>
                <span className={`inv-status ${confirmClass(totals.confirmationStatus)}`}>{totals.confirmationStatus}</span>
              </div>
              <div className="inv-confirm-text">Advance required to confirm the project</div>
              <div className="inv-confirm-amt">
                {formatINR(totals.advance)}
                <span>deducted from the total of {formatINR(totals.grandTotal)}</span>
              </div>
              <dl className="inv-confirm-grid">
                <div>
                  <dt>Advance received</dt>
                  <dd>{formatINR(totals.advanceReceived)}</dd>
                </div>
                <div>
                  <dt>Remaining advance</dt>
                  <dd className={totals.remainingAdvance > 0 ? 'is-due' : ''}>{formatINR(totals.remainingAdvance)}</dd>
                </div>
              </dl>
            </div>
          )}
          <div className="inv-words">
            <div className="inv-label">Amount in words</div>
            <div>{amountInWords(totals.grandTotal)}</div>
          </div>
        </div>

        <dl className="inv-totals">
          <div>
            <dt>Subtotal</dt>
            <dd>{formatINR(totals.subtotal)}</dd>
          </div>
          {totals.discount > 0 && (
            <div className="inv-discount">
              <dt>Discount{totals.discountPct != null ? ` (${totals.discountPct}%)` : ''}</dt>
              <dd>− {formatINR(totals.discount)}</dd>
            </div>
          )}
          {showTaxable && (
            <div>
              <dt>Taxable amount</dt>
              <dd>{formatINR(totals.taxable)}</dd>
            </div>
          )}
          {totals.gstEnabled &&
            (doc.gstSplit ? (
              <>
                <div>
                  <dt>CGST ({totals.gstRate / 2}%)</dt>
                  <dd>{formatINR(totals.cgst)}</dd>
                </div>
                <div>
                  <dt>SGST ({totals.gstRate / 2}%)</dt>
                  <dd>{formatINR(totals.sgst)}</dd>
                </div>
              </>
            ) : (
              <div>
                <dt>GST ({totals.gstRate}%)</dt>
                <dd>{formatINR(totals.gst)}</dd>
              </div>
            ))}
          <div className="inv-grand">
            <dt>Grand Total</dt>
            <dd>{formatINR(totals.grandTotal)}</dd>
          </div>
        </dl>
      </section>

      {/* ---------- Payment summary & schedule ---------- */}
      <section className="inv-schedule" data-keep>
        <div className="inv-box-head">
          <div className="inv-label">Payment Summary</div>
          <span className={`inv-status ${statusClass(totals.paymentStatus)}`}>{totals.paymentStatus}</span>
        </div>
        <p className="inv-schedule-note">
          {totals.advance > 0 ? (
            <>
              Confirmation advance <strong>{formatINR(totals.advance)}</strong> is deducted once from the total project
              cost. The remaining <strong>{formatINR(totals.remainingAfterAdvance)}</strong> is payable in installments.
            </>
          ) : (
            <>
              The total project cost of <strong>{formatINR(totals.grandTotal)}</strong> is payable in installments.
            </>
          )}
        </p>
        <table className="inv-sched-table">
          <thead>
            <tr>
              <th>Payment stage</th>
              <th>Share</th>
              <th className="c-num">Amount</th>
              <th className="c-num">Received</th>
              <th className="c-num">Balance</th>
              <th className="c-st">Status</th>
            </tr>
          </thead>
          <tbody>
            {totals.advance > 0 && (
              <tr>
                <td>
                  <div className="inv-item">Confirmation Advance</div>
                  <div className="inv-item-sub">To confirm the project</div>
                </td>
                <td>{doc.advanceType === 'percent' ? `${totals.advancePct}% of total` : 'Fixed amount'}</td>
                <td className="c-num c-strong">{formatINR(totals.advance)}</td>
                <td className="c-num">{formatINR(totals.advanceReceived)}</td>
                <td className="c-num">{formatINR(totals.remainingAdvance)}</td>
                <td className="c-st">
                  <span className={`inv-status ${statusClass(totals.advanceStatus)}`}>{totals.advanceStatus}</span>
                </td>
              </tr>
            )}
            {totals.installments.map((it) => (
              <tr key={it.id}>
                <td>
                  <div className="inv-item">{it.label}</div>
                  {it.due && <div className="inv-item-sub">{it.due}</div>}
                </td>
                <td>
                  {it.pct}% {totals.advance > 0 ? 'of remaining' : 'of total'}
                </td>
                <td className="c-num c-strong">{formatINR(it.amount)}</td>
                <td className="c-num">{formatINR(it.received)}</td>
                <td className="c-num">{formatINR(it.balance)}</td>
                <td className="c-st">
                  <span className={`inv-status ${statusClass(it.status)}`}>{it.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2}>Total project cost</td>
              <td className="c-num">{formatINR(totals.grandTotal)}</td>
              <td className="c-num">{formatINR(totals.received)}</td>
              <td className="c-num">{formatINR(totals.balanceDue)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
        <div className="inv-balance-line">
          <span>Remaining project balance</span>
          <strong>{formatINR(totals.balanceDue)}</strong>
        </div>
      </section>

      {/* ---------- Terms ---------- */}
      {(payTerms.length > 0 || terms.length > 0) && (
        <section className="inv-terms">
          {payTerms.length > 0 && (
            <div data-keep>
              <div className="inv-label" data-keep>Payment Terms</div>
              <ol>
                {payTerms.map((x, i) => (
                  <li key={i} data-keep>{x}</li>
                ))}
              </ol>
            </div>
          )}
          {terms.length > 0 && (
            <div data-keep>
              <div className="inv-label" data-keep>Terms &amp; Conditions</div>
              <ol>
                {terms.map((x, i) => (
                  <li key={i} data-keep>{x}</li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* ---------- Bank / UPI + signature ---------- */}
      <section className={`inv-sign-row ${hasBank ? '' : 'no-bank'}`} data-keep>
        {hasBank && (
          <div className="inv-bank">
            <div className="inv-label">Payment Details</div>
            <div className="inv-bank-body">
              <dl>
                {bank.accountName && (
                  <div>
                    <dt>Account name</dt>
                    <dd>{bank.accountName}</dd>
                  </div>
                )}
                {bank.bankName && (
                  <div>
                    <dt>Bank</dt>
                    <dd>{bank.bankName}</dd>
                  </div>
                )}
                {bank.accountNumber && (
                  <div>
                    <dt>Account no.</dt>
                    <dd>{bank.accountNumber}</dd>
                  </div>
                )}
                {bank.ifsc && (
                  <div>
                    <dt>IFSC</dt>
                    <dd>{bank.ifsc.toUpperCase()}</dd>
                  </div>
                )}
                {bank.upiId && (
                  <div>
                    <dt>UPI ID</dt>
                    <dd>{bank.upiId}</dd>
                  </div>
                )}
              </dl>
              {upiLink && (
                <div className="inv-qr">
                  <QRCodeCanvas value={upiLink} size={84} marginSize={0} level="M" />
                  <span>Scan to pay {formatINR(qrAmount)}</span>
                </div>
              )}
            </div>
          </div>
        )}
        <div className={`inv-sign ${sig.image ? 'is-signed' : ''}`}>
          <div className="inv-sign-for">For {b.name}</div>
          <div className="inv-sign-line">
            {sig.image && <img className="inv-sign-img" src={sig.image} alt={`Signature of ${signer}`} />}
          </div>
          <div className="inv-sign-label">Authorized Signature</div>
          {sig.image && sig.showStamp && (
            <div className="inv-sign-stamp">
              Digitally signed by <strong>{signer}</strong>
              {doc.project.date ? ` on ${formatDate(doc.project.date)}` : ''}
            </div>
          )}
        </div>
      </section>

      <footer className="inv-foot" data-keep>
        {doc.thankYou && <div className="inv-thanks">{doc.thankYou}</div>}
        <div className="inv-foot-note">
          This is a computer-generated {t.label.toLowerCase()}.
          {b.website ? ` · ${b.website}` : ''}
        </div>
      </footer>
    </article>
  )
})

export default DocumentView
