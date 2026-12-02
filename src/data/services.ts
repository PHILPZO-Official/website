export type InnovationStage =
  | 'Concept'
  | 'Experimental Project'
  | 'In Development'
  | 'Exploration Area'

export interface InnovationCategory {
  id: string
  index: string
  title: string
  stage: InnovationStage
  description: string
  focusPoints: string[]
  image: string
  imageAlt: string
  imageCaption: string
  accent: 'pink' | 'orange' | 'lime'
}

export interface TechnologySolution {
  id: string
  index: string
  title: string
  tag: string
  description: string
  focusNote: string
}

/**
 * PHILPZO Innovation Exploration Areas (Phase 5)
 * Clearly distinguished from launched commercial products.
 */
export const INNOVATION_DIRECTIONS: InnovationCategory[] = [
  {
    id: 'artificial-intelligence',
    index: '01',
    title: 'Artificial Intelligence',
    stage: 'Exploration Area',
    description:
      'Exploring applied machine learning, data analysis, and intelligent decision-support systems built around transparent, real-world workflows.',
    focusPoints: ['Applied ML', 'Data-Driven Oversight', 'Interpretable Systems'],
    image: '/images/innovation-ai-solutions.jpg',
    imageAlt:
      'Macro studio photograph of obsidian optical prisms and dark lattice fins with pink and orange rim lighting representing Artificial Intelligence exploration',
    imageCaption: 'Conceptual Visual — Artificial Intelligence Exploration',
    accent: 'pink',
  },
  {
    id: 'generative-agentic-ai',
    index: '02',
    title: 'Generative AI and Agentic AI',
    stage: 'Experimental Project',
    description:
      'Studying prompt orchestration, multi-step agentic reasoning, and assistive workflows that keep human judgement and verification central.',
    focusPoints: ['Agentic Workflows', 'Prompt Architecture', 'Human-in-the-Loop'],
    image: '/images/innovation-future-concepts.jpg',
    imageAlt:
      'Dark basalt monoliths framing a clean horizon line of lime and amber studio light representing Generative and Agentic AI exploration',
    imageCaption: 'Conceptual Visual — Generative & Agentic AI',
    accent: 'orange',
  },
  {
    id: 'intelligent-automation',
    index: '03',
    title: 'Intelligent Automation',
    stage: 'Experimental Project',
    description:
      'Investigating structured backend pipelines and event-driven API integrations that streamline repetitive tracking and operational tasks.',
    focusPoints: ['Workflow Routing', 'API Integration', 'Process Clarity'],
    image: '/images/innovation-automation.jpg',
    imageAlt:
      'Precision brushed dark titanium concentric rings with lime and orange alignment lines representing Intelligent Automation',
    imageCaption: 'Conceptual Visual — Intelligent Automation',
    accent: 'lime',
  },
  {
    id: 'software-products',
    index: '04',
    title: 'Software Products',
    stage: 'In Development',
    description:
      'Prototyping focused software architectures where clean full-stack engineering and deliberate design address everyday operational friction.',
    focusPoints: ['Full-Stack Prototypes', 'Modular Architecture', 'Iterative Design'],
    image: '/images/innovation-software-products.jpg',
    imageAlt:
      'Industrial studio composition of interlocking anodized aluminum modules and smoked glass blocks representing Software Products',
    imageCaption: 'Conceptual Visual — Software Product Architecture',
    accent: 'pink',
  },
  {
    id: 'digital-platforms',
    index: '05',
    title: 'Digital Platforms',
    stage: 'Concept',
    description:
      'Designing multi-user web platforms combining relational databases, secure authentication, and cohesive editorial interfaces.',
    focusPoints: ['Structured Dashboards', 'Role-Aware Access', 'Modern Web UI'],
    image: '/images/innovation-digital-platforms.jpg',
    imageAlt:
      'Layered planes of dark smoked glass and charcoal basalt stone with subtle magenta edge refraction representing Digital Platforms',
    imageCaption: 'Conceptual Visual — Digital Platforms',
    accent: 'orange',
  },
  {
    id: 'experimental-technology',
    index: '06',
    title: 'Experimental Technology',
    stage: 'Experimental Project',
    description:
      'Rapid prototyping through national hackathons, studio experiments, and independent research at the intersection of AI and software craft.',
    focusPoints: ['Hackathon Builds', 'Interactive R&D', 'First-Principles Prototypes'],
    image: '/images/innovation-experimental.jpg',
    imageAlt:
      'Suspended smoked quartz polyhedron dispersing an orange-to-magenta light ribbon over dark slate representing Experimental Technology',
    imageCaption: 'Conceptual Visual — Experimental Technology',
    accent: 'lime',
  },
]

/**
 * Technology Solutions — What We Do (Phase 5)
 */
export const TECHNOLOGY_SOLUTIONS: TechnologySolution[] = [
  {
    id: 'ai-machine-learning',
    index: '01',
    title: 'AI and Machine Learning',
    tag: 'Intelligence',
    description:
      'Exploring predictive models, data classification, and intelligent workflows grounded in clean datasets and practical problem statements.',
    focusNote: 'Data clarity, domain relevance, and measurable utility.',
  },
  {
    id: 'generative-ai',
    index: '02',
    title: 'Generative AI',
    tag: 'Reasoning',
    description:
      'Experimenting with language-model pipelines, structured context design, and assistive interfaces built for reliability over novelty.',
    focusNote: 'Structured validation and human-centered interaction.',
  },
  {
    id: 'custom-software',
    index: '03',
    title: 'Custom Software Development',
    tag: 'Engineering',
    description:
      'Developing modular software systems and focused prototypes in Python, Java, and TypeScript tailored to specific domain needs.',
    focusNote: 'Readable codebases structured for steady iteration.',
  },
  {
    id: 'web-application-dev',
    index: '04',
    title: 'Web Application Development',
    tag: 'Frontend Craft',
    description:
      'Building responsive, accessible web applications with React, Vite, and Tailwind CSS backed by disciplined typography and motion.',
    focusNote: 'Intentional across desktop, tablet, and mobile screens.',
  },
  {
    id: 'backend-api-engineering',
    index: '05',
    title: 'Backend and API Engineering',
    tag: 'Infrastructure',
    description:
      'Architecting REST APIs, JWT authentication, and relational data schemas with FastAPI, Flask, PostgreSQL, and MySQL.',
    focusNote: 'Clean API contracts and relational data integrity.',
  },
  {
    id: 'data-driven-solutions',
    index: '06',
    title: 'Data-Driven Solutions',
    tag: 'Analytics',
    description:
      'Transforming operational, agricultural, and inspection data into structured dashboards and clearer oversight workflows.',
    focusNote: 'Connecting raw data directly to actionable interfaces.',
  },
  {
    id: 'intelligent-automation',
    index: '07',
    title: 'Intelligent Automation',
    tag: 'Workflows',
    description:
      'Organizing recurring administrative, tracking, and reporting tasks through integrated software workflows.',
    focusNote: 'Less manual friction across connected operations.',
  },
  {
    id: 'digital-product-innovation',
    index: '08',
    title: 'Digital Product Innovation',
    tag: '0 → 1 Craft',
    description:
      'Shaping ambitious ideas from initial problem framing and system design into working digital prototypes.',
    focusNote: 'Uniting product clarity, engineering, and visual identity.',
  },
]
