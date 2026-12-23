import type { ReactNode } from 'react'

type CardProps = {
  title?: string
  className?: string
  children: ReactNode
}

export function Card({ title, className = '', children }: CardProps) {
  return (
    <div
      className={`flex flex-col rounded-card bg-surface/90 p-6 shadow-xl sm:p-8 ${className}`}
    >
      {title && <h3 className="mb-4 text-2xl text-primary">{title}</h3>}
      {children}
    </div>
  )
}
