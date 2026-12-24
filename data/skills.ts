import type { TechName } from './technologies'

export const skillGroups: { label: string; items: TechName[] }[] = [
  {
    label: 'Front-end',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
    ],
  },
  { label: 'Back-end', items: ['Java', 'PHP', 'Python'] },
  { label: 'Banco de Dados', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
]

export const focusAreas = [
  {
    title: 'Fullstack',
    description:
      'Aplicações completas, conectando interfaces modernas a regras de negócio bem estruturadas.',
  },
  {
    title: 'Back-end',
    description: 'Sistemas com foco em organização e manutenção.',
  },
  {
    title: 'Front-end',
    description: 'Interfaces responsivas, com atenção à experiência do usuário.',
  },
  {
    title: 'Arquitetura',
    description: 'Separação de responsabilidades e soluções escaláveis.',
  },
]
