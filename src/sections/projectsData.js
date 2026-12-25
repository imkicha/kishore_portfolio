// Case-study data for the Projects section. Keep the names in sync with
// workItems.js (Navbar "Work" dropdown). Only real URLs belong in liveUrl /
// extraLinks — leave them out when a project has no public demo.
import { UploadCloud, CreditCard } from 'lucide-react'
import YosaiPreview from './projects/YosaiPreview.jsx'
import AmuthamPreview from './projects/AmuthamPreview.jsx'
import PokishamPreview from './projects/PokishamPreview.jsx'
import OccasiaPreview from './projects/OccasiaPreview.jsx'
import TimepaqPreview from './projects/TimepaqPreview.jsx'
import BillingPreview from './projects/BillingPreview.jsx'
import SmartXeroxPreview from './projects/SmartXeroxPreview.jsx'
import PokiPreview from './projects/PokiPreview.jsx'
import BuntyPreview from './projects/BuntyPreview.jsx'

export const projects = [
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
  },
  {
    n: '08',
    name: 'Poki',
    tagline: 'One platform. Every business. Smarter conversations.',
    category: 'WhatsApp Automation SaaS',
    sector: 'Multi-tenant SaaS · WhatsApp',
    year: '2026',
    status: 'In development',
    PreviewComponent: PokiPreview,
    features: [
      'Multi-Tenant Isolation',
      'Meta Embedded Signup',
      'Config-driven Bot Engine',
      'Encrypted Credentials',
      'Webhook Audit & Replay'
    ],
    problem:
      'Businesses wanting WhatsApp automation each needed their own bot app and setup — no shared engine, no isolation between businesses, and no simple way for each business to bring its own WhatsApp number.',
    solution:
      'Poki runs one WhatsApp Cloud API chatbot engine for many businesses. Each business connects its own WhatsApp Business number through Meta Embedded Signup, configures its own bot — info, FAQs, services & pricing, flows — and keeps its customers, conversations and leads fully isolated. Occasia and Smart Xerox run on it as tenants.',
    technologies: [
      'TypeScript',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'WhatsApp Cloud API',
      'Meta Embedded Signup'
    ],
    results: [
      { kpi: '1 engine', label: 'many businesses' },
      { kpi: 'Own number', label: 'per business' },
      { kpi: 'In dev', label: 'not yet public' }
    ]
  },
  {
    n: '09',
    name: 'Bunty Toys',
    tagline: 'A toy store whose online stock stays in step with the shop counter.',
    category: 'E-commerce + TallyPrime sync',
    sector: 'E-commerce · Retail & TallyPrime',
    year: '2026',
    status: 'In development',
    PreviewComponent: BuntyPreview,
    features: [
      'Inventory Ledger & Reservations',
      'Razorpay + COD Checkout',
      'GST Invoices',
      'Admin & Store Settings',
      'Tally Sync Agent'
    ],
    problem:
      'A toy shop that runs its billing and stock in TallyPrime wanted to sell online — without the website overselling items already sold over the counter, and without exposing the shop’s Tally to the internet.',
    solution:
      'Built the storefront, admin and API around one inventory ledger: stock is reserved at checkout, orders are idempotent, Razorpay payments are confirmed by webhook and reconciliation (with COD as an option), GST invoice numbers are gap-free, and e-mails go through a durable outbox. A small agent on the shop PC talks to TallyPrime locally and syncs with the API using outbound signed requests only, so Tally is never reachable from the internet. The agent runs read-only until it is verified on the client’s Tally.',
    technologies: [
      'React',
      'Vite',
      'GSAP',
      'Node.js',
      'Express 5',
      'Prisma',
      'PostgreSQL',
      'Razorpay',
      'TallyPrime XML'
    ],
    results: [
      { kpi: '1 ledger', label: 'for every stock change' },
      { kpi: '0 inbound', label: 'ports into the shop' },
      { kpi: 'In dev', label: 'not yet public' }
    ]
  }
]
