import { FaDownload, FaGithub } from 'react-icons/fa6'
import { site } from '@/data/site'
import { focusAreas } from '@/data/skills'
import Skills from './Skills'
import { ButtonLink } from './ui/ButtonLink'
import { Card } from './ui/Card'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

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
                  <span className="text-primary">Desenvolvedor Fullstack</span>{' '}
                  com domínio em tecnologias como Java, PHP, Python, JavaScript,
                  HTML e CSS.
                </p>
                <p>
                  Tenho interesse em construir sistemas úteis, com boa
                  arquitetura, interfaces claras e código de fácil manutenção.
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
