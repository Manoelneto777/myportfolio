import type { Project } from '@/data/projects'
import { ImageSlideshow } from './ImageSlideshow'

type ProjectCoverProps = {
  project: Project
  sizes: string
}

/** Telas do projeto ou, enquanto não houver, capa com a identidade do site. */
export function ProjectCover({ project, sizes }: ProjectCoverProps) {
  return (
    <>
      {project.images?.length ? (
        <ImageSlideshow
          images={project.images}
          label={`Telas do projeto ${project.title}`}
          sizes={sizes}
        />
      ) : (
        <div
          aria-hidden
          className="flex h-full items-center justify-center bg-linear-to-br from-control to-background font-mono text-4xl text-primary"
        >
          {'</>'}
        </div>
      )}

      {project.status && (
        <span className="absolute right-3 top-3 rounded-full bg-control px-3 py-1 text-xs text-primary shadow-md">
          {project.status}
        </span>
      )}
    </>
  )
}
