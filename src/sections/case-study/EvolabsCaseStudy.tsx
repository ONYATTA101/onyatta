'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { evolabsCaseStudy } from '@/data/evolabs-case-study'
import { PillButton } from '@/components/PillButton'
import { BrowserFrame } from '@/components/case-study/BrowserFrame'
import { BeforeAfterSlider } from '@/components/case-study/BeforeAfterSlider'
import { CaseStudyGallery } from '@/components/case-study/CaseStudyGallery'
import { CaseStudyChrome } from '@/components/case-study/CaseStudyChrome'
import { caseStudyNav } from '@/data/evolabs-case-study'
import { CaseStudyTechGrid } from '@/components/case-study/CaseStudyTechGrid'
import type { ReactNode } from 'react'

const { meta, info, github, closing } = evolabsCaseStudy

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-6%' as const },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
}

function EditorialBlock({
  id,
  label,
  children,
  delay = 0,
}: {
  id: string
  label: string
  children: ReactNode
  delay?: number
}) {
  return (
    <motion.section
      id={id}
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay }}
      className="case-study-section grid gap-8 border-t border-white/10 lg:grid-cols-[minmax(10rem,0.28fr)_minmax(0,1fr)] lg:gap-x-14 xl:gap-x-20"
    >
      <p className="text-eyebrow text-sm tracking-[0.24em] uppercase">{label}</p>
      <div className="max-w-[72ch]">{children}</div>
    </motion.section>
  )
}

function Prose({ children }: { children: ReactNode }) {
  return (
    <p className="text-body-fluid leading-[1.85] whitespace-pre-line text-[#B3B3B3]">{children}</p>
  )
}

export function EvolabsCaseStudy() {
  return (
    <article className="relative">
      <CaseStudyChrome nav={caseStudyNav} />

      {/* Hero */}
      <header className="relative overflow-hidden bg-black pb-[clamp(4rem,12vh,7rem)] pt-[clamp(5rem,12vh,7rem)]">
        <div className="pad-x mx-auto max-w-[1400px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-eyebrow mb-6 text-sm tracking-[0.28em] uppercase"
          >
            Case Study
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display max-w-[18ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold tracking-tight text-white"
          >
            {meta.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-8 max-w-[52ch] text-body-fluid leading-relaxed text-[#B3B3B3]"
          >
            {meta.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <PillButton href={meta.liveUrl} external>
              🌐 Visit Live Website
            </PillButton>
            <PillButton href={meta.githubUrl} variant="secondary" external>
              📂 View GitHub Repository
            </PillButton>
            <PillButton href="#overview" variant="ghost">
              ↓ Read Case Study
            </PillButton>
          </motion.div>
        </div>

        <div className="pad-x mt-[clamp(3rem,8vh,5rem)]">
          <BrowserFrame src={meta.heroImage} alt="Evolabs solutions page" priority />
        </div>
      </header>

      {/* Info strip */}
      <div className="border-y border-white/10 bg-black">
        <div className="pad-x mx-auto max-w-[1400px] py-8">
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            <InfoItem label="Role" value={info.role} />
            <InfoItem label="Client" value={info.client} />
            <InfoItem
              label="Status"
              value={
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFEB3B]" aria-hidden />
                  {info.status}
                </span>
              }
            />
            <InfoItem label="Duration" value={info.duration} />
          </dl>
          <div className="mt-8 border-t border-white/8 pt-8">
            <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">Services</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {info.services.map((service) => (
                <li key={service} className="text-sm text-white/70">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Editorial sections */}
      <div className="pad-x mx-auto max-w-[1200px] pb-[clamp(4rem,10vh,7rem)]">
        <EditorialBlock id="overview" label="Project Overview">
          <Prose>{evolabsCaseStudy.overview}</Prose>
        </EditorialBlock>

        <EditorialBlock id="challenge" label="The Challenge" delay={0.04}>
          <Prose>{evolabsCaseStudy.challenge}</Prose>
        </EditorialBlock>

        <EditorialBlock id="solution" label="The Solution" delay={0.04}>
          <Prose>{evolabsCaseStudy.solution}</Prose>
        </EditorialBlock>

        <motion.section
          id="contributions"
          {...fadeUp}
          className="case-study-section grid gap-8 border-t border-white/10 lg:grid-cols-[minmax(10rem,0.28fr)_minmax(0,1fr)] lg:gap-x-14 xl:gap-x-20"
        >
          <p className="text-eyebrow text-sm tracking-[0.24em] uppercase">My Contributions</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {evolabsCaseStudy.contributions.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className="flex items-center gap-3 border-b border-white/8 py-3 text-body-fluid text-white/85"
              >
                <span className="text-[#FFEB3B]/80">—</span>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Design process timeline */}
        <motion.section
          id="process"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-12 text-sm tracking-[0.24em] uppercase">Design Process</p>
          <ol className="relative mx-auto max-w-2xl">
            {evolabsCaseStudy.designProcess.map((step, i) => (
              <motion.li
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.55 }}
                className="relative pb-12 pl-8 last:pb-0"
              >
                {i < evolabsCaseStudy.designProcess.length - 1 && (
                  <span
                    className="absolute top-3 left-[7px] h-[calc(100%-0.5rem)] w-px bg-white/12"
                    aria-hidden
                  />
                )}
                <span
                  className="absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border border-[#FFEB3B]/50 bg-black"
                  aria-hidden
                />
                <p className="font-display text-lg font-medium text-white">{step.step}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">{step.copy}</p>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        {/* Gallery */}
        <motion.section
          id="gallery"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Gallery</p>
          <h2 className="font-display mb-10 max-w-[16ch] text-[clamp(1.75rem,4vw,3rem)] leading-tight font-semibold text-white">
            Screens across every key journey.
          </h2>
          <CaseStudyGallery items={evolabsCaseStudy.gallery} />
        </motion.section>

        {/* Before & After */}
        <motion.section
          id="before-after"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Before & After</p>
          <h2 className="font-display mb-12 max-w-[20ch] text-[clamp(1.75rem,4vw,3rem)] leading-tight font-semibold text-white">
            From dated presence to enterprise clarity.
          </h2>
          <BeforeAfterSlider
            beforeSrc={meta.beforeImage}
            afterSrc={meta.afterImage}
            beforeLabel="Old Evolabs Website"
            afterLabel="New Evolabs Website"
          />
        </motion.section>

        {/* Technologies */}
        <motion.section
          id="technologies"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-10 text-sm tracking-[0.24em] uppercase">Technologies Used</p>
          <CaseStudyTechGrid technologies={[...evolabsCaseStudy.technologies]} />
        </motion.section>

        {/* Technical highlights */}
        <motion.section
          id="highlights"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-12 text-sm tracking-[0.24em] uppercase">Technical Highlights</p>
          <div className="grid gap-10 lg:grid-cols-2">
            {evolabsCaseStudy.techHighlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.55 }}
              >
                <h3 className="font-display text-xl font-medium text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Dev timeline */}
        <motion.section
          id="timeline"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-12 text-sm tracking-[0.24em] uppercase">
            Development Timeline
          </p>
          <div className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ol className="flex min-w-max items-center gap-0">
              {evolabsCaseStudy.devTimeline.map((phase, i) => (
                <li key={phase} className="flex items-center">
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.45 }}
                    className="whitespace-nowrap px-4 py-2 text-sm tracking-wide text-white/85"
                  >
                    {phase}
                  </motion.span>
                  {i < evolabsCaseStudy.devTimeline.length - 1 && (
                    <span className="text-[#FFEB3B]/60" aria-hidden>
                      ↓
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </motion.section>

        <EditorialBlock id="lessons" label="Lessons Learned" delay={0.04}>
          <Prose>{evolabsCaseStudy.lessons}</Prose>
        </EditorialBlock>

        {/* Live website */}
        <motion.section
          id="live"
          {...fadeUp}
          className="case-study-section border-t border-white/10 text-center"
        >
          <p className="text-eyebrow mb-6 text-sm tracking-[0.24em] uppercase">Production</p>
          <h2 className="font-display mx-auto max-w-[16ch] text-[clamp(2rem,5vw,3.5rem)] leading-tight font-semibold text-white">
            See the project in production.
          </h2>
          <p className="mx-auto mt-6 max-w-[42ch] text-body-fluid leading-relaxed text-[#B3B3B3]">
            The live Evolabs website presents enterprise software, hardware, RFID solutions, and AI
            services with a refined customer experience built for scale.
          </p>
          <div className="mt-12">
            <BrowserFrame src="/work/evolabs/contact.png" alt="Evolabs contact page" />
          </div>
          <div className="mt-12">
            <PillButton href={meta.liveUrl} external>
              Visit Live Website
            </PillButton>
          </div>
        </motion.section>

        {/* GitHub showcase */}
        <motion.section
          id="github"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-8 text-sm tracking-[0.24em] uppercase">Repository</p>
          <div className="overflow-hidden rounded-sm border border-white/10 bg-[#0d0d0d]">
            <div className="border-b border-white/8 px-6 py-5 sm:px-8">
              <p className="font-mono text-xs tracking-[0.2em] text-[#FFEB3B] uppercase">
                {meta.repoName}
              </p>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#B3B3B3]">
                {meta.repoDescription}
              </p>
            </div>
            <div className="grid gap-0 border-b border-white/8 sm:grid-cols-2">
              <div className="border-b border-white/8 px-6 py-6 sm:border-r sm:border-b-0 sm:px-8">
                <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase">Languages</p>
                <ul className="mt-4 space-y-2">
                  {github.languages.map((lang) => (
                    <li key={lang} className="flex items-center gap-3 text-sm text-white/75">
                      <span className="h-2 w-2 rounded-full bg-white/35" />
                      {lang}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 py-6 sm:px-8">
                <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase">Architecture</p>
                <ul className="mt-4 space-y-2">
                  {github.architecture.map((item) => (
                    <li key={item} className="text-sm text-white/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="px-6 py-6 sm:px-8">
              <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase">Recent commits</p>
              <ul className="mt-4 space-y-3 font-mono text-xs text-white/55">
                {github.commits.map((commit) => (
                  <li key={commit} className="border-l border-white/10 pl-4">
                    {commit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/8 px-6 py-6 sm:px-8">
              <PillButton href={meta.githubUrl} variant="secondary" external>
                View Repository
              </PillButton>
            </div>
          </div>
        </motion.section>

        {/* Impact */}
        <motion.section
          id="impact"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-8 text-sm tracking-[0.24em] uppercase">Project Impact</p>
          <ul className="max-w-[72ch] space-y-4">
            {evolabsCaseStudy.impact.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className="flex gap-4 text-body-fluid leading-relaxed text-white/85"
              >
                <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-[#FFEB3B]" aria-hidden />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Closing CTA */}
        <motion.section
          {...fadeUp}
          className="case-study-section border-t border-white/10 py-[clamp(5rem,14vh,9rem)] text-center"
        >
          <p className="font-display text-[clamp(2rem,5vw,4rem)] leading-[1.15] font-semibold text-white">
            {closing.headline}
          </p>
          <p className="mx-auto mt-6 max-w-[36ch] text-body-fluid leading-relaxed text-[#B3B3B3]">
            {closing.subline}
          </p>
          <p className="font-display mx-auto mt-14 max-w-[20ch] text-[clamp(1.5rem,3.5vw,2.75rem)] leading-tight font-semibold text-white">
            {closing.ctaTitle}
          </p>
          <div className="mt-10">
            <PillButton href="/contact">{closing.ctaButton}</PillButton>
          </div>
          <p className="mt-8">
            <Link href="/#work" className="link-underline text-sm text-white/50 transition hover:text-white/80">
              ← Back to work
            </Link>
          </p>
        </motion.section>
      </div>
    </article>
  )
}

function InfoItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.22em] text-white/40 uppercase">{label}</dt>
      <dd className="mt-2 text-sm leading-snug text-white/85">{value}</dd>
    </div>
  )
}
