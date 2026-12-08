'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    document.documentElement.classList.add('lenis', 'lenis-smooth')

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    setReady(true)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove('lenis', 'lenis-smooth')
    }
  }, [])

  useEffect(() => {
    const scrollToStart = () => {
      const hash = window.location.hash.slice(1)
      const lenis = lenisRef.current
      const target = hash ? document.getElementById(hash) : null

      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -112, immediate: true })
        else target.scrollIntoView()
        return
      }

      if (lenis) lenis.scrollTo(0, { immediate: true })
      window.scrollTo(0, 0)
    }

    const timer = window.setTimeout(scrollToStart, 80)
    return () => window.clearTimeout(timer)
  }, [pathname, ready])

  return <div data-lenis-ready={ready}>{children}</div>
}
