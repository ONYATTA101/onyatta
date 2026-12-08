import type { Metadata } from 'next'
import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { Technologies } from '@/sections/Technologies'

export const metadata: Metadata = {
  title: 'Technologies — ONYATTA',
}

export default function TechnologiesPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <Technologies />
      <SectionCurve flip />
      <Footer />
    </main>
  )
}
