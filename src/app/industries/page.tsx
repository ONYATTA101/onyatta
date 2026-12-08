import type { Metadata } from 'next'
import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { Industries } from '@/sections/Industries'

export const metadata: Metadata = {
  title: 'Industries — ONYATTA',
}

export default function IndustriesPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <Industries />
      <SectionCurve flip />
      <Footer />
    </main>
  )
}
