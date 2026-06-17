import Hero from '../components/hero/Hero'
import About from '../components/about/About'
import Skills from '../components/skills/Skills'
import Project from '../components/project/Project'
import SubProjects from '../components/subProjects/SubProjects'
import Contact from '../components/contact/Contact'
import { lazy, Suspense } from 'react'

const SectionDecor = lazy(() => import('../components/hero/SectionDecor'))

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Suspense fallback={null}>
        <SectionDecor side="right" geo="icosa" color="#8d6bff" scale={1.5} w={460} h={440} />
        <Project />
        <SubProjects limit={8} />
        <SectionDecor side="left" geo="dodeca" color="#6c8cff" scale={1} w={320} h={300} />
      </Suspense>
      <Contact />
    </>
  )
}
