'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { about } from '@/data/content'

const miniLayout = [
  'lg:absolute lg:left-[2%] lg:top-[6%] lg:-rotate-6',
  'lg:absolute lg:right-[3%] lg:top-[10%] lg:rotate-6',
  'lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 lg:-rotate-3',
  'lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:rotate-3',
  'lg:absolute lg:bottom-[10%] lg:left-[6%] lg:rotate-4',
  'lg:absolute lg:bottom-[6%] lg:right-[4%] lg:-rotate-5',
] as const

type ZoomTarget = {
  src: string
  alt: string
  layoutId: string
  frameLayoutId: string
  showMeta?: boolean
}

function MiniPhotoCard({
  src,
  index,
  onOpen,
}: {
  src: string
  index: number
  onOpen: (target: ZoomTarget) => void
}) {
  const layoutId = `founder-mini-photo-${index}`
  const frameLayoutId = `founder-mini-frame-${index}`

  return (
    <motion.button
      type="button"
      data-cursor="grow"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      onClick={() =>
        onOpen({
          src,
          alt: `Gallery photo ${index + 1}`,
          layoutId,
          frameLayoutId,
        })
      }
      aria-label={`View gallery photo ${index + 1}`}
      className={clsx(
        'founder-mini-card group shrink-0',
        'hidden lg:block',
        'w-[5.5rem] sm:w-[6.5rem] md:w-[7.25rem]',
        miniLayout[index],
      )}
    >
      <div className="founder-card-border rounded-2xl p-[1px]">
        <motion.div
          layoutId={frameLayoutId}
          className="relative aspect-[3/4] overflow-hidden rounded-[0.92rem] bg-[#0a0a0a]"
        >
          <motion.div layoutId={layoutId} className="relative h-full w-full">
            <Image
              src={src}
              alt=""
              fill
              sizes="120px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/5" />
        </motion.div>
      </div>
    </motion.button>
  )
}

export function FounderPhotoCard() {
  const [zoom, setZoom] = useState<ZoomTarget | null>(null)

  useEffect(() => {
    if (!zoom) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [zoom])

  const openMain = () =>
    setZoom({
      src: about.founderImage,
      alt: about.founderName,
      layoutId: 'founder-photo',
      frameLayoutId: 'founder-photo-frame',
      showMeta: true,
    })

  return (
    <>
      <div className="relative mx-auto w-full max-w-[min(100%,52rem)] px-2">
        <div className="relative flex min-h-[min(420px,62vh)] items-center justify-center lg:min-h-[34rem]">
          {about.galleryImages.map((src, index) => (
            <MiniPhotoCard key={src} src={src} index={index} onOpen={setZoom} />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto w-full max-w-[min(100%,22rem)]"
          >
            <button
              type="button"
              data-cursor="grow"
              onClick={openMain}
              aria-label={`View photo of ${about.founderName}`}
              className="founder-card group relative w-full text-left"
            >
              <div className="founder-card-border relative rounded-[1.75rem] p-[1px]">
                <div className="relative overflow-hidden rounded-[1.72rem] bg-[#0a0a0a] p-5">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#FFD600]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/5 blur-2xl" />

                  <motion.div
                    layoutId="founder-photo-frame"
                    className="relative mx-auto aspect-[3/4] w-full max-w-[16rem] overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
                  >
                    <motion.div layoutId="founder-photo" className="relative h-full w-full">
                      <Image
                        src={about.founderImage}
                        alt={about.founderName}
                        fill
                        sizes="(max-width: 768px) 70vw, 16rem"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                        priority
                      />
                    </motion.div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/5" />
                  </motion.div>

                  <div className="relative mt-5 text-center">
                    <p className="font-display text-lg font-semibold text-white">{about.founderName}</p>
                    <p className="mt-1 text-xs tracking-[0.18em] text-white/45 uppercase">
                      {about.founderRole}
                    </p>
                    <p className="mt-4 text-[11px] tracking-[0.22em] text-[#FFEB3B]/80 uppercase transition-colors group-hover:text-[#FFEB3B]">
                      Tap to zoom
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:hidden">
          {about.galleryImages.map((src, index) => (
            <motion.button
              key={`mobile-${src}`}
              type="button"
              data-cursor="grow"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              onClick={() =>
                setZoom({
                  src,
                  alt: `Gallery photo ${index + 1}`,
                  layoutId: `founder-mini-photo-mobile-${index}`,
                  frameLayoutId: `founder-mini-frame-mobile-${index}`,
                })
              }
              aria-label={`View gallery photo ${index + 1}`}
              className="founder-mini-card group w-[5.25rem] shrink-0 sm:w-[6rem]"
            >
              <div className="founder-card-border rounded-2xl p-[1px]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[0.92rem] bg-[#0a0a0a]">
                  <Image src={src} alt="" fill sizes="96px" className="object-cover object-center" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.button
              type="button"
              aria-label="Close photo"
              className="absolute inset-0 bg-black/85 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoom(null)}
            />

            <motion.div
              layoutId={zoom.frameLayoutId}
              className="relative z-10 w-full max-w-[min(92vw,28rem)] overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_100px_rgba(0,0,0,0.65)] sm:max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div layoutId={zoom.layoutId} className="relative aspect-[3/4] w-full">
                <Image
                  src={zoom.src}
                  alt={zoom.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 28rem"
                  className="object-cover object-center"
                  priority
                />
              </motion.div>
              {zoom.showMeta && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-16">
                  <p className="font-display text-xl font-semibold text-white">{about.founderName}</p>
                  <p className="mt-1 text-xs tracking-[0.18em] text-[#FFEB3B] uppercase">
                    {about.founderRole}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
