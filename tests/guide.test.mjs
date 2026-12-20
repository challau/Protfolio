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
