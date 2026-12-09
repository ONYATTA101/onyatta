'use client'

import { motion } from 'framer-motion'
import clsx from 'clsx'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold' | 'quiet'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
  external?: boolean
}

export function PillButton({
  children,
  href,
  variant = 'primary',
  className,
  type = 'button',
  disabled,
  onClick,
  external,
}: Props) {
  const classes = clsx(
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide disabled:pointer-events-none disabled:opacity-50',
    variant === 'primary' && 'border border-white/15 text-[#FFEB3B]',
    variant === 'secondary' && 'border border-white/20 bg-white/[0.04] text-[#FFEB3B]',
    variant === 'ghost' && 'border border-white/10 text-[#FFEB3B]',
    variant === 'gold' && 'border border-[#d4af37] bg-[#d4af37] text-[#0a0a0a]',
    variant === 'quiet' && 'border border-white/15 bg-transparent text-white',
    className,
  )

  const fill = (
    <>
      <span
        className={clsx(
          'absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100',
          variant === 'gold'
            ? 'bg-[#f0e2a4]'
            : variant === 'primary'
              ? 'bg-white'
              : variant === 'secondary'
                ? 'bg-white/15'
                : 'bg-white/10',
        )}
      />
      <span
        className={clsx(
          'relative z-10 transition-colors duration-300',
          variant === 'gold'
            ? 'text-[#0a0a0a]'
            : variant === 'quiet'
              ? 'text-white'
              : variant === 'primary'
                ? 'group-hover:text-[#0a0a0a]'
                : 'group-hover:text-[#FFF176]',
        )}
      >
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        data-cursor="grow"
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={classes}
      >
        {fill}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-cursor="grow"
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={classes}
    >
      {fill}
    </motion.button>
  )
}
