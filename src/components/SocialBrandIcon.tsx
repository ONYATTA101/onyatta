import {
  siFacebook,
  siInstagram,
  siSnapchat,
  siTiktok,
} from 'simple-icons'

const socialIcons = {
  instagram: siInstagram,
  snapchat: siSnapchat,
  tiktok: siTiktok,
  facebook: siFacebook,
} as const

export function SocialBrandIcon({
  id,
  className = 'h-5 w-5',
  active = true,
}: {
  id: keyof typeof socialIcons
  className?: string
  active?: boolean
}) {
  const icon = socialIcons[id]
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={active ? 'currentColor' : 'currentColor'}
      aria-hidden
    >
      <title>{icon.title}</title>
      <path d={icon.path} />
    </svg>
  )
}
