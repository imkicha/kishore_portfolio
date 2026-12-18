import { FileText, User, Briefcase, ListOrdered, Percent, Wallet, ScrollText, Building2, BadgeCheck, Signature } from 'lucide-react'
import { WORK_ITEMS } from '../../../sections/workItems.js'
import { DOC_TYPES, TEMPLATES, DEFAULT_TERMS } from '../lib/defaults.js'
import { formatINR } from '../lib/format.js'
import { PAYMENT_STATUSES, CONFIRMATION_STATUSES, deriveStatus, deriveConfirmation } from '../lib/calc.js'
import ItemsEditor from './ItemsEditor.jsx'
import InstallmentsEditor from './InstallmentsEditor.jsx'
import SignatureEditor from './SignatureEditor.jsx'
import { Card, Field, Input, Segmented, fieldId } from './ui.jsx'

const slug = (st) => st.toLowerCase().replace(/\s+/g, '-')
const getIn = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj)

function Row({ label, value, strong, tone }) {
  return (
    <div className={`est-sum-row ${strong ? 'is-strong' : ''} ${tone || ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

export default function Editor({ doc, totals, errorFor, touch, update, onTypeChange }) {
  const bind = (name) => ({
    value: getIn(doc, name),
    onChange: (v) => update(name, v),
    onBlur: () => touch(name),
    error: errorFor(name)
  })
  const isInvoice = doc.type === 'invoice'

  return (
    <div className="est-form">
      {/* ---------------- Document ---------------- */}
      <Card title="Document" icon={FileText}>
        <div className="est-grid">
          <div className="est-field est-span-2">
            <span className="est-label">Document type</span>
            <Segmented
              label="Document type"
              value={doc.type}
              onChange={onTypeChange}
              options={Object.entries(DOC_TYPES).map(([value, t]) => ({ value, label: t.label }))}
            />
          </div>
          <Field error={errorFor('number')} name="number" label={`${DOC_TYPES[doc.type].label} number`} required hint="Auto-generated, editable">
            <Input name="number" bind={bind} />
          </Field>
          <div className="est-field">
            <span className="est-label">Template</span>
            <Segmented
              small
              label="Template"
              value={doc.template}
              onChange={(v) => update('template', v)}
              options={TEMPLATES.map((t) => ({ value: t.id, label: t.label }))}
            />
          </div>
          <Field error={errorFor('project.date')} name="project.date" label="Document date" required>
            <Input name="project.date" type="date" bind={bind} />
          </Field>
          <Field error={errorFor('project.validUntil')} name="project.validUntil" label={isInvoice ? 'Due date' : 'Valid until'} hint="Optional">
            <Input name="project.validUntil" type="date" bind={bind} />
          </Field>
        </div>
      </Card>

      {/* ---------------- Client ---------------- */}
      <Card title="Client information" icon={User}>
        <div className="est-grid">
          <Field error={errorFor('client.name')} name="client.name" label="Client name" required>
            <Input name="client.name" bind={bind} placeholder="e.g. Ramesh Kumar" autoComplete="off" />
          </Field>
          <Field error={errorFor('client.company')} name="client.company" label="Company / business name">
            <Input name="client.company" bind={bind} placeholder="e.g. Elite Xerox" autoComplete="off" />
          </Field>
          <Field error={errorFor('client.phone')} name="client.phone" label="Phone number">
            <Input name="client.phone" type="tel" inputMode="tel" bind={bind} placeholder="98765 43210" />
          </Field>
          <Field error={errorFor('client.whatsapp')} name="client.whatsapp"
            label="WhatsApp number"
            hint={
              <button
                type="button"
                className="est-link"
                onClick={() => update('client.whatsapp', doc.client.phone)}
                disabled={!doc.client.phone}
              >
                Same as phone
              </button>
            }
          >
            <Input name="client.whatsapp" type="tel" inputMode="tel" bind={bind} placeholder="98765 43210" />
          </Field>
          <Field error={errorFor('client.email')} name="client.email" label="Email address">
            <Input name="client.email" type="email" bind={bind} placeholder="client@example.com" />
          </Field>
          <Field error={errorFor('client.gstin')} name="client.gstin" label="GST number" hint="Optional">
            <Input
              name="client.gstin"
              bind={bind}
              placeholder="33ABCDE1234F1Z5"
              maxLength={15}
              style={{ textTransform: 'uppercase' }}
            />
          </Field>
          <Field error={errorFor('client.address')} name="client.address" label="Client address" className="est-span-2">
            <Input name="client.address" as="textarea" rows={2} bind={bind} placeholder="Street, city, PIN" />
          </Field>
        </div>
      </Card>

      {/* ---------------- Project ---------------- */}
      <Card title="Project information" icon={Briefcase}>
        <div className="est-grid">
          <Field error={errorFor('project.name')} name="project.name" label="Project name" required className="est-span-2" hint="Type or pick one of your portfolio projects">
            <Input name="project.name" bind={bind} list="est-projects" placeholder="e.g. SmartXerox – Elite Xerox" autoComplete="off" />
            <datalist id="est-projects">
              {WORK_ITEMS.map((w) => (
                <option key={w.slug} value={w.name} />
              ))}
            </datalist>
          </Field>
          <Field error={errorFor('project.description')} name="project.description" label="Project description" className="est-span-2">
            <Input
              name="project.description"
              as="textarea"
              rows={3}
              bind={bind}
              placeholder="Scope of the project, key features and deliverables"
            />
          </Field>
          <Field error={errorFor('project.duration')} name="project.duration" label="Project duration" hint="Optional">
            <Input name="project.duration" bind={bind} placeholder="e.g. 4–6 weeks" />
          </Field>
        </div>
      </Card>

      {/* ---------------- Items ---------------- */}
      <Card
        title="Itemized cost breakdown"
        icon={ListOrdered}
        id={fieldId('items')}
        aside={<span className="est-card-aside">{totals.lines.length} item{totals.lines.length === 1 ? '' : 's'}</span>}
      >
        {errorFor('items') && <div className="est-error est-error-block">{errorFor('items')}</div>}
        <ItemsEditor
          items={doc.items}
          lines={totals.lines}
          onChange={(items) => update('items', items)}
          errorFor={errorFor}
          onBlurField={touch}
        />
      </Card>

      {/* ---------------- Discount & GST ---------------- */}
      <Card title="Discount & GST" icon={Percent}>
        <div className="est-grid">
          <Field error={errorFor('discountValue')} name="discountValue" label="Discount" hint="Leave empty for no discount">
            <div className="est-input-group">
              <Segmented
                small
                label="Discount type"
                value={doc.discountType}
                onChange={(v) => update('discountType', v)}
                options={[
                  { value: 'percent', label: '%' },
                  { value: 'amount', label: '₹' }
                ]}
              />
              <Input
                name="discountValue"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                bind={bind}
                placeholder={doc.discountType === 'percent' ? 'e.g. 10' : 'e.g. 2000'}
              />
            </div>
          </Field>
          <div className="est-field">
            <span className="est-label">GST</span>
            <label className="est-check">
              <input type="checkbox" checked={doc.gstEnabled} onChange={(e) => update('gstEnabled', e.target.checked)} />
              Apply GST
            </label>
            {doc.gstEnabled && (
              <label className="est-check">
                <input type="checkbox" checked={doc.gstSplit} onChange={(e) => update('gstSplit', e.target.checked)} />
                Show as CGST + SGST (intra-state)
              </label>
            )}
          </div>
          {doc.gstEnabled && (
            <Field error={errorFor('gstRate')} name="gstRate" label="GST rate (%)">
              <Input name="gstRate" type="number" inputMode="decimal" min="0" max="100" step="any" bind={bind} list="est-gst-rates" />
              <datalist id="est-gst-rates">
                {[5, 12, 18, 28].map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </Field>
          )}
        </div>

        <div className="est-summary">
          <Row label="Subtotal" value={formatINR(totals.subtotal)} />
          {totals.discount > 0 && (
            <Row
              label={`Discount${totals.discountPct != null ? ` (${totals.discountPct}%)` : ''}`}
              value={`− ${formatINR(totals.discount)}`}
              tone="is-green"
            />
          )}
          {totals.discount > 0 && totals.gstEnabled && <Row label="Taxable amount" value={formatINR(totals.taxable)} />}
          {totals.gstEnabled && <Row label={`GST (${totals.gstRate}%)`} value={formatINR(totals.gst)} />}
          <Row label="Grand total" value={formatINR(totals.grandTotal)} strong />
        </div>
      </Card>

      {/* ---------------- Step 1: project confirmation advance ---------------- */}
      <Card title="Project confirmation advance" icon={BadgeCheck}>
        <div className="est-confirm-callout">
          <span>Advance required to confirm the project</span>
          <strong>{formatINR(totals.advance)}</strong>
          <em>
            Deducted once from the total project cost {formatINR(totals.grandTotal)}. Remaining{' '}
            {formatINR(totals.remainingAfterAdvance)} is split into installments.
          </em>
        </div>

        <div className="est-grid">
          <Field
            error={errorFor('advanceValue')}
            name="advanceValue"
            label={doc.advanceType === 'percent' ? 'Confirmation advance (% of total)' : 'Confirmation advance amount (₹)'}
            hint={doc.advanceType === 'percent' ? `= ${formatINR(totals.advance)}` : `${totals.advancePct}% of the total project cost`}
          >
            <div className="est-input-group">
              <Segmented
                small
                label="Advance type"
                value={doc.advanceType}
                onChange={(v) => {
                  update('advanceType', v)
                  update('advanceValue', '')
                }}
                options={[
                  { value: 'amount', label: '₹' },
                  { value: 'percent', label: '%' }
                ]}
              />
              <Input
                name="advanceValue"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                bind={bind}
                placeholder={doc.advanceType === 'percent' ? 'e.g. 20' : 'e.g. 5000'}
              />
            </div>
          </Field>
          <Field
            error={errorFor('advanceReceived')}
            name="advanceReceived"
            label="Advance amount received (₹)"
            hint="What the client has actually paid towards the advance"
          >
            <Input name="advanceReceived" type="number" inputMode="decimal" min="0" step="any" bind={bind} placeholder="0" />
          </Field>
          <div className="est-field">
            <span className="est-label">Remaining advance amount (₹)</span>
            <output className="est-input est-output" htmlFor={fieldId('advanceReceived')}>
              {formatINR(totals.remainingAdvance)}
            </output>
          </div>
          <div className="est-field">
            <label className="est-label" htmlFor={fieldId('confirmationStatus')}>
              Project confirmation status
            </label>
            <select
              id={fieldId('confirmationStatus')}
              className="est-input"
              value={doc.confirmationStatus}
              onChange={(e) => update('confirmationStatus', e.target.value)}
            >
              <option value="auto">Automatic ({deriveConfirmation(totals.advance, totals.advanceReceived)})</option>
              {CONFIRMATION_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <div className="est-hint">“Project Confirmed” is only set when you select it.</div>
          </div>
        </div>

        <div className="est-summary est-summary-grid">
          <Row label="Advance required" value={formatINR(totals.advance)} strong />
          <Row label="Advance received" value={formatINR(totals.advanceReceived)} tone="is-green" />
          <Row label="Remaining advance" value={formatINR(totals.remainingAdvance)} tone="is-amber" />
          <Row
            label="Confirmation status"
            value={<span className={`est-pill c-${slug(totals.confirmationStatus)}`}>{totals.confirmationStatus}</span>}
          />
        </div>
      </Card>

      {/* ---------------- Step 2: installments + payment summary ---------------- */}
      <Card title="Installments & payment summary" icon={Wallet}>
        {errorFor('installments') && <div className="est-error est-error-block">{errorFor('installments')}</div>}
        <InstallmentsEditor
          installments={doc.installments}
          totals={totals}
          onChange={(list) => update('installments', list)}
          errorFor={errorFor}
          onBlurField={touch}
        />

        <div className="est-field est-status-field">
          <label className="est-label" htmlFor={fieldId('paymentStatus')}>
            Overall payment status
          </label>
          <select
            id={fieldId('paymentStatus')}
            className="est-input"
            value={doc.paymentStatus}
            onChange={(e) => update('paymentStatus', e.target.value)}
          >
            <option value="auto">Automatic ({deriveStatus(totals.grandTotal, totals.received)})</option>
            {PAYMENT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="est-summary est-summary-grid">
          <Row label="Total project cost" value={formatINR(totals.grandTotal)} strong />
          <Row label="Confirmation advance" value={`− ${formatINR(totals.advance)}`} />
          <Row label="Remaining after advance" value={formatINR(totals.remainingAfterAdvance)} />
          <Row label="Installments total" value={formatINR(totals.installmentsTotal)} />
          <Row label="Total received (advance + installments)" value={formatINR(totals.received)} tone="is-green" />
          <Row label="Remaining project balance" value={formatINR(totals.balanceDue)} strong />
          <Row
            label="Payment status"
            value={<span className={`est-pill s-${slug(totals.paymentStatus)}`}>{totals.paymentStatus}</span>}
          />
        </div>
      </Card>

      {/* ---------------- Terms ---------------- */}
      <Card title="Terms" icon={ScrollText}>
        <div className="est-grid">
          <Field
            error={errorFor('paymentTerms')}
            name="paymentTerms"
            label="Additional payment terms (optional)"
            hint="One per line. The advance and installment schedule is added to the document automatically."
            className="est-span-2"
          >
            <Input name="paymentTerms" as="textarea" rows={2} bind={bind} placeholder="e.g. Payments via bank transfer or UPI within 3 days of each milestone." />
          </Field>
          <Field error={errorFor('terms')} name="terms"
            label="Terms & conditions"
            className="est-span-2"
            hint={
              <>
                One per line ·{' '}
                <button type="button" className="est-link" onClick={() => update('terms', DEFAULT_TERMS)}>
                  Reset to PricingK notes
                </button>
              </>
            }
          >
            <Input name="terms" as="textarea" rows={4} bind={bind} />
          </Field>
          <Field error={errorFor('thankYou')} name="thankYou" label="Thank-you message" className="est-span-2">
            <Input name="thankYou" bind={bind} />
          </Field>
        </div>
      </Card>

      {/* ---------------- Digital signature ---------------- */}
      <Card title="Digital signature" icon={Signature}>
        <SignatureEditor doc={doc} update={update} />
      </Card>

      {/* ---------------- Business + bank ---------------- */}
      <Card title="Your details & bank / UPI" icon={Building2}>
        <details className="est-details">
          <summary>Business details shown in the header ({doc.business.name}, {doc.business.website})</summary>
          <div className="est-grid">
            <Field error={errorFor('business.name')} name="business.name" label="Name / business">
              <Input name="business.name" bind={bind} />
            </Field>
            <Field error={errorFor('business.tagline')} name="business.tagline" label="Tagline">
              <Input name="business.tagline" bind={bind} />
            </Field>
            <Field error={errorFor('business.website')} name="business.website" label="Website">
              <Input name="business.website" bind={bind} />
            </Field>
            <Field error={errorFor('business.email')} name="business.email" label="Email">
              <Input name="business.email" type="email" bind={bind} />
            </Field>
            <Field error={errorFor('business.phone')} name="business.phone" label="Phone">
              <Input name="business.phone" type="tel" bind={bind} />
            </Field>
            <Field error={errorFor('business.gstin')} name="business.gstin" label="Your GSTIN" hint="Optional">
              <Input name="business.gstin" bind={bind} maxLength={15} style={{ textTransform: 'uppercase' }} />
            </Field>
            <Field error={errorFor('business.address')} name="business.address" label="Address" className="est-span-2">
              <Input name="business.address" bind={bind} />
            </Field>
          </div>
        </details>

        <label className="est-check est-check-lg">
          <input type="checkbox" checked={doc.bank.show} onChange={(e) => update('bank.show', e.target.checked)} />
          Show bank / UPI payment details on the document
        </label>
        {doc.bank.show && (
          <div className="est-grid">
            <Field error={errorFor('bank.accountName')} name="bank.accountName" label="Account holder name">
              <Input name="bank.accountName" bind={bind} />
            </Field>
            <Field error={errorFor('bank.bankName')} name="bank.bankName" label="Bank name & branch">
              <Input name="bank.bankName" bind={bind} />
            </Field>
            <Field error={errorFor('bank.accountNumber')} name="bank.accountNumber" label="Account number">
              <Input name="bank.accountNumber" inputMode="numeric" bind={bind} />
            </Field>
            <Field error={errorFor('bank.ifsc')} name="bank.ifsc" label="IFSC code">
              <Input name="bank.ifsc" bind={bind} maxLength={11} style={{ textTransform: 'uppercase' }} />
            </Field>
            <Field error={errorFor('bank.upiId')} name="bank.upiId" label="UPI ID">
              <Input name="bank.upiId" bind={bind} placeholder="name@okbank" />
            </Field>
            <div className="est-field">
              <span className="est-label">UPI QR code</span>
              <label className="est-check">
                <input type="checkbox" checked={doc.bank.showQr} onChange={(e) => update('bank.showQr', e.target.checked)} />
                Print a “scan to pay” QR for the amount due
              </label>
            </div>
          </div>
        )}
        <p className="est-note">Your details and bank info carry over to new documents in this session.</p>
      </Card>
    </div>
  )
}
