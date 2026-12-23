import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ProjectCover } from '@/components/ui/ProjectCover'
import { TechBadge } from '@/components/ui/TechBadge'
import { projects } from '@/data/projects'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject(params: Props['params']) {
  const { slug } = await params
  return projects.find((project) => project.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params)
  if (!project) return {}

  const { title, description } = project
  return { title, description, openGraph: { title, description } }
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params)
  if (!project) notFound()

  return (
    <main className="flex min-h-svh flex-col items-center bg-page px-4 pb-16 pt-24 text-center">
      <h1 className="mb-6 text-3xl text-primary md:text-4xl">
        {project.title}
      </h1>

      <div className="relative mb-8 aspect-video w-full max-w-[800px] overflow-hidden rounded-control shadow-lg">
        <ProjectCover
          project={project}
          sizes="(min-width: 832px) 800px, 100vw"
        />
      </div>

      <p className="mb-8 max-w-3xl leading-relaxed text-muted 2xl:text-lg">
        {project.description}
      </p>

      <ul className="mb-8 flex flex-wrap justify-center gap-4">
        {project.technologies.map((name) => (
          <TechBadge key={name} name={name} />
        ))}
      </ul>

      <div className="flex flex-wrap justify-center gap-4">
        <ButtonLink href={project.githubUrl} icon={<FaGithub aria-hidden />}>
          Repositório no GitHub
        </ButtonLink>
        <ButtonLink
          href={project.liveUrl}
          icon={<ExternalLink size={18} aria-hidden />}
        >
          Ver projeto
        </ButtonLink>
      </div>

      <Link
        href="/#projetos"
        className="mt-10 inline-flex items-center gap-2 text-primary hover:underline"
      >
        <ArrowLeft size={18} aria-hidden />
        Voltar aos projetos
      </Link>
    </main>
  )
}
