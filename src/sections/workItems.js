// Lightweight nav data for the Navbar "Work" dropdown. Kept in a separate,
// dependency-free module so the Navbar (in the main bundle) does NOT statically
// import the heavy Projects.jsx (previews, framer-motion, QR lib) — that lets
// Projects.jsx stay lazy-loaded. Keep the names in sync with Projects.jsx.
export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const WORK_ITEMS = [
  { n: '01', name: 'Pokisham' },
  { n: '02', name: 'Occasia' },
  { n: '03', name: 'Billing & Inventory SaaS' },
  { n: '04', name: 'Yosai Marketplace' },
  { n: '05', name: 'Timepaq' },
  { n: '06', name: 'Amutham Dental Care' },
  { n: '07', name: 'SmartXerox – Elite Xerox' },
  { n: '08', name: 'Poki' },
  { n: '09', name: 'Bunty Toys' }
].map((p) => ({ ...p, slug: slugify(p.name) }))
