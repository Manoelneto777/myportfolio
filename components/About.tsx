import type { ReactNode } from 'react'
import Link from 'next/link'
import { FaDownload, FaGithub } from 'react-icons/fa6'
import { site } from '@/data/site'
import { focusAreas } from '@/data/skills'
import Skills from './Skills'
import { ButtonLink } from './ui/ButtonLink'
import { Card } from './ui/Card'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

function ProjectLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="text-primary underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  )
}

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-7xl px-4 md:px-8">
      <SectionTitle>Sobre Mim</SectionTitle>

      <div className="mt-12 md:mt-20">
        <Reveal>
          <div className="grid items-start gap-8 md:grid-cols-2 lg:grid-cols-[1fr_1fr_20rem]">
            <Card>
              <div className="space-y-6 leading-relaxed text-muted">
                <p>
                  Sou {site.fullName},{' '}
                  <span className="text-primary">Desenvolvedor Fullstack</span>.
                  Desenvolvo sistemas completos, do banco de dados à interface,
                  com Next.js, React, TypeScript e PostgreSQL, e também trabalho
                  com PHP, Java e Python.
                </p>
                <p>
                  Meus projetos partem de problemas reais: controlar o
                  vencimento de exames ocupacionais, no{' '}
                  <ProjectLink slug="asoflow">AsoFlow</ProjectLink>, receber
                  pedidos de delivery, no{' '}
                  <ProjectLink slug="rey-da-esfirra">Rey da Esfirra</ProjectLink>
                  , e gerir obras, no{' '}
                  <ProjectLink slug="obracontrol">ObraControl</ProjectLink>, em
                  desenvolvimento.
                </p>
                <p>
                  Dou atenção ao que sustenta um sistema: regras de negócio
                  claras, segurança dos dados, testes automatizados e código de
                  fácil manutenção.
                </p>
              </div>

              <div className="mt-8 flex flex-col flex-wrap gap-4 empty:hidden sm:flex-row">
                <ButtonLink
                  href={site.links.resume}
                  icon={<FaDownload aria-hidden />}
                  download
                >
                  Baixar Currículo
                </ButtonLink>
                <ButtonLink
                  href={site.links.github}
                  icon={<FaGithub aria-hidden />}
                >
                  GitHub
                </ButtonLink>
              </div>
            </Card>

            <Skills />

            <Card
              title="Áreas de atuação"
              className="md:col-span-2 lg:col-span-1"
            >
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {focusAreas.map((area) => (
                  <li
                    key={area.title}
                    className="rounded-xl border-2 border-outline bg-control p-3 shadow-lg"
                  >
                    <h4 className="text-sm">{area.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {area.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
