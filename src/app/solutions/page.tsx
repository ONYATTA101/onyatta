import type { Metadata } from 'next'
import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { Solutions } from '@/sections/Solutions'

export const metadata: Metadata = {
  title: 'Solutions — ONYATTA',
}

export default function SolutionsPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <Solutions />
      <SectionCurve flip />
      <Footer />
    </main>
  )
}
