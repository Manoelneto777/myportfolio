import type { IconType } from 'react-icons'
import {
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJava,
  FaPhp,
  FaPython,
  FaReact,
  FaSquareJs,
} from 'react-icons/fa6'
import {
  SiNextdotjs,
  SiPostgresql,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'

/** Ícone e cor de marca de cada tecnologia. Para usar uma nova, registre-a aqui. */
export const technologies = {
  HTML5: { icon: FaHtml5, color: 'text-orange-500' },
  CSS3: { icon: FaCss3Alt, color: 'text-blue-400' },
  JavaScript: { icon: FaSquareJs, color: 'text-yellow-400' },
  Java: { icon: FaJava, color: 'text-red-500' },
  PHP: { icon: FaPhp, color: 'text-indigo-400' },
  Python: { icon: FaPython, color: 'text-yellow-300' },
  React: { icon: FaReact, color: 'text-cyan-400' },
  'Next.js': { icon: SiNextdotjs, color: 'text-white' },
  TypeScript: { icon: SiTypescript, color: 'text-blue-500' },
  'Tailwind CSS': { icon: SiTailwindcss, color: 'text-cyan-400' },
  Supabase: { icon: SiSupabase, color: 'text-green-400' },
  PostgreSQL: { icon: SiPostgresql, color: 'text-sky-400' },
  MySQL: { icon: FaDatabase, color: 'text-blue-200' },
} satisfies Record<string, { icon: IconType; color: string }>

export type TechName = keyof typeof technologies
