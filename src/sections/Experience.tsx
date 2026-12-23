import { Stroke, Tags } from '../components/shared'
import { experience } from '../content'

export function Experience() {
  return (
    <section className="section" id="experience">
      <h2 className="section-heading title">Work <span>experience<Stroke /></span></h2>
      {experience.map(job => (
        <article className="job grid gap-5 md:grid-cols-[35%_1fr]" key={job.company}>
          <div>
            <h3>{job.role}</h3>
            <p className="font-bold text-blue mt-2">{job.company}</p>
            <p className="text-sm font-medium mt-2 text-muted">{job.dates}</p>
          </div>
          <div className="body-copy">
            <p>{job.description}</p>
            <p className="mt-3 mb-5">{job.focus}</p>
            <Tags items={job.stack} />
          </div>
        </article>
      ))}
    </section>
  )
}
