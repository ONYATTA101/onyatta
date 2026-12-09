'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PillButton } from '@/components/PillButton'
import { SystemDiagram } from '@/components/SystemDiagram'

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
      className="relative z-10 flex min-h-[100svh] items-center bg-black pad-x pb-[clamp(3rem,8vh,5rem)] pt-[clamp(5.5rem,12vh,7rem)]"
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
      <div className="full-bleed grid w-full items-center gap-[clamp(1.5rem,3vw,2.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,26rem)]">
        <div className="relative z-10 min-w-0">
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="hero-script w-full max-w-[24rem] sm:max-w-[30rem] lg:max-w-[38rem]"
          >
            We build, automate, and connect what slows you down.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-8 max-w-[40rem] space-y-3 text-body-fluid leading-relaxed text-[#B3B3B3]"
          >
            <p>It covers websites, software, AI workflows, ERP setups, and physical networking.</p>
            <p>ONYATTA turns those bottlenecks into operations for businesses and individuals.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <PillButton href="/contact" variant="gold">
              Tell us your bottleneck
            </PillButton>
            <PillButton href="/solutions" variant="quiet">
              Explore solutions
            </PillButton>
          </motion.div>
        </div>

        <motion.div
          style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 1000 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <SystemDiagram />
        </motion.div>
      </div>
    </section>
  )
}
