import About from '@/components/About'
import Contact from '@/components/Contact'
import Hero from '@/components/Hero'
import { MatrixBackground } from '@/components/MatrixBackground'
import Projects from '@/components/Projects'

export default function Home() {
  return (
    <>
      <MatrixBackground />
      <main className="space-y-32 pb-32">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
