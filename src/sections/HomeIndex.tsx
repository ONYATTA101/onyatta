'use client'

import Link from 'next/link'
import { useState } from 'react'
import { projects } from '@/data/content'
import { PillButton } from '@/components/PillButton'
import { RevealTitle } from '@/components/RevealTitle'

const bottlenecks = [
  {
    id: 'build',
    index: '01',
    label: 'Get online & build',
    prompt: 'I need a website, app, or custom software',
    headline: 'Websites, custom software, and system design',
    deliverables: [
      'High-converting websites',
      'Web and mobile apps',
      'Custom internal tools',
      'UI and system design',
    ],
    outcome: 'Launch with digital products engineered around how the work actually runs.',
    cta: 'Start a build',
  },
  {
    id: 'automate',
    index: '02',
    label: 'Automate operations',
    prompt: 'My team is drowning in manual work and messy data',
    headline: 'Business automation, AI, and ERP assistance',
    deliverables: [
      'Workflow automation',
      'Custom AI agents',
      'ERP setup and integration',
      'Automated reporting',
    ],
    outcome: 'Take repetitive admin off the team and connect departments to one record.',
    cta: 'Automate my business',
  },
  {
    id: 'infrastructure',
    index: '03',
    label: 'Fix tech & networks',
    prompt: 'My office infrastructure or IT setup feels broken',
    headline: 'Networking setup and technical consultancy',
    deliverables: [
      'Office and home network setup',
      'Server and cloud architecture',
      'IT audits and strategy',
      'Hardware and system advisory',
    ],
    outcome: 'Replace slow connections and fragmented tools with infrastructure you can trust.',
    cta: 'Book a consult',
  },
  {
    id: 'personal',
    index: '04',
    label: 'Personal productivity',
    prompt: 'I want to automate my personal workflow and daily tasks',
    headline: 'Personal workflow and life automation',
    deliverables: [
      'Personal AI assistants',
      'Inbox and calendar automation',
      'Expense and task flows',
      'Custom personal dashboards',
    ],
    outcome: 'Take the routine digital work, research, and scheduling off your week.',
    cta: 'Automate my workflow',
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

const audiences = [
  {
    title: 'For businesses and teams',
    copy: 'Startups, retail, logistics, and service firms scaling their software, ERP, AI, and network infrastructure.',
  },
  {
    title: 'For founders and individuals',
    copy: 'Creators, executives, and professionals looking for personal websites, custom tools, and daily workflow automation.',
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
    <Link href={href} data-cursor="grow" className="group relative block border-t border-white/10">
      <span className="absolute inset-0 origin-left scale-x-0 bg-white/[0.03] transition-transform duration-500 group-hover:scale-x-100" />
      {body}
    </Link>
  )
}

export function HomeIndex() {
  const [activeId, setActiveId] = useState<(typeof bottlenecks)[number]['id']>('build')
  const active = bottlenecks.find((item) => item.id === activeId) ?? bottlenecks[0]

  return (
    <div className="relative z-10">
      <section className="pad-x pt-[clamp(2.5rem,7vh,4.5rem)] pb-[clamp(2rem,6vh,3.5rem)]">
        <div className="full-bleed">
          <div className="mb-8 max-w-[40rem]">
            <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Solve your bottleneck</p>
            <RevealTitle>What’s slowing you down right now?</RevealTitle>
          </div>

          <div className="flex flex-wrap gap-3" role="tablist" aria-label="Bottlenecks">
            {bottlenecks.map((item) => {
              const selected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`bottleneck-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="bottleneck-panel"
                  onClick={() => setActiveId(item.id)}
                  className={
                    selected
                      ? 'rounded-full border border-[#d4af37] bg-[#d4af37] px-4 py-2 text-sm text-[#0a0a0a]'
                      : 'rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-white/30 hover:text-white'
                  }
                >
                  <span className="mr-2 font-display text-xs tracking-[0.16em]">{item.index}</span>
                  {item.label}
                </button>
              )
            })}
          </div>

          <div
            id="bottleneck-panel"
            role="tabpanel"
            aria-labelledby={`bottleneck-tab-${active.id}`}
            className="mt-8"
          >
            <p className="font-display text-xs tracking-[0.2em] text-white/30">{active.index}</p>
            <h3 className="font-display mt-2 max-w-[28ch] text-2xl font-medium text-white sm:text-3xl">
              {active.headline}
            </h3>
            <p className="mt-3 max-w-[52ch] text-sm text-[#B3B3B3]">{active.prompt}</p>
            <ul className="mt-6 max-w-[40rem] border-b border-white/10">
              {active.deliverables.map((item) => (
                <li key={item} className="border-t border-white/10 py-3 text-sm text-white/80">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[52ch] text-body-fluid leading-relaxed text-[#B3B3B3]">{active.outcome}</p>
            <div className="mt-8">
              <PillButton href="/contact" variant="gold">
                {active.cta}
              </PillButton>
            </div>
          </div>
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
                aside="Web & Software"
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
            <p className="text-eyebrow mb-3 text-sm tracking-[0.24em] uppercase">Who we help</p>
            <RevealTitle>Businesses, and the people running them.</RevealTitle>
          </div>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            {audiences.map((audience) => (
              <div key={audience.title} className="max-w-[42ch]">
                <h3 className="font-display text-xl text-white sm:text-2xl">{audience.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{audience.copy}</p>
              </div>
            ))}
          </div>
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
            You don’t need to know the exact tech—just bring us the bottleneck.
          </p>
          <div className="mt-8">
            <PillButton href="/contact" variant="gold">
              Tell us your bottleneck
            </PillButton>
          </div>
        </div>
      </section>
    </div>
  )
}
