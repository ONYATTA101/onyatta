import { SectionCurve } from '@/components/RevealTitle'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { HomeIndex } from '@/sections/HomeIndex'

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <SectionCurve />
      <HomeIndex />
      <SectionCurve flip />
      <Footer />
    </main>
  )
}
