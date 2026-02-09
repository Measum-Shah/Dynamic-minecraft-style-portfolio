/**
 * Experience Data — Syed Muhammad Measum Naqi
 * Skills, Work Timeline, Education, and Certifications
 */

export interface TimelineEntry {
  year: string;
  role: string;
  company: string;
  location?: string;
  bullets: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  highlights: string[];
}

export const summary =
  "Full-Stack JavaScript Developer specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js), with experience delivering SaaS platforms, eCommerce solutions, and client web apps using Vue.js/Nuxt.js and Next.js, REST APIs, and SEO/performance optimization. Actively building Generative AI applications using RAG, LangChain.js, LangGraph.js, and AI agents.";

export const timeline: TimelineEntry[] = [
  {
    year: "Nov 2025 – Present",
    role: "Co-Founder & Full-Stack Developer",
    company: "Digizone Solutions",
    location: "Remote",
    bullets: [
      "Co-founded a digital agency, owning full project lifecycles from client acquisition and technical consulting through delivery of full-stack MERN applications.",
      "Drove SEO-focused lead generation strategies for client websites, improving organic visibility and inbound leads.",
      "Managed client relationships and technical scoping, translating business requirements into scalable web architecture.",
      "Built cross-platform desktop applications using Electron.js on top of the MERN stack.",
    ],
  },
  {
    year: "Jan 2026 – Apr 2026",
    role: "Technical Operations Associate",
    company: "Ecomet Technologies",
    bullets: [
      "Conducted technical audits of Shopify storefronts and web development operations, optimizing funnel conversion flows and building automated lead-generation systems.",
    ],
  },
  {
    year: "Sep 2025 – Jan 2026",
    role: "Full-Stack Developer",
    company: "Ursoft",
    bullets: [
      "Worked as a MERN Stack Developer, building and maintaining full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Developed reusable React.js components and RESTful APIs, integrating frontend interfaces with backend services and databases.",
      "Collaborated on debugging, code reviews, and Git-based version control to deliver production-ready features on schedule.",
    ],
  },
  {
    year: "Jul 2025 – Aug 2025",
    role: "Full-Stack Development Intern",
    company: "Webtech.dev",
    bullets: [
      "Built production-oriented SaaS application features using Vue.js/Nuxt.js frontends and Node.js backends.",
      "Implemented external API and webhook integrations to connect third-party services within client SaaS products.",
      "Executed SEO and performance optimizations, improving page load efficiency and search discoverability.",
    ],
  },
  {
    year: "Jun 2024 – Aug 2024",
    role: "Frontend Development Apprenticeship",
    company: "Ecomet Technologies",
    bullets: [
      "Developed responsive, cross-browser user interfaces using HTML, CSS, Tailwind CSS, and JavaScript, collaborating via Git version control.",
    ],
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Generative AI & LLM",
    skills: ["RAG", "LangChain.js", "LangGraph.js", "AI Agents", "LLM Integration", "Vector Databases"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Backend & Databases",
    skills: ["Node.js", "Express.js", "REST APIs", "Webhooks", "Authentication", "MongoDB", "PostgreSQL", "SQL"],
  },
  {
    category: "Languages, Desktop & Tools",
    skills: ["JavaScript (ES6+)", "TypeScript", "Electron.js", "Docker", "Shopify", "Git/GitHub", "SEO Optimization"],
  },
];

export const education: EducationEntry = {
  degree: "Bachelor of Science, Computer Science",
  institution: "COMSATS University Islamabad, Vehari Campus",
  period: "Sep 2023 – Present",
  highlights: [
    "1st Place out of 20 teams — Web Development Competition, COMSATS University Islamabad, Vehari Campus.",
    "4th Place out of 104 teams — Competitive Programming Contest, Namal University Mianwali.",
  ],
};

export const certifications: string[] = [
  "AI (Machine Learning & Deep Learning) — NAVTTC (Feb 2026)",
  "Data Structures and Algorithms — Code Damn (Dec 2025)",
  "Express.js Certification — Testdome (Sep 2025)",
  "Fundamentals of Nuxt.js — Board Infinity (Jul 2025)",
  "Advanced React Skills — Scrimba (Jun 2025)",
  "Programming with JavaScript — Meta (Mar 2025)",
  "Introduction to Front-End Development — Meta (Feb 2025)",
];
