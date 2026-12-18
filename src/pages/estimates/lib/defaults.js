// Defaults for a new document. Branding/contact details mirror the portfolio
// (Navbar, Footer, Contact section); payment terms and conditions come from
// the PricingK page data. Everything is editable per document.
import { paymentTerms, notes } from '../../../data/pricing.js'
import { todayISO, addDaysISO } from './format.js'

let idSeq = 0
export const uid = (p = 'id') => `${p}-${Date.now().toString(36)}-${(idSeq++).toString(36)}`

export const DOC_TYPES = {
  estimate: { label: 'Estimate', title: 'ESTIMATE', prefix: 'EST' },
  quotation: { label: 'Quotation', title: 'QUOTATION', prefix: 'QTN' },
  invoice: { label: 'Invoice', title: 'INVOICE', prefix: 'INV' }
}

export const TEMPLATES = [
  { id: 'modern', label: 'Modern Professional' },
  { id: 'minimal', label: 'Minimal Business' }
]

export const DEFAULT_BUSINESS = {
  name: 'Kishore',
  tagline: 'Freelance Software Developer',
  website: 'kishore.pokisham.com',
  email: 'kishorenishaanth.work@gmail.com',
  phone: '+91 86828 21273',
  address: 'Bengaluru, India',
  gstin: ''
}

// Digital signature, kept in memory only. `image` is a PNG data URL that is
// printed above the signature line; `drawn` keeps the raw pad for redrawing.
export const DEFAULT_SIGNATURE = {
  mode: 'none', // 'none' | 'draw' | 'type' | 'upload'
  image: '',
  drawn: '',
  typed: '',
  signedBy: '',
  showStamp: true
}

export const DEFAULT_BANK = {
  show: false,
  accountName: '',
  bankName: '',
  accountNumber: '',
  ifsc: '',
  upiId: '',
  showQr: true
}

// Installment plans applied to the amount remaining after the confirmation
// advance. The 40 / 30 / 30 plan and its milestones come from PricingK.
const plan = (rows) => rows.map(([label, pct, due]) => ({ label, pct: String(pct), due }))
export const INSTALLMENT_PRESETS = [
  {
    id: 'pricingk',
    label: `${paymentTerms.map((t) => parseInt(t.pct, 10)).join(' / ')} (PricingK)`,
    rows: plan([
      ['First Installment', parseInt(paymentTerms[0].pct, 10), 'Before starting development'],
      ['Second Installment', parseInt(paymentTerms[1].pct, 10), paymentTerms[1].label],
      ['Final Installment', parseInt(paymentTerms[2].pct, 10), paymentTerms[2].label]
    ])
  },
  {
    id: 'half',
    label: '50 / 50',
    rows: plan([
      ['First Installment', 50, 'Before starting development'],
      ['Final Installment', 50, 'After project completion']
    ])
  },
  {
    id: 'full',
    label: 'Single payment',
    rows: plan([['Full Payment', 100, 'Before starting development']])
  }
]

export const newInstallment = (overrides = {}) => ({
  id: uid('inst'),
  label: '',
  pct: '',
  due: '',
  received: '',
  ...overrides
})

export const installmentsFromPreset = (preset) => preset.rows.map((r) => newInstallment(r))

export const DEFAULT_TERMS = notes.join('\n')


export const newItem = (overrides = {}) => ({
  id: uid('item'),
  description: '',
  details: '',
  qty: '1',
  unitPrice: '',
  range: null, // { label, min, max } when picked from PricingK
  ...overrides
})

export function newDocument({ type, number, business, bank, signature }) {
  const date = todayISO()
  return {
    id: uid('doc'),
    type,
    number,
    numbers: { [type]: number }, // remembers the number per type if the type is switched
    status: 'draft',
    template: 'modern',
    createdAt: Date.now(),
    client: { name: '', company: '', phone: '', whatsapp: '', email: '', address: '', gstin: '' },
    project: {
      name: '',
      description: '',
      date,
      validUntil: addDaysISO(date, type === 'invoice' ? 7 : 15),
      duration: ''
    },
    items: [newItem()],
    discountType: 'percent',
    discountValue: '',
    gstEnabled: false,
    gstRate: '18',
    gstSplit: true,
    // Step 1 — project confirmation advance (required vs received tracked separately)
    advanceType: 'amount', // 'amount' (fixed ₹) | 'percent' (of total project cost)
    advanceValue: '',
    advanceReceived: '',
    confirmationStatus: 'auto', // 'Project Confirmed' is only ever set manually
    // Step 2 — installments on the amount remaining after the advance
    installments: installmentsFromPreset(INSTALLMENT_PRESETS[0]),
    paymentStatus: 'auto',
    paymentTerms: '', // extra payment terms; the schedule itself is generated
    terms: DEFAULT_TERMS,
    thankYou: 'Thank you for your business! It’s a pleasure working with you.',
    business: { ...DEFAULT_BUSINESS, ...business },
    bank: { ...DEFAULT_BANK, ...bank },
    signature: { ...DEFAULT_SIGNATURE, ...signature }
  }
}
