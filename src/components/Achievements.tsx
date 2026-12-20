import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Search, Trophy } from 'lucide-react'
import { invitation, profileData } from '../data/profileData'
import { credentials, licenses } from '../data/credentials'
import { Heading, Dialog } from './Shared'

function Certificates({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const results = credentials.filter((item) =>
    [item.title, item.issuer, item.date].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <Dialog className="certificates" onClose={onClose}>
      <h2 id="dialog-title">Licenses &amp; certificates</h2>
      <label className="search">
        <Search size={19} />
        <input
          type="search"
          aria-label="Find a certificate"
          placeholder="Search by title, issuer or date"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className="records">
        {results.map((item) => (
          <a key={item.title} href={item.url || licenses} target="_blank" rel="noreferrer">
            <div>
              <strong>{item.title}</strong>
              <small>
                {item.issuer}
                {item.date && ' · ' + item.date}
                {!item.url && ' · LinkedIn'}
              </small>
            </div>
            <ArrowUpRight size={19} />
          </a>
        ))}
        {!results.length && <p role="status">No matching certificates. Try another title or issuer.</p>}
      </div>
    </Dialog>
  )
}

export function Achievements() {
  const [open, setOpen] = useState(false)
  return (
    <section id="achievements" className="section container">
      <div className="section-title">
        <Heading>Achievements</Heading>
      </div>
      <div className="honors">
        <div id="coding-profiles">
          <Trophy />
          <h3>ICPC Asia West ’26 Regionalist</h3>
          <p>
            My team, Stack Masters, qualified through the online preliminary round to represent Dayananda
            Sagar University at the Amritapuri onsite regional.
          </p>
          <a href={invitation} className="more" target="_blank" rel="noreferrer">
            View team invitation <ArrowUpRight />
          </a>
        </div>
        <div>
          <Award />
          <h3>Certificate of Excellence</h3>
          <p>
            iamneo recognized my performance in the August 2026 training program at Dayananda Sagar
            University.
          </p>
          <button className="more" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            <BadgeCheck /> Browse {credentials.length} certificates <ArrowRight />
          </button>
        </div>
      </div>
      <div className="coding">
        <strong>2,000+ coding problems solved</strong>
        <div className="links">
          {profileData.socials
            .filter((link) => link.category === 'competitive')
            .map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noreferrer">
                {link.name} <ArrowUpRight />
              </a>
            ))}
        </div>
      </div>
      {open && <Certificates onClose={() => setOpen(false)} />}
    </section>
  )
}
