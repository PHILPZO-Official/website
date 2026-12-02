export type ProjectStatus =
  | 'Experimental Concept'
  | 'In Development'
  | 'Collaborative Prototype'
  | 'Launched Product'

export interface ProjectItem {
  id: string
  name: string
  shortTitle: string
  category: string
  status: ProjectStatus
  approvedForPublic: boolean
  projectType: string
  context: string
  attribution: string
  shortIntro: string
  details: string
  technologies: string[]
  image: string
  imageAlt: string
  imageCaption: string
  githubUrl: string
  ctaLabel: string
}

/**
 * Centralised project asset paths for easy replacement when uploading new visuals.
 */
export const PROJECT_ASSETS = {
  sevasakshi: '/images/project-sevasakshi-real.png',
  agrineon: '/images/project-agrineon-real.png',
  dayflowEvent: '/images/project-dayflow-event.jpg',
} as const

/**
 * PHILPZO Featured Founder-Led & Collaborative Projects
 * -------------------------------------------------------------------------
 * These are collaborative / hackathon / portfolio initiatives led or
 * contributed to by Sujan S. They are explicitly distinguished from
 * commercial products owned by PHILPZO.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'sevasakshi',
    name: 'SEVASAKSHI — AI-Powered NGO Monitoring System',
    shortTitle: 'SEVASAKSHI',
    category: 'Artificial Intelligence | Social Impact | Monitoring Technology',
    status: 'Collaborative Prototype',
    approvedForPublic: true,
    projectType: 'Founder-Led Team Project · Smart India Hackathon 2026',
    context:
      'Smart India Hackathon 2026 · Team TECH NEON · Team ID: 187119 · Problem Statement: SIH26095',
    attribution:
      'Collaborative team project (Team TECH NEON) with contributions from Sujan S. — not a commercial PHILPZO product.',
    shortIntro:
      'An AI-powered real-time NGO monitoring project exploring improved transparency, inspection, and monitoring workflows.',
    details:
      'SEVASAKSHI is an AI-powered real-time NGO monitoring project designed to explore improved transparency, inspection, and monitoring of NGO activities. Developed within Smart India Hackathon 2026 (Team TECH NEON, Problem Statement SIH26095, Team ID 187119), the concept applies intelligent technology and data-driven monitoring to support effective oversight and informed decision-making.',
    technologies: ['AI', 'Python', 'Backend Development', 'Data-Driven Monitoring'],
    image: PROJECT_ASSETS.sevasakshi,
    imageAlt:
      'SEVASAKSHI / SmartInspect analytics interface showing NGO inspection and risk monitoring workflows',
    imageCaption: 'Prototype UI Preview — SEVASAKSHI Analytics & Inspection View',
    githubUrl: 'https://github.com/SujanS-B-Tech/SMART-INSPECTION-SEVASAKSHI',
    ctaLabel: 'Explore on GitHub',
  },
  {
    id: 'agrineon-ai',
    name: 'AGRINEON AI — Intelligent Agriculture Solution',
    shortTitle: 'AGRINEON AI',
    category: 'Artificial Intelligence | Agriculture | AgriTech',
    status: 'Experimental Concept',
    approvedForPublic: true,
    projectType: 'Collaborative AI Innovation Project',
    context: 'AI & Data-Driven Agriculture Exploration',
    attribution:
      'Collaborative project with development contributions by Sujan S. — distinct from commercial PHILPZO products.',
    shortIntro:
      'An AI and data-driven agriculture project exploring technology-based solutions to agricultural challenges and farmer needs.',
    details:
      'AGRINEON AI explores the use of artificial intelligence and modern backend software technologies to address agricultural challenges and farmer needs through intelligent advisory, crop insights, and structured data workflows.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'SQLAlchemy'],
    image: PROJECT_ASSETS.agrineon,
    imageAlt:
      'AGRINEON smart farming dashboard interface displaying farm overview, weather, and quick AI actions',
    imageCaption: 'Prototype UI Preview — AGRINEON Smart Farming Dashboard',
    githubUrl: 'https://github.com/SujanS-B-Tech/AGRINEON-AI-SIH-Abstract',
    ctaLabel: 'Explore on GitHub',
  },
  {
    id: 'dayflow-hrms',
    name: 'DayFlow HRMS — Human Resource Management System',
    shortTitle: 'DayFlow HRMS',
    category: 'Enterprise Software | Full-Stack Development | HR Technology',
    status: 'In Development',
    approvedForPublic: true,
    projectType: 'Founder-Led Team Project · Odoo x NMIT Hackathon 2026',
    context: 'Odoo x NMIT Hackathon 2026 · Team Tech Neon',
    attribution:
      'Collaborative hackathon team build with contributions from Sujan S. — not a commercial PHILPZO product.',
    shortIntro:
      'A human resource management project exploring employee management, attendance, leave management, and related HR workflows.',
    details:
      'DayFlow HRMS is a human resource management project developed during Odoo x NMIT Hackathon 2026 to organise essential employee-related workflows—including employee records, attendance tracking, leave management, and payroll-related operations—through an integrated software architecture.',
    technologies: ['Odoo', 'Python', 'PostgreSQL'],
    image: PROJECT_ASSETS.dayflowEvent,
    imageAlt:
      'Odoo x NMIT Hackathon 2026 development session showing team laptops during DayFlow HRMS build',
    imageCaption: 'Hackathon Event Photo — Odoo × NMIT 2026 Build Session (Software UI screenshots coming soon)',
    githubUrl: 'https://github.com/SujanS-B-Tech/odoo-hackathon-2026-Tech-Neon',
    ctaLabel: 'Explore on GitHub',
  },
]

export const PUBLIC_PROJECTS = PROJECTS.filter((item) => item.approvedForPublic)
