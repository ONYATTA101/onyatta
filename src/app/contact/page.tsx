import type { Metadata } from 'next'
import { Contact } from '@/sections/Contact'
import { Footer } from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Contact — ONYATTA',
  description:
    'Get in touch to discuss your product vision, constraints, or next project — we respond with clarity and craft.',
}

export default function ContactPage() {
  return (
    <main className="relative pt-[clamp(5rem,12vh,7rem)]">
      <Contact />
      <Footer />
    </main>
  )
}
