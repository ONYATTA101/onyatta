'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { about } from '@/data/content'
import { PillButton } from '@/components/PillButton'
import { FounderPhotoCard } from '@/components/FounderPhotoCard'
import type { ReactNode } from 'react'

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8%' as const },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

function AboutBlock({
  label,
  children,
  delay = 0,
  contentClassName = '',
}: {
  label: string
  children: ReactNode
  delay?: number
  contentClassName?: string
}) {
  return (
    <motion.section
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay }}
      className="grid gap-8 border-t border-white/10 py-[clamp(4rem,10vh,6.5rem)] first:border-t-0 first:pt-[clamp(1.5rem,4vh,2.5rem)] lg:grid-cols-[minmax(10rem,0.26fr)_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-20"
    >
      <p className="text-eyebrow text-sm tracking-[0.24em] uppercase">{label}</p>
      <div className={`max-w-[72ch] ${contentClassName}`}>{children}</div>
    </motion.section>
  )
}

function Prose({ children }: { children: ReactNode }) {
  return <p className="text-body-fluid leading-relaxed text-[#B3B3B3]">{children}</p>
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body-fluid leading-relaxed text-white/85">
          <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-white/55" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function About() {
  return (
    <article id="about" className="relative z-10 pad-x pb-[clamp(4rem,10vh,7rem)]">
      <h1 className="sr-only">{about.headline}</h1>
      <div className="full-bleed mx-auto max-w-[1100px]">
        <AboutBlock label="My Story" contentClassName="text-left">
          <div className="space-y-5 text-left">
            {about.story.map((paragraph) => (
              <Prose key={paragraph}>{paragraph}</Prose>
            ))}
          </div>
        </AboutBlock>

        <motion.section
          {...fadeUp}
          className="border-t border-white/10 py-[clamp(4rem,10vh,6.5rem)]"
        >
          <p className="text-eyebrow mb-8 text-center text-sm tracking-[0.24em] uppercase">
            The Person Behind the Work
          </p>
          <FounderPhotoCard />
        </motion.section>

        <AboutBlock label="Experience" delay={0.04}>
          <Prose>{about.experienceIntro}</Prose>
          <p className="mt-6 text-sm tracking-[0.18em] text-white/40 uppercase">
            My experience includes
          </p>
          <BulletList items={about.experience} />
          <div className="mt-8">
            <Prose>{about.experienceOutro}</Prose>
          </div>
        </AboutBlock>

        <AboutBlock label="Expertise" delay={0.04}>
          <Prose>{about.expertiseIntro}</Prose>
          <div className="mt-10 space-y-7">
            {about.expertise.map((group) => (
              <div key={group.label}>
                <p className="text-sm tracking-[0.18em] text-white/40 uppercase">{group.label}</p>
                <p className="mt-2 text-body-fluid leading-relaxed text-white/85">{group.items}</p>
              </div>
            ))}
          </div>
        </AboutBlock>

        <AboutBlock label="My Philosophy" delay={0.04}>
          <div className="space-y-4">
            {about.philosophy.map((line, i) => (
              <p
                key={line}
                className={
                  i === about.philosophy.length - 1
                    ? 'mt-2 text-body-fluid leading-relaxed text-[#B3B3B3]'
                    : 'font-display text-[clamp(1.35rem,2.4vw,1.85rem)] leading-snug text-white'
                }
              >
                {line}
              </p>
            ))}
          </div>
        </AboutBlock>

        <AboutBlock label="Goals" delay={0.04}>
          <Prose>{about.goalsIntro}</Prose>
          <p className="mt-6 text-sm tracking-[0.18em] text-white/40 uppercase">
            I&apos;m particularly interested in
          </p>
          <BulletList items={about.goalsFocus} />
          <div className="mt-8">
            <Prose>{about.goalsOutro}</Prose>
          </div>
        </AboutBlock>

        <AboutBlock label="Beyond Work" delay={0.04}>
          <div className="space-y-5">
            {about.beyondWork.map((paragraph) => (
              <Prose key={paragraph}>{paragraph}</Prose>
            ))}
          </div>
        </AboutBlock>

        <AboutBlock label="Teams I Support" delay={0.04}>
          <div className="flex flex-wrap items-center gap-10 sm:gap-14">
            {about.teams.map((team) => (
              <Image
                key={team.name}
                src={team.logo}
                alt={team.name}
                width={80}
                height={80}
                className="h-[68px] w-auto object-contain sm:h-[76px]"
                unoptimized
              />
            ))}
          </div>
        </AboutBlock>

        <AboutBlock label="What Clients Can Expect" delay={0.04}>
          <Prose>{about.clientsIntro}</Prose>
          <p className="mt-6 text-sm tracking-[0.18em] text-white/40 uppercase">
            When we collaborate, you can expect
          </p>
          <BulletList items={about.clientsExpect} />
          <div className="mt-8">
            <Prose>{about.clientsOutro}</Prose>
          </div>
        </AboutBlock>

        <motion.section
          {...fadeUp}
          className="border-t border-white/10 py-[clamp(6.25rem,12vh,8.75rem)]"
        >
          <div className="max-w-[72ch]">
            <h2 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-white">
              {about.closingHeadline}
            </h2>
            <div className="mt-6">
              <Prose>{about.closingCopy}</Prose>
            </div>
            <div className="mt-10">
              <PillButton href="/contact">Get in Touch</PillButton>
            </div>
          </div>
        </motion.section>
      </div>
    </article>
  )
}
