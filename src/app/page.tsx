import { SectionCurve } from '@/components/RevealTitle'
import { FeaturedWork } from '@/sections/FeaturedWork'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { Industries } from '@/sections/Industries'
import { Solutions } from '@/sections/Solutions'
import { Technologies } from '@/sections/Technologies'
import { WhyUs } from '@/sections/WhyUs'

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <SectionCurve />
      <Solutions />
      <SectionCurve flip />
      <FeaturedWork />
      <SectionCurve />
      <Technologies />
      <SectionCurve flip />
      <Industries />
      <SectionCurve flip />
      <WhyUs />
      <SectionCurve />
      <Footer />
    </main>
  )
}
