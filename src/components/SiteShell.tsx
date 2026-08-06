'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { AmbientBackground } from '@/components/AmbientBackground'
import { CustomCursor } from '@/components/CustomCursor'
import { Navbar } from '@/components/Navbar'
import { SmoothScroll } from '@/components/SmoothScroll'
import { navItems } from '@/data/content'
import type { ReactNode } from 'react'

function useHashScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname !== '/') return
    const hash = window.location.hash.slice(1)
    if (!hash) return

    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 80)

    return () => window.clearTimeout(timer)
  }, [pathname])
}

function useSectionSpy() {
  useEffect(() => {
    const ids = navItems
      .filter((n) => n.href.includes('#') || n.id === 'home')
      .map((n) => n.id)
    const unique = [...new Set(ids)]
    const elements = unique
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.dispatchEvent(
              new CustomEvent('sectionchange', { detail: entry.target.id }),
            )
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export function SiteShell({ children }: { children: ReactNode }) {
  useSectionSpy()
  useHashScroll()

  return (
    <SmoothScroll>
      <CustomCursor />
      <AmbientBackground />
      <Navbar />
      {children}
    </SmoothScroll>
  )
}
