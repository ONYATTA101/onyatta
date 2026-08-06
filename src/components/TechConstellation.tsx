'use client'

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useMemo, useState } from 'react'
import { techStack, type TechItem } from '@/data/technologies'

/** Keep near-black brand marks visible on dark UI */
function brandFill(hex: string) {
  const h = hex.replace('#', '').toLowerCase()
  if (h === '000' || h === '000000') return '#ffffff'
  return hex.startsWith('#') ? hex : `#${hex}`
}

function brandGlow(hex: string) {
  const fill = brandFill(hex)
  return `${fill}66`
}

export function TechConstellation({ className = '' }: { className?: string }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 20 })
  const sy = useSpring(my, { stiffness: 50, damping: 20 })

  const rings = useMemo(
    () =>
      ([1, 2, 3] as const).map((ring) => ({
        ring,
        items: techStack.filter((t) => t.ring === ring),
      })),
    [],
  )

  return (
    <div
      className={`relative mx-auto aspect-square tech-cloud-size ${className}`}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 28)
        my.set(((e.clientY - rect.top) / rect.height - 0.5) * 22)
      }}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
        setHovered(null)
      }}
    >
      <div className="pointer-events-none absolute inset-[14%] rounded-full bg-white/[0.03] blur-[80px]" />
      {[38, 58, 78].map((size) => (
        <div
          key={size}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: `${size}%`,
            height: `${size}%`,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)',
          }}
        />
      ))}

      <motion.div className="absolute inset-0" style={{ x: sx, y: sy }}>
        {rings.map(({ ring, items }, idx) => (
          <OrbitRing
            key={ring}
            items={items}
            radiusPercent={19 + idx * 10}
            baseSpeed={hovered ? 0.008 + idx * 0.002 : 0.018 - idx * 0.003}
            reverse={idx % 2 === 1}
            hovered={hovered}
            onHover={setHovered}
          />
        ))}
      </motion.div>

      <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div
          className="relative flex items-center justify-center"
          style={{
            width: 'clamp(7.5rem, 18vw, 11rem)',
            height: 'clamp(7.5rem, 18vw, 11rem)',
          }}
        >
          <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/15 via-white/[0.03] to-transparent shadow-[inset_0_1px_20px_rgba(255,255,255,0.1),0_0_50px_rgba(255,255,255,0.08)] backdrop-blur-xl" />
          <div className="relative z-10 text-center">
            <p className="font-display text-sm font-medium tracking-wide text-white sm:text-base">
              Stack
            </p>
            <p className="mt-1 text-[10px] tracking-[0.18em] text-white/40 uppercase">
              Hover to explore
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function OrbitRing({
  items,
  radiusPercent,
  baseSpeed,
  reverse,
  hovered,
  onHover,
}: {
  items: TechItem[]
  radiusPercent: number
  baseSpeed: number
  reverse: boolean
  hovered: string | null
  onHover: (name: string | null) => void
}) {
  const rotation = useMotionValue(0)
  useAnimationFrame((_, delta) => {
    rotation.set(rotation.get() + delta * baseSpeed * (reverse ? -1 : 1))
  })

  return (
    <div className="absolute inset-0">
      {items.map((tech, i) => (
        <OrbitLogo
          key={tech.slug}
          tech={tech}
          rotation={rotation}
          baseAngle={(i / items.length) * 360}
          radiusPercent={radiusPercent}
          active={hovered === tech.name}
          dimmed={hovered !== null && hovered !== tech.name}
          onHover={onHover}
        />
      ))}
    </div>
  )
}

function OrbitLogo({
  tech,
  rotation,
  baseAngle,
  radiusPercent,
  active,
  dimmed,
  onHover,
}: {
  tech: TechItem
  rotation: MotionValue<number>
  baseAngle: number
  radiusPercent: number
  active: boolean
  dimmed: boolean
  onHover: (name: string | null) => void
}) {
  const angle = useTransform(rotation, (r) => r + baseAngle)
  const left = useTransform(angle, (a) => {
    const rad = (a * Math.PI) / 180
    return `calc(50% + ${Math.cos(rad) * radiusPercent}%)`
  })
  const top = useTransform(angle, (a) => {
    const rad = (a * Math.PI) / 180
    return `calc(50% + ${Math.sin(rad) * radiusPercent}%)`
  })
  const counter = useTransform(angle, (a) => -a)
  const floatY = useMotionValue(0)
  useAnimationFrame((t) => {
    floatY.set(Math.sin(t / 900 + tech.slug.length * 0.7) * 4)
  })

  return (
    <motion.div className="absolute z-10" style={{ left, top, translateX: '-50%', translateY: '-50%' }}>
      <motion.div style={{ rotate: counter, y: floatY }}>
        <motion.button
          type="button"
          data-cursor="grow"
          aria-label={tech.name}
          onHoverStart={() => onHover(tech.name)}
          onHoverEnd={() => onHover(null)}
          className="relative flex items-center justify-center bg-transparent"
          style={{
            width: 'clamp(2.75rem, 5vw, 3.5rem)',
            height: 'clamp(2.75rem, 5vw, 3.5rem)',
          }}
          animate={{
            scale: active ? 1.35 : dimmed ? 0.85 : 1,
            opacity: dimmed ? 0.3 : 1,
            rotate: active ? 8 : 0,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-[-30%] rounded-full blur-md"
            animate={{ opacity: active ? 1 : 0, scale: active ? 1.2 : 0.6 }}
            style={{ background: brandGlow(tech.hex) }}
          />
          <svg
            role="img"
            viewBox="0 0 24 24"
            className="relative z-10"
            style={{
              width: 'clamp(1.5rem, 3vw, 2rem)',
              height: 'clamp(1.5rem, 3vw, 2rem)',
              fill: brandFill(tech.hex),
              filter: active
                ? `drop-shadow(0 0 14px ${brandGlow(tech.hex)})`
                : `drop-shadow(0 0 8px ${brandGlow(tech.hex)})`,
              transition: 'fill 0.3s ease, filter 0.3s ease',
            }}
          >
            <title>{tech.name}</title>
            <path d={tech.path} />
          </svg>
          <motion.span
            className="pointer-events-none absolute -bottom-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[10px] tracking-wide text-white/90"
            animate={{
              opacity: active ? 1 : 0,
              y: active ? 0 : 6,
              filter: active ? 'blur(0px)' : 'blur(4px)',
            }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {tech.name}
          </motion.span>
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
