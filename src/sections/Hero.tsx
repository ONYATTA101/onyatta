'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { company } from '@/data/content'
import { PillButton } from '@/components/PillButton'

export function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotateX = useTransform(sy, [-40, 40], [8, -8])
  const rotateY = useTransform(sx, [-40, 40], [-10, 10])
  const shiftX = useTransform(sx, [-40, 40], [-18, 18])
  const shiftY = useTransform(sy, [-40, 40], [-12, 12])

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-[60svh] items-center bg-black pad-x pb-[clamp(2.4rem,6vh,4.2rem)] pt-[clamp(4.2rem,8.4vh,6rem)]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - (rect.left + rect.width / 2)) / 18)
        my.set((e.clientY - (rect.top + rect.height / 2)) / 18)
      }}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <div className="full-bleed grid w-full items-center gap-[clamp(1rem,2vw,1.75rem)] lg:grid-cols-[minmax(0,1fr)_minmax(8.5rem,15rem)]">
        <div className="relative z-10 min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-eyebrow mb-5 text-sm tracking-[0.28em] uppercase"
          >
            {company.tagline}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display w-full text-[clamp(2rem,4.15vw,4.7rem)] leading-[0.98] font-semibold tracking-tight"
          >
            Software for websites, automation, and usable data.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-8 max-w-[48rem] text-body-fluid leading-relaxed text-[#B3B3B3]"
          >
            Built for operations, retail, and service firms. {company.name} makes the
            automation and the record the business decides from.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <PillButton href="/solutions">Explore solutions</PillButton>
            <PillButton href="/contact" variant="ghost">
              Start a project
            </PillButton>
          </motion.div>
        </div>

        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className="relative mx-auto w-[min(52vw,220px)] max-w-full lg:w-full"
        >
          <motion.div
            style={{ x: shiftX, y: shiftY }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative aspect-square w-full"
          >
            <Image
              src="/hero/logo.png"
              alt={`${company.name} — Software, Systems, Experience`}
              fill
              priority
              sizes="(max-width: 1024px) 85vw, 400px"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
