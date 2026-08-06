'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  Globe2,
  LineChart,
  Link2,
  Sparkles,
  Target,
  Workflow,
  Zap,
  ArrowRight,
} from 'lucide-react'
import { solutions } from '@/data/content'
import { PillButton } from '@/components/PillButton'

const advantageIcons = [
  CheckCircle2,
  Target,
  BarChart3,
  LineChart,
  Workflow,
  Link2,
  Zap,
  Bot,
  Sparkles,
  Database,
  Globe2,
]

export function Solutions() {
  return (
    <section id="solutions" className="relative z-10">
      <div className="pad-x py-6 text-center">
        <p className="solutions-title text-[1.05rem] font-bold tracking-[0.24em] uppercase text-[#FFEB3B]">
          My Solutions
        </p>
      </div>

      <div className="flex flex-col">
        {solutions.map((solution, index) => {
          const imageLeft = index % 2 === 1

          return (
            <article
              key={solution.id}
              id={solution.id}
              className="relative scroll-mt-28 bg-black"
            >
              <div className="relative grid min-h-[min(70vh,620px)] items-stretch lg:grid-cols-2">
                {/* Text */}
                <div
                  className={`relative z-20 flex flex-col justify-center pad-x py-12 lg:py-16 ${
                    imageLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <motion.h3
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-display text-display whitespace-nowrap font-semibold text-white"
                  >
                    {solution.title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-2 text-sm text-white/50"
                  >
                    {solution.subtitle}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-5 max-w-[34rem] text-sm leading-relaxed text-[#B3B3B3] sm:text-[0.95rem]"
                  >
                    {solution.description}
                  </motion.p>

                  <div className="mt-7">
                    <p className="mb-3 text-[11px] font-medium tracking-[0.2em] text-white/60 uppercase">
                      Business Value
                    </p>
                    <div className="grid max-w-[36rem] grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                      {solution.advantages.map((adv, i) => {
                        const Icon = advantageIcons[i % advantageIcons.length]
                        return (
                          <motion.div
                            key={adv}
                            initial={{ opacity: 0, y: 6 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.04 }}
                            className="flex items-start gap-2"
                          >
                            <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/75" strokeWidth={2} />
                            <span className="text-[13px] leading-snug text-white/80">{adv}</span>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-8 flex flex-wrap gap-3"
                  >
                    <PillButton href="/contact">
                      <span className="inline-flex items-center gap-2">
                        Contact Us <ArrowRight className="h-4 w-4" />
                      </span>
                    </PillButton>
                    <PillButton href={`#${solution.id}`} variant="ghost">
                      Learn More
                    </PillButton>
                  </motion.div>
                </div>

                {/* Image with soft fade into text background — no card */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: '-5%' }}
                  transition={{ duration: 0.8 }}
                  className={`relative min-h-[300px] w-full lg:min-h-full ${
                    imageLeft
                      ? 'solution-fade-left order-first lg:order-1 lg:-mr-[clamp(2rem,8vw,7rem)] lg:w-[calc(100%+clamp(2rem,8vw,7rem))]'
                      : 'solution-fade-right lg:order-2 lg:-ml-[clamp(2rem,8vw,7rem)] lg:w-[calc(100%+clamp(2rem,8vw,7rem))]'
                  }`}
                >
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    quality={100}
                    priority={index < 2}
                    className="object-cover object-center brightness-[1.12] contrast-[1.02] saturate-[1.08]"
                  />
                </motion.div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
