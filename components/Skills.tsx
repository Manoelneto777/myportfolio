import { skillGroups } from '@/data/skills'
import { technologies } from '@/data/technologies'
import { Card } from './ui/Card'

export default function Skills() {
  return (
    <Card title="Tecnologias">
      {/* Decorativo: a lista abaixo já traz os nomes em texto. */}
      <div aria-hidden className="mb-8 mt-4 flex flex-wrap gap-5 text-2xl">
        {skillGroups
          .flatMap((group) => group.items)
          .map((name) => {
            const { icon: Icon, color } = technologies[name]
            return <Icon key={name} title={name} className={color} />
          })}
      </div>

      <ul className="space-y-1 text-sm text-muted md:text-base">
        {skillGroups.map((group) => (
          <li key={group.label}>
            <span className="text-foreground">{group.label}:</span>{' '}
            {group.items.join(', ')}
          </li>
        ))}
      </ul>
    </Card>
  )
}
