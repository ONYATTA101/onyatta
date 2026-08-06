'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'
import { projects } from '@/data/content'
import { RevealTitle } from '@/components/RevealTitle'
import { PillButton } from '@/components/PillButton'
import { techByName, techStack } from '@/data/technologies'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const alias: Record<string, string> = {
  react: 'react',
  typescript: 'typescript',
  tailwind: 'tailwind css',
  'framer motion': 'framer motion',
  'node.js': 'node.js',
  'next.js': 'next.js',
  postgresql: 'postgresql',
  nestjs: 'nestjs',
  prisma: 'prisma',
  redis: 'redis',
  vite: 'vercel',
  cloud: 'vercel',
  auth: 'javascript',
  'api design': 'graphql',
  docker: 'docker',
  ai: 'ai',
  ocr: 'ocr',
  'rest api': 'rest api',
}

function resolveTech(name: string) {
  const key = alias[name.toLowerCase()] ?? name.toLowerCase()
  return (
    techByName[key] ??
    techStack.find((t) => t.name.toLowerCase().includes(key.split(' ')[0]))
  )
}

export function FeaturedWork() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-work-card]')
    const amount = (card?.offsetWidth ?? 360) + 24
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section id="work" className="relative z-10 pad-x section-y">
      <div className="full-bleed">
        <div className="mb-[clamp(2rem,5vw,3rem)] flex w-full flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Featured Work</p>
            <RevealTitle>Selected case studies.</RevealTitle>
            <p className="measure mt-6 text-body-fluid text-[#B3B3B3]">
              Browse our work side by side — each project in its own card, aligned horizontally.
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              data-cursor="grow"
              aria-label="Scroll left"
              onClick={() => scrollByCard(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              data-cursor="grow"
              aria-label="Scroll right"
              onClick={() => scrollByCard(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
        >
          {projects.map((project, index) => (
            <WorkCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WorkCard({
  project,
  index,
}: {
  project: (typeof projects)[number]
  index: number
}) {
  return (
    <motion.article
      data-work-card
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.55 }}
      whileHover={{ y: -6 }}
      className="group relative flex w-[min(88vw,24rem)] shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-xl sm:w-[min(72vw,26rem)] lg:w-[min(28vw,24rem)]"
    >
      <div className="relative aspect-[16/11] overflow-hidden border-b border-white/8">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 85vw, 28vw"
          quality={95}
          className="object-cover object-center brightness-[1.1] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <p className="absolute right-4 bottom-3 text-[9px] tracking-[0.2em] text-white/70 uppercase">
          0{index + 1}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {'projectType' in project && project.projectType === 'concept' && (
          <p className="mb-2 text-[10px] tracking-[0.2em] text-[#FFEB3B]/80 uppercase">
            Concept Case Study
          </p>
        )}
        {'projectType' in project && project.projectType === 'production' && (
          <p className="mb-2 text-[10px] tracking-[0.2em] text-white/45 uppercase">
            Client Project
          </p>
        )}
        <p className="text-xs tracking-[0.22em] text-white/40 uppercase">{project.subtitle}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#B3B3B3]">{project.story}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.technologies.map((techName) => {
            const tech = resolveTech(techName)
            return (
              <span key={techName} className="inline-flex items-center gap-1.5 text-[11px] text-white/55">
                {tech && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    style={{
                      fill:
                        tech.hex.toLowerCase() === '#000000' || tech.hex.toLowerCase() === '#000'
                          ? '#ffffff'
                          : tech.hex,
                    }}
                  >
                    <title>{techName}</title>
                    <path d={tech.path} />
                  </svg>
                )}
                {techName}
              </span>
            )
          })}
        </div>

        <ul className="mt-5 space-y-1.5 border-t border-white/8 pt-4">
          {project.results.slice(0, 2).map((result) => (
            <li key={result} className="text-xs text-white/65">
              <span className="mr-2 text-white/30">—</span>
              {result}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <PillButton
            href={
              'caseStudyUrl' in project && project.caseStudyUrl
                ? project.caseStudyUrl
                : '/contact'
            }
            className="w-full"
          >
            {project.cta}
          </PillButton>
        </div>
      </div>
    </motion.article>
  )
}
