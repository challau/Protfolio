import { credentials, credentialNote, licenses, mayRequireAccess, requestCopy } from './credentials.ts'
import type { Answer } from './guide.ts'

const prompts = ['MongoDB badges', 'Forage simulations', 'CodeChef certificates', 'ICPC certificate']
const months =
  'january february march april may june july august september october november december'.split(' ')

function canonical(text: string) {
  return text
    .toLowerCase()
    .replace(/c\+\+/g, 'cpp')
    .replace(/['’]s\b/g, '')
    .replace(/\b2,000\b/g, '2000')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\b(?:mongo db|mongo)\b/g, 'mongodb')
    .replace(/\bj\s*p\s*morgan(?:\s*chase)?\b/g, 'jpmorganchase')
    .replace(/code chef/g, 'codechef')
    .replace(/hacker rank/g, 'hackerrank')
    .replace(/\b(?:gfg|geeks for geeks)\b/g, 'geeksforgeeks')
    .replace(/\bai\b/g, 'artificial intelligence')
    .replace(/\bfront end\b/g, 'frontend')
    .replace(/\bgen ai\b/g, 'genai')
    .replace(/\bnot expired\b/g, 'unexpired')
    .replace(/simulations/g, 'simulation')
    .replace(/\b[a-z]+\b/g, (word) => (months.includes(word) ? word.slice(0, 3) : word))
}

const catalog = credentials.map((item) => {
  const title = canonical(item.title)
  const terms = new Set(canonical([item.title, item.issuer, item.date].join(' ')).split(' '))
  return { item, title, terms }
})

const certificateWord =
  /^(?:cert(?:s|i\w*)?|cretif\w*|badges?|credentials?|licen[cs]es?|courses?|accreditations?)$/
const filler = new Set(
  (
    'a an and the i we me my our you he him his uday challa kumar your this that it its these those they them ' +
    'what where which who when how many is are was were do does did has have had can could would will there ' +
    'show display list give tell get see find share please provide send any all only some every everything about more ' +
    'in on at to of by from with for as during out through so far linkedin total number count available ' +
    'completed complete earned earn obtained received done got hold holds took taken own owns issued issue issuer issuers ' +
    'date dates year month name names links link proof verify view details full public matching ones still currently ' +
    'need want till now id ids their recently latest newest most recent ' +
    'active valid current unexpired expired expiry expire expiration status'
  ).split(' '),
)

function searchTerms(q: string) {
  return [...new Set(q.split(' ').filter((w) => w && !certificateWord.test(w) && !filler.has(w)))]
}

const missing: Answer = {
  text: 'I didn’t find a matching certificate in Uday’s portfolio. Try another issuer, title or date.',
  suggestions: ['All certificates', ...prompts.slice(0, 2)],
}

export function lookupCredentials(input: string, previous?: Answer): Answer | undefined {
  const q = canonical(input)
  const last = previous?.subject === 'credentials' ? previous.items : undefined
  if (last && q === 'request a copy') {
    return {
      text: 'You can email Uday to request a copy. Include the certificate title in your message.',
      label: 'Email Uday',
      href: requestCopy(last.length === 1 ? last[0].label : undefined),
    }
  }
  const terms = searchTerms(q)
  const explicit = q.split(' ').some((w) => certificateWord.test(w))
  const named =
    /\b(forage|jpmorganchase|skyscanner|infosys|goldman|tata|unstop|binary battle|schema design|document model|relational model|hackerrank|time complexity|mongodb overview|cloud certified|genai powered|simulation|expired)\b/.test(
      q,
    )
  const exact = catalog.find((c) => c.title === q || q.endsWith('certificate for ' + c.title))
  // A short filter can continue a certificate search. A new question must stand on its own.
  const follow =
    last &&
    !/\b(icpc|team|coding|profile|skills?|projects?|work|experience|education|role|study|solved|languages?|college|degree|github|linkedin|leetcode|codeforces|contact|internships?|hackathons?|achievements?|awards?|email|phone)\b/.test(
      q,
    ) &&
    (/^(only |from |in )/.test(q) ||
      (terms.length > 0 && terms.every((t) => catalog.some((c) => c.terms.has(t)))) ||
      (!terms.length &&
        /\b(when|links?|which ones|issued|issuer|date|active|valid|all of them|expire)\b/.test(q)))
  if (!explicit && !named && !exact && !follow) return

  const statusQuestion = /^(is|was|are|has)\b/.test(q) && /\b(valid|active|expired)\b/.test(q)
  const active = !statusQuestion && /\b(active|valid|current|unexpired)\b/.test(q)
  const expired = !statusQuestion && !active && /\bexpired\b/.test(q)
  const reuse =
    last &&
    !terms.length &&
    !/\ball (?:cert|cred|of them|badges)/.test(q) &&
    /\b(it|those|them|these|ones|they|that|when|links?|issued|issuer|date|expire)\b/.test(q)
  // Use intersection rather than returning every credential when a provider is unknown.
  const regionalProof = /\bicpc\b/.test(q) && /\bregional(ist)?\b/.test(q)
  const filters = regionalProof ? terms.filter((t) => !/^regional(ist)?$/.test(t)) : terms
  let matches = catalog.filter((c) => {
    if (reuse && !last?.some((link) => link.label === c.item.title)) return false
    if ((active && c.item.expired) || (expired && !c.item.expired)) return false
    if (exact) return c === exact
    return filters.every((t) => c.terms.has(t))
  })
  const latest = /\b(latest|newest|most recent)\b/.test(q)
  if (latest) {
    const dates = matches.flatMap(({ item }) => (item.date ? [item.date] : []))
    const newest = dates.sort((a, b) => Date.parse('1 ' + b) - Date.parse('1 ' + a))[0]
    if (!newest)
      return {
        text: 'There is no matching record with a listed issue date.',
        suggestions: ['All certificates'],
      }
    matches = matches.filter((c) => c.item.date === newest)
  }
  if (!matches.length) return missing
  const count = matches.length
  const full = count === catalog.length
  const restricted = matches.some((c) => mayRequireAccess(c.item))
  const first = matches[0].item
  let text = full
    ? `Uday lists ${count} credentials, including one expired AWS entry.`
    : count === 1
      ? `Uday earned “${first.title}” from ${first.issuer}${first.date ? ' in ' + first.date : ''}.`
      : `I found ${count} matching credentials.`
  if (latest)
    text = `The most recent recorded issue date is ${first.date}. ${count === 1 ? 'One credential has' : count + ' credentials have'} that date.`
  if (regionalProof)
    text =
      'The certificate covers online round participation. Stack Masters’ regional qualification is documented separately in the team invitation.'
  if (active)
    text = `${count} ${count === 1 ? 'record has' : 'records have'} no listed expiration. Current validity is unconfirmed.`
  else if (!full && matches.some((c) => c.item.expired))
    text += ' The AWS Cloud Certified entry expired in November 2026.'
  else if (statusQuestion) text += ' No expiration is listed. Current validity is unconfirmed.'
  if (count === 1 && !first.date && /when|issued|date/.test(q)) text += ' No issue date is listed.'
  if (restricted && !full) text += ' If the source won’t open, choose “Request a copy”.'
  return {
    subject: 'credentials',
    text,
    items: matches.map(({ item }) => ({
      label: item.title,
      href: item.url || licenses,
      note: credentialNote(item),
    })),
    suggestions: [
      ...(full ? prompts : ['All certificates', 'ICPC', 'Skills']),
      ...(restricted ? ['Request a copy'] : []),
    ],
  }
}
