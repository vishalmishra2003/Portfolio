import { ArrowDown, Download, MapPin } from 'lucide-react'
import { Socials, Stroke } from '../components/shared'
import { TechStack } from '../components/TechStack'
import type { Theme } from '../hooks/useTheme'

export function Hero({ theme }: { theme: Theme }) {
  return (
    <section id="home" aria-label="Introduction">
      <div className="hero flex items-center">
        <div className="intro">
          <p className="hello"><span className="wave" aria-hidden="true">👋</span> Hey, I’m</p>
          <h1>Vishal Mishra</h1>
          <p className="role">Software <span className="relative">Engineer<Stroke /></span></p>
          <p className="hero-bio">I build serverless systems on <strong>AWS</strong> and full-stack apps with <strong>TypeScript</strong>, from live code editors to AI storybooks.</p>
          <div className="actions flex items-center gap-4">
            <a href="#projects" className="button primary">View projects <ArrowDown size={19} /></a>
            <a href="./Vishal-Mishra-Resume.pdf" download className="button secondary">Resume <Download size={18} /></a>
          </div>
          <div className="links flex items-center">
            <Socials />
            <span className="location flex items-center gap-2"><MapPin size={17} />Mumbai, India</span>
          </div>
        </div>
        <img className="hero-art" src={theme === 'dark' ? './mumbai-night.webp' : './mumbai.webp'} width="1536" height="1024" fetchPriority="high"
          alt="Illustration of a developer working beside a sleeping cat overlooking Mumbai’s Bandra–Worli Sea Link" />
      </div>
      <TechStack />
    </section>
  )
}
