// Builds the selectable service catalogue from the real PricingK data
// (src/data/pricing.js). Nothing here invents prices: every amount is parsed
// from the price labels shown on /pricingK.
import { packages, addons } from '../../../data/pricing.js'

const MULTIPLIER = { k: 1e3, K: 1e3, l: 1e5, L: 1e5 }

/**
 * "₹15,000 – ₹25,000" → { min: 15000, max: 25000 }
 * "₹1L – ₹1.5L"       → { min: 100000, max: 150000 }
 * "₹15,000+"          → { min: 15000, max: null, openEnded: true }
 * "₹3,000 – ₹15,000/month" → { …, perMonth: true }
 */
export function parsePriceRange(label) {
  const values = [...String(label).matchAll(/₹\s*([\d,]+(?:\.\d+)?)\s*([kKlL])?/g)].map(
    ([, num, unit]) => Math.round(parseFloat(num.replace(/,/g, '')) * (MULTIPLIER[unit] || 1))
  )
  return {
    min: values[0] ?? 0,
    max: values[1] ?? null,
    openEnded: /\+/.test(label),
    perMonth: /\/\s*month/i.test(label)
  }
}

const summarise = (list, n = 6) => {
  const items = list.slice(0, n).map((s) => s.replace(/:$/, ''))
  return items.join(', ') + (list.length > n ? ', and more' : '')
}

/**
 * PricingK add-ons that overlap with the manual server/technical charges are
 * not offered with a pre-filled price (no assumed server pricing).
 */
const MANUAL_ONLY_ADDONS = ['Deployment', 'Monthly maintenance']

function buildCatalog() {
  const groups = []

  // Packages — packages with price tiers expose each tier as its own option.
  const pkgOptions = []
  packages.forEach((p) => {
    const details = summarise(p.includes)
    if (p.tiers?.length) {
      p.tiers.forEach((t) => {
        pkgOptions.push({
          id: `${p.name}|${t.price}`,
          name: `${p.name} — ${t.desc.split(',')[0]}`,
          details: `${t.desc}. Includes: ${details}.`,
          priceLabel: t.price,
          ...parsePriceRange(t.price)
        })
      })
    } else {
      pkgOptions.push({
        id: p.name,
        name: p.name,
        details: `Best for ${p.bestFor.toLowerCase()}. Includes: ${details}.`,
        priceLabel: p.price,
        ...parsePriceRange(p.price)
      })
    }
  })
  groups.push({ label: 'Packages', options: pkgOptions })

  groups.push({
    label: 'Add-on services',
    options: addons
      .filter(([name]) => !MANUAL_ONLY_ADDONS.includes(name))
      .map(([name, price]) => ({
      id: `addon|${name}`,
      name,
      details: '',
      priceLabel: price,
      ...parsePriceRange(price)
    }))
  })

  return groups
}

export const CATALOG = buildCatalog()
export const CATALOG_INDEX = Object.fromEntries(
  CATALOG.flatMap((g) => g.options).map((o) => [o.id, o])
)

/**
 * Optional server / technical charges — MANUAL ENTRY ONLY.
 * Server infrastructure is self-owned, so these never carry a price: they
 * are added with an empty amount to type in, or simply left out.
 */
export const OPTIONAL_CHARGES = [
  { name: 'Server Setup & Configuration', details: '' },
  { name: 'Server Deployment', details: '' },
  { name: 'Hosting / Server Charges', details: '' },
  { name: 'Domain Charges', details: '' },
  { name: 'Maintenance Charges', details: '' },
  { name: 'Other Technical Charges', details: '' }
]
