import type { Metadata } from 'next'
import { ConceptCaseStudy } from '@/components/case-study/ConceptCaseStudy'
import { warehouseCaseStudy } from '@/data/case-studies/warehouse'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Warehouse Dashboard — Concept Case Study',
  description: warehouseCaseStudy.meta.subtitle,
}

export default function WarehouseCaseStudyPage() {
  return (
    <main className="relative bg-black">
      <ConceptCaseStudy data={warehouseCaseStudy} />
      <Footer />
    </main>
  )
}
