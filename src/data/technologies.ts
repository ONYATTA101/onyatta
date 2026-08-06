import {
  siDocker,
  siExpress,
  siFigma,
  siFramer,
  siGit,
  siGraphql,
  siJavascript,
  siLinux,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siScan,
  siStrapi,
  siTailwindcss,
  siTensorflow,
  siThreedotjs,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from 'simple-icons'

export type TechItem = {
  name: string
  slug: string
  path: string
  hex: string
  ring: 1 | 2 | 3
}

function toTech(icon: SimpleIcon, name: string, ring: 1 | 2 | 3): TechItem {
  return {
    name,
    slug: icon.slug,
    path: icon.path,
    hex: `#${icon.hex}`,
    ring,
  }
}

export const techStack: TechItem[] = [
  toTech(siReact, 'React', 1),
  toTech(siTypescript, 'TypeScript', 1),
  toTech(siNextdotjs, 'Next.js', 1),
  toTech(siTailwindcss, 'Tailwind CSS', 1),
  toTech(siFramer, 'Framer Motion', 1),
  toTech(siThreedotjs, 'Three.js', 1),
  toTech(siNodedotjs, 'Node.js', 2),
  toTech(siPython, 'Python', 2),
  toTech(siGraphql, 'GraphQL', 2),
  toTech(siExpress, 'Express', 2),
  toTech(siPostgresql, 'PostgreSQL', 2),
  toTech(siMongodb, 'MongoDB', 2),
  toTech(siRedis, 'Redis', 2),
  toTech(siPrisma, 'Prisma', 2),
  toTech(siFigma, 'Figma', 3),
  toTech(siDocker, 'Docker', 3),
  toTech(siGit, 'Git', 3),
  toTech(siVercel, 'Vercel', 3),
  toTech(siNestjs, 'NestJS', 3),
  toTech(siJavascript, 'JavaScript', 3),
  toTech(siStrapi, 'Strapi', 3),
  toTech(siLinux, 'Linux', 3),
  toTech(siTensorflow, 'AI', 2),
  toTech(siScan, 'OCR', 2),
  toTech(siExpress, 'REST API', 2),
]

export const techByName = Object.fromEntries(
  techStack.map((t) => [t.name.toLowerCase(), t]),
)
