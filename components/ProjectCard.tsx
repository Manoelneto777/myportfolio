import Link from 'next/link'
import type { Project } from '@/data/projects'
import { ProjectCover } from './ui/ProjectCover'
import { TechBadge } from './ui/TechBadge'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="flex h-full flex-col items-center rounded-card bg-surface p-6 shadow-lg transition-transform duration-300 hover:scale-105"
    >
      <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-md">
        <ProjectCover project={project} sizes="400px" />
      </div>

      <h3 className="mb-4 text-center text-2xl">{project.title}</h3>

      <ul className="mt-2 flex flex-wrap justify-center gap-4">
        {project.technologies.map((name) => (
          <TechBadge key={name} name={name} />
        ))}
      </ul>
    </Link>
  )
}
