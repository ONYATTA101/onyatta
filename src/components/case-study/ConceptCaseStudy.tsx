'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import type { ConceptCaseStudyData } from '@/data/case-studies/types'
import { PillButton } from '@/components/PillButton'
import { BrowserFrame } from '@/components/case-study/BrowserFrame'
import { CaseStudyGallery } from '@/components/case-study/CaseStudyGallery'
import { CaseStudyChrome } from '@/components/case-study/CaseStudyChrome'
import { CaseStudyTechGrid } from '@/components/case-study/CaseStudyTechGrid'
import { EditorialBlock, InfoItem, Prose, fadeUp } from '@/components/case-study/case-study-shared'

export function ConceptCaseStudy({ data }: { data: ConceptCaseStudyData }) {
  const { meta, info, github, closing } = data

  return (
    <article className="relative">
      <CaseStudyChrome nav={data.nav} />

      <header className="relative overflow-hidden bg-black pb-[clamp(4rem,12vh,7rem)] pt-[clamp(5rem,12vh,7rem)]">
        <div className="pad-x mx-auto max-w-[1400px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-eyebrow mb-4 text-sm tracking-[0.28em] uppercase"
          >
            Concept Case Study
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-6 max-w-[62ch] text-sm leading-relaxed text-white/50"
          >
            {meta.disclaimer}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-display max-w-[18ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold tracking-tight text-white"
          >
            {meta.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mt-8 max-w-[52ch] text-body-fluid leading-relaxed text-[#B3B3B3]"
          >
            {meta.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {meta.prototypeUrl && (
              <PillButton href={meta.prototypeUrl} external>
                View Prototype
              </PillButton>
            )}
            {meta.designUrl && (
              <PillButton href={meta.designUrl} variant="secondary" external>
                View Design
              </PillButton>
            )}
            <PillButton href="#overview" variant={meta.prototypeUrl ? 'ghost' : 'secondary'}>
              ↓ Read Case Study
            </PillButton>
          </motion.div>
        </div>

        <div className="pad-x mt-[clamp(3rem,8vh,5rem)]">
          <BrowserFrame src={meta.heroImage} alt={`${meta.title} interface`} priority />
        </div>
      </header>

      <div className="border-y border-white/10 bg-black">
        <div className="pad-x mx-auto max-w-[1400px] py-8">
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem label="Role" value={info.role} />
            <InfoItem label="Inspired By" value={info.inspiredBy} />
            <InfoItem
              label="Status"
              value={
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" aria-hidden />
                  {info.status}
                </span>
              }
            />
            <InfoItem label="Duration" value={info.duration} />
          </dl>
          <div className="mt-8 border-t border-white/8 pt-8">
            <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">Focus Areas</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {info.focus.map((item) => (
                <li key={item} className="text-sm text-white/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="pad-x mx-auto max-w-[1200px] pb-[clamp(4rem,10vh,7rem)]">
        <EditorialBlock id="overview" label="Project Overview">
          <Prose>{data.overview}</Prose>
        </EditorialBlock>

        <EditorialBlock id="challenge" label="The Challenge" delay={0.04}>
          <Prose>{data.challenge}</Prose>
        </EditorialBlock>

        <EditorialBlock id="research" label="Discovery & Research" delay={0.04}>
          <Prose>{data.research}</Prose>
        </EditorialBlock>

        <EditorialBlock id="strategy" label="Strategy" delay={0.04}>
          <Prose>{data.strategy}</Prose>
        </EditorialBlock>

        <motion.section
          id="journey"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-10 text-sm tracking-[0.24em] uppercase">User Journey</p>
          <div className="grid gap-8 lg:grid-cols-2">
            {data.userJourney.map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.55 }}
              >
                <h3 className="font-display text-lg font-medium text-white">{item.role}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="design-system"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-10 text-sm tracking-[0.24em] uppercase">Design System</p>
          <div className="grid gap-10 lg:grid-cols-2">
            {data.designSystem.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.55 }}
              >
                <h3 className="font-display text-xl font-medium text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="screens"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">
            High Fidelity Interface
          </p>
          <h2 className="font-display mb-12 max-w-[20ch] text-[clamp(1.75rem,4vw,3rem)] leading-tight font-semibold text-white">
            Key screens with contextual intent.
          </h2>
          <div className="space-y-[clamp(4rem,10vh,6rem)]">
            {data.screens.map((screen, i) => (
              <motion.div
                key={screen.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.6 }}
                className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-x-14"
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <h3 className="font-display text-2xl font-medium text-white">{screen.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#B3B3B3]">{screen.copy}</p>
                </div>
                <div className={`relative aspect-[16/10] overflow-hidden bg-[#0a0a0a] ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Image
                    src={screen.image}
                    alt={screen.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="engineering"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-10 text-sm tracking-[0.24em] uppercase">
            Engineering Considerations
          </p>
          <div className="grid gap-10 lg:grid-cols-2">
            {data.engineering.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.55 }}
              >
                <h3 className="font-display text-xl font-medium text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="technologies"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-10 text-sm tracking-[0.24em] uppercase">Technology Stack</p>
          <CaseStudyTechGrid technologies={[...data.technologies]} />
        </motion.section>

        <motion.section
          id="features"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-10 text-sm tracking-[0.24em] uppercase">Key Features</p>
          <div className="space-y-12">
            {data.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.55 }}
                className="border-b border-white/8 pb-12 last:border-b-0 last:pb-0"
              >
                <h3 className="font-display text-xl font-medium text-white">{feature.title}</h3>
                <dl className="mt-6 grid gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-[10px] tracking-[0.2em] text-white/40 uppercase">Problem</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">{feature.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] tracking-[0.2em] text-white/40 uppercase">Solution</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">{feature.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] tracking-[0.2em] text-white/40 uppercase">
                      Business Value
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-white/85">{feature.value}</dd>
                  </div>
                </dl>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <EditorialBlock id="performance" label="Performance" delay={0.04}>
          <Prose>{data.performance}</Prose>
        </EditorialBlock>

        <EditorialBlock id="accessibility" label="Accessibility" delay={0.04}>
          <Prose>{data.accessibility}</Prose>
        </EditorialBlock>

        <motion.section
          id="roadmap"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-8 text-sm tracking-[0.24em] uppercase">Future Roadmap</p>
          <ul className="max-w-[72ch] space-y-4">
            {data.roadmap.map((item, i) => (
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

        <EditorialBlock id="lessons" label="Lessons Learned" delay={0.04}>
          <Prose>{data.lessons}</Prose>
        </EditorialBlock>

        <EditorialBlock id="outcome" label="Final Outcome" delay={0.04}>
          <Prose>{data.outcome}</Prose>
        </EditorialBlock>

        <motion.section
          id="gallery"
          {...fadeUp}
          className="case-study-section border-t border-white/10"
        >
          <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Gallery</p>
          <h2 className="font-display mb-10 max-w-[16ch] text-[clamp(1.75rem,4vw,3rem)] leading-tight font-semibold text-white">
            Interface explorations across core workflows.
          </h2>
          <CaseStudyGallery items={data.gallery} />
        </motion.section>

        {github && meta.githubUrl && (
          <motion.section
            id="github"
            {...fadeUp}
            className="case-study-section border-t border-white/10"
          >
            <p className="text-eyebrow mb-8 text-sm tracking-[0.24em] uppercase">Repository</p>
            <div className="overflow-hidden rounded-sm border border-white/10 bg-[#0d0d0d]">
              <div className="border-b border-white/8 px-6 py-5 sm:px-8">
                <p className="font-mono text-xs tracking-[0.2em] text-[#FFEB3B] uppercase">
                  {github.repoName}
                </p>
                <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#B3B3B3]">
                  {github.description}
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
              <div className="border-t border-white/8 px-6 py-6 sm:px-8">
                <PillButton href={meta.githubUrl} variant="secondary" external>
                  View Repository
                </PillButton>
              </div>
            </div>
          </motion.section>
        )}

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
            <Link
              href="/#work"
              className="link-underline text-sm text-white/50 transition hover:text-white/80"
            >
              ← Back to work
            </Link>
          </p>
        </motion.section>
      </div>
    </article>
  )
}
