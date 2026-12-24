import type { TechName } from './technologies'

export type Project = {
  slug: string
  title: string
  description: string
  technologies: TechName[]
  /**
   * Imagens em /public (proporção 16:9). Com mais de uma, elas se alternam.
   * Sem nenhuma, o card usa uma capa padrão.
   */
  images?: string[]
  /** Selo exibido sobre a capa. Ex.: 'Em desenvolvimento' */
  status?: string
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'asoflow',
    title: 'AsoFlow',
    description:
      'Sistema para clínicas de medicina do trabalho controlarem os exames ocupacionais das empresas que atendem. Calcula vencimentos, avisa o RH por e-mail e organiza a agenda sem conflito de horário. Cada empresa vê só os próprios dados, com o isolamento garantido no banco por Row Level Security e coberto por testes automatizados.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
    ],
    images: [
      '/asoflow-entrada.png',
      '/asoflow-painel.png',
      '/asoflow-vencimentos.png',
      '/asoflow-agenda.png',
      '/asoflow-funcionario.png',
    ],
    githubUrl: 'https://github.com/Manoelneto777/asoflow',
    liveUrl: 'https://asoflowsst.vercel.app',
  },
  {
    slug: 'rey-da-esfirra',
    title: 'Rey da Esfirra',
    description:
      'Sistema fullstack de delivery desenvolvido com PHP e JavaScript, com foco em arquitetura, organização de código, fluxo de pedidos e experiência do usuário.',
    technologies: ['PHP', 'JavaScript', 'MySQL', 'HTML5', 'CSS3'],
    images: [
      '/reytela1.png',
      '/reytela2.png',
      '/reytela3.png',
      '/reytela4.png',
      '/reypainel1.png',
      '/reypainel2.png',
    ],
    githubUrl: 'https://github.com/Manoelneto777/rey-da-esfirra',
  },
  {
    slug: 'obracontrol',
    title: 'ObraControl',
    description:
      'SaaS multi-tenant para gestão operacional e financeira de obras, em construção com Next.js, TypeScript e Supabase.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
    ],
    status: 'Em desenvolvimento',
  },
]
