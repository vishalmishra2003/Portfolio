import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { github, type Project } from '../content'
import { external, Icon, Tags } from './shared'
import { ProjectName } from './ProjectName'

export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="project-title" onCancel={onClose}
      onClick={e => { if (e.target === dialog.current) onClose() }}>
      <div className="p-6 sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <h2 id="project-title" className="project-title text-3xl font-extrabold tracking-tight">
            <ProjectName name={project.name} />
          </h2>
          <button className="close" onClick={onClose} aria-label="Close project"><X size={20} /></button>
        </div>
        <div className="my-6 space-y-4 body-copy">
          {project.details.map(text => <p key={text}>{text}</p>)}
        </div>
        <Tags items={project.stack} />
        <div className="flex flex-wrap gap-3 mt-8">
          <a className="button primary" href={github + '/' + project.repo} {...external}><Icon icon={siGithub} size={18} /> View code</a>
          {project.demo && <a className="button secondary" href={project.demo} {...external}>Live demo <ArrowUpRight size={18} /></a>}
        </div>
      </div>
    </dialog>
  )
}
