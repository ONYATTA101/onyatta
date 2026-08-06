import type { Metadata } from 'next'
import { EvolabsCaseStudy } from '@/sections/case-study/EvolabsCaseStudy'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Evolabs Digital Transformation — ONYATTA',
  description:
    'A premium enterprise website redesign for Evolabs — research, design, engineering, and deployment of a modern digital presence.',
}

export default function EvolabsCaseStudyPage() {
  return (
    <main className="relative bg-black">
      <EvolabsCaseStudy />
      <Footer />
    </main>
  )
}
