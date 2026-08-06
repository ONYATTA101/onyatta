'use client'

import { motion } from 'framer-motion'
import { TechConstellation } from '@/components/TechConstellation'
import { RevealTitle } from '@/components/RevealTitle'

export function Technologies() {
  return (
    <section id="technologies" className="relative z-10 pad-x section-y">
      <div className="full-bleed">
        <div className="mx-auto mb-[clamp(2rem,5vw,3rem)] measure text-center">
          <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Technologies</p>
          <RevealTitle className="text-center">A constellation of craft.</RevealTitle>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 text-body-fluid text-[#B3B3B3]"
          >
            Official brand marks float freely — no pills, no containers — a living stack that
            reacts to presence.
          </motion.p>
        </div>
        <TechConstellation />
      </div>
    </section>
  )
}
