import { technologies, type TechName } from '@/data/technologies'

/** Ícone na cor primária com o nome embaixo, usado nos projetos. */
export function TechBadge({ name }: { name: TechName }) {
  const Icon = technologies[name].icon

  return (
    <li className="flex flex-col items-center">
      <Icon className="text-3xl text-primary" aria-hidden />
      <span className="mt-1 text-xs text-foreground">{name}</span>
    </li>
  )
}
