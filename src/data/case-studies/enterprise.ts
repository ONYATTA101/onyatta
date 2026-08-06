import type { ConceptCaseStudyData } from './types'
import { conceptNavBase } from './types'
import { enterpriseImages } from './image-urls'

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
  'Cloud deployment',
  'Git',
  'GitHub',
  'Docker',
] as const

export const enterpriseCaseStudy: ConceptCaseStudyData = {
  meta: {
    title: 'Enterprise Software Platform',
    subtitle:
      'Creating a modern enterprise platform capable of supporting complex business operations through scalable architecture and exceptional user experience.',
    disclaimer,
    heroImage: enterpriseImages.hero,
    designUrl: '#screens',
  },
  info: {
    role: 'Product Designer & Systems Architect',
    inspiredBy: 'Salesforce, ServiceNow, Microsoft Dynamics',
    status: 'Concept Prototype',
    duration: '2025',
    focus: [
      'Information Architecture',
      'Role-Based Access',
      'Global Navigation',
      'Modular Systems',
      'Enterprise UX',
    ],
  },
  overview: `Enterprise SaaS platforms must serve diverse roles — administrators, managers, operators, and executives — within a single coherent product. When navigation, permissions, and module boundaries are poorly structured, users compensate with workarounds, shadow IT, and fragmented workflows.

This concept case study explores a modern enterprise platform redesign informed by patterns in Salesforce, ServiceNow, and Microsoft Dynamics — focusing on how information architecture, global navigation, and modular design systems can reduce friction across complex organizations.

The work addresses a common enterprise challenge: feature richness without usability collapse. Modules for CRM, service management, reporting, and administration must feel connected while remaining independently scalable.`,
  challenge: `Large organizations struggle with platform sprawl — dozens of modules, inconsistent UI patterns, and permission models that are powerful but opaque. New users face steep learning curves; experienced users develop personal navigation shortcuts that break when the product updates.

Global search often returns irrelevant results because metadata and entity relationships are poorly exposed. Notifications overwhelm without prioritization. Settings and admin tools are scattered, making governance difficult for IT teams.

Responsive design is frequently an afterthought — field teams on tablets encounter desktop layouts that hide critical actions. Accessibility compliance exists in documentation but inconsistently in execution.`,
  research: `Analysis of leading enterprise platforms examined navigation models, settings architecture, role management, and dashboard personalization patterns.

Salesforce's app-based navigation demonstrated how modular products can feel unified through consistent shell UI. ServiceNow highlighted ITSM workflow depth and the importance of contextual record pages. Dynamics illustrated integration between business modules and reporting layers.

Enterprise UX literature on mental models and progressive disclosure informed decisions about when to show advanced configuration versus guided defaults.

Conceptual stakeholder mapping identified four persistent user archetypes — admin, manager, operator, executive — each with distinct entry points and permission boundaries that the IA needed to respect.`,
  strategy: `The redesign strategy established a platform shell — persistent global navigation, search, notifications, and user context — with pluggable modules beneath it.

Information architecture grouped capabilities by user intent and role, not internal engineering boundaries. Role-based access was visualized clearly — users see why actions are disabled rather than encountering silent failures.

A modular design system defined shell components separately from module-specific patterns, enabling teams to ship features without visual fragmentation. Search was scoped by entity type with filter chips reflecting permission boundaries.

Responsive layouts prioritized task completion on tablet widths — common in field service and warehouse back-office environments.`,
  userJourney: [
    {
      role: 'Platform Administrator',
      copy: 'Configures org structure, roles, integrations, and module enablement through a centralized admin hub with clear dependency mapping.',
    },
    {
      role: 'Department Manager',
      copy: 'Uses personalized dashboards combining module KPIs, team workload, and approval queues — switching modules without losing context.',
    },
    {
      role: 'Operator',
      copy: 'Works primarily within assigned queues and record detail pages — guided actions, minimal navigation depth, and clear task completion states.',
    },
    {
      role: 'Executive',
      copy: 'Accesses read-only summary views and scheduled reports — designed for strategic review with drill-down delegated to managers.',
    },
  ],
  designSystem: [
    {
      title: 'Platform Shell',
      copy: 'Global header, sidebar, command palette, and notification center share one interaction language across all modules.',
    },
    {
      title: 'Record Pages',
      copy: 'Consistent layouts for entity detail — summary rail, activity timeline, related records, and contextual actions.',
    },
    {
      title: 'Permission UX',
      copy: 'Disabled actions explain missing permissions. Role indicators appear in navigation without exposing sensitive config.',
    },
    {
      title: 'Search & Filters',
      copy: 'Scoped search with entity type tabs, recent items, and saved views — reducing hunt-and-peck navigation.',
    },
  ],
  screens: [
    {
      title: 'Unified Home Dashboard',
      copy: 'Role-personalized landing with module widgets, pending approvals, and recent records — replacing generic static homepages.',
      image: enterpriseImages.home,
    },
    {
      title: 'Global Search & Command',
      copy: 'Search spans permitted entities with type filters and keyboard-first navigation — inspired by modern productivity tools, adapted for enterprise data.',
      image: enterpriseImages.search,
    },
    {
      title: 'Administration Hub',
      copy: 'Centralized settings organized by domain — users, security, integrations, modules — with dependency warnings before destructive changes.',
      image: enterpriseImages.admin,
    },
  ],
  engineering: [
    {
      title: 'Modular frontend',
      copy: 'Micro-frontend boundaries allow module teams to deploy independently while sharing the platform shell and design tokens.',
    },
    {
      title: 'Authentication & RBAC',
      copy: 'JWT-based auth with fine-grained permission checks at route and component levels — enforced consistently client and server side.',
    },
    {
      title: 'Scalable APIs',
      copy: 'GraphQL or REST BFF layers aggregate module data for dashboard widgets without N+1 client requests.',
    },
    {
      title: 'Cloud deployment',
      copy: 'Containerized services with environment-specific config, health checks, and horizontal scaling for peak enterprise load.',
    },
  ],
  technologies: sharedTech,
  features: [
    {
      title: 'Context-Preserving Module Switch',
      problem: 'Users lose place when moving between CRM, service, and admin modules.',
      solution: 'Module switcher preserves recent records and open tasks in a session rail.',
      value: 'Reduced context switching and faster cross-module workflows.',
    },
    {
      title: 'Explainable Permissions',
      problem: 'Users cannot tell why actions are unavailable, leading to support tickets.',
      solution: 'Inline permission hints link to the relevant role or policy (for authorized viewers).',
      value: 'Lower admin support burden and improved user trust.',
    },
    {
      title: 'Prioritized Notifications',
      problem: 'Notification centers become unread graveyards of low-value alerts.',
      solution: 'Tiered notifications with digest mode and action-required filtering.',
      value: 'Higher response rates on critical approvals and SLA breaches.',
    },
  ],
  performance: `Platform shell loads independently of module bundles — users see navigation and skeleton content immediately. Module code splits by route. Dashboard widgets fetch in parallel with staggered rendering to avoid layout thrash. Static assets served via CDN with long-cache headers.`,
  accessibility: `Shell navigation is fully keyboard operable with visible focus rings. Command palette supports screen reader announcements. Record pages use semantic headings and landmark regions. Form validation follows WCAG guidelines with programmatic error association.`,
  roadmap: [
    'AI-assisted record summarization for long case histories',
    'Mobile-native apps for field operator workflows',
    'Marketplace for third-party module extensions',
    'Advanced analytics workspace with governed data models',
    'Offline sync for low-connectivity field environments',
  ],
  lessons: `Enterprise platform design is governance design — permissions, audit, and settings UX matter as much as feature screens. This concept reinforced that modular architecture must be visible in navigation, not just in code.

Studying mature SaaS products revealed that consistency of shell experience is what makes modularity feel intentional rather than fragmented.`,
  outcome: `The concept demonstrates how a modern enterprise platform can feel navigable at scale — giving each role a clear entry point, preserving context across modules, and maintaining the security rigor organizations require.

It serves as a portfolio exploration of enterprise information architecture and systems UX, transparently presented as independent design research.`,
  gallery: [
    { id: 'home', label: 'Home Dashboard', image: enterpriseImages.home },
    { id: 'search', label: 'Global Search', image: enterpriseImages.search },
    { id: 'admin', label: 'Administration', image: enterpriseImages.admin },
  ],
  nav: conceptNavBase,
  closing: sharedClosing,
}
