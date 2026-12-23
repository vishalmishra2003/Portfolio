export function ProjectName({ name }: { name: string }) {
  return name.split(/(?<=[a-z])(?=[A-Z])/).map((word, i) => (
    <span key={i}>{i > 0 && <wbr />}{word}</span>
  ))
}
