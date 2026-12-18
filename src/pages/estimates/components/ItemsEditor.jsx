import { useState } from 'react'
import { Plus, Trash2, ChevronUp, ChevronDown, Tag, Server } from 'lucide-react'
import { CATALOG, CATALOG_INDEX, OPTIONAL_CHARGES } from '../lib/catalog.js'
import { newItem } from '../lib/defaults.js'
import { formatINR, formatNumberIN } from '../lib/format.js'
import { isBlankItem } from '../lib/calc.js'
import { fieldId } from './ui.jsx'

/** Selecting a PricingK service adds it as an item with name, details and price. */
function ServicePicker({ onPick }) {
  const [value, setValue] = useState('')
  return (
    <div className="est-picker">
      <label htmlFor="pricingk-picker" className="est-label">
        <Tag size={13} aria-hidden /> Add a service from PricingK
      </label>
      <select
        id="pricingk-picker"
        className="est-input"
        value={value}
        onChange={(e) => {
          const opt = CATALOG_INDEX[e.target.value]
          if (opt) onPick(opt)
          setValue('')
        }}
      >
        <option value="">Select a package or add-on…</option>
        {CATALOG.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}: {o.priceLabel}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  )
}

export default function ItemsEditor({ items, lines, onChange, errorFor, onBlurField }) {
  const totalsById = Object.fromEntries(lines.map((l) => [l.id, l.total]))

  const setItem = (id, patch) => onChange(items.map((it) => (it.id === id ? { ...it, ...patch } : it)))

  // Replace a single untouched blank row instead of leaving it dangling.
  const addItem = (item, focusField = 'description') => {
    const kept = items.length === 1 && isBlankItem(items[0]) ? [] : items
    onChange([...kept, item])
    const trigger = document.activeElement
    requestAnimationFrame(() => {
      // Don't steal focus if the user already moved on to another field.
      if (document.activeElement !== trigger && document.activeElement !== document.body) return
      document.getElementById(fieldId(`items.${kept.length}.${focusField}`))?.focus()
    })
  }

  const remove = (id) => {
    const next = items.filter((it) => it.id !== id)
    onChange(next.length ? next : [newItem()])
  }

  const move = (index, dir) => {
    const next = [...items]
    const j = index + dir
    if (j < 0 || j >= next.length) return
    ;[next[index], next[j]] = [next[j], next[index]]
    onChange(next)
  }

  const pickService = (opt) =>
    addItem(
      newItem({
        description: opt.name,
        details: opt.details,
        qty: '1',
        unitPrice: String(opt.min),
        range: { label: opt.priceLabel, min: opt.min, max: opt.max, perMonth: opt.perMonth }
      })
    )

  return (
    <div className="est-items">
      <div className="est-items-tools">
        <ServicePicker onPick={pickService} />
        <div className="est-quick">
          <span className="est-label">Custom</span>
          <div className="est-chips">
            <button type="button" className="est-chip" onClick={() => addItem(newItem())}>
              <Plus size={13} /> Custom item / charge
            </button>
          </div>
        </div>
      </div>

      <div className="est-optional">
        <span className="est-label">
          <Server size={13} aria-hidden /> Optional server &amp; technical charges
          <span className="est-optional-note">Manual entry only: no amount is assumed. Add only what applies.</span>
        </span>
        <div className="est-chips">
          {OPTIONAL_CHARGES.map((t) => {
            const added = items.some((it) => it.manual && it.description === t.name)
            return (
              <button
                type="button"
                key={t.name}
                className={`est-chip ${added ? 'is-on' : ''}`}
                onClick={() => addItem(newItem({ description: t.name, details: t.details, manual: true }), 'unitPrice')}
              >
                <Plus size={13} /> {t.name}
              </button>
            )
          })}
        </div>
      </div>

      <div className="est-items-head" aria-hidden>
        <span>Description</span>
        <span>Qty</span>
        <span>Unit price (₹)</span>
        <span className="t-right">Total</span>
        <span />
      </div>

      <ol className="est-items-list">
        {items.map((it, i) => {
          const k = (f) => `items.${i}.${f}`
          const range = it.range
          return (
            <li key={it.id} className="est-item-row">
              <div className="est-item-desc">
                <label className="est-sr" htmlFor={fieldId(k('description'))}>
                  Item {i + 1} description
                </label>
                <input
                  id={fieldId(k('description'))}
                  className={`est-input ${errorFor(k('description')) ? 'is-invalid' : ''}`}
                  placeholder="e.g. Software Development"
                  value={it.description}
                  onChange={(e) => setItem(it.id, { description: e.target.value })}
                  onBlur={() => onBlurField(k('description'))}
                />
                <label className="est-sr" htmlFor={fieldId(k('details'))}>
                  Item {i + 1} details
                </label>
                <textarea
                  id={fieldId(k('details'))}
                  className="est-input est-input-sub"
                  rows={it.details.length > 60 ? 2 : 1}
                  placeholder="Details shown under the item (optional)"
                  value={it.details}
                  onChange={(e) => setItem(it.id, { details: e.target.value })}
                />
                {range && (
                  <div className="est-range">
                    PricingK: <strong>{range.label}</strong>
                    <button type="button" onClick={() => setItem(it.id, { unitPrice: String(range.min) })}>
                      Use min ₹{formatNumberIN(range.min)}
                    </button>
                    {range.max && (
                      <button type="button" onClick={() => setItem(it.id, { unitPrice: String(range.max) })}>
                        Use max ₹{formatNumberIN(range.max)}
                      </button>
                    )}
                    {range.perMonth && <em>Qty = months</em>}
                  </div>
                )}
                {it.manual && (
                  <div className="est-range is-manual">
                    Manual charge: enter the amount, or remove it if not needed.
                  </div>
                )}
                {errorFor(k('description')) && <div className="est-error">{errorFor(k('description'))}</div>}
              </div>

              <div className="est-item-qty">
                <label className="est-mobile-label" htmlFor={fieldId(k('qty'))}>
                  Qty
                </label>
                <input
                  id={fieldId(k('qty'))}
                  className={`est-input t-right ${errorFor(k('qty')) ? 'is-invalid' : ''}`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={it.qty}
                  onChange={(e) => setItem(it.id, { qty: e.target.value })}
                  onBlur={() => onBlurField(k('qty'))}
                />
                {errorFor(k('qty')) && <div className="est-error">{errorFor(k('qty'))}</div>}
              </div>

              <div className="est-item-price">
                <label className="est-mobile-label" htmlFor={fieldId(k('unitPrice'))}>
                  Unit price (₹)
                </label>
                <input
                  id={fieldId(k('unitPrice'))}
                  className={`est-input t-right ${errorFor(k('unitPrice')) ? 'is-invalid' : ''}`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  placeholder="0"
                  value={it.unitPrice}
                  onChange={(e) => setItem(it.id, { unitPrice: e.target.value })}
                  onBlur={() => onBlurField(k('unitPrice'))}
                />
                {errorFor(k('unitPrice')) && <div className="est-error">{errorFor(k('unitPrice'))}</div>}
              </div>

              <div className="est-item-total">
                <span className="est-mobile-label">Total</span>
                <span>{formatINR(totalsById[it.id] ?? 0)}</span>
              </div>

              <div className="est-item-actions">
                <button
                  type="button"
                  className="est-icon-btn is-small"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label={`Move item ${i + 1} up`}
                >
                  <ChevronUp size={15} />
                </button>
                <button
                  type="button"
                  className="est-icon-btn is-small"
                  onClick={() => move(i, 1)}
                  disabled={i === items.length - 1}
                  aria-label={`Move item ${i + 1} down`}
                >
                  <ChevronDown size={15} />
                </button>
                <button
                  type="button"
                  className="est-icon-btn is-small is-danger"
                  onClick={() => remove(it.id)}
                  aria-label={`Remove item ${i + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </li>
          )
        })}
      </ol>

      <button type="button" className="est-add-row" onClick={() => addItem(newItem())}>
        <Plus size={15} /> Add item
      </button>
    </div>
  )
}
