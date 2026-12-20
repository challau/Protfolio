import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answer } from '../src/data/guide.ts'
import { credentials, licenses } from '../src/data/credentials.ts'
import { projects } from '../src/data/projects.ts'
import { profileData } from '../src/data/profileData.ts'

test('each LinkedIn credential can be found by name and includes its source', () => {
  assert.equal(answer('Certificates').items.length, 20)
  for (const record of credentials) {
    const response = answer('Show me the certificate for ' + record.title)
    assert.equal(response.items.length, 1, record.title)
    const found = response.items?.find((item) => item.label === record.title)
    assert.ok(found, record.title)
    assert.equal(found.href, record.url || licenses)
    assert.ok(found.note.includes(record.issuer))
    if (record.date) assert.ok(found.note.includes(record.date))
  }
})

test('narrows credentials and remembers a follow-up without inventing a qualification', () => {
  const all = answer('How many certificates does Uday have?')
  assert.equal(answer('What about MongoDB?', all).items.length, 3)
  assert.equal(answer('Forage simulations').items.length, 5)
  const aws = answer('AWS certificates')
  assert.equal(aws.items.length, 2)
  assert.match(aws.items.find((i) => i.label === 'AWS Certifications').note, /Expired Nov 2026/)
  const record = answer('Who issued the Python certificate from CodeChef?')
  assert.equal(record.items.length, 1)
  assert.match(answer('When was it issued?', record).items[0].note, /Jul 2026/)
  assert.equal(answer('Certificates from Microsoft').items, undefined)
  assert.match(answer('What is his favourite color?').text, /couldn’t find/)
})

test('projects, follow-up source links, and additional work', () => {
  for (const project of projects) {
    const result = answer('Tell me about ' + project.name)
    assert.equal(result.href, project.repo)
    assert.equal(answer('What stack was used?', result).href, project.repo)
    assert.ok(result.text.includes(project.stack[0]))
  }
  for (const other of profileData.projects)
    assert.equal(answer(other.title).href, other.githubUrl || other.liveUrl)
})

test('public profile, school, coding, experience and contacts', () => {
  for (const [question, expected] of [
    ['Tell me about Uday', /Challa Uday Kumar/],
    ['Where is Uday studying?', /Computer Science and Engineering/],
    ['What is his graduation year?', /2028/],
    ['What is his ICPC team name?', /Stack Masters/],
    ['How many problems has he solved?', /2,000/],
    ['Campus roles', /Mantri/],
    ['What did he do at Oasis Infobyte?', /React/],
    ['What languages does he speak?', /Telugu/],
    ['Technical skills', /TypeScript/],
    ['Can I hire him?', /@gmail/],
    ['Tell me about his award', /iamneo/],
    ['Which hackathons did he join?', /three/],
  ])
    assert.match(answer(question).text, expected, question)
})

test('personal questions use the specific topic even when Uday’s name comes first', () => {
  for (const [question, expected] of [
    ['Where does Uday study?', /Dayananda Sagar University/],
    ['What is his B.Tech branch?', /Computer Science and Engineering/],
    ['Does he want an internship?', /open to software and AI/],
    ['Where did he intern?', /Oasis Infobyte/],
    ['Tell me about Uday’s experience', /Oasis Infobyte/],
    ["What is Uday's work experience?", /Oasis Infobyte/],
    ['When did he become ICPC campus ambassador?', /July 2026/],
    ['When did he become Campus Mantri?', /June 2026/],
    ['What are his interests?', /AI agents/],
    ['What is his CGPA?', /couldn’t find/],
  ])
    assert.match(answer(question).text, expected, question)
})

test('certificate context supports follow-ups without swallowing a new question', () => {
  const all = answer('How many certificates are there?')
  assert.equal(all.items.length, 20)
  const badges = answer('What about MongoDB?', all)
  assert.equal(badges.items.length, 3)
  assert.deepEqual(answer('When were they issued?', badges).items, badges.items)
  for (const q of [
    'What is his ICPC team name?',
    'ICPC',
    'What about his education?',
    'What about his experience?',
    'How do I contact him?',
    'Which projects did he build?',
    'What about his GitHub profile?',
  ]) {
    assert.deepEqual(answer(q, badges), answer(q), q)
  }
  assert.match(answer('What is his ICPC team name?', badges).text, /Stack Masters/)
  assert.match(answer('ICPC certificate', badges).items[0].label, /Participation/)
  assert.match(answer('Show me my ICPC certificate').items[0].label, /Participation/)
})

test('credential filters respect the issuer, dates and expiration information', () => {
  for (const issuer of new Set(credentials.map((c) => c.issuer))) {
    const expected = credentials.filter((c) => c.issuer === issuer).map((c) => c.title)
    assert.deepEqual(
      answer('Show me certificates from ' + issuer).items.map((c) => c.label),
      expected,
      issuer,
    )
  }
  for (const question of [
    'Does he have any Microsoft certifications?',
    'Google badges',
    'Microsoft cloud certificates',
    'Java certificate from Infosys',
    'AWS badges in 2024',
  ]) {
    assert.equal(answer(question).items, undefined, question)
  }
  assert.equal(answer('Which certificates are from July 2026?').items.length, 4)
  assert.equal(answer('Which certificates are from 2025?').items.length, 3)
  assert.equal(answer('Show his most recent certificates').items.length, 2)
  const active = answer('Show only his active certificates')
  assert.equal(active.items.length, 19)
  assert.match(active.text, /unconfirmed/)
  assert.ok(active.items.every((c) => !c.note.includes('Expired')))
  assert.equal(answer('Which certificate expired?').items.length, 1)
  assert.match(answer('Is his AWS certificate still valid?').text, /expired/)
})

test('platform-specific questions link to that profile and qualify the overall total', () => {
  for (const profile of profileData.socials.filter((s) => s.category === 'competitive')) {
    const result = answer('How many problems has he solved on ' + profile.name + '?')
    assert.equal(result.href, profile.url)
    assert.match(result.text, /overall/)
    assert.match(result.text, /separate count/)
  }
})

test('restricted sources have local details and a request option without sending mail', () => {
  for (const c of credentials.filter((c) => !c.url || c.issuer === 'HackerRank')) {
    const result = answer('Show me the certificate for ' + c.title)
    assert.ok(result.suggestions.includes('Request a copy'))
    const link = new URL(answer('Request a copy', result).href)
    assert.equal(link.protocol, 'mailto:')
    assert.equal(link.pathname, profileData.personal.email)
    assert.ok(link.searchParams.get('subject').includes(c.title))
  }
})
