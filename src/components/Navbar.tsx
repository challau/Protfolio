import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const sections = ['Home', 'Projects', 'Achievements', 'Experience', 'Skills', 'About']

export function Navbar() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const menu = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    const targets = sections.map((name) => document.getElementById(name.toLowerCase())!)
    function update() {
      const current = targets.filter(
        (node) => node.getBoundingClientRect().top <= window.innerHeight * 0.32,
      )
      setActive(current[current.length - 1]?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(event: Event) {
      if (!bar.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* Storage is optional. */
    }
  }

  return (
    <header ref={bar}>
      <div className="container bar">
        <a
          href="#home"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Challa Uday Kumar, home"
        >
          <svg className="logo" aria-hidden="true" viewBox="0 0 40 32">
            <path d="M9 2H17L10 21Q9 24 13 24H17L25 2H33L22 31H11Q-1 31 2 21Z" />
            <path d="M29 24L38 15L35 24L39 31H32Z" />
          </svg>
          <span>Uday Kumar</span>
        </a>
        <div className="tools">
          <button
            className="circle theme"
            aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
            onClick={toggleTheme}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn solid" href="#contact" onClick={() => setOpen(false)}>
            Let's talk <ArrowUpRight />
          </a>
          <button
            ref={menu}
            className="circle mobile-nav"
            aria-controls="navigation"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" className={open ? 'open' : ''}>
          {sections.slice(1).map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              aria-current={name.toLowerCase() === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
