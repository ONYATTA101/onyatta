import type { Metadata } from 'next'
import { ConceptCaseStudy } from '@/components/case-study/ConceptCaseStudy'
import { enterpriseCaseStudy } from '@/data/case-studies/enterprise'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Enterprise Software — Concept Case Study',
  description: enterpriseCaseStudy.meta.subtitle,
}

export default function EnterpriseCaseStudyPage() {
  return (
    <main className="relative bg-black">
      <ConceptCaseStudy data={enterpriseCaseStudy} />
      <Footer />
    </main>
  )
}
