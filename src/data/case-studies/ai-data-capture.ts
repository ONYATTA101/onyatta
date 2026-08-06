import type { ConceptCaseStudyData } from './types'
import { conceptNavBase } from './types'
import { aiDataCaptureImages } from './image-urls'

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
  'AI',
  'OCR',
  'Git',
  'GitHub',
  'Docker',
  'Cloud deployment',
] as const

export const aiDataCaptureCaseStudy: ConceptCaseStudyData = {
  meta: {
    title: 'AI Data Capture Platform',
    subtitle:
      'Reimagining document processing through intelligent OCR, structured data extraction, and workflow automation.',
    disclaimer,
    heroImage: aiDataCaptureImages.hero,
    designUrl: '#screens',
  },
  info: {
    role: 'Product Designer & Full Stack Developer',
    inspiredBy:
      'Microsoft Document Intelligence, Google Document AI, ABBYY, Rossum',
    status: 'Concept Prototype',
    duration: '2025',
    focus: [
      'OCR Workflows',
      'Document Classification',
      'Human Review',
      'Data Validation',
      'Enterprise Integrations',
    ],
  },
  overview: `Organizations process thousands of invoices, purchase orders, receipts, and identity documents monthly — yet many still rely on manual entry, inconsistent OCR tools, and disconnected validation steps.

This concept explores an AI data capture platform informed by Microsoft Document Intelligence, Google Document AI, ABBYY, and Rossum — comparing how existing solutions handle classification, extraction, confidence scoring, human review, and export to ERP systems.

The objective was to design a workflow where machine extraction and human verification coexist transparently — users trust the system because they can see confidence, correct errors inline, and audit every transformation.`,
  challenge: `Document automation platforms often optimize for demo accuracy on clean samples but struggle in production with skewed scans, multi-page PDFs, and domain-specific field layouts.

Human review queues are treated as failure states rather than designed workflows — reviewers lack context about source documents, extraction confidence, and downstream impact. Validation rules exist but are configured in technical interfaces disconnected from operations teams.

Integration with ERP and accounting systems requires structured exports, yet many UIs stop at JSON download. Low-confidence extractions create silent errors that propagate into financial records.

Operators need batch processing, SLA tracking, and role separation between uploaders, reviewers, and administrators — requirements that generic OCR tools address unevenly.`,
  research: `Competitive analysis mapped end-to-end workflows across leading document AI platforms — upload, classification, field extraction, validation, review, correction, and export.

Microsoft Document Intelligence demonstrated strong layout analysis for invoices and receipts. Google Document AI highlighted scalable API-first architecture. ABBYY showed mature enterprise deployment patterns. Rossum emphasized human-in-the-loop UX for invoice processing teams.

Industry patterns in accounts payable automation informed field prioritization — vendor, date, line items, tax, totals — and the business rules most commonly applied before ERP sync.

Conceptual workflow studies identified the human review step as the highest-leverage UX surface — where accuracy, speed, and audit requirements converge.`,
  strategy: `The platform strategy treated extraction and review as one continuous workflow — not separate products. Upload batches enter a pipeline with visible status; low-confidence fields route to review queues with side-by-side document comparison.

Confidence scoring is exposed at field level with color and numeric indicators — never hidden behind binary pass/fail. Validation rules are configurable through business-friendly rule builders tied to document types.

Export pipelines support structured JSON, CSV, and webhook delivery to ERP endpoints. Administration covers model selection, document templates, user roles, and integration credentials in one governed settings area.`,
  userJourney: [
    {
      role: 'Document Operator',
      copy: 'Uploads batches of invoices or POs, monitors processing status, and resolves format errors before extraction begins.',
    },
    {
      role: 'Review Specialist',
      copy: 'Works through low-confidence queues with document viewer and editable fields — corrections feed back into validation metrics.',
    },
    {
      role: 'Integration Admin',
      copy: 'Maps extracted fields to ERP schemas, configures webhooks, and monitors export success rates with retry controls.',
    },
    {
      role: 'Compliance Auditor',
      copy: 'Reviews immutable processing logs — original document, extracted values, human edits, and export timestamps.',
    },
  ],
  designSystem: [
    {
      title: 'Document Viewer',
      copy: 'Side-by-side layout pairs source PDF with extracted fields — bounding box highlights link selections to field inputs.',
    },
    {
      title: 'Confidence Indicators',
      copy: 'Field-level scores use consistent visual language — high, medium, low — with mandatory review thresholds configurable per document type.',
    },
    {
      title: 'Queue Management',
      copy: 'Review queues support sorting by SLA, document type, and confidence — with batch approve for high-confidence corrections.',
    },
    {
      title: 'Status & Pipeline UX',
      copy: 'Processing stages — uploaded, classified, extracted, validated, exported — use one timeline component across the product.',
    },
  ],
  screens: [
    {
      title: 'Processing Dashboard',
      copy: 'Overview of batch status, queue depth, average confidence, and export success — with alerts for SLA breaches.',
      image: aiDataCaptureImages.dashboard,
    },
    {
      title: 'Human Review Workspace',
      copy: 'Split view for document and fields with inline correction, rejection reasons, and keyboard shortcuts for high-volume reviewers.',
      image: aiDataCaptureImages.review,
    },
    {
      title: 'Validation & Export Rules',
      copy: 'Rule builder for field validation and ERP mapping — bridging operations language with technical export schemas.',
      image: aiDataCaptureImages.export,
    },
  ],
  engineering: [
    {
      title: 'OCR pipeline',
      copy: 'Async job queue processes uploads through classification and extraction services — with retry and dead-letter handling.',
    },
    {
      title: 'Confidence & validation',
      copy: 'Server-side validation applies business rules post-extraction; low-confidence records route to review automatically.',
    },
    {
      title: 'Audit logging',
      copy: 'Immutable event log captures every state transition, human edit, and export attempt for compliance review.',
    },
    {
      title: 'Integration layer',
      copy: 'Webhook and REST export adapters map canonical document models to customer ERP field schemas.',
    },
  ],
  technologies: sharedTech,
  features: [
    {
      title: 'Field-Level Confidence Review',
      problem: 'Reviewers re-check entire documents when only a few fields are uncertain.',
      solution: 'Queue sorts by low-confidence fields with direct jump-to-highlight in the source document.',
      value: 'Faster review cycles and higher throughput without sacrificing accuracy.',
    },
    {
      title: 'Document Type Templates',
      problem: 'Generic OCR models miss layout-specific fields on invoices vs. purchase orders.',
      solution: 'Template library defines expected fields, validation rules, and export mappings per document class.',
      value: 'Higher extraction accuracy and simpler onboarding for new document types.',
    },
    {
      title: 'Governed Export Pipeline',
      problem: 'Failed ERP syncs are discovered days later during reconciliation.',
      solution: 'Export status dashboard with retry, error detail, and quarantine for manual resolution.',
      value: 'Reliable downstream integration and fewer silent data failures.',
    },
  ],
  performance: `Large PDFs process asynchronously — users receive progress updates rather than blocking requests. Thumbnails and first-page previews load immediately for review queues. Extraction results stream field-by-field where models support partial response. Client bundles code-split review and admin surfaces separately.`,
  accessibility: `Review workspace supports keyboard navigation between fields and document regions. Confidence indicators include text labels, not color alone. Upload flows provide clear error messages for unsupported formats and size limits.`,
  roadmap: [
    'Custom model training from corrected review data',
    'Mobile capture for receipt and field document scanning',
    'Multi-language extraction with locale-specific validation',
    'Real-time collaboration for multi-reviewer teams',
    'Analytics on extraction accuracy trends by vendor and document type',
  ],
  lessons: `Document AI products live or die on review UX — automation rates matter, but human correction must feel efficient and auditable. Comparing established platforms clarified that confidence transparency builds trust more than marketing accuracy claims.

Designing export and validation as first-class surfaces — not backend afterthoughts — is essential for enterprise adoption.`,
  outcome: `This concept presents a document capture platform where AI extraction and human review work as one system — giving operations teams visibility into confidence, control over validation, and reliable paths to ERP integration.

It demonstrates product thinking in a technically complex domain, grounded in real platform capabilities and honestly framed as independent design exploration.`,
  gallery: [
    { id: 'dashboard', label: 'Dashboard', image: aiDataCaptureImages.dashboard },
    { id: 'review', label: 'Review Workspace', image: aiDataCaptureImages.review },
    { id: 'export', label: 'Export Rules', image: aiDataCaptureImages.export },
  ],
  nav: conceptNavBase,
  closing: sharedClosing,
}
