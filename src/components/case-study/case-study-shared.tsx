'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-6%' as const },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
}

export function EditorialBlock({
  id,
  label,
  children,
  delay = 0,
}: {
  id: string
  label: string
  children: ReactNode
  delay?: number
}) {
  return (
    <motion.section
      id={id}
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay }}
      className="case-study-section grid gap-8 border-t border-white/10 lg:grid-cols-[minmax(10rem,0.28fr)_minmax(0,1fr)] lg:gap-x-14 xl:gap-x-20"
    >
      <p className="text-eyebrow text-sm tracking-[0.24em] uppercase">{label}</p>
      <div className="max-w-[72ch]">{children}</div>
    </motion.section>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <p className="text-body-fluid leading-[1.85] whitespace-pre-line text-[#B3B3B3]">{children}</p>
  )
}

export function InfoItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.22em] text-white/40 uppercase">{label}</dt>
      <dd className="mt-2 text-sm leading-snug text-white/85">{value}</dd>
    </div>
  )
}
