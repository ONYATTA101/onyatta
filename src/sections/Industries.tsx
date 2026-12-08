'use client'

import { motion } from 'framer-motion'
import { industries, solutions } from '@/data/content'
import { RevealTitle } from '@/components/RevealTitle'

const solutionById = Object.fromEntries(solutions.map((s) => [s.id, s]))

export function Industries() {
  return (
    <section id="industries" className="relative z-10 pad-x section-y">
      <div className="full-bleed">
        <div className="mb-6 measure">
          <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Industries</p>
          <RevealTitle>Where we create leverage.</RevealTitle>
          <p className="mt-3 text-body-fluid text-[#B3B3B3]">
            Each industry maps directly to our solutions — business websites, automation,
            AI, and data — so the work stays practical and decision-focused.
          </p>
        </div>

        <div className="relative">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="group relative border-t border-white/10 py-3 last:border-b sm:py-3.5"
            >
              <div className="absolute inset-0 origin-left scale-x-0 bg-white/[0.03] transition-transform duration-500 group-hover:scale-x-100" />
              <div className="relative grid items-center gap-2 lg:grid-cols-[2.5rem_1.3fr_0.85fr] lg:gap-3">
                <p className="font-display text-xs tracking-[0.2em] text-white/30">
                  0{i + 1}
                </p>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-medium text-white sm:text-xl lg:text-2xl">
                    {industry.name}
                  </h3>
                  <p className="mt-1 max-w-[min(58ch,100%)] text-sm leading-snug text-[#B3B3B3]">
                    {industry.copy}
                  </p>
                </div>
                <div className="lg:text-right">
                  <p className="mb-1.5 text-[9px] tracking-[0.2em] text-white/35 uppercase">
                    Linked solutions
                  </p>
                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {industry.solutionIds.map((id) => {
                      const solution = solutionById[id]
                      if (!solution) return null
                      return (
                        <a
                          key={id}
                          href={`/solutions#${id}`}
                          data-cursor="grow"
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/70 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                        >
                          {solution.title}
                        </a>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
