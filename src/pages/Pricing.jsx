import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Check,
  Sparkles,
  ArrowUpRight,
  ArrowLeft,
  Wallet,
  Info
} from 'lucide-react'

const packages = [
  {
    dot: 'bg-emerald-400',
    ring: 'hover:border-emerald-400/40',
    accent: 'text-emerald-400',
    name: 'Starter Package',
    price: '₹15,000 – ₹25,000',
    bestFor: 'Small businesses, startups',
    featured: false,
    includes: [
      'Up to 5 pages',
      'Responsive design (Mobile + Desktop)',
      'Contact form',
      'Basic SEO setup',
      'Google Maps integration',
      'Social media links',
      '1 round of revisions',
      '7 days of free support'
    ]
  },
  {
    dot: 'bg-sky-400',
    ring: 'hover:border-sky-400/40',
    accent: 'text-sky-400',
    name: 'Professional Package',
    price: '₹30,000 – ₹80,000',
    bestFor: 'Growing businesses & custom web applications',
    featured: true,
    includes: [
      'Up to 15 pages',
      'Custom Frontend Development (UI/UX + React.js)',
      'Backend Development (Node.js/Express or Django)',
      'Database Integration',
      'Responsive Design',
      'User Authentication',
      'Admin Dashboard',
      'Up to 3 Custom Management Modules'
    ],
    modules: [
      'Employee Management',
      'Customer Management',
      'Product Management',
      'Order Management',
      'Booking Management',
      'Inventory Management'
    ],
    moduleNote: 'Choose any 3 based on project requirements',
    includesAfter: [
      'Reports Dashboard',
      'Search, Filter & Pagination',
      'API Integration',
      'File/Image Upload',
      'Basic SEO Optimization',
      'Deployment Assistance',
      'Up to 3 revisions',
      '30 days of free support'
    ],
    tiers: [
      { price: '₹30k – ₹45k', desc: '1–2 modules' },
      { price: '₹45k – ₹60k', desc: '3–4 modules' },
      { price: '₹60k – ₹80k', desc: 'More modules, advanced features & integrations' }
    ]
  },
  {
    dot: 'bg-violet-400',
    ring: 'hover:border-violet-400/40',
    accent: 'text-violet-400',
    name: 'Premium Package',
    price: '₹1,00,000 – ₹3,00,000+',
    bestFor: 'Enterprise solutions, SaaS platforms & large-scale custom web applications',
    featured: false,
    includes: [
      'Unlimited pages (within the agreed project scope)',
      'Custom Frontend Development (UI/UX + React.js)',
      'Backend Development (Node.js/Express or Django)',
      'Database Design & Integration',
      'Responsive Design',
      'Secure Authentication & Role-Based Access',
      'Advanced Admin Dashboard',
      'Unlimited Custom Business Modules, such as:'
    ],
    modules: [
      'Employee Management',
      'Customer Management',
      'Product Management',
      'Order Management',
      'Inventory Management',
      'Booking Management',
      'CRM',
      'HRMS',
      'Vendor Management',
      'Finance & Billing'
    ],
    moduleNote: 'Unlimited modules within the agreed scope',
    includesAfter: [
      'Reports & Analytics',
      'Third-Party API Integrations',
      'Payment Gateway Integration',
      'Email & SMS Notifications',
      'File & Document Management',
      'Advanced Search, Filters & Export (Excel/PDF)',
      'Performance & Security Optimization',
      'Deployment (Cloud/VPS)',
      'Technical Documentation',
      'Up to 5 rounds of revisions',
      '90 days of free support'
    ],
    tiers: [
      { price: '₹1L – ₹1.5L', desc: '5–7 custom modules, advanced dashboard, third-party integrations' },
      { price: '₹1.5L – ₹2.25L', desc: '8–10 custom modules, payment gateway, reports & analytics, notifications, advanced workflows' },
      { price: '₹2.25L – ₹3L+', desc: 'Enterprise-grade: unlimited modules (within scope), custom workflows, API integrations, deployment, documentation & extended support' }
    ]
  }
]

const addons = [
  ['Extra page', '₹2,000 – ₹5,000'],
  ['Admin panel', '₹15,000+'],
  ['Payment gateway', '₹10,000 – ₹25,000'],
  ['WhatsApp integration', '₹5,000 – ₹15,000'],
  ['Email notifications', '₹5,000 – ₹10,000'],
  ['Dashboard with charts', '₹10,000 – ₹30,000'],
  ['Mobile app (React Native)', '₹75,000+'],
  ['Deployment', '₹5,000 – ₹15,000'],
  ['Monthly maintenance', '₹3,000 – ₹15,000/month']
]

const paymentTerms = [
  { pct: '40%', label: 'Advance' },
  { pct: '30%', label: 'After development milestone' },
  { pct: '30%', label: 'Before final deployment' }
]

const notes = [
  'Prices are based on the agreed scope.',
  'New features requested after approval are billed separately.',
  'Third-party costs (hosting, domain, server/machine, SMS, email, payment gateway fees, etc.) are paid by the client.',
  'Source code is delivered after the final payment is completed.'
]

export default function Pricing() {
  return (
    <main className="section-pad pt-32 sm:pt-40 relative">
      <div className="container-x px-6 md:px-10 lg:px-16">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-6">
            <Sparkles size={13} className="text-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
              Transparent pricing
            </span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-white">
            Simple, honest{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_auto] animate-gradient">
              pricing
            </span>
          </h1>
          <p className="mt-6 mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-white/60">
            Clear packages for every stage — from a first website to a full
            production SaaS. Every quote is scoped to exactly what you need.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5">
            <Info size={13} className="text-accent-400" />
            <span className="font-mono text-[11px] text-white/60">
              Prices exclude hosting, domain &amp; server/machine costs
            </span>
          </div>
        </m.div>

        {/* Packages */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {packages.map((p, i) => (
            <m.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl border p-6 sm:p-7 transition-all duration-300 ${
                p.featured
                  ? 'glass gradient-border shadow-glow md:-mt-4 md:mb-4'
                  : `glass border-white/[0.06] ${p.ring}`
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-white">
                  Most popular
                </span>
              )}

              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${p.dot}`} />
                <h2 className="text-lg font-semibold text-white">{p.name}</h2>
              </div>

              <div className={`mt-4 font-display text-2xl font-bold ${p.accent}`}>
                {p.price}
              </div>
              <div className="mt-2 text-xs text-white/50">
                <span className="font-mono uppercase tracking-widest text-white/35">
                  Best for
                </span>
                <div className="mt-0.5 text-sm text-white/70">{p.bestFor}</div>
              </div>

              <div className="my-5 h-px w-full bg-white/[0.06]" />

              <ul className="flex flex-col gap-2.5">
                {p.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                    <Check size={15} className={`mt-0.5 shrink-0 ${p.accent}`} />
                    {item}
                  </li>
                ))}
              </ul>

              {p.modules && (
                <div className="mt-3 ml-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="flex flex-wrap gap-1.5">
                    {p.modules.map((mod) => (
                      <span
                        key={mod}
                        className="rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-1 text-[11px] text-white/60"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                  {p.moduleNote && (
                    <div className={`mt-2 text-[11px] font-medium ${p.accent}`}>
                      {p.moduleNote}
                    </div>
                  )}
                </div>
              )}

              {p.includesAfter && (
                <ul className="mt-2.5 flex flex-col gap-2.5">
                  {p.includesAfter.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check size={15} className={`mt-0.5 shrink-0 ${p.accent}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {p.tiers && (
                <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">
                    Price by scope
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {p.tiers.map((t) => (
                      <div key={t.price} className="flex items-baseline justify-between gap-3 text-[12px]">
                        <span className={`font-semibold ${p.accent}`}>{t.price}</span>
                        <span className="text-right text-white/55">{t.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-5 flex items-start gap-2 text-[11px] leading-snug text-white/40">
                <Info size={13} className="mt-0.5 shrink-0 text-white/30" />
                Excludes hosting, domain &amp; server/machine costs.
              </p>

              <a
                href="/#contact"
                className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  p.featured
                    ? 'bg-white text-bg hover:scale-[1.03] hover:shadow-glow'
                    : 'glass glass-hover text-white'
                }`}
              >
                Get started
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </m.div>
          ))}
        </div>

        {/* Add-ons */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-20 mx-auto max-w-3xl"
        >
          <h3 className="text-center font-display text-2xl font-bold text-white">
            Add-on services
          </h3>
          <div className="mt-6 overflow-hidden rounded-2xl glass border border-white/[0.06]">
            {addons.map(([service, price], i) => (
              <div
                key={service}
                className={`flex items-center justify-between gap-4 px-5 py-3.5 text-sm ${
                  i !== addons.length - 1 ? 'border-b border-white/[0.05]' : ''
                }`}
              >
                <span className="text-white/75">{service}</span>
                <span className="font-mono text-white/90 text-right">{price}</span>
              </div>
            ))}
          </div>
        </m.div>

        {/* Payment terms */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-20 mx-auto max-w-3xl"
        >
          <div className="flex items-center justify-center gap-2">
            <Wallet size={18} className="text-secondary-400" />
            <h3 className="font-display text-2xl font-bold text-white">Payment terms</h3>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {paymentTerms.map((t) => (
              <div key={t.label} className="rounded-2xl glass border border-white/[0.06] p-5 text-center">
                <div className="font-display text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  {t.pct}
                </div>
                <div className="mt-1.5 text-sm text-white/60">{t.label}</div>
              </div>
            ))}
          </div>
        </m.div>

        {/* Important notes */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-14 mx-auto max-w-3xl rounded-2xl glass border border-white/[0.06] p-6"
        >
          <div className="flex items-center gap-2">
            <Info size={16} className="text-accent-400" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-white/70">
              Important notes
            </h3>
          </div>
          <ul className="mt-4 flex flex-col gap-2.5">
            {notes.map((n) => (
              <li key={n} className="flex items-start gap-2.5 text-sm text-white/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {n}
              </li>
            ))}
          </ul>
        </m.div>

        {/* CTA + back home */}
        <div className="mt-16 flex flex-col items-center gap-5 text-center">
          <p className="text-white/60">Not sure which package fits? Let's figure it out together.</p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-bg transition-all hover:scale-[1.03] hover:shadow-glow"
            >
              Start the conversation
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full glass glass-hover px-7 py-3.5 text-sm font-semibold text-white"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
