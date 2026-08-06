import type { Metadata } from 'next'
import { ConceptCaseStudy } from '@/components/case-study/ConceptCaseStudy'
import { aiDataCaptureCaseStudy } from '@/data/case-studies/ai-data-capture'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'AI Data Capture Platform — Concept Case Study',
  description: aiDataCaptureCaseStudy.meta.subtitle,
}

export default function AiDataCaptureCaseStudyPage() {
  return (
    <main className="relative bg-black">
      <ConceptCaseStudy data={aiDataCaptureCaseStudy} />
      <Footer />
    </main>
  )
}
