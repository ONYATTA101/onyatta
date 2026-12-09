import type { Metadata } from 'next'
import { Caveat, Inter, Space_Grotesk } from 'next/font/google'
import { SiteShell } from '@/components/SiteShell'
import './globals.css'

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const script = Caveat({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-script',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ONYATTA — Digital Products & Enterprise Software',
  description:
    'ONYATTA designs and engineers modern software, platforms, and digital experiences for ambitious businesses.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${script.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-white">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
