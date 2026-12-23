import { Mail } from 'lucide-react'
import { siGithub, siLinkedin, type SimpleIcon } from 'simple-icons'
import { email, github, linkedin } from '../content'

export const external = { target: '_blank', rel: 'noopener noreferrer' }

export function Icon({ icon, size = 22 }: { icon: SimpleIcon; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

export function Stroke() {
  return (
    <svg className="stroke" viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M2 8Q69 -5 135 5Q143 7 136 9Q77 3 7 11Q-2 12 2 8Z" />
    </svg>
  )
}

export function Socials() {
  return (
    <div className="socials flex items-center gap-5">
      <a href={github} {...external} aria-label="GitHub"><Icon icon={siGithub} size={23} /></a>
      <a href={linkedin} {...external} aria-label="LinkedIn"><Icon icon={siLinkedin} size={21} /></a>
      <a href={'mailto:' + email} aria-label="Email Vishal"><Mail size={24} strokeWidth={2} /></a>
    </div>
  )
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags flex flex-wrap gap-2">
      {items.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
  )
}
