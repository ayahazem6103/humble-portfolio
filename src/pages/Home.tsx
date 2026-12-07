import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { EducationAwards } from '../components/EducationAwards'
import { Experience } from '../components/Experience'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <EducationAwards />
      <Contact />
      <Footer />
    </>
  )
}
