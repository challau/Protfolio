export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  avatarUrl: string;
  phone: string;
  email: string;
  location: string;
  institution: string;
  degree: string;
  major: string;
  currentYear: string;
  expectedGraduation: string;
  preCollege: string;
  preCollegeDuration: string;
  aboutText: string;
  goalText: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: 'Internship' | 'Ambassador' | 'Leadership';
  description: string[];
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  highlight?: boolean;
}

export interface SocialLink {
  name: string;
  url: string;
  category: 'professional' | 'competitive' | 'contact';
  icon: string;
  handle: string;
  badgeText?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'AI Agents' | 'Full Stack' | 'Developer Tools' | 'Real-Time Systems';
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  metrics?: string;
}

export interface CodingProfile {
  platform: string;
  username: string;
  url: string;
  icon: string;
  ratingText: string;
  color: string;
  solvedCountText?: string;
}

export const profileData: {
  personal: PersonalInfo;
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
  socials: SocialLink[];
  skills: SkillCategory[];
  projects: Project[];
  codingProfiles: CodingProfile[];
  coreCompetencies: string[];
} = {
  personal: {
    name: "Challa Uday Kumar",
    title: "Full-Stack & AI Agent Developer | SDE Candidate",
    subtitle: "Full-Stack Intern @ Oasis Infobyte | ICPC & GFG Campus Ambassador | DSU '28",
    avatarUrl: "/profile.jpg",
    phone: "+91 6281211993",
    email: "challlaudaykumar1@gmail.com",
    location: "Greater Bengaluru Area, India",
    institution: "Dayananda Sagar University",
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science and Engineering (CSE Core)",
    currentYear: "3rd Year Student",
    expectedGraduation: "August 2024 – May 2028",
    preCollege: "Sri Chaitanya College of Education (MPC)",
    preCollegeDuration: "May 2022 – April 2024",
    aboutText: "I build AI agents and full-stack products that actually ship. 3x hackathon builder and Full Stack Intern @ Oasis Infobyte. Built AI Opportunity Scout (autonomous job & internship discovery engine) and ContentFlow AI (intelligent multi-channel workflow orchestrator). Currently going deep on AI Agents, LLM integrations, System Design, and Competitive Programming in C++.",
    goalText: "Open to Software Development Engineer (SDE) internships and hackathon teams for 2026. Continuously refining high-concurrency systems, low-latency microservices, and algorithmic problem solving."
  },

  experiences: [
    {
      company: "ICPC AsiaWest Amritapuri",
      role: "Official Campus Ambassador",
      duration: "July 2026 – Present",
      location: "Bangalore Urban, Karnataka, India",
      type: "Ambassador",
      description: [
        "Serving as official Campus Ambassador for ICPC AsiaWest Amritapuri region.",
        "Promoting competitive programming, driving student registrations, and organizing algorithmic contests."
      ],
      skills: ["Leadership", "Community Building", "Competitive Programming", "Event Management"]
    },
    {
      company: "GeeksforGeeks",
      role: "Campus Mantri (Campus Ambassador)",
      duration: "June 2026 – Present",
      location: "India",
      type: "Ambassador",
      description: [
        "Leading GeeksforGeeks developer community initiatives on campus.",
        "Conducting DSA coding workshops, tech hackathons, and empowering student engineers with CS core fundamentals."
      ],
      skills: ["Technical Mentorship", "Data Structures", "Public Speaking", "Community Growth"]
    },
    {
      company: "Oasis Infobyte",
      role: "Full-Stack Web Development Intern",
      duration: "October 2025 – November 2025",
      location: "Bengaluru, Karnataka, India",
      type: "Internship",
      description: [
        "Developed responsive web applications and RESTful API endpoints using React, Node.js, and Express.",
        "Optimized frontend component rendering and integrated database models for smooth user interactions."
      ],
      skills: ["React.js", "Node.js", "Express.js", "REST APIs", "Full Stack Development"]
    }
  ],

  certifications: [
    {
      title: "AWS - Solutions Architecture Job Simulation",
      issuer: "Amazon Web Services (Forage)",
      highlight: true
    },
    {
      title: "Time Complexity & Algorithmic Efficiency",
      issuer: "Computer Science Education",
      highlight: true
    },
    {
      title: "Introduction to Programming Using Python",
      issuer: "Python Institute / Tech Certification"
    },
    {
      title: "From Relational Model (SQL) to MongoDB's Document Model",
      issuer: "MongoDB University",
      highlight: true
    },
    {
      title: "DevQuest 2.0 : International Frontend, C, C++, DSA, AI",
      issuer: "DevQuest International Hackathon"
    }
  ],

  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/challa-uday-kumar-33a244330/",
      category: "professional",
      icon: "Linkedin",
      handle: "challa-uday-kumar"
    },
    {
      name: "GitHub",
      url: "https://github.com/challau",
      category: "professional",
      icon: "Github",
      handle: "challau",
      badgeText: "Featured Repos"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/challaudaykumar/",
      category: "competitive",
      icon: "Code2",
      handle: "challaudaykumar",
      badgeText: "Problem Solver"
    },
    {
      name: "Codeforces",
      url: "https://codeforces.com/profile/uday_666z",
      category: "competitive",
      icon: "Terminal",
      handle: "uday_666z",
      badgeText: "Active Contestant"
    },
    {
      name: "CodeChef",
      url: "https://www.codechef.com/users/uday_666z",
      category: "competitive",
      icon: "Award",
      handle: "uday_666z"
    },
    {
      name: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/profile/challaudalp9a",
      category: "competitive",
      icon: "BookOpen",
      handle: "challaudalp9a"
    }
  ],

  codingProfiles: [
    {
      platform: "LeetCode",
      username: "challaudaykumar",
      url: "https://leetcode.com/u/challaudaykumar/",
      icon: "Code2",
      ratingText: "Data Structures & Algorithmic Problem Solving",
      color: "from-amber-500/20 to-orange-500/10 border-amber-500/30",
      solvedCountText: "Active Solver"
    },
    {
      platform: "Codeforces",
      username: "uday_666z",
      url: "https://codeforces.com/profile/uday_666z",
      icon: "Terminal",
      ratingText: "Competitive Programming & Speed Coding",
      color: "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
      solvedCountText: "Contest Competitor"
    },
    {
      platform: "CodeChef",
      username: "uday_666z",
      url: "https://www.codechef.com/users/uday_666z",
      icon: "Award",
      ratingText: "Long Contests & Cook-offs",
      color: "from-amber-700/20 to-orange-800/10 border-amber-600/30",
      solvedCountText: "Division Competitor"
    },
    {
      platform: "GeeksforGeeks",
      username: "challaudalp9a",
      url: "https://www.geeksforgeeks.org/profile/challaudalp9a",
      icon: "BookOpen",
      ratingText: "Campus Mantri & CS Fundamentals",
      color: "from-emerald-500/20 to-green-500/10 border-emerald-500/30",
      solvedCountText: "Campus Mantri"
    },
    {
      platform: "GitHub",
      username: "challau",
      url: "https://github.com/challau",
      icon: "Github",
      ratingText: "Deployed Projects on HuggingFace & Vercel",
      color: "from-purple-500/20 to-indigo-500/10 border-purple-500/30",
      solvedCountText: "3x Hackathon Builder"
    }
  ],

  skills: [
    {
      title: "Programming Languages",
      iconName: "Code",
      skills: [
        { name: "C++", level: 95, highlight: true },
        { name: "Python", level: 92, highlight: true },
        { name: "JavaScript", level: 90, highlight: true },
        { name: "TypeScript", level: 88, highlight: true },
        { name: "Java", level: 88 },
        { name: "SQL", level: 88 }
      ]
    },
    {
      title: "Frontend Engineering",
      iconName: "Layout",
      skills: [
        { name: "React", level: 94, highlight: true },
        { name: "Next.js", level: 88, highlight: true },
        { name: "MERN Stack", level: 92, highlight: true },
        { name: "Tailwind CSS", level: 92 },
        { name: "Vite", level: 90 }
      ]
    },
    {
      title: "Backend & Real-Time",
      iconName: "Server",
      skills: [
        { name: "FastAPI", level: 92, highlight: true },
        { name: "Node.js", level: 90, highlight: true },
        { name: "Express.js", level: 88 },
        { name: "Socket.IO", level: 88, highlight: true },
        { name: "REST APIs", level: 95 }
      ]
    },
    {
      title: "Databases & Cloud",
      iconName: "Database",
      skills: [
        { name: "MongoDB", level: 90, highlight: true },
        { name: "PostgreSQL", level: 85, highlight: true },
        { name: "SQL to NoSQL Modeling", level: 88 },
        { name: "AWS Solutions Architecture", level: 85 }
      ]
    },
    {
      title: "AI / ML & Agents",
      iconName: "Cpu",
      skills: [
        { name: "AI Agents", level: 94, highlight: true },
        { name: "LLM Integrations", level: 92, highlight: true },
        { name: "PyTorch", level: 85, highlight: true },
        { name: "OpenAI APIs", level: 92 },
        { name: "Prompt Engineering", level: 95 }
      ]
    },
    {
      title: "IoT, DevOps & Deployment",
      iconName: "Wrench",
      skills: [
        { name: "Git & GitHub", level: 94, highlight: true },
        { name: "HuggingFace Spaces", level: 90, highlight: true },
        { name: "Vercel Deployment", level: 92, highlight: true },
        { name: "ESP32 IoT Data Streams", level: 85 }
      ]
    }
  ],

  projects: [
    {
      id: "ai-opportunity-scout",
      title: "AI Opportunity Scout",
      subtitle: "Autonomous Job & Internship Discovery Engine",
      description: "An AI-powered autonomous agent system that scans, parses, and matches tech opportunities, hackathons, and SDE internships tailored to developer skill profiles.",
      category: "AI Agents",
      techStack: ["Python", "FastAPI", "OpenAI API", "React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/challau/AI-Opportunity-Scout",
      liveUrl: "https://ai-opportunity-scout-pi.vercel.app/",
      imageUrl: "/ai-opportunity-scout.svg",
      featured: true,
      metrics: "AI Agent Search & Matching Engine"
    },
    {
      id: "contentflow-ai",
      title: "ContentFlow AI",
      subtitle: "AI Content Generation & Workflow Orchestrator",
      description: "An intelligent multi-channel content generation workspace supporting prompt expansion, LLM response streaming, workflow automation, and structured output management.",
      category: "Full Stack",
      techStack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "OpenAI API"],
      githubUrl: "https://github.com/challau/ContentFlow-AI",
      liveUrl: "https://contentflowweb-production.up.railway.app/",
      imageUrl: "/contentflow-ai.svg",
      featured: true,
      metrics: "Full-Stack AI Workflow Pipeline"
    }
  ],

  coreCompetencies: [
    "AI Agent Architecture & LLM Integrations",
    "Full-Stack Development (MERN, FastAPI)",
    "Data Structures & Algorithms",
    "Competitive Programming (Codeforces & LeetCode)",
    "System Design & Cloud Infrastructure",
    "IoT Data Control Dashboards (ESP32)",
    "Leadership & Community Management",
    "AWS Solutions Architecture",
    "Public Speaking & Technical Mentorship"
  ]
};
