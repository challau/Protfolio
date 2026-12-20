import { useEffect, useRef, type PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profileData, linkedin, github } from '../data/profileData'
import { credentials } from '../data/credentials'

type CertificateAction = { onBrowse: () => void }

function Count({ value }: { value: number }) {
  const node = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const current = node.current
    if (!current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const format = new Intl.NumberFormat('en-US')
    const start = performance.now() + 250
    let frame: number
    function tick(now: number) {
      const progress = Math.min(1, Math.max(0, (now - start) / 900))
      current!.textContent = format.format(Math.round(value * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <span ref={node}>{value.toLocaleString('en-US')}</span>
}

function Portrait({ onBrowse }: CertificateAction) {
  const stage = useRef<HTMLDivElement>(null)
  function move(event: PointerEvent<HTMLDivElement>) {
    const node = stage.current
    if (!node || event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const bounds = node.getBoundingClientRect()
    node.style.setProperty('--x', ((event.clientX - bounds.left) / bounds.width - 0.5) * 16 + 'px')
    node.style.setProperty('--y', ((event.clientY - bounds.top) / bounds.height - 0.5) * 16 + 'px')
  }

  function reset() {
    stage.current?.style.removeProperty('--x')
    stage.current?.style.removeProperty('--y')
  }

  return (
    <div className="stage" ref={stage} onPointerMove={move} onPointerLeave={reset}>
      <div className="aura" aria-hidden="true" />
      <div className="disc">
        <img src="/uday.webp" width="1000" height="1000" alt="Challa Uday Kumar" />
      </div>
      <div className="stats">
        <a href="#coding-profiles">
          <span className="stat">
            <strong>
              <Count value={2000} />+
            </strong>
            Problems solved
          </span>
        </a>
        <a href="#achievements">
          <span className="stat">
            <strong>ICPC ’26</strong>Asia West Regionalist
          </span>
        </a>
        <a href="#about">
          <span className="stat">
            <strong>3</strong>Hackathons
          </span>
        </a>
        <button type="button" aria-haspopup="dialog" onClick={onBrowse}>
          <span className="stat">
            <strong>
              <Count value={credentials.length} />
            </strong>
            Certificates
          </span>
        </button>
      </div>
    </div>
  )
}

export function Hero({ onBrowse }: CertificateAction) {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="intro">
          <a className="availability" href="#contact">
            <i />
            Available for internships
            <ArrowUpRight size={15} />
          </a>
          <h1>
            <span>Hi, I’m Uday Kumar.</span>
            <em>
              AI &amp; Full-Stack Developer<span>.</span>
            </em>
          </h1>
          <p className="summary">
            I build web apps and AI agents. I’m studying computer science at Dayananda Sagar University
            in Bengaluru.
          </p>
          <div className="actions">
            <a className="btn solid" href="#projects">
              View projects <ArrowDown />
            </a>
          </div>
          <div className="socials">
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href={'mailto:' + profileData.personal.email} aria-label="Email Uday">
              <Mail />
            </a>
            <span>
              <MapPin size={16} />
              Bengaluru, India
            </span>
          </div>
        </div>
        <Portrait onBrowse={onBrowse} />
      </div>
    </section>
  )
}
