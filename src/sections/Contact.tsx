'use client'

import { forwardRef, useState, type FormEvent, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { RevealTitle } from '@/components/RevealTitle'
import { PillButton } from '@/components/PillButton'
import { SocialBrandIcon } from '@/components/SocialBrandIcon'
import { socialLinks } from '@/data/content'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [sending, setSending] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    setStatus('idle')
    setErrorMessage('')

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          company: formData.get('company'),
        }),
      })

      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        setStatus('error')
        setErrorMessage(data.error ?? 'Unable to send your message. Please try again.')
        return
      }

      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="relative z-10 pad-x pb-[clamp(4rem,10vh,7rem)] pt-[clamp(1.5rem,4vh,2.5rem)]">
      <div className="full-bleed">
        <div className="relative rounded-[var(--radius-island)] border border-white/10 bg-white/[0.04] p-[clamp(1.25rem,3vw,2.5rem)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-white/10 blur-[110px]" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-end lg:gap-10">
            <div>
              <p className="text-eyebrow mb-4 text-sm tracking-[0.24em] uppercase">Contact</p>
              <RevealTitle>Let's build something great.</RevealTitle>
              <p className="measure mt-6 text-body-fluid text-[#B3B3B3]">
                Share a vision, a constraint, or a product ambition — we respond with clarity and
                craft.
              </p>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">Connect</p>
                <ul className="mt-5 space-y-4">
                  {socialLinks.map((link) => (
                    <li key={link.id}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.label}: ${link.username}`}
                          data-cursor="grow"
                          className="group flex items-center gap-4 text-sm"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#FFEB3B] transition group-hover:border-[#FFEB3B]/30 group-hover:bg-white/[0.08] group-hover:text-[#FFF176]">
                            <SocialBrandIcon
                              id={link.id as 'instagram' | 'snapchat' | 'tiktok' | 'facebook'}
                            />
                          </span>
                          <span className="link-underline text-white/70 transition group-hover:text-white">
                            {link.username}
                          </span>
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/8 bg-white/[0.02] text-white/25">
                            <SocialBrandIcon
                              id={link.id as 'instagram' | 'snapchat' | 'tiktok' | 'facebook'}
                              active={false}
                            />
                          </span>
                          <span className="text-white/30">Coming soon</span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <form onSubmit={onSubmit} className="grid gap-5">
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />
              <FloatingInput label="Name" name="name" required />
              <FloatingInput label="Email" name="email" type="email" required />
              <FloatingTextarea label="Message" name="message" required />
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <PillButton type="submit" disabled={sending}>
                  {sending ? 'Sending…' : 'Send Message'}
                </PillButton>
                {status === 'success' && (
                  <span className="text-sm text-white/70">Message sent. Thank you.</span>
                )}
                {status === 'error' && (
                  <span className="text-sm text-red-300">{errorMessage}</span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

const fieldClass =
  'peer w-full rounded-[28px] border border-white/10 bg-black/30 px-5 pt-7 pb-3 text-white outline-none transition focus:border-white/35 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.06)]'

const FloatingInput = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { label: string }
>(function FloatingInput({ label, ...rest }, ref) {
  return (
    <label className="relative block">
      <input ref={ref} className={fieldClass} placeholder=" " {...rest} />
      <span className="pointer-events-none absolute top-3.5 left-5 text-xs tracking-wide text-[#B3B3B3] transition-all peer-placeholder-shown:top-[1.35rem] peer-placeholder-shown:text-sm peer-focus:top-3.5 peer-focus:text-xs peer-focus:text-white">
        {label}
      </span>
    </label>
  )
})

const FloatingTextarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }
>(function FloatingTextarea({ label, ...rest }, ref) {
  return (
    <label className="relative block">
      <textarea ref={ref} rows={5} className={`${fieldClass} resize-none`} placeholder=" " {...rest} />
      <span className="pointer-events-none absolute top-3.5 left-5 text-xs tracking-wide text-[#B3B3B3] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-3.5 peer-focus:text-xs peer-focus:text-white">
        {label}
      </span>
    </label>
  )
})
