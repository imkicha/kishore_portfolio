import { Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react'
import { INSTALLMENT_PRESETS, installmentsFromPreset, newInstallment } from '../lib/defaults.js'
import { formatINR } from '../lib/format.js'
import { fieldId } from './ui.jsx'

const samePlan = (a, b) =>
  a.length === b.length && a.every((it, i) => it.label === b[i].label && String(it.pct) === String(b[i].pct))

/**
 * Installments split the amount remaining after the confirmation advance.
 * Required amounts are calculated; received amounts are entered per installment.
 */
export default function InstallmentsEditor({ installments, totals, onChange, errorFor, onBlurField }) {
  const set = (id, patch) => onChange(installments.map((it) => (it.id === id ? { ...it, ...patch } : it)))
  const remove = (id) => onChange(installments.filter((it) => it.id !== id))
  const add = () => {
    const left = Math.max(0, Math.round((100 - totals.pctSum) * 100) / 100)
    onChange([...installments, newInstallment({ label: `Installment ${installments.length + 1}`, pct: left ? String(left) : '' })])
  }

  return (
    <div className="est-inst">
      <div className="est-presets">
        <span className="est-label">Installment plan presets</span>
        <div className="est-chips">
          {INSTALLMENT_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`est-chip ${samePlan(installments, p.rows) ? 'is-on' : ''}`}
              onClick={() => onChange(installmentsFromPreset(p))}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="est-inst-base">
        Installments are calculated on <strong>{formatINR(totals.remainingAfterAdvance)}</strong>
        {totals.advance > 0 ? (
          <>
            {' '}
            = total {formatINR(totals.grandTotal)} − confirmation advance {formatINR(totals.advance)}
          </>
        ) : (
          ' (no confirmation advance set)'
        )}
      </div>

      <div className="est-inst-head" aria-hidden>
        <span>Installment</span>
        <span>When due</span>
        <span>%</span>
        <span className="t-right">Amount</span>
        <span>Received (₹)</span>
        <span className="t-right">Balance</span>
        <span />
      </div>
      <ol className="est-inst-list">
        {installments.map((it, i) => {
          const k = (f) => `installments.${i}.${f}`
          const calc = totals.installments[i]
          return (
            <li key={it.id} className="est-inst-row">
              <div className="est-inst-cell c-label">
                <label className="est-mobile-label" htmlFor={fieldId(k('label'))}>
                  Installment
                </label>
                <input
                  id={fieldId(k('label'))}
                  className={`est-input ${errorFor(k('label')) ? 'is-invalid' : ''}`}
                  value={it.label}
                  onChange={(e) => set(it.id, { label: e.target.value })}
                  onBlur={() => onBlurField(k('label'))}
                />
              </div>
              <div className="est-inst-cell c-due">
                <label className="est-mobile-label" htmlFor={fieldId(k('due'))}>
                  When due
                </label>
                <input
                  id={fieldId(k('due'))}
                  className="est-input"
                  placeholder="e.g. After development milestone"
                  value={it.due}
                  onChange={(e) => set(it.id, { due: e.target.value })}
                />
              </div>
              <div className="est-inst-cell c-pct">
                <label className="est-mobile-label" htmlFor={fieldId(k('pct'))}>
                  %
                </label>
                <input
                  id={fieldId(k('pct'))}
                  className={`est-input t-right ${errorFor(k('pct')) ? 'is-invalid' : ''}`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="100"
                  step="any"
                  value={it.pct}
                  onChange={(e) => set(it.id, { pct: e.target.value })}
                  onBlur={() => onBlurField(k('pct'))}
                />
              </div>
              <div className="est-inst-cell c-amt">
                <span className="est-mobile-label">Amount</span>
                <span className="est-inst-num">{formatINR(calc?.amount)}</span>
              </div>
              <div className="est-inst-cell c-rec">
                <label className="est-mobile-label" htmlFor={fieldId(k('received'))}>
                  Received (₹)
                </label>
                <input
                  id={fieldId(k('received'))}
                  className={`est-input t-right ${errorFor(k('received')) ? 'is-invalid' : ''}`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  placeholder="0"
                  value={it.received}
                  onChange={(e) => set(it.id, { received: e.target.value })}
                  onBlur={() => onBlurField(k('received'))}
                />
              </div>
              <div className="est-inst-cell c-bal">
                <span className="est-mobile-label">Balance</span>
                <span className="est-inst-num">{formatINR(calc?.balance)}</span>
                <span className={`est-mini-status s-${(calc?.status || '').replace(' ', '-').toLowerCase()}`}>
                  {calc?.status}
                </span>
              </div>
              <div className="est-inst-cell c-act">
                <button
                  type="button"
                  className="est-icon-btn is-small is-danger"
                  onClick={() => remove(it.id)}
                  disabled={installments.length === 1}
                  aria-label={`Remove installment ${i + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
              {['label', 'pct', 'received'].map(
                (f) =>
                  errorFor(k(f)) && (
                    <div key={f} className="est-error est-inst-err">
                      {errorFor(k(f))}
                    </div>
                  )
              )}
            </li>
          )
        })}
      </ol>

      <div className="est-inst-foot">
        <button type="button" className="est-add-row est-add-inline" onClick={add}>
          <Plus size={15} /> Add installment
        </button>
        <div
          id={fieldId('installments')}
          className={`est-inst-sum ${totals.pctValid ? 'is-ok' : 'is-bad'}`}
          role="status"
        >
          {totals.pctValid ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
          Total {totals.pctSum}%{totals.pctValid ? '' : ' (must be exactly 100%)'} ·{' '}
          {formatINR(totals.installmentsTotal)} of {formatINR(totals.remainingAfterAdvance)}
        </div>
      </div>
    </div>
  )
}
