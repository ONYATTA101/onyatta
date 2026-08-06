'use client'

import { useEffect, useState } from 'react'
import clsx from 'clsx'
import type { CaseStudyNavItem } from '@/data/case-studies/types'

export function CaseStudyChrome({ nav }: { nav: readonly CaseStudyNavItem[] }) {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState<string>(nav[0]?.id ?? 'overview')

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0)

      for (const item of [...nav].reverse()) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight * 0.35) {
          setActive(item.id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [nav])

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-white/10">
        <div
          className="h-full bg-[#FFEB3B] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <aside className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <nav className="pointer-events-auto max-h-[70vh] space-y-2 overflow-y-auto border-l border-white/10 pl-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={clsx(
                'block text-[10px] tracking-[0.16em] uppercase transition-colors',
                active === item.id ? 'text-[#FFEB3B]' : 'text-white hover:text-[#FFEB3B]',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  )
}
