'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import ProjectCard from './ProjectCard'

const arrowClass =
  'absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-control/80 p-3 text-primary shadow-lg transition hover:bg-control-hover disabled:opacity-30'

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [scroll, setScroll] = useState({ canPrev: false, canNext: false })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const update = () => {
      const max = track.scrollWidth - track.clientWidth
      setScroll({
        canPrev: track.scrollLeft > 1,
        canNext: track.scrollLeft < max - 1,
      })
    }

    // O observer também dispara ao ser registrado, cobrindo o estado inicial.
    const observer = new ResizeObserver(update)
    observer.observe(track)
    track.addEventListener('scroll', update, { passive: true })

    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', update)
    }
  }, [])

  const move = (direction: 1 | -1) => {
    const track = trackRef.current
    const card = track?.firstElementChild
    if (!track || !card) return

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollBy({ left: direction * (card.clientWidth + gap) })
  }

  const hasOverflow = scroll.canPrev || scroll.canNext

  return (
    <div className="relative mx-auto max-w-7xl">
      {hasOverflow && (
        <>
          <button
            type="button"
            aria-label="Projetos anteriores"
            disabled={!scroll.canPrev}
            onClick={() => move(-1)}
            className={`${arrowClass} left-1`}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Próximos projetos"
            disabled={!scroll.canNext}
            onClick={() => move(1)}
            className={`${arrowClass} right-1`}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* As margens automáticas centralizam os cards sem cortar o primeiro quando há overflow. */}
      <ul
        ref={trackRef}
        className="custom-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto px-4 py-6 motion-safe:scroll-smooth"
      >
        {projects.map((project) => (
          <li
            key={project.slug}
            className="w-[85vw] max-w-[400px] shrink-0 snap-center first:ml-auto last:mr-auto"
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  )
}
