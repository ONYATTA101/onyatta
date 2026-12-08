import type { Metadata } from 'next'
import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { FeaturedWork } from '@/sections/FeaturedWork'

export const metadata: Metadata = {
  title: 'Work — ONYATTA',
}

export default function WorkPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <FeaturedWork />
      <SectionCurve />
      <Footer />
    </main>
  )
}
