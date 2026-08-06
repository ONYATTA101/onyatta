'use client'

import {
  siCss,
  siDocker,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLinux,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siStrapi,
  siTypescript,
} from 'simple-icons'
import { techByName } from '@/data/technologies'

const iconMap: Record<string, { path: string; title: string }> = {
  HTML5: { path: siHtml5.path, title: 'HTML5' },
  CSS3: { path: siCss.path, title: 'CSS3' },
  JavaScript: { path: siJavascript.path, title: 'JavaScript' },
  PHP: { path: siPhp.path, title: 'PHP' },
  Git: { path: siGit.path, title: 'Git' },
  GitHub: { path: siGithub.path, title: 'GitHub' },
  Linux: { path: siLinux.path, title: 'Linux' },
  Nginx: { path: siNginx.path, title: 'Nginx' },
  'Strapi CMS': { path: siStrapi.path, title: 'Strapi CMS' },
  React: { path: siReact.path, title: 'React' },
  'Next.js': { path: siNextdotjs.path, title: 'Next.js' },
  TypeScript: { path: siTypescript.path, title: 'TypeScript' },
  'Node.js': { path: siNodedotjs.path, title: 'Node.js' },
  PostgreSQL: { path: siPostgresql.path, title: 'PostgreSQL' },
  NestJS: { path: siNestjs.path, title: 'NestJS' },
  Prisma: { path: siPrisma.path, title: 'Prisma' },
  Redis: { path: siRedis.path, title: 'Redis' },
  Docker: { path: siDocker.path, title: 'Docker' },
}

function resolveIcon(name: string) {
  if (iconMap[name]) return iconMap[name]
  const fromStack = techByName[name.toLowerCase()]
  if (fromStack) return { path: fromStack.path, title: fromStack.name }
  return null
}

function FallbackGlyph({ label }: { label: string }) {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[10px] font-medium text-white/70">
      {label.slice(0, 2).toUpperCase()}
    </span>
  )
}

export function CaseStudyTechGrid({ technologies }: { technologies: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
      {technologies.map((name) => {
        const icon = resolveIcon(name)
        return (
          <li key={name} className="flex flex-col items-start gap-3">
            {icon ? (
              <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white/75" aria-hidden>
                <title>{icon.title}</title>
                <path d={icon.path} />
              </svg>
            ) : (
              <FallbackGlyph label={name} />
            )}
            <span className="text-sm tracking-wide text-white/65">{name}</span>
          </li>
        )
      })}
    </ul>
  )
}
