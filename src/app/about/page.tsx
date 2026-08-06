import type { Metadata } from 'next'
import { About } from '@/sections/About'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'About — ONYATTA',
  description:
    'The story behind ONYATTA — building software that solves real business problems through thoughtful engineering.',
}

export default function AboutPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <About />
      <Footer />
    </main>
  )
}
