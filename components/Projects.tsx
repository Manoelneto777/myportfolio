import { projects } from '@/data/projects'
import { ProjectsCarousel } from './ProjectsCarousel'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

export default function Projects() {
  return (
    <section id="projetos">
      <SectionTitle>Projetos</SectionTitle>
      <div className="mt-8">
        <Reveal>
          <ProjectsCarousel projects={projects} />
        </Reveal>
      </div>
    </section>
  )
}
