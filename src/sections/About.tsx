import { GraduationCap } from 'lucide-react'
import { Stroke } from '../components/shared'

export function About() {
  return (
    <section className="section grid gap-10 md:grid-cols-[1.25fr_1fr] md:gap-20" id="about">
      <div>
        <h2 className="title mb-7">About <span>me<Stroke /></span></h2>
        <p className="body-copy">I’m a software engineer based in Mumbai. I like working on the whole product, from a React interface to the APIs and AWS infrastructure behind it.</p>
        <p className="body-copy mt-4">My focus is event-driven architecture. I use AWS CDK to define infrastructure and services like Lambda, SQS, and SNS to coordinate background work.</p>
      </div>
      <div className="education">
        <h3 className="flex items-center gap-3"><GraduationCap className="text-blue" /> Education</h3>
        <h4>B.Sc. in Computer Science</h4>
        <p>R.J. College · 2021 – 2024</p>
        <p>Final score · 74%</p>
      </div>
    </section>
  )
}
