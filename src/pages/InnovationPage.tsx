import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ExternalLink, Layers, Users, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'
import {
  PUBLIC_PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from '../data/projects'
import { INNOVATION_DIRECTIONS } from '../data/services'

const STATUS_FILTERS: Array<'All' | ProjectStatus> = [
  'All',
  'Collaborative Prototype',
  'Experimental Concept',
  'In Development',
  'Launched Product',
]

const ACCENT_BORDER = {
  pink: 'border-t-brand-pink',
  orange: 'border-t-brand-orange',
  lime: 'border-t-brand-lime',
} as const

export function InnovationPage() {
  const [activeStatus, setActiveStatus] = useState<'All' | ProjectStatus>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const prefersReduced = useReducedMotion()

  const filteredProjects =
    activeStatus === 'All'
      ? PUBLIC_PROJECTS
      : PUBLIC_PROJECTS.filter((project) => project.status === activeStatus)

  useEffect(() => {
    if (!selectedProject) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedProject])

  return (
    <>
      <SeoHead
        title="Innovations & Projects"
        description="Explore PHILPZO's innovation exploration directions alongside founder-led and collaborative projects: SEVASAKSHI, AGRINEON AI, and DayFlow HRMS."
        path="/innovation"
      />

      {/* Hero */}
      <section className="border-b border-ink/10 bg-canvas bg-grid-dark py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader
            as="h1"
            eyebrow="Innovations & Exploration"
            title="Innovation Directions & Collaborative Prototypes."
            subtitle="Explore the technology areas PHILPZO is investigating alongside founder-led and collaborative projects—with transparent status labels separating concepts from launched commercial products."
            accent="pink"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INNOVATION_DIRECTIONS.map((dir, idx) => (
              <Reveal key={dir.id} delay={idx * 0.05}>
                <article
                  className={`flex h-full flex-col justify-between border border-ink/12 border-t-2 ${ACCENT_BORDER[dir.accent]} bg-card p-6 sm:p-7`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-ink-muted">
                        {dir.index}
                      </span>
                      <span className="border border-ink/15 bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-lime">
                        {dir.stage}
                      </span>
                    </div>

                    <div className="mt-5 overflow-hidden border border-ink/12 bg-logo-black">
                      <img
                        src={dir.image}
                        alt={dir.imageAlt}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <p className="border-t border-ink/10 bg-surface px-3 py-1.5 font-mono text-[10px] text-ink-muted">
                        {dir.imageCaption}
                      </p>
                    </div>

                    <h2 className="mt-5 font-serif text-2xl font-medium text-ink">
                      {dir.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {dir.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4">
                    {dir.focusPoints.map((pt) => (
                      <span
                        key={pt}
                        className="border border-ink/12 bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section (Anchor #projects) */}
      <section id="projects" className="border-b border-ink-dark/10 bg-light text-ink-dark py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader
            theme="light"
            eyebrow="Featured Projects"
            title="Founder-Led & Collaborative Innovation Projects."
            subtitle="Projects developed through academic exploration and national hackathons—kept clearly distinct from commercial PHILPZO products."
            accent="orange"
          />

          {/* Attribution Banner */}
          <Reveal delay={0.08}>
            <div className="mt-8 inline-flex items-center gap-3 border border-ink-dark/15 bg-white px-4 py-2.5 text-xs text-ink-dark">
              <Users className="h-4 w-4 shrink-0 text-brand-pink" />
              <span>
                <strong>Attribution:</strong> Founder-led and collaborative team projects. Source repositories are hosted openly on GitHub.
              </span>
            </div>
          </Reveal>

          {/* Status Filter */}
          <div
            className="mt-8 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Filter projects by stage"
          >
            {STATUS_FILTERS.map((status) => {
              const isActive = activeStatus === status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveStatus(status)}
                  aria-pressed={isActive}
                  className={`min-h-10 border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'border-brand-pink bg-brand-pink text-light'
                      : 'border-ink-dark/20 bg-white text-ink-dark hover:border-brand-pink hover:text-brand-pink'
                  }`}
                >
                  {status}
                </button>
              )
            })}
          </div>

          <div className="mt-12">
            {filteredProjects.length === 0 ? (
              <div className="border border-ink-dark/15 bg-white p-10 text-center sm:p-16">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-brand-pink/40 bg-brand-pink/10 text-brand-pink">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl text-ink-dark sm:text-3xl">
                  No {activeStatus} Entries Listed Yet
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-dark-muted">
                  Projects are tagged strictly by verified stage rather than presented as commercial launches prematurely.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveStatus('All')}
                  className="mt-6 inline-flex min-h-11 items-center bg-brand-pink px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-light hover:bg-brand-orange"
                >
                  View All Featured Projects
                </button>
              </div>
            ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.06} className={idx === 0 && filteredProjects.length === 3 ? 'lg:col-span-2' : ''}>
                  <article
                    className={`group flex h-full flex-col border border-ink-dark/12 bg-white transition-colors duration-300 hover:border-brand-pink/50 ${
                      idx === 0 && filteredProjects.length === 3
                        ? 'lg:grid lg:grid-cols-12'
                        : ''
                    }`}
                  >
                    <div
                      className={`bg-logo-black flex flex-col ${
                        idx === 0 && filteredProjects.length === 3
                          ? 'lg:col-span-7'
                          : ''
                      }`}
                    >
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-3 left-3 border border-brand-lime/50 bg-logo-black/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-lime">
                          {project.status}
                        </span>
                      </div>
                      <p className="border-b border-ink-dark/10 bg-light-surface px-4 py-2 font-mono text-[10px] text-ink-dark-muted">
                        {project.imageCaption}
                      </p>
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between p-7 ${
                        idx === 0 && filteredProjects.length === 3
                          ? 'lg:col-span-5 lg:p-9'
                          : ''
                      }`}
                    >
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-pink">
                            {project.category}
                          </p>
                          <h3 className="mt-2 font-serif text-2xl font-semibold text-ink-dark">
                            {project.name}
                          </h3>
                          <p className="mt-2 font-mono text-[11px] leading-snug text-brand-orange">
                            {project.context}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
                            {project.shortIntro}
                          </p>
                          <p className="mt-3 border-l-2 border-brand-pink/50 pl-3 text-xs text-ink-dark/75">
                            {project.attribution}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-ink-dark/10 pt-5">
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-ink-dark/12 bg-light px-2.5 py-1 font-mono text-[10px] text-ink-dark"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-2 bg-ink-dark px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-light transition-colors hover:bg-brand-pink"
                          >
                            <span>{project.ctaLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex min-h-10 items-center gap-1.5 border border-ink-dark/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-dark transition-colors hover:border-brand-pink hover:text-brand-pink"
                          >
                            <span>View Project</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            )}
          </div>

          <Reveal delay={0.12} className="mt-14 border border-ink-dark/12 bg-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-ink-dark-muted">
              Learn more about founder Sujan S.’s academic background, technical stack, and verified personal links on the{' '}
              <Link to="/founder" className="text-brand-pink underline underline-offset-4 hover:text-brand-orange">
                Founder profile
              </Link>.
            </p>
            <Link
              to="/contact"
              className="inline-flex min-h-10 shrink-0 items-center gap-2 bg-brand-pink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-light hover:bg-brand-orange"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-logo-black/85 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-ink/20 bg-surface text-ink"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-ink/20 bg-logo-black/90 text-ink hover:border-brand-pink hover:text-brand-pink"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-logo-black">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="border-b border-ink/10 bg-canvas px-6 py-2 font-mono text-[11px] text-ink-muted">
                {selectedProject.imageCaption}
              </p>

              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-brand-lime/40 bg-card px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-lime">
                    {selectedProject.status}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    {selectedProject.category}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-serif text-3xl font-medium text-ink"
                >
                  {selectedProject.name}
                </h3>

                <p className="mt-2 font-mono text-xs text-brand-orange">
                  {selectedProject.context}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink/90">
                  {selectedProject.details}
                </p>

                <p className="mt-4 border-l-2 border-brand-pink pl-3 text-xs sm:text-sm text-ink-muted">
                  {selectedProject.attribution}
                </p>

                <div className="mt-6 border-t border-ink/12 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    Technologies
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink/15 bg-card px-3 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 bg-brand-pink px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-light hover:bg-brand-orange"
                  >
                    <span>{selectedProject.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-11 items-center border border-ink/20 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ink hover:border-brand-pink"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
