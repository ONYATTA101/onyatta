export type CaseStudyNavItem = { id: string; label: string }

export type ConceptScreen = {
  title: string
  copy: string
  image: string
}

export type ConceptFeature = {
  title: string
  problem: string
  solution: string
  value: string
}

export type ConceptCaseStudyData = {
  meta: {
    title: string
    subtitle: string
    disclaimer: string
    heroImage: string
    prototypeUrl?: string
    designUrl?: string
    githubUrl?: string
  }
  info: {
    role: string
    inspiredBy: string
    status: string
    duration: string
    focus: readonly string[]
  }
  overview: string
  challenge: string
  research: string
  strategy: string
  userJourney: readonly { role: string; copy: string }[]
  designSystem: readonly { title: string; copy: string }[]
  screens: readonly ConceptScreen[]
  engineering: readonly { title: string; copy: string }[]
  technologies: readonly string[]
  features: readonly ConceptFeature[]
  performance: string
  accessibility: string
  roadmap: readonly string[]
  lessons: string
  outcome: string
  gallery: readonly { id: string; label: string; image: string }[]
  github?: {
    repoName: string
    description: string
    languages: readonly string[]
    architecture: readonly string[]
    commits: readonly string[]
  }
  nav: readonly CaseStudyNavItem[]
  closing: {
    headline: string
    subline: string
    ctaTitle: string
    ctaButton: string
  }
}

export const conceptNavBase: readonly CaseStudyNavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'research', label: 'Research' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'journey', label: 'User Journey' },
  { id: 'design-system', label: 'Design System' },
  { id: 'screens', label: 'Interface' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'technologies', label: 'Stack' },
  { id: 'features', label: 'Features' },
  { id: 'performance', label: 'Performance' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'gallery', label: 'Gallery' },
]
