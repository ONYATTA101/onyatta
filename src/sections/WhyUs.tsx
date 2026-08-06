'use client'

import { motion } from 'framer-motion'
import { whyUs } from '@/data/content'
import { RevealTitle } from '@/components/RevealTitle'

export function WhyUs() {
  return (
    <section id="why" className="relative z-10 pad-x py-[clamp(3rem,8vh,5.5rem)]">
      <div className="full-bleed">
        <div className="mb-[clamp(1.5rem,4vw,2.25rem)] measure">
          <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Why Choose Us</p>
          <RevealTitle>Strengths that build trust.</RevealTitle>
        </div>

        <div className="relative">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-white/10 py-[clamp(1.25rem,3vh,1.75rem)]"
            >
              <p className="font-display text-sm tracking-[0.25em] text-white/30">
                0{i + 1}
              </p>
              <h3 className="mt-2 font-display text-display font-semibold text-white">
                {item.title}
              </h3>
              <p className="measure mt-3 text-body-fluid leading-relaxed text-[#B3B3B3]">
                {item.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
