import type { ReactNode } from 'react'

type ButtonLinkProps = {
  href?: string
  icon?: ReactNode
  download?: boolean
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-control bg-control px-5 py-2 text-foreground shadow-md'

/** Botão em forma de link. Sem `href`, só aparece (desabilitado) em desenvolvimento. */
export function ButtonLink({ href, icon, download, children }: ButtonLinkProps) {
  if (!href) {
    if (process.env.NODE_ENV === 'production') return null
    return (
      <span
        className={`${base} cursor-not-allowed opacity-50`}
        title="Link pendente: preencha em /data"
      >
        {icon}
        {children}
      </span>
    )
  }

  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      download={download}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`${base} transition-colors hover:bg-control-hover`}
    >
      {icon}
      {children}
    </a>
  )
}
