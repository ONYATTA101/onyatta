'use client'

import { motion } from 'framer-motion'
import { processSteps } from '@/data/content'
import { RevealTitle } from '@/components/RevealTitle'

export function Process() {
  return (
    <section id="process" className="relative z-10 pad-x section-y">
      <div className="full-bleed">
        <div className="mb-[clamp(2rem,5vw,3rem)] measure">
          <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Process</p>
          <RevealTitle>From intent to impact.</RevealTitle>
        </div>

        <div className="relative">
          {/* connecting line */}
          <div className="pointer-events-none absolute top-[1.15rem] right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent md:block" />

          <div className="flex gap-0 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-6 md:overflow-visible">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="relative flex min-w-[9.5rem] flex-1 flex-col items-start md:min-w-0 md:items-center md:text-center"
              >
                <div className="relative z-10 mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#050505] font-display text-xs text-white">
                  {i + 1}
                </div>
                <h3 className="font-display text-lg tracking-tight text-white md:text-xl">
                  {step.name}
                </h3>
                <p className="mt-2 max-w-[11rem] text-xs leading-relaxed text-white/40 md:mx-auto">
                  {step.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
