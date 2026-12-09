'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { PillButton } from '@/components/PillButton'

export function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-[100svh] items-center overflow-hidden bg-black pad-x pb-[clamp(3rem,8vh,5rem)] pt-[clamp(5.5rem,12vh,7rem)]"
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(62%,820px)] lg:block">
        <Image
          src="/hero/onyatta-world.jpg"
          alt="A glass ONYATTA mark above a gold world map"
          fill
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-contain object-right"
        />
      </div>

      <div className="full-bleed relative z-10 w-full">
        <div className="relative min-w-0 lg:max-w-[46rem]">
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

        <div className="relative mt-12 aspect-[16/9] w-full lg:hidden">
          <Image
            src="/hero/onyatta-world.jpg"
            alt="A glass ONYATTA mark above a gold world map"
            fill
            priority
            sizes="100vw"
            className="object-contain object-center"
          />
        </div>
      </div>
    </section>
  )
}
