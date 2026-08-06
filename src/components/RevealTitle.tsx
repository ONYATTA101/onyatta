'use client'

import { motion } from 'framer-motion'

const titleEase = [0.22, 1, 0.36, 1] as const

export function RevealTitle({
  children,
  className = '',
}: {
  children: string
  className?: string
}) {
  const words = children.trim().split(/\s+/)

  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-8%' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.05 },
        },
      }}
      className={`font-display text-section w-full max-w-full font-semibold leading-tight tracking-tight text-white ${className}`}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: titleEase },
            },
          }}
          className="mr-[0.28em] inline-block last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </motion.h2>
  )
}

export function SectionCurve({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden
      className={`relative -my-px h-20 w-full overflow-hidden ${flip ? 'rotate-180' : ''}`}
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M0,50 C280,100 520,0 780,50 C1040,100 1260,20 1440,55 L1440,100 L0,100 Z"
          fill="#000000"
          opacity="0.85"
        />
        <path
          d="M0,60 C300,10 560,90 860,45 C1100,15 1280,70 1440,40"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  )
}
