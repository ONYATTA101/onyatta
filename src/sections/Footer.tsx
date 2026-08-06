'use client'

import { motion } from 'framer-motion'
import { company } from '@/data/content'

export function Footer() {
  return (
    <footer className="relative z-10 pad-x pb-[clamp(1.5rem,4vw,2.5rem)]">
      <div className="relative full-bleed overflow-hidden rounded-[var(--radius-island)] border border-white/10 bg-gradient-to-br from-white/10 via-black to-white/[0.03] px-[clamp(1rem,2.5vw,2rem)] py-[clamp(2rem,5vh,3.25rem)] text-center backdrop-blur-xl">
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[80%] -translate-x-1/2 rounded-[100%] bg-white/10 blur-[80px]" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-display text-white"
        >
          {company.name}
        </motion.p>
        <p className="mt-3 text-body-fluid text-[#B3B3B3]">{company.tagline}</p>
        <p className="mt-8 text-xs tracking-wide text-white/35">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
