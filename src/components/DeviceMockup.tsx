'use client'

import { motion } from 'framer-motion'

export function DeviceMockup({
  title,
  variant = 'laptop',
}: {
  title: string
  variant?: 'laptop' | 'desktop' | 'duo'
}) {
  return (
    <div className="mockup-size relative mx-auto">
      <div className="pointer-events-none absolute -bottom-8 left-1/2 h-24 w-[85%] -translate-x-1/2 rounded-[100%] bg-white/15 opacity-40 blur-2xl" />
      {variant === 'duo' ? (
        <div className="relative flex items-end justify-center gap-[clamp(0.5rem,1.5vw,1rem)]">
          <LaptopFrame title={title} className="w-[78%]" />
          <PhoneFrame className="absolute right-[2%] bottom-0 w-[22%]" />
        </div>
      ) : variant === 'desktop' ? (
        <DesktopFrame title={title} />
      ) : (
        <LaptopFrame title={title} />
      )}
    </div>
  )
}

function ScreenUI({ title }: { title: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
      <div className="absolute inset-x-0 top-0 flex h-8 items-center gap-2 px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="ml-3 h-1.5 flex-1 rounded-full bg-white/8" />
      </div>
      <div className="absolute inset-x-4 top-10 bottom-4 grid grid-cols-12 gap-2">
        <div className="col-span-3 space-y-2">
          <div className="h-8 rounded-2xl bg-white/5" />
          <div className="h-16 rounded-2xl bg-white/[0.04]" />
          <div className="h-10 rounded-2xl bg-white/[0.03]" />
        </div>
        <div className="col-span-9 space-y-2">
          <div className="h-24 rounded-[1.5rem] bg-gradient-to-br from-white/20 to-transparent" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-14 rounded-2xl bg-white/5" />
            <div className="h-14 rounded-2xl bg-white/[0.04]" />
            <div className="h-14 rounded-2xl bg-white/[0.06]" />
          </div>
        </div>
      </div>
      <div className="absolute right-4 bottom-3 text-[9px] tracking-[0.2em] text-white/30 uppercase">
        {title}
      </div>
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
        animate={{ opacity: [0.12, 0.3, 0.12] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </div>
  )
}

function LaptopFrame({ title, className = '' }: { title: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="overflow-hidden rounded-[1.4rem] bg-black p-[0.55rem] shadow-[0_40px_100px_rgba(0,0,0,0.65)]">
        <div className="aspect-[16/10] overflow-hidden rounded-[1rem]">
          <ScreenUI title={title} />
        </div>
      </div>
      <div className="mx-auto h-2 w-[102%] -translate-x-[1%] rounded-b-2xl bg-gradient-to-b from-[#2a2a2a] to-[#151515]" />
      <div className="mx-auto h-1.5 w-[40%] rounded-b-full bg-[#0f0f0f]" />
    </div>
  )
}

function DesktopFrame({ title }: { title: string }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[1.6rem] bg-[#0a0a0a] p-2 shadow-[0_50px_120px_rgba(0,0,0,0.7)]">
        <div className="aspect-[16/10] overflow-hidden rounded-[1.1rem]">
          <ScreenUI title={title} />
        </div>
      </div>
      <div className="mx-auto mt-2 h-16 w-1.5 bg-gradient-to-b from-[#2a2a2a] to-transparent" />
      <div className="mx-auto -mt-1 h-2 w-28 rounded-full bg-black" />
    </div>
  )
}

function PhoneFrame({ className = '' }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.6rem] bg-[#0a0a0a] p-[0.35rem] shadow-[0_30px_80px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.3rem] bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent" />
        <div className="absolute top-2 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/50" />
        <div className="absolute inset-x-3 top-8 space-y-2">
          <div className="h-6 rounded-xl bg-white/10" />
          <div className="h-20 rounded-2xl bg-white/5" />
          <div className="h-10 rounded-xl bg-white/[0.04]" />
        </div>
      </div>
    </div>
  )
}
