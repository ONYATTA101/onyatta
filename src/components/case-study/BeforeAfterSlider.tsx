'use client'

import Image from 'next/image'
import { useState } from 'react'

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
}: {
  beforeSrc: string
  afterSrc: string
  beforeLabel: string
  afterLabel: string
}) {
  const [position, setPosition] = useState(50)

  return (
    <div className="relative mx-auto w-full max-w-[min(96vw,56rem)] select-none">
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-[#0a0a0a]">
        <Image src={afterSrc} alt={afterLabel} fill className="object-cover object-top" sizes="56rem" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeLabel}
            fill
            className="object-cover object-top brightness-[0.72] contrast-[0.85] saturate-[0.45]"
            sizes="56rem"
          />
        </div>
        <div
          className="absolute inset-y-0 w-px bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.35)]"
          style={{ left: `${position}%` }}
        />
        <div
          className="absolute top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/70 text-xs text-white backdrop-blur-sm"
          style={{ left: `${position}%` }}
        >
          ↔
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="mt-4 flex justify-between text-xs tracking-[0.18em] text-white/45 uppercase">
        <span>{beforeLabel}</span>
        <span>{afterLabel}</span>
      </div>
    </div>
  )
}
