import { useEffect, useState } from 'react'
import { Achievements, Certificates } from './components/Achievements'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Profile, Contact } from './components/Profile'
import { Assistant } from './components/Assistant'

export default function App() {
  const [certificates, setCertificates] = useState(false)
  const browse = () => setCertificates(true)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('reveal')
        observer.unobserve(target)
      })
    })
    document.querySelectorAll('.section, footer').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero onBrowse={browse} />
        <Projects />
        <Achievements onBrowse={browse} />
        <Profile />
      </main>
      <Contact />
      <Assistant />
      {certificates && <Certificates onClose={() => setCertificates(false)} />}
    </>
  )
}
