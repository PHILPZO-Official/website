export interface BrandPillar {
  letter: string
  title: string
  subtitle: string
  description: string
  accent: 'pink' | 'orange' | 'lime'
}

export interface SkillGroup {
  label: string
  items: string[]
}

export const BRAND = {
  name: 'PHILPZO',
  tagline: 'THINK BEYOND. CREATE BEYOND.',
  heroHeadline: "Think Beyond. Build What's Next.",
  heroSupportingText:
    'Exploring possibilities through artificial intelligence, software engineering, and original digital experiences.',
  philosophyHeadline: 'Think beyond the obvious. Create beyond expectations.',
  category:
    'Artificial Intelligence | Software Engineering | Intelligent Automation | Digital Products | Creative Technology',
  location: 'Coimbatore, Tamil Nadu, India',
  country: 'India',
  stageNote: 'Emerging Technology & Innovation Brand · India',
  logo: {
    src: '/images/philpzo-logo-original.png',
    alt: 'PHILPZO official logo — geometric emblem with THINK BEYOND. CREATE BEYOND. tagline',
  },
  aboutSummary:
    'PHILPZO is an emerging technology and innovation brand driven by curiosity, original thinking, and the possibilities of technology. Our vision is to explore meaningful ideas and turn them into practical digital experiences through software engineering and intelligent solutions.',
  companyDescription: [
    'PHILPZO is an emerging technology and innovation brand exploring artificial intelligence, software engineering, intelligent automation, digital products, and creative technology.',
    'We believe technology is not just about building applications. It is about thinking differently, solving meaningful problems, and creating experiences that move ideas forward.',
    'Our approach combines curiosity, technical exploration, creativity, and practical problem-solving.',
  ],
  vision:
    'To become a distinctive technology and innovation brand that transforms ambitious ideas into meaningful digital solutions.',
  mission:
    'To explore emerging technologies, develop intelligent solutions, and create digital experiences that contribute meaningful value.',
  email: 'philpzo.official@gmail.com',
  // Set VITE_CONTACT_ENDPOINT (e.g. Formspree / Web3Forms / backend API) in .env to enable direct POST submissions.
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '',
  // Set VITE_SITE_URL when a custom production or free-tier domain is configured for canonical links.
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) ?? '',
  founder: {
    name: 'Sujan S.',
    title: 'Founder, PHILPZO',
    location: 'Coimbatore, Tamil Nadu, India',
    education: {
      degree: 'B.Tech — Artificial Intelligence and Data Science',
      institution: 'VSB College of Engineering and Technical Campus',
      location: 'Coimbatore, Tamil Nadu, India',
      status: 'Second-year undergraduate student',
    },
    /**
     * Approved authentic founder portrait (black blazer outdoor portrait).
     */
    portraitUrl: '/images/founder-portrait.jpg',
    portraitAlt: 'Portrait of Sujan S., Founder of PHILPZO',
    introduction: [
      'Sujan S. is an Artificial Intelligence and Data Science student and technology enthusiast interested in developing practical solutions through software engineering, artificial intelligence, and creative problem-solving.',
      'Through independent learning, hackathons, and collaborative development, he explores emerging technologies and works towards turning ideas into meaningful digital experiences.',
      'PHILPZO represents his vision of exploring possibilities and building original technology solutions.',
    ],
    philosophy:
      'Great ideas begin with curiosity. Meaningful innovation begins when we think beyond limitations and turn possibilities into reality.',
    interests: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Agentic AI',
      'Python Development',
      'Full-Stack Development',
      'Backend Engineering',
      'Data Analysis',
      'Database Systems',
      'API Development',
      'Technology Innovation',
    ],
    skillGroups: [
      {
        label: 'Programming',
        items: ['Python', 'Java', 'JavaScript'],
      },
      {
        label: 'Frontend',
        items: ['HTML', 'CSS', 'React', 'Vite', 'Tailwind CSS'],
      },
      {
        label: 'Backend',
        items: ['FastAPI', 'Flask', 'REST APIs'],
      },
      {
        label: 'Databases',
        items: ['PostgreSQL', 'MySQL'],
      },
      {
        label: 'Tools',
        items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker'],
      },
    ] satisfies SkillGroup[],
    links: {
      linkedin: 'https://www.linkedin.com/in/sujans-b-tech/',
      github: 'https://github.com/SujanS-B-Tech',
      portfolio: 'https://portfolio-five-chi-sfn6zmbqal.vercel.app/',
    },
  },
  pillars: [
    {
      letter: 'PH',
      title: 'Philosophy',
      subtitle: 'Depth Before Execution',
      description:
        'Thinking deeply, questioning limitations, and approaching challenges differently.',
      accent: 'pink',
    },
    {
      letter: 'ILP',
      title: 'Possibilities',
      subtitle: 'Ambitious Exploration',
      description:
        'Exploring new opportunities and transforming ambitious ideas into reality.',
      accent: 'orange',
    },
    {
      letter: 'Z',
      title: 'Zeal',
      subtitle: 'Driven Curiosity',
      description:
        'Creating with passion, curiosity, dedication, and determination.',
      accent: 'lime',
    },
    {
      letter: 'O',
      title: 'Originality',
      subtitle: 'Distinctive Craft',
      description:
        'Developing distinctive ideas, original solutions, and meaningful experiences.',
      accent: 'pink',
    },
  ] satisfies BrandPillar[],
} as const
