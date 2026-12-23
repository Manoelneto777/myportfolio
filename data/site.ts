/**
 * Dados pessoais e links do portfólio.
 *
 * Links vazios não aparecem em produção. Em desenvolvimento eles são exibidos
 * desabilitados, para lembrar o que ainda falta preencher.
 */
export const site = {
  name: 'Manoel Neto',
  fullName: 'Manoel Ferreira Lima Neto',
  role: 'Dev Full Stack',
  /** Textos que alternam no logotipo do header. */
  rotatingTitles: ['Manoel Neto', 'Dev Full Stack', 'Dev Web'],
  description:
    'Desenvolvedor Fullstack com foco em sistemas web, arquitetura limpa, interfaces responsivas e soluções práticas para negócios digitais.',
  photo: '/perfil.png',
  links: {
    
    email: 'mailto:manoelnetodevfs@gmail.com',
    github: 'https://github.com/Manoelneto777',
    linkedin: 'https://www.linkedin.com/in/mfln',
    whatsapp: 'https://wa.me/5538991415141',
    
    resume: '/Manoel_curriculo.pdf',
  },
}

export const navLinks = [
  { label: 'Sobre mim', href: '/#sobre' },
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Contato', href: '/#contato' },
]
