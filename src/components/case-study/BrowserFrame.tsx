'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export function BrowserFrame({
  src,
  alt,
  priority = false,
  className = '',
}: {
  src: string
  alt: string
  priority?: boolean
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto w-full max-w-[min(96vw,72rem)] ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <div className="overflow-hidden rounded-[1.25rem] bg-[#111] p-2 shadow-[0_40px_120px_rgba(0,0,0,0.55)] sm:rounded-[1.5rem] sm:p-2.5">
          <div className="flex items-center gap-2 border-b border-white/8 px-3 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="ml-3 h-2 flex-1 rounded-full bg-white/[0.06]" />
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 96vw, 72rem"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-10 left-1/2 h-20 w-[70%] -translate-x-1/2 rounded-[100%] bg-white/[0.06] blur-3xl" />
      </motion.div>
    </motion.div>
  )
}
