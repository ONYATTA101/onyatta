import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <SectionCurve />
      <Footer />
    </main>
  )
}
