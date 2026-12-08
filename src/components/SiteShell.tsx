'use client'

import { AmbientBackground } from '@/components/AmbientBackground'
import { CustomCursor } from '@/components/CustomCursor'
import { Navbar } from '@/components/Navbar'
import { SmoothScroll } from '@/components/SmoothScroll'
import type { ReactNode } from 'react'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <CustomCursor />
      <AmbientBackground />
      <Navbar />
      {children}
    </SmoothScroll>
  )
}
