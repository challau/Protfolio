import { lookupCredentials } from './credentialSearch.ts'
import { profileData, invitation, campusMantri, linkedin } from './profileData.ts'
import { projects } from './projects.ts'

interface Link {
  label: string
  href: string
  note?: string
}
export interface Answer {
  text: string
  href?: string
  label?: string
  items?: Link[]
  suggestions?: string[]
  subject?: string
}

const { personal, socials, experiences, skills } = profileData
const intro =
  'Challa Uday Kumar is an AI and full-stack developer in Bengaluru, India. He’s a third-year CSE student at Dayananda Sagar University, an ICPC Asia West ’26 regionalist and a GeeksforGeeks Campus Mantri.'
const experience = experiences
  .map((job) => job.role + ' at ' + job.company + ' (' + job.duration + ')')
  .join('\n\n')
const topics = {
  profile: {
    text: intro + ' He’s looking for software and AI engineering internships.',
    href: '#about',
    label: 'About Uday',
  },
  contact: {
    text: `Uday is open to software and AI engineering internships and collaborations. Email ${personal.email} or call ${personal.phone}.`,
    href: 'mailto:' + personal.email,
    label: 'Email Uday',
  },
  school: {
    text: `Uday is a third-year student pursuing a B.Tech in Computer Science and Engineering at ${personal.institution}, Bengaluru (${personal.expectedGraduation}, expected). He previously attended ${personal.preCollege} from ${personal.preCollegeDuration}.`,
    href: '#education',
    label: 'View education',
  },
  languages: { text: 'Uday speaks English and Telugu.', href: '#about', label: 'About Uday' },
  icpc: {
    text: 'Uday and his team, Stack Masters, qualified through the online preliminary round to represent Dayananda Sagar University at the ICPC Asia West 2026 Amritapuri Regional. He’s also the ICPC campus ambassador at DSU.',
    href: invitation,
    label: 'View team invitation',
    suggestions: ['ICPC certificate', 'Campus roles', 'Coding profiles'],
  },
  awards: {
    text: 'Uday qualified for the ICPC Asia West ’26 Regional with Stack Masters, solved 2,000+ coding problems and received the iamneo Certificate of Excellence for his performance in the August 2026 training program at DSU.',
    href: '#achievements',
    label: 'Achievements',
    suggestions: ['ICPC', 'Certificates', 'Coding profiles'],
  },
  coding: {
    text: 'Uday has solved 2,000+ coding problems overall. He practices data structures and algorithms in C++ and competes with Stack Masters.',
    items: socials
      .filter((s) => s.category === 'competitive')
      .map((s) => ({ label: s.name, href: s.url, note: s.handle })),
  },
  roles: {
    text: experience,
    href: '#experience',
    label: 'View experience',
    suggestions: ['Oasis Infobyte', 'ICPC', 'Campus roles'],
  },
  ambassador: {
    text: 'Uday became the ICPC campus ambassador at Dayananda Sagar University in July 2026. He helps students form teams, meet their faculty mentor and register for the Amritapuri regionals.',
    href: '#experience',
    label: 'View experience',
    suggestions: ['ICPC team', 'ICPC certificate', 'Campus roles'],
  },
  campus: {
    text: 'As ICPC campus ambassador since July 2026, Uday helps students form teams and connect with their mentor. As GeeksforGeeks Campus Mantri since June 2026, he shares contests, workshops and career opportunities.',
    href: campusMantri,
    label: 'Campus Mantri certificate',
  },
  internship: {
    text: 'Uday was a remote full-stack development intern at Oasis Infobyte from October to November 2025. He built responsive React interfaces and REST APIs with Express and Node.js and integrated MongoDB models.',
    href: '#experience',
    label: 'View experience',
  },
  skills: {
    text: skills.map((group) => group.title + '\n' + group.skills).join('\n\n'),
    href: '#skills',
    label: 'Skills',
  },
  projects: {
    text: 'Uday built PDFMind for document Q&A, MedCare for pharmacy shopping and TripPilot AI for travel planning. His other projects include AI Opportunity Scout, ContentFlow AI and the DSU Admissions Assistant.',
    suggestions: [
      ...projects.map((p) => p.name),
      'AI Opportunity Scout',
      'ContentFlow AI',
      'DSU Admissions',
    ],
    href: '#projects',
    label: 'See screenshots',
  },
  hackathons: {
    text: 'Uday has built projects at three hackathons. His AI Opportunity Scout app also helps other developers discover hackathons and coding contests.',
    href: '#projects',
    label: 'Explore projects',
  },
  welcome: {
    text: 'Hello! I’m Orbit, Uday’s portfolio assistant. Try asking which team qualified for ICPC or which MongoDB badges he earned.',
  },
  interests: {
    text: 'Uday is especially interested in how AI agents use tools and how to design the APIs behind them. He also practices algorithms in C++ and helps students form ICPC teams.',
    href: '#about',
    label: 'About Uday',
  },
} satisfies Record<string, Answer>

// Lightweight local intent classification. Compare the question to example phrases
// using inverse document frequency so distinctive words outweigh common ones.
type Topic = keyof typeof topics
const examples: Record<Topic, string[]> = {
  profile: [
    'intro summary background bio introduce profile full name',
    'based lives location city bengaluru hometown india',
  ],
  contact: [
    'reach contact call phone number',
    'email address gmail',
    'available availability hiring hire internship opportunities collaboration connect recruiting internships opportunities',
  ],
  school: [
    'education degree college school study studies studying university graduation graduate course student year dsu btech cse branch academic sri chaitanya',
  ],
  languages: ['spoken language speak speaks english telugu'],
  icpc: [
    'icpc regionalist regional regionals amritapuri team name stack masters qualified qualification preliminary competition invite invitation',
  ],
  awards: ['award awards honors achievements achievement recognition excellence iamneo milestone'],
  coding: [
    'competitive programming coding profiles problems solved count dsa algorithms contests practice',
  ],
  roles: ['experience work positions employment career leadership roles history'],
  campus: ['campus roles ambassador mantri gfg volunteer volunteering community'],
  ambassador: ['icpc campus ambassador registration'],
  internship: ['oasis infobyte intern internship previous job responsibilities'],
  skills: [
    'skills tech stack technologies tools programming languages frameworks frontend backend databases cloud artificial intelligence',
    'programming languages',
    ...skills.map((g) => g.skills),
  ],
  projects: ['projects built build created developed portfolio applications apps samples'],
  hackathons: ['hackathon hackathons participated'],
  welcome: ['hi hey hello greetings'],
  interests: ['interests hobbies passions'],
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/c\+\+/g, 'cpp')
    .replace(/\bb[. ]+tech\b/g, 'btech')
    .replace(/['’]s\b/g, '')
    .replace(/\b2,000\b/g, '2000')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}
const tokens = (s: string) => [...new Set(normalize(s).split(' ').filter(Boolean))]
const phrases = (Object.keys(examples) as Topic[]).flatMap((topic) =>
  examples[topic].map((example) => ({ topic, words: tokens(example) })),
)
const weights = new Map<string, number>()
for (const { words } of phrases)
  for (const word of words) weights.set(word, (weights.get(word) || 0) + 1)
for (const [word, count] of weights) weights.set(word, Math.log(1 + phrases.length / count))

function classify(input: string) {
  const query = tokens(input)
  let best: Topic | undefined
  let high = 0
  for (const { topic, words } of phrases) {
    const score =
      words.reduce((sum, w) => sum + (query.includes(w) ? weights.get(w)! : 0), 0) /
      Math.sqrt(words.length)
    if (score > high) {
      best = topic
      high = score
    }
  }
  return best
}

const aliases: Record<string, RegExp> = {
  pdfmind: /pdf\s*mind|document assistant|pdfs|rag project/,
  medcare: /med\s*care|pharmacy|medicine|razorpay/,
  trip: /trip\s*pilot|travel|itinerary/,
}
export function answer(input: string, previous?: Answer): Answer {
  const q = normalize(input)
  const more =
    /^(tell me more|more details|link|repo|github|tech stack)$|(?:its|that project|this project) (repo|tech|stack|code)|what (?:tech|stack|tools).* (?:it|used|use)$/.test(
      q,
    )
  const project =
    projects.find((p) => aliases[p.id]?.test(q)) ||
    (more ? projects.find((p) => p.id === previous?.subject) : undefined)
  if (project)
    return {
      subject: project.id,
      text: project.name + ' · ' + project.detail + '\n\nBuilt with ' + project.stack.join(', ') + '.',
      href: project.repo,
      label: project.name + ' on GitHub',
      suggestions: ['Projects', 'Skills', 'Experience'],
    }
  const compact = q.split(' ').join('')
  const other = profileData.projects.find(
    (p) =>
      compact.includes(p.id.split('-').join('').replace('ai', '')) ||
      (p.id === 'dsu-admissions' && q.includes('admission')),
  )
  if (other)
    return {
      text: other.description,
      href: other.githubUrl || other.liveUrl,
      label: 'Explore ' + other.title,
    }
  // Specific requests take priority over broad questions such as “tell me about Uday”.
  if (/iamneo|excellence/.test(q))
    return {
      text: 'Uday received a Certificate of Excellence from iamneo (an NIIT venture) in August 2026 for his performance in the training program at Dayananda Sagar University.',
      href: linkedin,
      label: 'Honors on LinkedIn',
    }
  if (/icpc/.test(q) && /ambassador|campus role/.test(q)) return topics.ambassador
  if (/mantri|campus roles?|campus ambassador/.test(q)) return topics.campus
  const certs = lookupCredentials(q, previous)
  if (certs) return certs
  if (/icpc|regional|amritapuri|stack masters|team name|which team/.test(q)) {
    if (/mentor|teammates?|team members?|rank|placed|won|winner|winning/.test(q))
      return {
        ...topics.icpc,
        text: 'The portfolio confirms that Stack Masters qualified for the ICPC Asia West Amritapuri Regional. It doesn’t list a final rank, a win, or the names of Uday’s teammates or mentor.',
      }
    return topics.icpc
  }
  if (/gfg|geeksfor\s*geeks/.test(q) && /role|work|did|experience|event/.test(q)) return topics.campus
  const social = socials.find((s) => compact.includes(s.name.toLowerCase()))
  if (social) {
    const score =
      social.category === 'competitive' && /solv|problems?|questions?|rating|rank|score|contest/.test(q)
    return {
      text: score
        ? `Uday reports 2,000+ problems solved overall. His portfolio doesn’t list a separate count or ranking for ${social.name}. Check his profile for current stats.`
        : `Uday’s ${social.name} handle is ${social.handle}.`,
      href: social.url,
      label: 'Open ' + social.name,
    }
  }
  if (/problems? solved|solved|how many problems|coding profiles/.test(q)) return topics.coding
  if (/speak|spoken|telugu/.test(q)) return topics.languages
  if (/project|what (has he|have you) built/.test(q)) return topics.projects
  if (/skill|stack|programming languages|techno/.test(q) && !/intern|experience/.test(q))
    return topics.skills
  if (/who are you|your name|who is orbit/.test(q)) return topics.welcome
  if (/coding|contests|competitive/.test(q)) return topics.coding
  if (/oasis|infobyte/.test(q)) return topics.internship
  if (
    /hire|hiring|available|availability|looking for|open to|open for|contact|reach|mail|phone|call|in touch|collaborat/.test(
      q,
    ) ||
    (/internship|job|opportunit/.test(q) &&
      /want|seek|looking|interest|apply|applying|prefer|need|offer/.test(q))
  )
    return topics.contact
  if (/\bintern(ship|ed|ing)?s?\b/.test(q)) return topics.internship
  if (/hobbies|passion|interest/.test(q)) return topics.interests
  if (/experience|work history|worked|career|employment|leadership|roles?\b/.test(q)) return topics.roles
  if (
    /\b(study|studies|studying|education|degree|college|attend|university|school|enrolled|graduat\w*|btech|cse|major|branch|student)\b/.test(
      q,
    )
  )
    return topics.school
  if (/hackathon/.test(q)) return topics.hackathons
  if (/achievements?|awards?|honou?rs?/.test(q)) return topics.awards
  if (
    /where.*based|where.*from|where.*live|what does he do|who is (challa|uday)|^(?:tell me )?(?:all |everything )?about (?:him|yourself|uday|challa)|^uday$/.test(
      q,
    )
  )
    return topics.profile
  const topic = classify(q)
  if (topic) return topics[topic]
  return {
    text: 'I couldn’t find that detail in Uday’s public portfolio. Try a project or certificate name, or contact Uday directly.',
    href: '#contact',
    label: 'Contact Uday',
  }
}
