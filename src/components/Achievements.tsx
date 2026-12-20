import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Search, Trophy } from 'lucide-react'
import { invitation, profileData } from '../data/profileData'
import {
  credentialNote,
  credentials,
  licenses,
  mayRequireAccess,
  requestCopy,
} from '../data/credentials'
import { Heading, Dialog } from './Shared'

export function Certificates({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const results = credentials.filter((item) =>
    [item.title, credentialNote(item)].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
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
              <small>{credentialNote(item)}</small>
            </div>
            <ArrowUpRight size={19} />
          </a>
        ))}
        {!results.length && <p role="status">No matching certificates. Try another title or issuer.</p>}
      </div>
      {results.some(mayRequireAccess) && (
        <p className="certificate-help">
          Can’t open a record?{' '}
          <a href={requestCopy(results.length === 1 ? results[0].title : undefined)}>
            Request a copy from Uday
          </a>
        </p>
      )}
    </Dialog>
  )
}

export function Achievements({ onBrowse }: { onBrowse: () => void }) {
  return (
    <section id="achievements" className="section container">
      <div className="section-title">
        <Heading>Achievements</Heading>
      </div>
      <div className="honors">
        <div>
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
          <button className="more" aria-haspopup="dialog" onClick={onBrowse}>
            <BadgeCheck /> Browse {credentials.length} certificates <ArrowRight />
          </button>
        </div>
      </div>
      <div id="coding-profiles" className="coding">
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
    </section>
  )
}
