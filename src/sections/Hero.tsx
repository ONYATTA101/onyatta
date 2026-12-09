'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { PillButton } from '@/components/PillButton'

export function Hero() {
  return (
    <section id="home" className="relative z-10 min-h-[100svh] overflow-hidden bg-black">
      <Image
        src="/hero/onyatta-world.jpg"
        alt="A gold globe and world map on a dark stage"
        width={1024}
        height={384}
        priority
        unoptimized
        sizes="100vw"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-auto w-full -translate-y-1/2"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black from-10% via-black/45 via-42% to-transparent" />

      <div className="relative z-10 flex min-h-[100svh] items-center pad-x py-[clamp(5.5rem,12vh,7rem)]">
        <div className="full-bleed w-full">
          <div className="relative min-w-0 max-w-[46rem]">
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
        </div>
      </div>
    </section>
  )
}
