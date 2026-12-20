import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react'
import { credentials } from '../data/credentials'
import { Dialog } from './Shared'
import { answer, type Answer } from '../data/guide'

const questions = ['Projects', 'ICPC', 'Certificates', 'Skills', 'Experience', 'Education', 'Contact']
const welcome = `Hi, I’m Orbit! Ask me about Uday’s work, his ICPC team, or any of his ${credentials.length} credentials.`

export function Assistant() {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(true)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<{ question: string; reply: Answer }[]>([])
  const log = useRef<HTMLDivElement>(null)
  const latest = history[history.length - 1]?.reply

  useEffect(() => {
    const dismiss = () => setHint(false)
    const timer = window.setTimeout(dismiss, 8000)
    window.addEventListener('scroll', dismiss, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', dismiss)
    }
  }, [])

  useEffect(() => {
    if (!open || !log.current) return
    const pane = log.current
    const entry = pane.lastElementChild
    // Start at the question when a long list of credentials arrives.
    pane.scrollTop = entry
      ? entry.getBoundingClientRect().top - pane.getBoundingClientRect().top + pane.scrollTop - 12
      : 0
  }, [open, history])

  function send(message: string) {
    const question = message.trim()
    if (!question) return
    setHistory([...history, { question, reply: answer(question, latest) }])
    setInput('')
  }

  return (
    <>
      <button
        className={'launcher' + (hint ? ' hint' : '')}
        aria-label="Ask Orbit about Uday"
        aria-haspopup="dialog"
        onClick={() => {
          setHint(false)
          setOpen(true)
        }}
      >
        <span>
          <Sparkles size={14} />
          Ask Orbit
        </span>
        <img src="/orbit.webp" alt="" />
      </button>
      {open && (
        <Dialog className="chat" onClose={() => setOpen(false)}>
          <div className="chat-title">
            <img src="/orbit.webp" alt="" width="52" height="52" />
            <div>
              <h2 id="dialog-title">Orbit</h2>
              <small>Uday’s portfolio assistant</small>
            </div>
            <button
              className="circle"
              aria-label="Reset chat"
              onClick={() => {
                setHistory([])
                setInput('')
              }}
            >
              <RotateCcw />
            </button>
          </div>
          <div ref={log} className="messages" role="log" aria-label="Conversation" tabIndex={0}>
            <p>{welcome}</p>
            {history.map(({ question, reply }, index) => (
              <div key={index}>
                <p className="me">{question}</p>
                <div className="response">
                  {reply.text}
                  {reply.items?.map((item) => (
                    <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                      <span>
                        {item.label}
                        <small>{item.note}</small>
                      </span>
                      <ArrowUpRight />
                    </a>
                  ))}
                  {reply.href && (
                    <a
                      href={reply.href}
                      target={reply.href.startsWith('#') ? undefined : '_blank'}
                      rel="noreferrer"
                      onClick={() => {
                        if (reply.href?.startsWith('#')) setOpen(false)
                      }}
                    >
                      {reply.label} <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="suggestions">
            {(latest?.suggestions || questions).map((label) => (
              <button key={label} onClick={() => send(label)}>
                {label}
              </button>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              send(input)
            }}
          >
            <input
              aria-label="Ask about Uday"
              placeholder="Ask about Uday…"
              value={input}
              maxLength={400}
              onChange={(event) => setInput(event.target.value)}
            />
            <button className="circle solid" disabled={!input.trim()} aria-label="Send">
              <ArrowUp />
            </button>
          </form>
        </Dialog>
      )}
    </>
  )
}
