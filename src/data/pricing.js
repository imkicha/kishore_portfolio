// Single source of truth for the PricingK page (/pricingK) data.
// Shared by src/pages/Pricing.jsx (renders it) and the Estimates & Invoices
// tool (src/pages/estimates), which builds its service catalogue from it —
// so prices only ever need updating here.
export const packages = [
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

export const addons = [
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

export const paymentTerms = [
  { pct: '40%', label: 'Advance' },
  { pct: '30%', label: 'After development milestone' },
  { pct: '30%', label: 'Before final deployment' }
]

export const notes = [
  'Prices are based on the agreed scope.',
  'New features requested after approval are billed separately.',
  'Third-party costs (hosting, domain, server/machine, SMS, email, payment gateway fees, etc.) are paid by the client.',
  'Source code is delivered after the final payment is completed.'
]
