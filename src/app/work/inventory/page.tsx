import type { Metadata } from 'next'
import { ConceptCaseStudy } from '@/components/case-study/ConceptCaseStudy'
import { inventoryCaseStudy } from '@/data/case-studies/inventory'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Inventory Management — Concept Case Study',
  description: inventoryCaseStudy.meta.subtitle,
}

export default function InventoryCaseStudyPage() {
  return (
    <main className="relative bg-black">
      <ConceptCaseStudy data={inventoryCaseStudy} />
      <Footer />
    </main>
  )
}
