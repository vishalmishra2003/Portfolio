import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { external, Stroke, Tags } from '../components/shared'
import { ProjectDetail } from '../components/ProjectDetail'
import { ProjectName } from '../components/ProjectName'
import { github, moreProjects, projects, type Project } from '../content'

function DemoLink({ project }: { project: Project }) {
  if (!project.demo) return null
  return (
    <a className="demo-link" href={project.demo} {...external} aria-label={'Live demo of ' + project.name}>
      Live demo <ArrowUpRight size={16} />
    </a>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  return (
    <section id="projects" className="section">
      <div className="section-heading flex items-center justify-between gap-4">
        <h2 className="title">Featured <span>projects<Stroke /></span></h2>
        <a className="more inline-flex items-center gap-2" href={github + '?tab=repositories'} {...external}>
          <span className="hidden sm:inline">View all on </span>GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-10 md:gap-6">
        {projects.map(project => (
          <article key={project.name} className="project relative flex flex-col">
            <div className="overflow-hidden rounded-2xl">
              <img width="900" height="600" src={project.image} loading="lazy" alt="" />
            </div>
            <h3 className="mt-5">
              <button onClick={() => setSelected(project)} aria-haspopup="dialog" className="flex w-full items-center justify-between">
                {project.name} <ArrowRight size={22} />
              </button>
            </h3>
            <p className="body-copy grow mt-2 mb-5">{project.summary}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Tags items={project.stack} />
              <DemoLink project={project} />
            </div>
          </article>
        ))}
      </div>
      <h3 className="mt-14 mb-5">More projects</h3>
      <ul className="project-list">
        {moreProjects.map(project => (
          <li className="project-row relative" key={project.repo}>
            <span className="project-icon"><project.icon size={23} /></span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-4">
                <button className="project-name" onClick={() => setSelected(project)}
                  aria-label={project.name} aria-haspopup="dialog">
                  <ProjectName name={project.name} />
                </button>
                <DemoLink project={project} />
              </div>
              <span className="project-summary">{project.summary}</span>
            </div>
            <span className="project-tech">{project.stack.slice(0, 3).join(' · ')}</span>
            <ArrowRight size={20} />
          </li>
        ))}
      </ul>
      {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
