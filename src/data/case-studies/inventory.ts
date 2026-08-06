import type { ConceptCaseStudyData } from './types'
import { conceptNavBase } from './types'
import { inventoryImages } from './image-urls'

const disclaimer =
  'An independent redesign created to explore enterprise UX, information architecture, and scalable product design. This project was not commissioned by a client.'

const sharedClosing = {
  headline: "Great products aren't just designed.",
  subline:
    "They're researched, structured, prototyped, and refined with the same discipline applied to production systems.",
  ctaTitle: "Let's Build Something Exceptional",
  ctaButton: 'Start a Project',
} as const

const sharedTech = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'REST APIs',
  'Authentication',
  'Git',
  'GitHub',
  'Docker',
  'Linux',
] as const

export const inventoryCaseStudy: ConceptCaseStudyData = {
  meta: {
    title: 'Inventory Management Platform',
    subtitle:
      'Building a scalable inventory platform that simplifies stock management across multiple locations.',
    disclaimer,
    heroImage: inventoryImages.hero,
    designUrl: '#screens',
  },
  info: {
    role: 'Product Designer & Full Stack Developer',
    inspiredBy: 'Zoho Inventory, Cin7, Odoo Inventory',
    status: 'Concept Prototype',
    duration: '2025',
    focus: [
      'Stock Workflows',
      'Multi-Location',
      'Purchase & Sales Orders',
      'Audit Trails',
      'Reporting',
    ],
  },
  overview: `Inventory management sits at the center of retail, distribution, and manufacturing operations — yet many platforms overwhelm users with fragmented modules for purchases, sales, adjustments, and reporting.

This concept case study examines how a unified inventory platform could simplify stock movement across warehouses, track batch and serial numbers, and maintain audit-ready records without sacrificing daily usability.

Research into Zoho Inventory, Cin7, and Odoo Inventory revealed recurring friction: purchase order creation disconnected from receiving, adjustment workflows buried in settings, and multi-location transfers requiring too many confirmation steps.

The objective was to design a coherent system where stock movement, approvals, and reporting feel like parts of one product — not separate tools stitched together.`,
  challenge: `Organizations managing inventory across multiple locations struggle with stock accuracy, delayed purchase approvals, and unclear audit trails. Sales and operations teams often work from different views of the same data.

Batch and serial tracking adds complexity that many interfaces handle through modal-heavy workflows. Forecasting and reorder logic exists in backend systems but rarely surfaces in actionable UI. Supplier management, purchase orders, and receiving are frequently split across screens with inconsistent status language.

Reporting is powerful but inaccessible — finance teams export CSV files because in-app reports lack the filters and drill-down paths they need during month-end reconciliation.`,
  research: `Competitive analysis focused on inventory lifecycle workflows: item creation, purchase ordering, goods receipt, sales allocation, transfers, adjustments, and cycle counts.

Odoo's modular structure demonstrated how flexible ERP inventory can become when well-integrated — but also how navigation depth increases with each enabled module. Zoho Inventory showed cleaner SMB-oriented flows with trade-offs in batch complexity. Cin7 highlighted multi-channel inventory sync patterns relevant to modern retail.

Published UX research on enterprise form design informed decisions around progressive disclosure for batch/serial fields — showing advanced tracking only when item types require it.

Conceptual workflow mapping identified approval bottlenecks as a primary pain point: managers need visibility into pending adjustments and POs without opening separate admin consoles.`,
  strategy: `The platform strategy unified stock movement under a single mental model: every change to inventory is a documented transaction with status, actor, and location context.

Navigation grouped workflows by user intent — buy, sell, move, adjust, audit — rather than by backend module names. Multi-location inventory used consistent location selectors and transfer wizards with clear state progression.

Approval flows were embedded inline — managers see pending items in context rather than in a separate queue disconnected from the underlying record. Reporting was designed as filtered views on live data, not static exports.

The design system emphasized scannable tables, consistent status vocabulary, and form patterns that scale from simple SKU management to serial-tracked assets.`,
  userJourney: [
    {
      role: 'Inventory Manager',
      copy: 'Configures items, locations, reorder rules, and approval policies. Reviews stock health dashboards and resolves exceptions flagged by the system.',
    },
    {
      role: 'Purchasing Officer',
      copy: 'Creates and tracks purchase orders, confirms supplier deliveries, and reconciles received quantities against ordered lines.',
    },
    {
      role: 'Sales Coordinator',
      copy: 'Checks available-to-promise stock, allocates inventory to sales orders, and monitors fulfilment status across locations.',
    },
    {
      role: 'Auditor',
      copy: 'Reviews transaction history, adjustment approvals, and batch/serial traceability without editing permissions — optimized for read-only investigation.',
    },
  ],
  designSystem: [
    {
      title: 'Typography & Hierarchy',
      copy: 'Clear distinction between item identifiers, quantities, locations, and status labels. Numeric columns use tabular alignment for fast scanning.',
    },
    {
      title: 'Forms & Wizards',
      copy: 'Multi-step flows for transfers and adjustments guide users through validation checkpoints with save-and-resume capability.',
    },
    {
      title: 'Tables & Filters',
      copy: 'Saved filter presets for common views — low stock, pending approvals, overdue POs — reduce repetitive setup.',
    },
    {
      title: 'Responsive Behavior',
      copy: 'Critical approval and stock lookup flows adapt to tablet widths used in warehouse back offices.',
    },
  ],
  screens: [
    {
      title: 'Stock Overview',
      copy: 'A location-aware dashboard showing on-hand quantities, reserved stock, inbound POs, and items below reorder thresholds — with direct links to corrective actions.',
      image: inventoryImages.overview,
    },
    {
      title: 'Purchase Order Workflow',
      copy: 'PO creation connects supplier selection, line items, approval routing, and receiving status in a single coherent flow with consistent status badges.',
      image: inventoryImages.purchase,
    },
    {
      title: 'Transfer & Adjustment',
      copy: 'Inter-location transfers and stock adjustments use guided forms with reason codes, approval gates, and immutable audit logs upon completion.',
      image: inventoryImages.transfer,
    },
  ],
  engineering: [
    {
      title: 'Backend architecture',
      copy: 'NestJS services separate inventory, orders, and audit domains — with transactional integrity for stock mutations.',
    },
    {
      title: 'Data modeling',
      copy: 'Prisma schemas model items, locations, batches, serials, and transaction ledgers with referential constraints.',
    },
    {
      title: 'Caching',
      copy: 'Redis caches frequently accessed stock levels and reference data while invalidating on write operations.',
    },
    {
      title: 'API design',
      copy: 'REST endpoints expose consistent pagination, filtering, and optimistic concurrency tokens for concurrent edits.',
    },
  ],
  technologies: sharedTech,
  features: [
    {
      title: 'Unified Transaction Ledger',
      problem: 'Stock changes are scattered across modules with inconsistent history views.',
      solution: 'Every inventory mutation writes to a searchable ledger with actor, timestamp, location, and linked document.',
      value: 'Audit-ready traceability and faster dispute resolution.',
    },
    {
      title: 'Inline Approval Routing',
      problem: 'Managers miss pending adjustments buried in email notifications.',
      solution: 'Approval requests appear in context on the records they affect, with batch approve for similar items.',
      value: 'Shorter approval cycles and fewer unauthorized adjustments.',
    },
    {
      title: 'Multi-Location Transfers',
      problem: 'Transfer workflows require too many screens and unclear in-transit status.',
      solution: 'A guided transfer wizard tracks draft, in-transit, and received states with partial receipt support.',
      value: 'Improved stock accuracy across distributed warehouses.',
    },
  ],
  performance: `List views paginate aggressively with server-side filtering. Stock level calculations are pre-aggregated for dashboard tiles. Heavy reports run asynchronously with progress indicators rather than blocking the UI. Static reference data — units of measure, locations, categories — is cached client-side with versioned invalidation.`,
  accessibility: `Form errors associate programmatically with fields. Status changes announce via live regions for screen reader users. Tables support keyboard navigation for row actions. Color-coded stock states include text equivalents for color-blind users.`,
  roadmap: [
    'Demand forecasting with seasonal adjustment models',
    'Barcode and QR scanning for mobile stock counts',
    'Supplier portal for PO acknowledgment and ASN uploads',
    'Integration APIs for ecommerce and marketplace channels',
    'Automated reorder suggestions based on lead times',
  ],
  lessons: `Inventory UX requires respecting accounting constraints — every design decision must map to auditable backend behavior. The project clarified how to expose complexity progressively: simple items stay simple, advanced tracking expands only when needed.

Multi-location inventory demands consistent location context in every view — a lesson that applies broadly to enterprise data density.`,
  outcome: `This concept presents an inventory platform that treats stock movement as a continuous, traceable narrative — connecting purchasing, sales, transfers, and adjustments in one coherent experience.

It demonstrates system thinking for a domain where accuracy and auditability are non-negotiable, while still prioritizing the daily workflows of purchasing and operations teams.`,
  gallery: [
    { id: 'overview', label: 'Stock Overview', image: inventoryImages.overview },
    { id: 'purchase', label: 'Purchase Orders', image: inventoryImages.purchase },
    { id: 'transfer', label: 'Transfers', image: inventoryImages.transfer },
  ],
  nav: conceptNavBase,
  closing: sharedClosing,
}
