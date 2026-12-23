import {
  siAmazonwebservices, siGraphql, siMongodb, siNextdotjs,
  siNodedotjs, siReact, siTypescript, type SimpleIcon,
} from 'simple-icons'
import { Icon } from './shared'

const technologies: [SimpleIcon, string, string][] = [
  [siTypescript, 'TypeScript', '#428fea'], [siAmazonwebservices, 'AWS', 'currentColor'],
  [siNodedotjs, 'Node.js', '#61b758'], [siReact, 'React', '#0fb9de'],
  [siNextdotjs, 'Next.js', 'currentColor'], [siMongodb, 'MongoDB', '#24b66a'],
  [siGraphql, 'GraphQL', '#ed4faa'],
]

export function TechStack() {
  return (
    <div className="tech flex items-center justify-between">
      <h2>Tech stack</h2>
      <ul className="flex flex-1 items-center justify-between">
        {technologies.map(([icon, name, color]) => (
          <li className="flex items-center" key={name}>
            <span style={{ color }} className={name === 'AWS' ? 'aws' : ''}>
              <Icon icon={icon} size={name === 'AWS' ? 39 : 29} />
            </span>
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
