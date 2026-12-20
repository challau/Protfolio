import { linkedin, profileData } from './profileData.ts'

export const licenses = linkedin + 'details/certifications/'

interface Credential {
  title: string
  issuer: string
  date?: string
  expired?: string
  url?: string
}

export const credentials: Credential[] = [
  {
    title: 'ICPC Asia West Online Round 2026 · Participation',
    issuer: 'ICPC AsiaWest Amritapuri',
    date: 'Oct 2026',
  },
  {
    title: 'Schema Design Patterns and Anti-patterns',
    issuer: 'MongoDB',
    date: 'Jul 2026',
    url: 'https://www.credly.com/badges/6bcd9d81-c910-4abe-acbb-71e3c97160da/linked_in_profile',
  },
  {
    title: 'JPMorganChase · Software Engineering Job Simulation',
    issuer: 'Forage',
    date: 'Jun 2026',
    url: 'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_vbSydjgJSYiNHpeF2_1780330935835_completion_certificate.pdf',
  },
  {
    title: 'AWS Certifications',
    issuer: 'AWS Cloud Certified',
    date: 'Oct 2026',
    expired: 'Nov 2026',
    url: 'https://www.credly.com/go/ffwLz8R5',
  },
  {
    title: 'From Relational Model (SQL) to MongoDB’s Document Model',
    issuer: 'MongoDB',
    date: 'Jul 2026',
    url: 'https://www.credly.com/badges/ccdf0421-1fe2-40b8-bffb-f64ca2c7a350/linked_in_profile',
  },
  {
    title: 'Introduction to Programming Using Python',
    issuer: 'CodeChef',
    date: 'Jul 2026',
    url: 'https://www.codechef.com/certificates/public/e6e7c4d',
  },
  {
    title: 'MongoDB Overview · Core Concepts and Architecture',
    issuer: 'MongoDB',
    date: 'Jul 2026',
    url: 'https://www.credly.com/badges/99fc539f-7bd0-4d11-85e4-ae3dfe81e2c9/linked_in_profile',
  },
  {
    title: 'Binary Battle · Participation',
    issuer: 'Unstop',
    date: 'Jun 2026',
    url: 'https://unstop.com/certificate-preview/3cc5aa16-9097-4380-97cb-7f0c891c52fa',
  },
  {
    title: 'Skyscanner · Front-End Software Engineering Job Simulation',
    issuer: 'Forage',
    date: 'Jun 2026',
    url: 'https://www.theforage.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_vbSydjgJSYiNHpeF2_1780330514440_completion_certificate.pdf',
  },
  {
    title: 'Tata · GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'Jun 2026',
    url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_vbSydjgJSYiNHpeF2_1780330220388_completion_certificate.pdf',
  },
  {
    title: 'CSS (Basic)',
    issuer: 'HackerRank',
    date: 'May 2026',
    url: 'https://www.hackerrank.com/certificates/0d8b4eeb0e56',
  },
  {
    title: 'Time Complexity',
    issuer: 'CodeChef',
    date: 'May 2026',
    url: 'https://www.codechef.com/certificates/public/94df20f',
  },
  { title: 'NoSQL', issuer: 'Infosys', date: 'Mar 2026' },
  { title: 'Introduction to Artificial Intelligence', issuer: 'Infosys', date: 'Mar 2026' },
  {
    title: 'Goldman Sachs · Operations Job Simulation',
    issuer: 'Forage',
    date: 'Jan 2026',
    url: 'https://www.theforage.com/completion-certificates/MBA4MnZTNFEoJZGnk/wNge9cjzNTXD2acrv_MBA4MnZTNFEoJZGnk_vbSydjgJSYiNHpeF2_1768322721224_completion_certificate.pdf',
  },
  {
    title: 'AWS · Solutions Architecture Job Simulation',
    issuer: 'Forage',
    date: 'Jan 2026',
    url: 'https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_vbSydjgJSYiNHpeF2_1768323185376_completion_certificate.pdf',
  },
  {
    title: 'C++',
    issuer: 'CodeChef',
    date: 'Dec 2025',
    url: 'https://www.codechef.com/certificates/public/c2103c5',
  },
  {
    title: 'Java',
    issuer: 'CodeChef',
    date: 'Oct 2025',
    url: 'https://www.codechef.com/certificates/public/0bc534e',
  },
  { title: 'Python Course with Certificate (2025)', issuer: 'GeeksforGeeks' },
  {
    title: '2,000+ Problems Solved',
    issuer: 'CodeChef',
    url: 'https://www.codechef.com/users/uday_666z',
  },
]

export function credentialNote(item: Credential) {
  const source = !item.url
    ? 'LinkedIn listing · Sign-in may be required'
    : item.issuer === 'HackerRank'
      ? 'ID ' + item.url.split('/').pop() + ' · Access may vary'
      : item.url.includes('/users/')
        ? 'Profile'
        : ''
  return [item.issuer, item.date, item.expired && 'Expired ' + item.expired, source]
    .filter(Boolean)
    .join(' · ')
}

export function mayRequireAccess(item: Credential) {
  return !item.url || item.issuer === 'HackerRank'
}

export function requestCopy(title = 'Portfolio credentials') {
  const subject = encodeURIComponent('Certificate request · ' + title)
  return 'mailto:' + profileData.personal.email + '?subject=' + subject
}
