import { aiDataCaptureImages, enterpriseImages, inventoryImages, warehouseImages } from '@/data/case-studies/image-urls'

export const company = {
  name: 'ONYATTA',
  tagline: 'Digital products & enterprise software',
  pitch:
    'We design and engineer modern software, platforms, and digital experiences that help businesses move with clarity and confidence.',
} as const

export const socialLinks = [
  {
    id: 'instagram',
    label: 'Instagram',
    username: '_.onyata',
    href: 'https://instagram.com/_.onyata',
  },
  {
    id: 'snapchat',
    label: 'Snapchat',
    username: 'onyatta19',
    href: 'https://www.snapchat.com/add/onyatta19',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    username: null,
    href: null,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    username: null,
    href: null,
  },
] as const

export const navItems = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'solutions', label: 'Solutions', href: '/#solutions' },
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'industries', label: 'Industries', href: '/#industries' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
] as const

export const solutions = [
  {
    id: 'business-websites',
    title: 'Business Websites',
    subtitle: 'Sites that capture insight, not just attention',
    description:
      'We build websites for businesses that do more than look premium — they capture the right signals from every visit so leaders can understand demand, intent, and performance, then decide with confidence.',
    advantages: [
      'Lead & inquiry capture tied to real business goals',
      'Visitor behaviour, journey, and conversion insights',
      'Campaign, channel, and content performance visibility',
      'Decision-ready dashboards from site data',
    ],
    cta: 'Plan your business website',
    image: '/solutions/business-websites.png',
    imageAlt: 'Desktop monitor showcasing a modern corporate business website',
  },
  {
    id: 'digital-automation',
    title: 'Digital Automation & Integration',
    subtitle: 'Connect systems. Remove manual work.',
    description:
      'We automate business processes and integrate the tools your team already uses — so information moves cleanly between platforms, tasks run without friction, and operations stay consistent at scale.',
    advantages: [
      'Workflow automation across departments',
      'System-to-system integrations and APIs',
      'Fewer manual handoffs and fewer errors',
      'Faster operations with clearer process visibility',
    ],
    cta: 'Explore automation',
    image: '/solutions/digital-automation.png',
    imageAlt: 'Bright operations room with monitors showing automated workflows and integrations',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    subtitle: 'Intelligence that supports better decisions',
    description:
      'We bring AI into your business where it creates real leverage — surfacing patterns, recommendations, and decision support from your own data so leaders act faster with greater confidence.',
    advantages: [
      'AI-assisted insights from business data',
      'Decision support embedded in daily workflows',
      'Smarter forecasting, prioritization, and alerts',
      'Practical AI adoption tailored to your operations',
    ],
    cta: 'Discuss AI for your business',
    image: '/solutions/ai-integration.png',
    imageAlt: 'Bright executive workspace with AI analytics and decision insights on screen',
  },
  {
    id: 'data-capture',
    title: 'Data Capture & Utilization',
    subtitle: 'Turn business activity into usable intelligence',
    description:
      'We help businesses capture, structure, and use their data — from websites, operations, and customer touchpoints — so raw activity becomes clear insight that drives better decisions.',
    advantages: [
      'Structured capture from sites, apps, and workflows',
      'Clean data pipelines ready for analysis',
      'Dashboards that show what matters now',
      'Utilization strategies that support growth decisions',
    ],
    cta: 'Unlock your data',
    image: '/solutions/data-capture.png',
    imageAlt: 'Bright analytics room with KPI dashboards and business data visualizations',
  },
] as const

export const projects = [
  {
    id: 'evolabs',
    title: 'Evolabs Website',
    subtitle: 'Brand & Product Presence',
    story:
      'A high-conversion marketing experience with immersive storytelling and a visual system that reflects a forward-looking tech brand.',
    results: ['Stronger brand clarity', 'Higher engagement depth', 'Production-ready motion system'],
    technologies: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    cta: 'View case study',
    caseStudyUrl: '/work/evolabs',
    projectType: 'production' as const,
    image: '/work/evolabs/solutions.png',
  },
  {
    id: 'warehouse',
    title: 'Warehouse Dashboard',
    subtitle: 'Concept Enterprise Dashboard Redesign',
    projectType: 'concept' as const,
    story:
      'An independent redesign exploring real-time warehouse operations — informed by ERPNext, Odoo, and SAP Fiori workflows.',
    results: ['Exception-first KPI design', 'Role-aware navigation', 'Barcode workflow clarity'],
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    cta: 'View case study',
    caseStudyUrl: '/work/warehouse',
    image: warehouseImages.hero,
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    subtitle: 'Concept Product Design Case Study',
    projectType: 'concept' as const,
    story:
      'A concept platform for multi-location stock management — purchase orders, transfers, adjustments, and audit-ready ledgers.',
    results: ['Unified transaction model', 'Inline approval flows', 'Multi-location transfers'],
    technologies: ['TypeScript', 'NestJS', 'Prisma', 'Redis'],
    cta: 'View case study',
    caseStudyUrl: '/work/inventory',
    image: inventoryImages.hero,
  },
  {
    id: 'enterprise',
    title: 'Enterprise Software',
    subtitle: 'Concept Enterprise Platform Redesign',
    projectType: 'concept' as const,
    story:
      'An independent exploration of modular enterprise SaaS — navigation, permissions, search, and scalable design systems.',
    results: ['Platform shell IA', 'Explainable permissions', 'Module context preservation'],
    technologies: ['React', 'API Design', 'Auth', 'Cloud'],
    cta: 'View case study',
    caseStudyUrl: '/work/enterprise',
    image: enterpriseImages.hero,
  },
  {
    id: 'ai-data-capture',
    title: 'AI Data Capture Platform',
    subtitle: 'Concept Product Case Study',
    projectType: 'concept' as const,
    story:
      'A document automation concept informed by Microsoft Document Intelligence, Google Document AI, ABBYY, and Rossum — OCR, review, and ERP export.',
    results: [
      'Human-in-the-loop review UX',
      'Field-level confidence scoring',
      'Governed export pipeline',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'OCR', 'AI'],
    cta: 'View case study',
    caseStudyUrl: '/work/ai-data-capture',
    image: aiDataCaptureImages.hero,
  },
  {
    id: 'ai-business-automation',
    title: 'AI Business Automation',
    subtitle: 'Business Automation',
    story:
      'A modern automation platform that connects business systems, automates workflows, integrates with ERP and CRM solutions, and uses AI to streamline repetitive business operations.',
    results: [
      'Automated workflows',
      'AI-assisted decision making',
      'ERP & CRM integrations',
      'Reduced operational costs',
      'Increased productivity',
      'Faster approvals',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'REST API', 'AI'],
    cta: 'View case study',
    image: '/work/automation.png',
  },
] as const

export const industries = [
  {
    name: 'Logistics & Warehousing',
    copy: 'Visibility, throughput, and control across complex operational environments — with automation and live data that help teams decide faster on the floor.',
    solutionIds: ['digital-automation', 'ai-integration', 'data-capture'] as const,
  },
  {
    name: 'Retail Websites',
    copy: 'Commerce-ready retail websites that showcase products, capture customer intent, and turn browsing behaviour into decisions on stock, campaigns, and growth.',
    solutionIds: ['business-websites', 'data-capture', 'ai-integration'] as const,
  },
  {
    name: 'Retail & Inventory Operations',
    copy: 'Stock intelligence, fulfillment workflows, and systems that stay accurate at scale — connected to your website and sales channels.',
    solutionIds: ['digital-automation', 'data-capture', 'ai-integration'] as const,
  },
  {
    name: 'Professional Services',
    copy: 'Business websites, client portals, and delivery platforms that capture demand and streamline how service firms operate and decide.',
    solutionIds: ['business-websites', 'digital-automation', 'data-capture'] as const,
  },
  {
    name: 'Technology Brands',
    copy: 'Product marketing sites and digital experiences that prove craftsmanship while capturing pipeline and engagement insight.',
    solutionIds: ['business-websites', 'data-capture', 'ai-integration'] as const,
  },
  {
    name: 'Enterprise Operations',
    copy: 'Approvals, reporting, and secure platforms for organizations that cannot afford downtime — powered by integration, AI support, and usable data.',
    solutionIds: ['digital-automation', 'ai-integration', 'data-capture'] as const,
  },
] as const

export const processSteps = [
  { name: 'Discover', copy: 'Align on goals, constraints, and the outcomes that matter.' },
  { name: 'Research', copy: 'Understand users, systems, and the operational reality.' },
  { name: 'Design', copy: 'Shape clear interfaces, flows, and interaction models.' },
  { name: 'Develop', copy: 'Build resilient software with clean architecture.' },
  { name: 'Deploy', copy: 'Ship with confidence — monitored, tested, production-ready.' },
  { name: 'Support', copy: 'Iterate, maintain, and evolve as the business grows.' },
] as const

export const whyUs = [
  {
    title: 'Craft as strategy',
    copy: 'We treat interface and engineering quality as a business advantage — not decoration.',
  },
  {
    title: 'Systems thinking',
    copy: 'Products are designed as living systems: data, permissions, workflows, and experience together.',
  },
  {
    title: 'Enterprise readiness',
    copy: 'Security, reliability, and maintainability are foundations — not afterthoughts.',
  },
  {
    title: 'Clarity under complexity',
    copy: 'We turn ambiguous problems into elegant software teams can actually operate.',
  },
] as const

export const about = {
  headline: 'Building software that solves real business problems.',
  founderName: 'Christopher Martin Onyatta',
  founderRole: 'Founder & Principal Engineer',
  founderImage: '/about/story.jpg',
  galleryImages: [
    '/about/experience.jpg',
    '/about/expertise.jpg',
    '/about/philosophy.jpg',
    '/about/goals.jpg',
    '/about/beyond.jpg',
    '/about/clients.jpg',
  ] as const,
  intro: [
    'Rather than chasing trends, I focus on creating software that businesses can rely on every day. From enterprise systems and automation platforms to modern websites and AI-powered solutions, I enjoy turning complex ideas into products that are fast, simple, and enjoyable to use.',
    "I believe good software isn't just functional—it should feel effortless.",
  ],
  story: [
    'I started my journey in technology through curiosity.',
    'Over time that curiosity evolved into designing websites, building software platforms, creating automation systems, and learning how businesses actually operate behind the scenes.',
    'Today I focus on helping companies digitize their operations, improve customer experiences, and automate repetitive work through thoughtful software engineering.',
    'Every project I build is approached with the mindset of creating something that delivers measurable value rather than simply writing code.',
  ],
  experienceIntro:
    "I've worked across multiple areas of software development, allowing me to understand both the technical and business side of digital products.",
  experience: [
    'Enterprise Software Development',
    'Inventory & Warehouse Management Systems',
    'Business Process Automation',
    'AI Integrations',
    'Modern Website Design',
    'Backend APIs',
    'Database Architecture',
    'User Experience Design',
  ],
  experienceOutro:
    'Rather than specializing in only one technology, I enjoy building complete products from concept to deployment.',
  expertiseIntro:
    'I build modern digital products using technologies that are reliable, scalable, and maintainable.',
  expertise: [
    { label: 'Frontend', items: 'HTML • CSS • JavaScript • React • Next.js • Tailwind CSS' },
    { label: 'Backend', items: 'Node.js • Express • PHP • REST APIs' },
    { label: 'Database', items: 'PostgreSQL • MySQL • JSON-based systems' },
    { label: 'Infrastructure', items: 'Linux • Nginx • Docker • Kubernetes' },
    { label: 'Tools', items: 'Git • GitHub • Figma • Strapi CMS' },
  ],
  philosophy: [
    'Technology should make work easier.',
    'Every interface should have a purpose.',
    'Every workflow should remove friction.',
    "Every automation should save someone's time.",
    "That's the standard I aim for in every project I build.",
  ],
  goalsIntro: 'My ambition is to build software that businesses genuinely depend on.',
  goalsFocus: [
    'Enterprise Platforms',
    'Artificial Intelligence',
    'Business Automation',
    'Logistics Technology',
    'Digital Transformation',
    'Scalable SaaS Products',
  ],
  goalsOutro:
    'Long-term, I want to create products that improve how organizations operate while continuing to collaborate with companies looking for thoughtful software solutions.',
  beyondWork: [
    "Outside of software, I'm a huge sports fan.",
    'Following professional basketball and football has taught me lessons about teamwork, consistency, preparation, and performing under pressure—qualities that translate directly into how I approach projects.',
  ],
  teams: [
    {
      name: 'Los Angeles Lakers',
      logo: '/teams/lakers.svg',
    },
    {
      name: 'Manchester City',
      logo: '/teams/manchester-city.svg',
    },
  ],
  clientsIntro: 'Clients work with me because I value clarity as much as code.',
  clientsExpect: [
    'Clear communication',
    'Thoughtful problem solving',
    'Reliable delivery',
    'Modern, maintainable code',
    'Attention to detail',
    'Long-term thinking',
  ],
  clientsOutro:
    "My goal isn't simply to complete projects—it's to build software that continues creating value long after launch.",
  closingHeadline: "Let's build something meaningful.",
  closingCopy:
    "Whether you're starting from an idea, redesigning an existing product, or scaling an enterprise platform, I'd love to help turn your vision into software that people enjoy using.",
} as const
