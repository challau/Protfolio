import { Achievements } from './components/Achievements'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Profile, Contact } from './components/Profile'
import { Assistant } from './components/Assistant'

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Achievements />
        <Profile />
      </main>
      <Contact />
      <Assistant />
    </>
  )
}
