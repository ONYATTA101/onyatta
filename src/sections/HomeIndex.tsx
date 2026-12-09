'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { industries, projects } from '@/data/content'
import { PillButton } from '@/components/PillButton'
import { RevealTitle } from '@/components/RevealTitle'

const offers = [
  {
    title: 'Business websites',
    copy: 'Sites that capture demand and show what visitors actually do.',
    href: '/solutions#business-websites',
  },
  {
    title: 'Automation and integration',
    copy: 'Connect the tools the team already uses and remove manual handoffs.',
    href: '/solutions#digital-automation',
  },
  {
    title: 'AI integration',
    copy: 'Decision support from the company’s own data, inside the daily workflow.',
    href: '/solutions#ai-integration',
  },
  {
    title: 'Data capture',
    copy: 'Turn site and operations activity into something a leader can read.',
    href: '/solutions#data-capture',
  },
] as const

const process = [
  {
    title: 'Discover',
    copy: 'Align on the outcome, the constraint, and who operates the system.',
  },
  {
    title: 'Design',
    copy: 'Shape the flows and the interface the team will actually use.',
  },
  {
    title: 'Build',
    copy: 'Engineer it, then ship it monitored and ready for production.',
  },
  {
    title: 'Support',
    copy: 'Keep it running and change it as the business changes.',
  },
] as const

const evolabs = projects.find((project) => project.id === 'evolabs')

function IndexRow({
  index,
  title,
  copy,
  href,
  aside,
}: {
  index: string
  title: string
  copy: string
  href?: string
  aside?: string
}) {
  const body = (
    <div className="relative grid items-baseline gap-2 py-4 sm:py-5 lg:grid-cols-[2.5rem_minmax(0,1fr)_auto] lg:gap-6">
      <p className="font-display text-xs tracking-[0.2em] text-white/30">{index}</p>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-medium text-white sm:text-xl lg:text-2xl">{title}</h3>
        <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[#B3B3B3]">{copy}</p>
      </div>
      {aside ? (
        <p className="text-sm tracking-wide text-[#FFEB3B] lg:text-right">{aside}</p>
      ) : (
        <span className="hidden lg:block" />
      )}
    </div>
  )

  if (!href) {
    return <div className="border-t border-white/10">{body}</div>
  }

  return (
    <Link
      href={href}
      data-cursor="grow"
      className="group relative block border-t border-white/10"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-white/[0.03] transition-transform duration-500 group-hover:scale-x-100" />
      {body}
    </Link>
  )
}

export function HomeIndex() {
  return (
    <div className="relative z-10">
      <section className="pad-x pt-[clamp(2.5rem,7vh,4.5rem)] pb-[clamp(2rem,6vh,3.5rem)]">
        <div className="full-bleed">
          <div className="mb-8 measure">
            <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">What we do</p>
            <RevealTitle>Four ways the work shows up.</RevealTitle>
          </div>
          {offers.map((offer, i) => (
            <motion.div
              key={offer.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className={i === offers.length - 1 ? 'border-b border-white/10' : undefined}
            >
              <IndexRow
                index={`0${i + 1}`}
                title={offer.title}
                copy={offer.copy}
                href={offer.href}
                aside="Solutions"
              />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pad-x py-[clamp(2rem,6vh,3.5rem)]">
        <div className="full-bleed">
          <div className="mb-8 measure">
            <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Selected work</p>
            <RevealTitle>In production.</RevealTitle>
          </div>
          {evolabs ? (
            <div className="border-b border-white/10">
              <IndexRow
                index="01"
                title={evolabs.title}
                copy="A production marketing site for a technology brand, shipped with its own motion system."
                href={evolabs.caseStudyUrl}
                aside="Production"
              />
            </div>
          ) : null}
          <p className="mt-6 max-w-[62ch] text-sm leading-relaxed text-[#B3B3B3]">
            Other studies on the{' '}
            <Link href="/work" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
              work page
            </Link>{' '}
            are marked as concept work.
          </p>
        </div>
      </section>

      <section className="pad-x py-[clamp(2rem,6vh,3.5rem)]">
        <div className="full-bleed">
          <div className="mb-8 measure">
            <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Industries</p>
            <RevealTitle>Where the work applies.</RevealTitle>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-4">
            {industries.map((industry) => (
              <li key={industry.name}>
                <Link
                  href="/industries"
                  data-cursor="grow"
                  className="font-display text-lg text-white underline decoration-white/20 underline-offset-[6px] transition hover:decoration-[#FFEB3B] sm:text-xl"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pad-x py-[clamp(2rem,6vh,3.5rem)]">
        <div className="full-bleed">
          <div className="mb-8 measure">
            <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">How work starts</p>
            <RevealTitle>From the first conversation to support.</RevealTitle>
          </div>
          <div className="border-b border-white/10">
            {process.map((step, i) => (
              <IndexRow key={step.title} index={`0${i + 1}`} title={step.title} copy={step.copy} />
            ))}
          </div>
        </div>
      </section>

      <section className="pad-x pt-[clamp(2.5rem,8vh,5rem)] pb-[clamp(3rem,8vh,5.5rem)]">
        <div className="full-bleed measure">
          <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Contact</p>
          <RevealTitle>Tell us what you want to run better.</RevealTitle>
          <p className="mt-4 text-body-fluid leading-relaxed text-[#B3B3B3]">
            A website, an automation, or a data problem is enough to begin.
          </p>
          <div className="mt-8">
            <PillButton href="/contact">Start a project</PillButton>
          </div>
        </div>
      </section>
    </div>
  )
}
