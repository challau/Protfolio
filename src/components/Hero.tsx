import { ArrowDown, Code2, FileText, Github, Linkedin, Mail, MapPin, Trophy, Braces } from 'lucide-react'
import { profileData, linkedin, github } from '../data/profileData'

function Portrait() {
  return (
    <div className="stage">
      <div className="orbits" aria-hidden="true">
        <i />
        <i />
        <i />
        <svg className="spark one" viewBox="0 0 40 40">
          <path d="M20 0Q21 19 40 20Q21 21 20 40Q19 21 0 20Q19 19 20 0" />
        </svg>
        <svg className="spark two" viewBox="0 0 40 40">
          <path d="M20 0Q21 19 40 20Q21 21 20 40Q19 21 0 20Q19 19 20 0" />
        </svg>
        <Code2 className="code" strokeWidth={2.5} />
        <Braces className="braces" strokeWidth={2.4} />
        <span className="planet" />
        <span className="planet small" />
      </div>
      <img
        className="portrait"
        src={profileData.personal.avatarUrl}
        width="1024"
        height="1024"
        alt="Challa Uday Kumar"
      />
      <a href="#achievements" className="ribbon">
        <Trophy />
        <span>
          <strong>ICPC Regionalist</strong>
          <small>Asia West · 2026</small>
        </span>
      </a>
    </div>
  )
}

export function Hero() {
  const { personal } = profileData
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="intro">
          <div className="availability">
            <i />
            Available for internships
          </div>
          <h1>
            Hi, I’m{' '}
            <span className="orange">
              Uday
              <svg aria-hidden="true" viewBox="0 0 250 24" preserveAspectRatio="none">
                <path d="M2 18C46 2 155 -6 242 11Q254 15 245 16C169 9 81 12 6 23Q-2 24 2 18" />
              </svg>
              .
            </span>
          </h1>
          <p className="role">Full-Stack &amp; AI Developer</p>
          <p className="summary">
            I’m Challa Uday Kumar, a CSE student at Dayananda Sagar University building web apps and AI
            agents.
          </p>
          <div className="actions">
            <a className="btn solid" href="#projects">
              View projects <ArrowDown />
            </a>
            <a className="btn outline" href="/resume.html" target="_blank" rel="noreferrer">
              <FileText /> Resume
            </a>
          </div>
          <div className="socials">
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href={'mailto:' + personal.email} aria-label="Email Uday">
              <Mail />
            </a>
            <span>
              <MapPin size={17} />
              Bengaluru, India
            </span>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}
