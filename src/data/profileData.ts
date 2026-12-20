export const linkedin = 'https://www.linkedin.com/in/challa-uday-kumar/'
export const invitation = 'https://www.linkedin.com/feed/update/urn:li:activity:7531725560616763393/'
export const campusMantri = 'https://www.linkedin.com/feed/update/urn:li:activity:7485917845135130624/'
export const github = 'https://github.com/challau'

export const profileData = {
  personal: {
    name: 'Challa Uday Kumar',
    avatarUrl: '/profile.jpg',
    phone: '+91 6281211993',
    email: 'challlaudaykumar1@gmail.com',
    institution: 'Dayananda Sagar University',
    expectedGraduation: 'August 2024 – May 2028',
    preCollege: 'Sri Chaitanya College of Education (MPC)',
    preCollegeDuration: 'May 2022 – April 2024',
  },
  experiences: [
    {
      company: 'Oasis Infobyte',
      role: 'Full-Stack Development Intern',
      duration: 'Oct – Nov 2025',
      description:
        'I built responsive React interfaces and REST APIs with Node.js and Express. I also connected database models to the interface and worked on reducing unnecessary renders.',
    },
    {
      company: 'ICPC Asia West Amritapuri',
      role: 'Official Campus Ambassador',
      duration: 'Jul 2026 – Present',
      description:
        'I help students at Dayananda Sagar University find teammates, connect with our faculty mentor and register for the Amritapuri regionals.',
    },
    {
      company: 'GeeksforGeeks',
      role: 'Campus Mantri',
      duration: 'Jun 2026 – Present',
      description:
        'I share coding contests, workshops and career opportunities with students on campus and help them find resources to practice data structures and algorithms.',
      link: campusMantri,
    },
  ],
  socials: [
    { name: 'LinkedIn', url: linkedin, category: 'professional', handle: 'challa-uday-kumar' },
    { name: 'GitHub', url: github, category: 'professional', handle: 'challau' },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/challaudaykumar/',
      category: 'competitive',
      handle: 'challaudaykumar',
    },
    {
      name: 'Codeforces',
      url: 'https://codeforces.com/profile/uday_666z',
      category: 'competitive',
      handle: 'uday_666z',
    },
    {
      name: 'CodeChef',
      url: 'https://www.codechef.com/users/uday_666z',
      category: 'competitive',
      handle: 'uday_666z',
    },
    {
      name: 'GeeksforGeeks',
      url: 'https://www.geeksforgeeks.org/profile/challaudalp9a',
      category: 'competitive',
      handle: 'challaudalp9a',
    },
  ],
  skills: [
    { title: 'Languages', skills: 'C++ · Python · TypeScript · JavaScript · Java · C · SQL' },
    { title: 'Web & mobile', skills: 'React · Next.js · Flutter · Tailwind CSS · Vite' },
    { title: 'Backend & APIs', skills: 'Node.js · Express · FastAPI · REST APIs · Socket.IO' },
    { title: 'AI & automation', skills: 'AI agents · LLMs · RAG · PyTorch · n8n · Prompt engineering' },
    { title: 'Databases & cloud', skills: 'MongoDB · PostgreSQL · Redis · Qdrant · Docker · AWS · Git' },
    {
      title: 'Computer science',
      skills: 'Algorithms · Data structures · System design · Object-oriented programming',
    },
  ],
  projects: [
    {
      id: 'ai-opportunity-scout',
      title: 'AI Opportunity Scout',
      subtitle: 'Hackathon and contest discovery',
      description:
        'AI Opportunity Scout collects competitions and developer events from multiple sources and filters them by interest.',
      githubUrl: '',
      liveUrl: 'https://ai-opportunity-scout-pi.vercel.app/',
    },
    {
      id: 'contentflow-ai',
      title: 'ContentFlow AI',
      subtitle: 'Multi-agent content creation',
      description:
        'ContentFlow AI coordinates specialized agents to research a topic, draft posts for different platforms and review the results.',
      githubUrl: github + '/ContentFlow-AI',
      liveUrl: '',
    },
    {
      id: 'dsu-admissions',
      title: 'DSU Admissions Assistant',
      subtitle: 'An n8n workflow for university admissions questions',
      description:
        'This assistant answers follow-up questions about DSU admissions using n8n, OpenAI, Google Docs and Sheets, with human approval for emails.',
      githubUrl: '',
      liveUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7528133443420028928/',
    },
  ],
}
