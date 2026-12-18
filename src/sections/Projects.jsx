import { m } from 'framer-motion'
import {
  ArrowUpRight,
  Target,
  Lightbulb,
  Cpu,
  TrendingUp,
  ImageIcon,
  CheckCircle2,
  Globe,
  UploadCloud,
  CreditCard
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import LiveLink from '../components/LiveLink.jsx'
import LiveActions from '../components/LiveActions.jsx'
import { slugify } from './workItems.js'
import InteractivePreview from '../components/InteractivePreview.jsx'
import YosaiPreview from './projects/YosaiPreview.jsx'
import AmuthamPreview from './projects/AmuthamPreview.jsx'
import PokishamPreview from './projects/PokishamPreview.jsx'
import OccasiaPreview from './projects/OccasiaPreview.jsx'
import TimepaqPreview from './projects/TimepaqPreview.jsx'
import BillingPreview from './projects/BillingPreview.jsx'
import SmartXeroxPreview from './projects/SmartXeroxPreview.jsx'

const projects = [
  {
    n: '01',
    name: 'Pokisham',
    tagline: 'A handcrafted gifts marketplace built for delight.',
    sector: 'E-commerce · Handcrafted gifts',
    year: '2024',
    liveUrl: 'https://www.pokisham.com',
    liveLabel: 'pokisham.com',
    accent: 'from-primary via-accent to-secondary',
    glow: 'from-primary/30 via-accent/20 to-transparent',
    PreviewComponent: PokishamPreview,
    features: [
      'Auth & Cart',
      'Razorpay Checkout',
      'Admin Product Manager',
      'Cloudinary Media',
      'SEO Optimized'
    ],
    problem:
      'Independent artisans were selling handcrafted gifts across scattered Instagram pages and WhatsApp catalogs — no unified storefront, no secure checkout, no inventory control.',
    solution:
      'Built a full-stack marketplace with React, Node and MongoDB: responsive shop UI, image management via Cloudinary, Razorpay checkout, and an admin panel to manage products, orders and inventory in one place.',
    technologies: [
      'React',
      'JavaScript',
      'Bootstrap',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'Cloudinary',
      'Razorpay',
      'Axios'
    ],
    results: [
      { kpi: '100%', label: 'mobile responsive' },
      { kpi: '<2s',  label: 'time-to-interactive' },
      { kpi: 'Live', label: 'on pokisham.com' }
    ],
    screenshots: ['Storefront', 'Product detail', 'Cart & checkout', 'Admin panel']
  },
  {
    n: '02',
    name: 'Occasia',
    tagline: 'A no-code studio for luxury digital invitations.',
    sector: 'Multi-tenant SaaS · Events',
    year: '2025',
    liveUrl: 'https://occasia.pokisham.com/',
    liveLabel: 'occasia.pokisham.com',
    accent: 'from-secondary via-primary to-accent',
    glow: 'from-secondary/30 via-primary/20 to-transparent',
    PreviewComponent: OccasiaPreview,
    features: [
      'No-Code Visual Editor',
      'Theme Engine',
      'Multi-Tenant',
      'Subscription & Credits',
      'SEO Optimized'
    ],
    problem:
      'Creating premium digital invitations meant hiring designers or wrestling with generic templates — hosts had no way to build cinematic, on-brand invites themselves, and there was no platform to monetize luxury templates at scale.',
    solution:
      'Built a production-ready multi-tenant SaaS with a no-code visual editor and reusable section architecture, a theme engine driving cinematic interactive experiences, admin-controlled subscription & credit management, secure publishing workflows, responsive dashboards and SEO — so anyone can design and publish luxury invitations without code.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB',
      'Tailwind CSS'
    ],
    results: [
      { kpi: 'No-code', label: 'visual editor' },
      { kpi: 'Multi-tenant', label: 'architecture' },
      { kpi: 'Theme', label: 'engine' }
    ],
    screenshots: ['Visual editor', 'Theme gallery', 'Invitation preview', 'Admin & credits']
  },
  {
    n: '03',
    name: 'Billing & Inventory SaaS',
    tagline: 'Multi-tenant POS, billing & inventory for retail.',
    sector: 'B2B SaaS · Retail / POS',
    year: '2025',
    liveUrl: 'https://billing.pokisham.com',
    liveLabel: 'billing.pokisham.com',
    accent: 'from-secondary via-accent to-primary',
    glow: 'from-secondary/30 via-accent/20 to-transparent',
    PreviewComponent: BillingPreview,
    features: [
      'Multi-Tenant',
      'POS / Billing',
      'Inventory & Stock',
      'Shopify + WooCommerce Sync',
      'Tamil (i18n)'
    ],
    problem:
      'Retail shops — mobile stores, bakeries, hardware, supermarkets, medical — were running billing and stock on paper and spreadsheets, with no way to manage multiple outlets under one system or keep their online store in sync.',
    solution:
      'Built a multi-tenant SaaS with self-service onboarding and a Super Admin: fast POS billing (barcode, cash/card/UPI/credit), inventory with low-stock alerts, customer ledgers, suppliers, purchases, expenses and reports, subscription plans with feature-gating, two-way Shopify + WooCommerce sync, and full EN/தமிழ் localization down to printed bills.',
    technologies: [
      'React',
      'Vite',
      'React Query',
      'Zustand',
      'Tailwind',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Shopify API',
      'WooCommerce',
      'nginx',
      'PM2'
    ],
    results: [
      { kpi: 'Live',     label: 'billing.pokisham.com' },
      { kpi: '2-way',    label: 'Shopify + Woo sync' },
      { kpi: 'EN·தமிழ்', label: 'bilingual UI + bills' }
    ],
    screenshots: ['POS billing', 'Inventory & stock', 'Bill templates', 'Channel sync']
  },
  {
    n: '04',
    name: 'Yosai Marketplace',
    tagline: 'A multi-vendor commerce platform built for scale.',
    sector: 'E-commerce · Multi-vendor',
    year: '2025',
    liveUrl: 'https://yosai.store',
    liveLabel: 'yosai.store',
    accent: 'from-primary via-secondary to-accent',
    glow: 'from-primary/30 via-secondary/20 to-transparent',
    PreviewComponent: YosaiPreview,
    logos: [{ src: '/clients/yosai-logo.webp', alt: 'Yosai logo', wide: true }],
    features: [
      'Multi-Vendor System',
      'Wallet Management',
      'Commission Engine',
      'Shiprocket Integration',
      'Admin Dashboard'
    ],
    problem:
      'The team was running 80+ vendors across spreadsheets, manual payouts, and disconnected logistics. Conversion was slipping; ops was burning out.',
    solution:
      'Designed a unified vendor portal + admin dashboard with a wallet-based commission engine, automated payouts, and live Shiprocket integration. Built for 10× growth on day one.',
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Razorpay',
      'Shiprocket',
      'AWS'
    ],
    results: [
      { kpi: '+38%', label: 'conversion lift' },
      { kpi: '4.2M', label: 'monthly GMV (₹)' },
      { kpi: '12h', label: 'ops time saved / wk' }
    ],
    screenshots: ['Vendor onboarding', 'Wallet & payouts', 'Order pipeline', 'Commission rules']
  },
  {
    n: '05',
    name: 'Timepaq',
    tagline: 'A multi-tenant workforce attendance platform.',
    sector: 'B2B SaaS · HR Tech',
    year: '2025',
    liveUrl: 'https://timepaq.app',
    liveLabel: 'timepaq.app',
    accent: 'from-secondary via-primary to-accent',
    glow: 'from-secondary/30 via-primary/20 to-transparent',
    PreviewComponent: TimepaqPreview,
    features: [
      'Multi-Tenant Architecture',
      'Attendance & Punch-window',
      'Leave Management',
      'Role-based Access',
      'Reports & Dashboard'
    ],
    problem:
      'Small and mid-size businesses were juggling spreadsheets, biometric devices and WhatsApp chats to track attendance and approve leaves. No single SaaS handled multiple tenants under one roof — or let admins reconfigure rules on the fly.',
    solution:
      'Shipped a multi-tenant SaaS with a three-layer access model (Platform Admin · Tenant Admin · Employee), a configurable punch-window per client, leave workflows, and a realtime dashboard with date-range reports. One codebase, many businesses.',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Tailwind',
      'Multi-tenant',
      'REST APIs'
    ],
    results: [
      { kpi: 'Live',  label: 'on timepaq.app' },
      { kpi: 'N',     label: 'tenants per instance' },
      { kpi: '3',     label: 'role tiers' }
    ],
    screenshots: ['Tenant dashboard', 'Attendance log', 'Leave workflow', 'Reports & exports']
  },
  {
    n: '06',
    name: 'Amutham Dental Care',
    tagline: 'A conversion-focused clinic website with online booking.',
    sector: 'Healthcare · Dental Clinic',
    year: '2025',
    accent: 'from-accent via-primary to-secondary',
    glow: 'from-accent/30 via-primary/20 to-transparent',
    liveUrl: 'https://www.amuthamdentalcare.com/',
    liveLabel: 'live demo',
    PreviewComponent: AmuthamPreview,
    logos: [{ src: '/clients/amutham-dental-logo.webp', alt: 'Amutham Dental Care logo' }],
    features: [
      'Online Booking',
      'Admin Dashboard',
      'Live Google Reviews',
      'YouTube Shorts Feed',
      'WebP Pipeline'
    ],
    problem:
      'A dental clinic in Madurai relied on phone calls and walk-ins with no real online presence — no way to book appointments, showcase real patient results, or surface its 5.0★ reputation to new patients.',
    solution:
      'Designed, built and deployed a full-stack clinic website: validated online booking with WhatsApp confirmation, a JWT-secured admin dashboard (search, filter, CSV export), live Google Reviews and YouTube Shorts integrations, and an animated, fully responsive UI — served on a single origin via nginx + pm2.',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT',
      'nginx',
      'pm2',
      'Google Places API'
    ],
    results: [
      { kpi: '5.0★', label: '322 real reviews' },
      { kpi: '~90%', label: 'image size cut' },
      { kpi: 'Live', label: 'in production' }
    ],
    screenshots: ['Home & booking', 'Admin dashboard', 'Pricing page', 'Reviews & gallery']
  },
  {
    n: '07',
    name: 'SmartXerox – Elite Xerox',
    tagline: 'Online printing & document ordering for a Madurai print shop.',
    category: 'Full-Stack Web Application',
    sector: 'Printing Services · Madurai',
    year: '2026',
    liveUrl: 'https://elitexerox.net',
    liveLabel: 'elitexerox.net',
    extraLinks: [{ url: 'https://smartxerox.net', label: 'smartxerox.net' }],
    logos: [
      { src: '/clients/smartxerox-logo.webp', alt: 'SmartXerox logo' },
      { src: '/clients/elite-xerox-logo.webp', alt: 'Elite Xerox logo' }
    ],
    accent: 'from-accent via-secondary to-primary',
    glow: 'from-accent/30 via-secondary/20 to-transparent',
    PreviewComponent: SmartXeroxPreview,
    highlights: [
      {
        icon: UploadCloud,
        title: 'Document Upload',
        text: 'PDF, DOCX, JPG & PNG uploads with per-file print options and live pricing.'
      },
      {
        icon: CreditCard,
        title: 'Razorpay Payments',
        text: 'Secure online checkout with Razorpay and webhook-verified payment status.'
      }
    ],
    features: [
      'Printing Services Catalogue',
      'PDF / DOCX / JPG / PNG Upload',
      'Online Order Placement',
      'Razorpay Integration',
      'Admin Dashboard',
      'Order Management & Tracking',
      'Real-time Status Notifications',
      'Auto File Retention & Deletion',
      'Responsive Mobile UI'
    ],
    problem:
      'Customers of Elite Xerox, Madurai had to visit the shop in person or send files over WhatsApp and email to get documents printed — with no clear pricing, no online payment and no way to know when an order was ready.',
    solution:
      'SmartXerox is an online printing services and document ordering platform: customers browse printing services, upload documents, place orders, pay online via Razorpay and track their order status in real time, while the shop manages every order from an admin dashboard. Uploaded files are automatically retained and deleted on schedule for privacy.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Razorpay',
      'REST APIs',
      'HTML',
      'CSS',
      'JavaScript'
    ],
    results: [
      { kpi: 'Live', label: 'on elitexerox.net' },
      { kpi: '4', label: 'file formats' },
      { kpi: 'Real-time', label: 'order tracking' }
    ],
    screenshots: ['Services catalogue', 'Upload & print options', 'Razorpay checkout', 'Admin orders']
  }
]

function FeaturePill({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.07] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70">
      <span className="h-1 w-1 rounded-full bg-gradient-to-r from-primary to-secondary" />
      {children}
    </span>
  )
}

function CaseStudy({ project, index }) {
  const flip = index % 2 === 1
  const Preview = project.PreviewComponent

  return (
    <m.article
      id={`work-${slugify(project.name)}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative scroll-mt-28"
    >
      {/* Glow background */}
      <div
        className={`pointer-events-none absolute inset-0 -z-10 rounded-[40px] bg-gradient-to-br ${project.glow} opacity-30 blur-3xl`}
      />

      {/* Header strip */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <span
            className={`inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-br ${project.accent} p-[1px]`}
          >
            <span className="flex h-full w-full items-center justify-center rounded-[15px] bg-bg font-mono text-sm font-bold text-white">
              {project.n}
            </span>
          </span>
          {project.logos?.map((l) => (
            <span
              key={l.src}
              className={`inline-flex h-12 ${l.wide ? 'w-20' : 'w-12'} shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1 border border-white/15 shadow-lg`}
            >
              <img
                src={l.src}
                alt={l.alt}
                width="40"
                height="40"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
          ))}
          <div>
            {project.category && (
              <span className="mb-1.5 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-400">
                {project.category}
              </span>
            )}
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              {project.sector} · {project.year}
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-white mt-1">
              {project.name}
            </h3>
          </div>
        </div>
        {project.liveUrl ? (
          <div className="flex flex-wrap items-end gap-3">
            <LiveLink href={project.liveUrl} label={project.liveLabel || 'visit site'} />
            {project.extraLinks?.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-bg/85 border border-white/15 px-4 py-2 text-xs font-mono text-white backdrop-blur-md hover:border-white/30 transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                <Globe size={12} className="text-secondary-400" />
                <span className="font-semibold">{l.label}</span>
                <ArrowUpRight
                  size={12}
                  className="text-white/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </a>
            ))}
          </div>
        ) : (
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors"
          >
            Inquire about a similar build <ArrowUpRight size={14} />
          </a>
        )}
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
        {/* Tagline & features */}
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''} flex flex-col gap-5`}>
          <div className="rounded-3xl glass p-6 md:p-8 gradient-border">
            <p className="font-display text-2xl md:text-3xl leading-snug text-white">
              {project.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.features.map((f) => (
                <FeaturePill key={f}>{f}</FeaturePill>
              ))}
            </div>
            {project.highlights && (
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {project.highlights.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 flex gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-secondary/25 border border-white/10">
                      <Icon size={16} className="text-white" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white">{title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-white/60">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Problem + Solution */}
          <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
            <div className="rounded-3xl glass p-6 flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-red-500/10 blur-3xl" />
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
                <Target size={12} className="text-red-400" /> Problem
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {project.problem}
              </p>
            </div>
            <div className="rounded-3xl glass p-6 flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
                <Lightbulb size={12} className="text-emerald-400" /> Solution
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Tech */}
          <div className="rounded-3xl glass p-6 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
              <Cpu size={12} className="text-secondary" /> Technologies
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-lg bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Animated preview + results */}
        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''} flex flex-col gap-5`}>
          <InteractivePreview className="rounded-3xl">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name} live site`}
                className="group block rounded-3xl glass p-3 md:p-4 relative overflow-hidden gradient-border"
              >
                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <Preview />
                {/* Hover overlay — desktop affordance that the preview is clickable */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-3xl bg-bg/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-bg shadow-glow">
                    <Globe size={15} /> Open live site
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </a>
            ) : (
              <div className="rounded-3xl glass p-3 md:p-4 relative overflow-hidden gradient-border">
                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <Preview />
              </div>
            )}
          </InteractivePreview>

          {/* Multi-way live-demo access: Open · Copy link · QR (mobile-friendly) */}
          {project.liveUrl && (
            <LiveActions href={project.liveUrl} label={project.liveLabel || 'open site'} />
          )}

          {/* Results */}
          <div className="rounded-3xl glass p-6 relative overflow-hidden">
            <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50 mb-5">
              <TrendingUp size={12} className="text-accent" /> Results
            </div>
            <div className="grid grid-cols-3 gap-3">
              {project.results.map((r) => (
                <div key={r.label} className="text-left">
                  <div className="font-display text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                    {r.kpi}
                  </div>
                  <div className="mt-1 text-[10px] font-mono uppercase tracking-wider text-white/50">
                    {r.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Screenshots index */}
          <div className="rounded-3xl glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
                <ImageIcon size={12} className="text-primary-400" /> Screens
              </div>
              <span className="font-mono text-[10px] text-white/40">
                {project.screenshots.length} captures
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              {project.screenshots.map((s, i) => (
                <div
                  key={s}
                  className="flex items-center justify-between rounded-lg bg-white/[0.02] border border-white/[0.04] px-3 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={12} className="text-emerald-400" />
                    <span className="text-xs text-white/75">{s}</span>
                  </div>
                  <span className="font-mono text-[10px] text-white/30">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </m.article>
  )
}

export default function Projects() {
  return (
    <section id="work" className="section-pad relative">
      <div className="container-x flex flex-col gap-14 sm:gap-20">
        <SectionHeader
          eyebrow="Selected work"
          title={
            <>
              Case studies, not
              <br />
              <span className="gradient-text">screenshots.</span>
            </>
          }
          description="Four deep dives into recent work — the problem, the architecture, and what shipped."
        />

        <div className="flex flex-col gap-16 sm:gap-28">
          {projects.map((p, i) => (
            <CaseStudy key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
