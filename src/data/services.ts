export type InnovationStage =
  | 'Concept'
  | 'Experimental Project'
  | 'In Development'
  | 'Future Concept'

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
 * Innovation & Product Exploration Directions
 * -------------------------------------------------------------------------
 * These represent areas PHILPZO is actively exploring and prototyping.
 * None are misrepresented as launched commercial products.
 */
export const INNOVATION_DIRECTIONS: InnovationCategory[] = [
  {
    id: 'ai-solutions',
    index: '01',
    title: 'Artificial Intelligence Solutions',
    stage: 'In Development',
    description:
      'Exploring applied machine learning, data analysis, and reasoning workflows designed to make complex information clear and actionable.',
    focusPoints: ['Applied ML Workflows', 'Domain Decision Support', 'Transparent AI'],
    image: '/images/innovation-ai-solutions.jpg',
    imageAlt:
      'Macro photograph of matte obsidian optical glass prisms and dark lattice fins with pink and orange rim lighting representing AI exploration',
    imageCaption: 'Conceptual Studio Visual — AI Exploration',
    accent: 'pink',
  },
  {
    id: 'intelligent-software-products',
    index: '02',
    title: 'Intelligent Software Products',
    stage: 'In Development',
    description:
      'Prototyping focused software systems where structured engineering and clean user interfaces solve real-world operational friction.',
    focusPoints: ['Full-Stack Architecture', 'User-Centered Workflows', 'Iterative Builds'],
    image: '/images/innovation-software-products.jpg',
    imageAlt:
      'Industrial studio photograph of interlocking dark anodized aluminum modules and smoked glass blocks representing modular software architecture',
    imageCaption: 'Conceptual Studio Visual — Software Architecture',
    accent: 'orange',
  },
  {
    id: 'automation-systems',
    index: '03',
    title: 'Automation Systems',
    stage: 'Experimental Project',
    description:
      'Investigating event-driven backend pipelines and API integrations that reduce repetitive manual work across digital workflows.',
    focusPoints: ['Workflow Orchestration', 'API Automation', 'Data Routing'],
    image: '/images/innovation-automation.jpg',
    imageAlt:
      'Precision brushed titanium concentric aperture rings with lime and orange alignment lines representing automated systems',
    imageCaption: 'Conceptual Studio Visual — Precision Automation',
    accent: 'lime',
  },
  {
    id: 'digital-platforms',
    index: '04',
    title: 'Digital Platforms',
    stage: 'Concept',
    description:
      'Designing structured multi-user web platforms combining relational databases, authentication, and cohesive visual systems.',
    focusPoints: ['Structured Dashboards', 'Role-Aware Systems', 'Modern Web UI'],
    image: '/images/innovation-digital-platforms.jpg',
    imageAlt:
      'Stacked smoked architectural glass planes and basalt layers with subtle magenta edge refraction symbolizing layered digital platforms',
    imageCaption: 'Conceptual Studio Visual — Layered Platforms',
    accent: 'pink',
  },
  {
    id: 'experimental-technology',
    index: '05',
    title: 'Experimental Technology',
    stage: 'Experimental Project',
    description:
      'Rapid prototyping through hackathons, studio studies, and independent technical experiments at the edge of emerging tools.',
    focusPoints: ['Hackathon Prototypes', 'Generative Interfaces', 'Rapid R&D'],
    image: '/images/innovation-experimental.jpg',
    imageAlt:
      'Suspended smoked quartz geometric polyhedron refracting warm orange and magenta light over dark slate',
    imageCaption: 'Conceptual Studio Visual — Experimental R&D',
    accent: 'orange',
  },
  {
    id: 'future-innovation-concepts',
    index: '06',
    title: 'Future Innovation Concepts',
    stage: 'Future Concept',
    description:
      'Early conceptual blueprints examining how agentic workflows and creative software can unlock new possibilities.',
    focusPoints: ['Agentic Exploration', 'Long-Horizon Concepts', 'Original Systems'],
    image: '/images/innovation-future-concepts.jpg',
    imageAlt:
      'Dark architectural basalt monoliths framing a lime-to-amber horizon line across obsidian stone',
    imageCaption: 'Conceptual Studio Visual — Future Horizons',
    accent: 'lime',
  },
]

/**
 * Technology Solutions — What We Do (Section 8)
 */
export const TECHNOLOGY_SOLUTIONS: TechnologySolution[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'Artificial Intelligence & Machine Learning',
    tag: 'Intelligence',
    description:
      'Exploring predictive modeling, intelligent classification, and practical ML integrations grounded in real datasets and clear problem statements.',
    focusNote: 'Focused on data clarity, domain relevance, and interpretable outputs.',
  },
  {
    id: 'genai-agentic',
    index: '02',
    title: 'Generative AI & Agentic AI',
    tag: 'Reasoning Systems',
    description:
      'Studying prompt architecture, multi-step AI workflows, and assistive interfaces that augment human judgement without replacing control.',
    focusNote: 'Built with structured guardrails, verification steps, and clear context.',
  },
  {
    id: 'custom-software',
    index: '03',
    title: 'Custom Software Development',
    tag: 'Core Systems',
    description:
      'Developing tailored software modules and prototypes in Python, Java, and TypeScript to address specific workflow needs cleanly.',
    focusNote: 'Modular codebases built for readability, testing, and steady iteration.',
  },
  {
    id: 'web-application-dev',
    index: '04',
    title: 'Web Application Development',
    tag: 'Frontend Craft',
    description:
      'Crafting responsive, accessible web interfaces with React, Vite, and Tailwind CSS paired with refined typography and purposeful motion.',
    focusNote: 'Designed intentionally for desktop, tablet, and mobile viewports.',
  },
  {
    id: 'backend-apis',
    index: '05',
    title: 'Backend Engineering & APIs',
    tag: 'Infrastructure',
    description:
      'Structuring REST APIs, authentication layers, and service backends using FastAPI, Flask, PostgreSQL, and MySQL.',
    focusNote: 'Clean API contracts, relational integrity, and containerized workflows.',
  },
  {
    id: 'data-driven-solutions',
    index: '06',
    title: 'Data-Driven Solutions',
    tag: 'Analytics',
    description:
      'Organizing operational, agricultural, and monitoring data into structured views that support clearer oversight and informed decisions.',
    focusNote: 'Connecting data analysis directly to usable software interfaces.',
  },
  {
    id: 'intelligent-automation',
    index: '07',
    title: 'Intelligent Automation',
    tag: 'Workflows',
    description:
      'Streamlining tracking, reporting, and administrative handoffs through structured software logic and automated pipelines.',
    focusNote: 'Reducing friction in recurring operational processes.',
  },
  {
    id: 'digital-product-innovation',
    index: '08',
    title: 'Digital Product Innovation',
    tag: '0 → 1 Craft',
    description:
      'Turning raw ideas from problem framing and domain architecture into functional prototypes through studio exploration and hackathons.',
    focusNote: 'Uniting product thinking, software engineering, and original design.',
  },
]
