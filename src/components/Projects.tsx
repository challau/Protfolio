import { useState } from 'react'
import { ArrowUpRight, ArrowRight, Github, Minus, Expand } from 'lucide-react'
import { profileData } from '../data/profileData'
import { projects, type Project } from '../data/projects'
import { Dialog, Heading } from './Shared'

function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const screen = project.screens[index]
  return (
    <Dialog className="gallery" onClose={onClose}>
      <h2 id="dialog-title">{project.name}</h2>
      <div className="choices" role="group" aria-label="Screenshots">
        {project.screens.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <a
        className={'preview ' + project.id}
        href={`/work/${screen.image}.webp`}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full size image · ${screen.alt}`}
      >
        <img key={screen.image} src={`/work/${screen.image}.webp`} alt={screen.alt} />
        <span className="circle">
          <Expand size={18} />
        </span>
      </a>
      <p>{project.detail}</p>
      <div className="tags">
        {project.stack.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <a className="btn solid" href={project.repo} target="_blank" rel="noreferrer">
        <Github />
        View on GitHub <ArrowUpRight />
      </a>
    </Dialog>
  )
}

export function Projects() {
  const [selected, select] = useState<Project>()
  const [more, setMore] = useState(false)
  return (
    <section id="projects" className="section container">
      <div className="section-title">
        <Heading>Featured Projects</Heading>
        <button
          className="more"
          aria-expanded={more}
          aria-controls="other-projects"
          onClick={() => setMore(!more)}
        >
          {more ? (
            <>
              Show less <Minus />
            </>
          ) : (
            <>
              View all <span>projects</span>
              <ArrowRight />
            </>
          )}
        </button>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article key={project.id}>
            <button
              className={'cover ' + project.id}
              onClick={() => select(project)}
              aria-haspopup="dialog"
              aria-label={`Preview ${project.name} screenshots`}
            >
              <span className="window">
                <span aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <img src={`/work/${project.id}.webp`} alt={project.screens[0].alt} />
              </span>
            </button>
            <div className="card-title">
              <h3>
                <button onClick={() => select(project)} aria-haspopup="dialog">
                  {project.name}
                </button>
              </h3>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} on GitHub`}
              >
                <Github size={19} />
                <ArrowUpRight size={17} />
              </a>
            </div>
            <p>{project.summary}</p>
            <div className="tags">
              {project.stack.slice(0, 3).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div id="other-projects" hidden={!more}>
        {profileData.projects.map((project) => (
          <div className="other-project" key={project.id}>
            <div>
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
            </div>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                {project.id === 'dsu-admissions' ? 'Read post' : 'Live demo'} <ArrowUpRight />
              </a>
            )}
          </div>
        ))}
      </div>
      {selected && <Gallery project={selected} onClose={() => select(undefined)} />}
    </section>
  )
}
