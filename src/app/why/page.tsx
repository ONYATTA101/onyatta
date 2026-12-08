import type { Metadata } from 'next'
import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { WhyUs } from '@/sections/WhyUs'

export const metadata: Metadata = {
  title: 'Why Choose Us — ONYATTA',
}

export default function WhyPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <WhyUs />
      <SectionCurve />
      <Footer />
    </main>
  )
}
