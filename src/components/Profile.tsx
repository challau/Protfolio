import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Phone,
  GraduationCap,
  Copy,
  Check,
  Code2,
  Layers,
  Server,
  BrainCircuit,
  Database,
  Binary,
} from 'lucide-react'
import { useState } from 'react'
import { profileData } from '../data/profileData'
import { Heading } from './Shared'

const { personal, experiences, skills, socials } = profileData

const skillIcons = [Code2, Layers, Server, BrainCircuit, Database, Binary]

export function Profile() {
  return (
    <>
      <section id="experience" className="section container split">
        <Heading>Experience</Heading>
        <div>
          {experiences.map(({ company, role, duration, description, link }, index) => (
            <details key={company} open={index === 0}>
              <summary>
                <span>
                  <strong>{company}</strong>
                  <span>{role}</span>
                </span>
                <small>{duration}</small>
                <ChevronDown />
              </summary>
              <p>
                {description}{' '}
                {link && (
                  <a href={link} target="_blank" rel="noreferrer">
                    View certificate ↗
                  </a>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section id="skills" className="section container split">
        <Heading>Skills</Heading>
        <div className="skill-list">
          {skills.map((category, index) => {
            const Icon = skillIcons[index] || Code2
            return (
              <div key={category.title}>
                <h3>
                  <Icon aria-hidden="true" size={21} /> {category.title}
                </h3>
                <p>{category.skills}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section id="about" className="section container split">
        <div>
          <Heading>About me</Heading>
        </div>
        <div className="bio">
          <h3>I’m {personal.name}.</h3>
          <p>
            I’m a third-year engineering student in Bengaluru looking for software and AI engineering
            internships. I’m especially interested in how AI agents use tools and how to design the APIs
            behind them.
          </p>
          <p>
            Outside of class, I practice algorithms in C++ and help other students form ICPC teams. I’ve
            also built projects at three hackathons.
          </p>
          <div id="education">
            <GraduationCap />
            <div>
              <h3>{personal.institution}</h3>
              <p>B.Tech in Computer Science and Engineering · {personal.expectedGraduation}</p>
              <h3>{personal.preCollege}</h3>
              <p>{personal.preCollegeDuration}</p>
            </div>
          </div>
          <p>Languages · English and Telugu</p>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  const [copy, setCopy] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopy('Copied')
    } catch {
      setCopy('Select the email address to copy it.')
    }
    setTimeout(() => setCopy(''), 3000)
  }

  return (
    <footer id="contact">
      <div className="container">
        <div className="split">
          <Heading>Let’s talk</Heading>
          <div>
            <p>Have an internship opportunity or a project in mind?</p>
            <div className="email">
              <a href={'mailto:' + personal.email}>
                <Mail />
                {personal.email}
              </a>
              <button className="circle" aria-label="Copy email" onClick={copyEmail}>
                {copy === 'Copied' ? <Check /> : <Copy />}
              </button>
              <span role="status">{copy}</span>
            </div>
            <div className="links">
              <a href={'tel:' + personal.phone.split(' ').join('')}>
                <Phone />
                {personal.phone}
              </a>
              {socials
                .filter((link) => link.category === 'professional')
                .map((link) => (
                  <a key={link.name} href={link.url} target="_blank" rel="noreferrer">
                    {link.name} <ArrowUpRight />
                  </a>
                ))}
            </div>
          </div>
        </div>
        <div className="bottom">
          <span>
            © {new Date().getFullYear()} {personal.name}
          </span>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
