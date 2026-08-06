'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { company, navItems } from '@/data/content'
import clsx from 'clsx'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [active, setActive] = useState(pathname === '/about' ? 'about' : 'home')
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  useEffect(() => {
    if (pathname === '/about') {
      setActive('about')
      return
    }
    if (pathname === '/contact') {
      setActive('contact')
      return
    }

    const onSection = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (id) setActive(id)
    }
    window.addEventListener('sectionchange', onSection)
    return () => window.removeEventListener('sectionchange', onSection)
  }, [pathname])

  const onNav = (item: (typeof navItems)[number]) => {
    setActive(item.id)

    if (item.href === '/about' || item.href === '/contact' || item.href === '/') {
      router.push(item.href)
      return
    }

    const hash = item.href.includes('#') ? item.href.split('#')[1] : item.id

    if (pathname !== '/') {
      router.push(`/#${hash}`)
      return
    }

    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-2 pt-4">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.15 }}
        className={clsx(
          'pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 px-2 py-2 backdrop-blur-2xl',
          scrolled ? 'bg-white/[0.06] shadow-[0_10px_40px_rgba(0,0,0,0.45)]' : 'bg-white/[0.03]',
        )}
      >
        <Link
          href="/"
          data-cursor="grow"
          onClick={() => setActive('home')}
          className="shrink-0 rounded-full px-4 py-2 font-display text-xs tracking-[0.2em] text-white uppercase"
        >
          {company.name}
        </Link>
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              data-cursor="grow"
              onClick={() => onNav(item)}
              className="group relative shrink-0 overflow-hidden rounded-full px-3.5 py-2 text-xs tracking-wide text-[#FFEB3B] sm:text-sm"
            >
              {isActive && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {!isActive && (
                <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white transition-transform duration-400 group-hover:scale-x-100" />
              )}
              <span
                className={clsx(
                  'relative z-10 transition-colors duration-300',
                  isActive ? 'text-[#0a0a0a]' : 'text-[#FFEB3B] group-hover:text-[#0a0a0a]',
                )}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </motion.nav>
    </div>
  )
}
