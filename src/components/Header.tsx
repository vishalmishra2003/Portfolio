import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import type { Theme } from '../hooks/useTheme'
import { Stroke } from './shared'

const sections = ['Home', 'Projects', 'Experience', 'About']

function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Vishal Mishra home">
      <span>&lt;</span>VM<span> /&gt;</span>
    </a>
  )
}

export function Header({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const anchors = [...sections, 'Contact'].map(label => ({
      label, element: document.getElementById(label.toLowerCase())!,
    }))
    function updateSection() {
      const current = anchors.filter(({ element }) => element.getBoundingClientRect().top < window.innerHeight * 0.38)
      setActive(current.at(-1)?.label ?? 'Home')
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('resize', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
    }
  }, [])

  return (
    <header className="sticky top-0 z-20 bg-paper/95 backdrop-blur-md"
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}>
      <div className="wrap header-row flex items-center justify-between">
        <Logo />
        <div className="header-actions flex items-center gap-2 md:gap-4 md:order-last">
          <button className="theme-toggle" onClick={onToggle}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={19} />}
          </button>
          <a className="button talk" href="#contact">Let’s talk <ArrowUpRight size={18} /></a>
          <button ref={toggle} className="md:hidden p-1" aria-expanded={open} aria-controls="navigation"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={open ? 'navigation open' : 'navigation'}>
          {sections.map(label => (
            <a href={'#' + label.toLowerCase()} key={label} aria-current={label === active ? 'location' : undefined}>
              {label}<Stroke />
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
