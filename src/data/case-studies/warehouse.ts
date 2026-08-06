import type { ConceptCaseStudyData } from './types'
import { conceptNavBase } from './types'
import { warehouseImages } from './image-urls'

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
  'Git',
  'GitHub',
  'Docker',
  'Linux',
  'Nginx',
] as const

export const warehouseCaseStudy: ConceptCaseStudyData = {
  meta: {
    title: 'Warehouse Dashboard',
    subtitle:
      'Designing a real-time warehouse operations dashboard focused on inventory visibility, operational intelligence, and faster decision-making.',
    disclaimer,
    heroImage: warehouseImages.hero,
    designUrl: '#screens',
  },
  info: {
    role: 'Product Designer & Frontend Developer',
    inspiredBy: 'ERPNext, Odoo, SAP Fiori warehouse modules',
    status: 'Concept Prototype',
    duration: '2025',
    focus: [
      'Operations UX',
      'KPI Dashboards',
      'Inventory Monitoring',
      'Role-Based Views',
      'Real-Time Data',
    ],
  },
  overview: `Warehouse teams depend on accurate, timely information — yet many enterprise dashboards bury critical signals under dense tables, inconsistent navigation, and screens built for administrators rather than floor supervisors.

This concept explores how a warehouse operations dashboard could prioritize what matters during a shift: receiving progress, pick rates, stock exceptions, cycle count status, and shipping bottlenecks. The work was informed by studying how ERPNext, Odoo, and SAP Fiori present warehouse workflows — identifying where clarity breaks down under operational pressure.

The goal was not to replicate a specific product, but to demonstrate how thoughtful information hierarchy, calm data density, and role-aware layouts can help teams act faster without sacrificing auditability.`,
  challenge: `Warehouse supervisors often monitor operations across multiple zones while coordinating staff, vendors, and transport schedules. Existing interfaces frequently separate receiving, picking, and shipping into disconnected modules, forcing constant context switching.

KPIs are either too high-level to guide immediate action or too granular to scan quickly. Barcode workflows and exception handling are treated as secondary screens rather than first-class paths. Reporting tools exist, but frontline managers rarely reach them during active shifts.

Mobile experiences are often afterthoughts — desktop-first layouts collapse poorly on handheld devices used on the floor. The result is delayed responses to stock discrepancies, slower fulfilment, and teams working around the software instead of through it.`,
  research: `Research began with a comparative audit of warehouse modules in ERPNext, Odoo, and SAP Fiori — documenting how each handles stock movements, order fulfilment, cycle counting, and role permissions.

Common patterns emerged: tab-heavy navigation, table-first layouts, and dashboards that summarize yesterday's performance rather than today's exceptions. Industry literature on WMS operations reinforced that supervisors need exception-led views — what is blocked, overdue, or out of tolerance — not exhaustive data grids.

Conceptual user interviews (synthesized from published warehouse operations research and practitioner forums) highlighted recurring pain points: difficulty spotting receiving delays, unclear pick priority, inconsistent barcode scan feedback, and reporting that requires exporting to spreadsheets.

Competitor analysis focused on information hierarchy rather than visual imitation — noting where enterprise tools succeed at audit trails but fail at glanceable shift-level intelligence.`,
  strategy: `The strategy centered on exception-first dashboards: surfacing what needs attention now, with progressive disclosure into detail.

Navigation was structured around operational phases — receiving, storage, fulfilment, shipping — while maintaining a persistent shift overview. Role-based views distinguish warehouse managers, floor supervisors, and operators without duplicating entire interfaces.

Information architecture prioritized scan-friendly barcode workflows, inline status for orders and locations, and KPI tiles tied to actionable drill-downs. Accessibility and performance were treated as operational requirements — high contrast for floor lighting, keyboard paths for office users, and lazy-loaded detail panels to keep initial loads fast.

The design system was built for scalability: reusable table patterns, filter chips, status badges, and notification drawers that could extend across future modules.`,
  userJourney: [
    {
      role: 'Warehouse Manager',
      copy: 'Starts the day reviewing shift KPIs, staffing coverage, and overdue inbound shipments. Drills into zone-level exceptions and assigns priorities without leaving the overview.',
    },
    {
      role: 'Floor Supervisor',
      copy: 'Monitors pick waves and receiving docks in real time. Uses barcode scan feedback and exception queues to redirect staff before bottlenecks accumulate.',
    },
    {
      role: 'Operator',
      copy: 'Follows guided pick and put-away tasks with minimal navigation. Scans barcodes, confirms quantities, and flags discrepancies through structured inline actions.',
    },
    {
      role: 'Executive Viewer',
      copy: 'Accesses read-only summaries of throughput, accuracy, and fulfilment SLA trends — designed for weekly reviews rather than shift intervention.',
    },
  ],
  designSystem: [
    {
      title: 'Typography',
      copy: 'A restrained sans-serif scale separates operational labels, numeric KPIs, and body detail. Tabular figures align metrics in dense tables without visual noise.',
    },
    {
      title: 'Spacing & Grid',
      copy: 'An 8px base grid supports consistent padding across cards, tables, and filters. Dashboard zones use asymmetric columns to emphasize primary KPIs.',
    },
    {
      title: 'Components',
      copy: 'Status badges, exception banners, scan confirmation toasts, and expandable table rows share interaction states — hover, focus, loading, and error — across the system.',
    },
    {
      title: 'Color & Accessibility',
      copy: 'Neutral surfaces with semantic accent colors for status (on-track, at-risk, blocked). Contrast ratios meet WCAG AA for text and interactive controls.',
    },
  ],
  screens: [
    {
      title: 'Shift Operations Dashboard',
      copy: 'The primary view aggregates receiving progress, active pick waves, shipping backlog, and cycle count exceptions. KPI tiles link directly to filtered task lists rather than generic reports.',
      image: warehouseImages.dashboard,
    },
    {
      title: 'Receiving & Put-Away',
      copy: 'Inbound shipments appear as structured queues with dock assignment, expected quantities, and discrepancy flags. Barcode confirmation is embedded in the row workflow.',
      image: warehouseImages.receiving,
    },
    {
      title: 'Fulfilment Monitor',
      copy: 'Pick priority, wave status, and picker assignment are visible in a single dense table with inline actions — reducing the need to open separate order screens.',
      image: warehouseImages.fulfilment,
    },
  ],
  engineering: [
    {
      title: 'Frontend architecture',
      copy: 'React with route-based code splitting keeps dashboard shells lightweight. Shared layout components handle navigation, notifications, and role context.',
    },
    {
      title: 'API communication',
      copy: 'REST endpoints structured around operational domains — inventory, orders, tasks — with pagination and filter parameters aligned to UI patterns.',
    },
    {
      title: 'Real-time updates',
      copy: 'Polling or websocket channels push exception state changes to the shift dashboard without full page reloads.',
    },
    {
      title: 'Authentication & roles',
      copy: 'Role-based access controls determine visible modules and editable actions — operators see tasks, managers see configuration.',
    },
  ],
  technologies: sharedTech,
  features: [
    {
      title: 'Exception-First KPI Panel',
      problem: 'Supervisors waste time scanning full reports to find blocked operations.',
      solution: 'KPI tiles surface only metrics outside defined thresholds, with one-click drill-down to affected records.',
      value: 'Faster shift intervention and reduced reliance on exported spreadsheets.',
    },
    {
      title: 'Unified Barcode Workflow',
      problem: 'Scan feedback is inconsistent across receiving, picking, and cycle count screens.',
      solution: 'A shared scan component provides confirmation, error recovery, and audit logging in every context.',
      value: 'Higher scan accuracy and fewer training exceptions for floor staff.',
    },
    {
      title: 'Role-Aware Navigation',
      problem: 'Operators see administrative tools they cannot use, increasing cognitive load.',
      solution: 'Navigation adapts to role permissions — showing only relevant modules and actions.',
      value: 'Cleaner interfaces and fewer permission-related support requests.',
    },
  ],
  performance: `Dashboard shells load critical KPI data first, deferring secondary charts and historical trends. Tables use virtualized rendering for large inventory lists. Image and icon assets are optimized; API responses are cached at the query level with stale-while-revalidate patterns for semi-static reference data.

Loading skeletons preserve layout during data fetches — essential in environments where network latency spikes during peak shifts.`,
  accessibility: `Focus order follows operational priority: alerts, primary KPIs, task queues, then secondary navigation. Color is never the sole indicator of status — icons and text labels accompany semantic colors. Form controls in receiving and adjustment flows include clear labels, error descriptions, and keyboard-accessible actions.`,
  roadmap: [
    'Predictive bottleneck alerts based on historical shift patterns',
    'Mobile-native handheld views for floor scanning workflows',
    'Integration hooks for RFID and automated conveyor systems',
    'Offline-capable task queues for connectivity-disrupted zones',
    'Advanced analytics for labour planning and slotting optimization',
  ],
  lessons: `This concept reinforced how enterprise dashboard design is as much about what to hide as what to show. Studying established WMS products revealed that audit completeness often conflicts with operational speed — the design challenge is balancing both.

Building a scalable component system early prevented visual drift across modules. Treating barcode workflows as a shared primitive — not a per-screen afterthought — would be essential in a production implementation.`,
  outcome: `The resulting concept demonstrates how a warehouse operations dashboard can feel calm under pressure — giving supervisors exception-led visibility, operators guided task flows, and managers confidence that underlying data remains auditable.

While not a deployed client system, the project shows product thinking grounded in real warehouse workflows and honest engagement with existing enterprise tools.`,
  gallery: [
    { id: 'dashboard', label: 'Dashboard', image: warehouseImages.dashboard },
    { id: 'receiving', label: 'Receiving', image: warehouseImages.receiving },
    { id: 'fulfilment', label: 'Fulfilment', image: warehouseImages.fulfilment },
  ],
  nav: conceptNavBase,
  closing: sharedClosing,
}
