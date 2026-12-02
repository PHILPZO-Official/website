import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  ExternalLink,
  Mail,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../components/BrandMark'
import { FounderPortraitFrame } from '../components/FounderPortraitFrame'
import { Reveal } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'
import { BRAND } from '../config/brand'
import { PUBLIC_PROJECTS } from '../data/projects'
import { INNOVATION_DIRECTIONS, TECHNOLOGY_SOLUTIONS } from '../data/services'

const ACCENT_BORDER = {
  pink: 'border-t-brand-pink',
  orange: 'border-t-brand-orange',
  lime: 'border-t-brand-lime',
} as const

const ACCENT_BADGE = {
  pink: 'border-brand-pink/40 text-brand-pink',
  orange: 'border-brand-orange/40 text-brand-orange',
  lime: 'border-brand-lime/40 text-brand-lime',
} as const

const HERO_DISCIPLINES = [
  { code: '01', label: 'AI & ML' },
  { code: '02', label: 'Software Systems' },
  { code: '03', label: 'Automation' },
  { code: '04', label: 'Digital Craft' },
]

export function HomePage() {
  const prefersReduced = useReducedMotion()
  const [leadInnovation, secondInnovation, ...gridInnovations] = INNOVATION_DIRECTIONS
  const [flagshipProject, ...secondaryProjects] = PUBLIC_PROJECTS

  return (
    <>
      <SeoHead
        title="PHILPZO — THINK BEYOND. CREATE BEYOND."
        description="PHILPZO is an emerging technology and innovation brand exploring artificial intelligence, software engineering, intelligent automation, digital products, and creative technology."
        path="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-canvas bg-grid-dark">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 border border-ink/15 bg-surface px-3.5 py-2"
            >
              <span className="h-2 w-2 bg-brand-lime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                {BRAND.location} · Emerging Technology Brand
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-serif text-[2.35rem] font-medium leading-[1.03] tracking-tight text-ink sm:text-6xl xl:text-[4.65rem]"
            >
              Think Beyond.
              <br />
              <span className="text-brand-pink">Build What&apos;s Next.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {BRAND.heroSupportingText}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex w-full flex-wrap items-center gap-4 sm:w-auto"
            >
              <Link
                to="/innovation"
                className="group inline-flex min-h-12 flex-1 justify-center items-center gap-3 bg-brand-pink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-orange sm:flex-initial"
              >
                <span>Explore Innovations</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex min-h-12 flex-1 justify-center items-center gap-2 border border-ink/25 bg-surface px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-brand-lime hover:text-brand-lime sm:flex-initial"
              >
                <span>Discover PHILPZO</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="mt-12 grid w-full max-w-xl grid-cols-2 gap-6 border-t border-ink/12 pt-6 sm:grid-cols-4"
            >
              {HERO_DISCIPLINES.map((item) => (
                <div key={item.code}>
                  <span className="font-mono text-[11px] text-brand-orange">
                    {item.code}
                  </span>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-ink">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Official Logo Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-ink/15 bg-logo-black p-5 sm:p-8">
              <div className="flex items-center justify-between border-b border-ink/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                <span>Brand Identity</span>
                <span className="text-brand-lime">EST. 2026</span>
              </div>
              <div className="flex items-center justify-center py-6 sm:py-8">
                <BrandLogo size="hero" />
              </div>
              <div className="h-[2px] w-full brand-accent-bar" aria-hidden="true" />
              <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                <span>AI · Software · Digital Craft</span>
                <span className="text-brand-pink">India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INNOVATIONS & PRODUCTS — ASYMMETRIC BENTO PRIORITY */}
      <section className="border-b border-ink/10 bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="01 · Innovations & Exploration"
              title="Areas PHILPZO Is Actively Exploring."
              subtitle="Our innovation categories represent exploration areas, concepts, and prototypes in development—kept distinct from launched commercial products."
              accent="pink"
            />
            <Reveal delay={0.1}>
              <Link
                to="/innovation"
                className="inline-flex min-h-11 items-center gap-2 border border-ink/20 bg-card px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-brand-pink hover:text-brand-pink"
              >
                <span>All Innovations</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-lime" />
              </Link>
            </Reveal>
          </div>

          {/* Row 1: Asymmetric 7 / 5 Spotlight */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {leadInnovation && (
              <Reveal className="lg:col-span-7">
                <article
                  className={`grid h-full grid-cols-1 overflow-hidden border border-ink/12 border-t-2 ${ACCENT_BORDER[leadInnovation.accent]} bg-card sm:grid-cols-12`}
                >
                  <div className="relative bg-logo-black sm:col-span-6">
                    <img
                      src={leadInnovation.image}
                      alt={leadInnovation.imageAlt}
                      loading="lazy"
                      className="h-full w-full aspect-[16/10] sm:aspect-auto object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-ink-muted">
                          {leadInnovation.index}
                        </span>
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${ACCENT_BADGE[leadInnovation.accent]}`}
                        >
                          {leadInnovation.stage}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-medium text-ink">
                        {leadInnovation.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {leadInnovation.description}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4">
                      {leadInnovation.focusPoints.map((pt) => (
                        <span
                          key={pt}
                          className="border border-ink/12 bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                        >
                          {pt}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {secondInnovation && (
              <Reveal delay={0.06} className="lg:col-span-5">
                <article
                  className={`flex h-full flex-col justify-between border border-ink/12 border-t-2 ${ACCENT_BORDER[secondInnovation.accent]} bg-card`}
                >
                  <div className="overflow-hidden bg-logo-black">
                    <img
                      src={secondInnovation.image}
                      alt={secondInnovation.imageAlt}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-ink-muted">
                          {secondInnovation.index}
                        </span>
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${ACCENT_BADGE[secondInnovation.accent]}`}
                        >
                          {secondInnovation.stage}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                        {secondInnovation.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {secondInnovation.description}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4">
                      {secondInnovation.focusPoints.map((pt) => (
                        <span
                          key={pt}
                          className="border border-ink/12 bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                        >
                          {pt}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            )}
          </div>

          {/* Row 2: Four Architectural Exploration Columns */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gridInnovations.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article
                  className={`group flex h-full flex-col justify-between border border-ink/12 border-t-2 ${ACCENT_BORDER[item.accent]} bg-card transition-colors duration-300 hover:border-ink/25`}
                >
                  <div>
                    <div className="overflow-hidden bg-logo-black">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-ink-muted">
                          {item.index}
                        </span>
                        <span
                          className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${ACCENT_BADGE[item.accent]}`}
                        >
                          {item.stage}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-xl font-medium text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 flex flex-wrap gap-1.5 border-t border-ink/10">
                    {item.focusPoints.map((pt) => (
                      <span
                        key={pt}
                        className="border border-ink/12 bg-surface px-2 py-0.5 font-mono text-[10px] text-ink/80"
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

      {/* 3. TECHNOLOGY SOLUTIONS — STICKY EDITORIAL INDEX (ALTERNATING LIGHT SECTION) */}
      <section className="border-b border-ink-dark/10 bg-light text-ink-dark bg-grid-light py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              theme="light"
              eyebrow="02 · Technology Solutions"
              title="Eight Focused Areas of Technical Exploration."
              subtitle="Grounded software engineering, AI exploration, and digital craft—built around clarity rather than inflated claims."
              accent="orange"
            />
            <Reveal delay={0.1} className="mt-8">
              <Link
                to="/what-we-do"
                className="inline-flex min-h-11 items-center gap-2 bg-ink-dark px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-light transition-colors hover:bg-brand-pink"
              >
                <span>Explore Solutions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7 divide-y divide-ink-dark/12 border-y border-ink-dark/12">
            {TECHNOLOGY_SOLUTIONS.map((sol, idx) => (
              <Reveal key={sol.id} delay={idx * 0.03}>
                <div className="group grid grid-cols-1 gap-3 py-6 transition-colors duration-200 hover:bg-white/75 sm:grid-cols-12 sm:px-4">
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-xs font-medium text-brand-pink group-hover:text-brand-orange">
                      {sol.index}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink-dark">
                      {sol.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm leading-relaxed text-ink-dark-muted">
                      {sol.description}
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dark/65">
                      {sol.tag} · {sol.focusNote}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS — FLAGSHIP SPLIT + TWO-UP SHOWCASE */}
      <section className="border-b border-ink/10 bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="03 · Featured Projects"
              title="Founder-Led & Collaborative Projects."
              subtitle="Authentic hackathon and AI engineering initiatives contributed to by Sujan S.—clearly distinguished from official commercial PHILPZO products."
              accent="lime"
            />
            <Reveal delay={0.1}>
              <Link
                to="/innovation#projects"
                className="inline-flex min-h-11 items-center gap-2 border border-ink/20 bg-surface px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-brand-lime hover:text-brand-lime"
              >
                <span>All Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-pink" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="mt-8">
            <div className="inline-flex items-center gap-3 border border-ink/12 bg-surface px-4 py-2.5 text-xs text-ink-muted">
              <Users className="h-4 w-4 shrink-0 text-brand-orange" />
              <span>
                Collaborative and founder-led initiatives—open-source repositories linked directly on GitHub.
              </span>
            </div>
          </Reveal>

          {/* Flagship Full-Width Split Project (SEVASAKSHI) */}
          {flagshipProject && (
            <Reveal delay={0.08} className="mt-10">
              <article className="group grid grid-cols-1 overflow-hidden border border-ink/12 bg-card lg:grid-cols-12">
                <div className="lg:col-span-7 bg-logo-black flex flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={flagshipProject.image}
                      alt={flagshipProject.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3 left-3 border border-brand-lime/50 bg-logo-black/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-lime">
                      {flagshipProject.status}
                    </span>
                  </div>
                  <p className="border-t border-ink/10 bg-surface px-5 py-2.5 font-mono text-[10px] text-ink-muted">
                    {flagshipProject.imageCaption}
                  </p>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-orange">
                      {flagshipProject.projectType}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {flagshipProject.name}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] text-brand-lime/90">
                      {flagshipProject.context}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                      {flagshipProject.shortIntro}
                    </p>
                    <p className="mt-4 border-l-2 border-brand-pink/60 pl-3 text-xs text-ink/75">
                      {flagshipProject.attribution}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {flagshipProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-ink/12 bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={flagshipProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 bg-brand-pink px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-light transition-colors hover:bg-brand-orange"
                      >
                        <span>{flagshipProject.ctaLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <Link
                        to="/innovation#projects"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
                      >
                        <span>Project Details</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Secondary Two-Column Showcase (AGRINEON AI & DayFlow HRMS) */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col border border-ink/12 bg-card transition-colors duration-300 hover:border-brand-pink/50">
                  <div className="relative aspect-[16/9] overflow-hidden bg-logo-black">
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
                  <p className="border-b border-ink/10 bg-surface px-4 py-2 font-mono text-[10px] text-ink-muted">
                    {project.imageCaption}
                  </p>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-orange">
                        {project.projectType}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {project.shortIntro}
                      </p>
                      <p className="mt-3 border-l-2 border-brand-pink/60 pl-3 text-xs text-ink/75">
                        {project.attribution}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-ink/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-ink/12 bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-pink hover:text-brand-orange"
                        >
                          <span>{project.ctaLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <Link
                          to="/innovation#projects"
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRIEF ABOUT PHILPZO (LIGHT CONTRAST) */}
      <section className="border-b border-ink-dark/10 bg-light-surface text-ink-dark py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-8">
            <SectionHeader
              theme="light"
              eyebrow="04 · About PHILPZO"
              title="Driven by Curiosity & Original Thinking."
              subtitle={BRAND.aboutSummary}
              accent="pink"
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-dark-muted lg:text-right">
              {BRAND.location}
            </p>
            <Link
              to="/about"
              className="group inline-flex min-h-12 items-center gap-3 bg-ink-dark px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-pink"
            >
              <span>Discover PHILPZO</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. BRAND PHILOSOPHY — EDITORIAL MANIFESTO STRIP */}
      <section className="border-b border-ink/10 bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="05 · Brand Philosophy"
                title={BRAND.philosophyHeadline}
                accent="orange"
              />
            </div>
            <Reveal delay={0.08} className="lg:col-span-5">
              <p className="border-l-2 border-brand-lime pl-5 text-sm sm:text-base leading-relaxed text-ink-muted">
                {BRAND.vision}
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 divide-y divide-ink/12 border-y border-ink/12 sm:grid-cols-2 sm:divide-y-0 sm:gap-px sm:bg-ink/12 lg:grid-cols-4">
            {BRAND.pillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.06}
                className="bg-surface p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-lime">
                    0{idx + 1} · {pillar.letter}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-8 h-[2px] w-10 brand-accent-bar" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOUNDER INTRODUCTION */}
      <section className="border-b border-ink/10 bg-canvas py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <FounderPortraitFrame className="max-w-md mx-auto lg:mx-0" />
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="06 · The Founder"
              title={BRAND.founder.name}
              subtitle={`${BRAND.founder.education.degree} · ${BRAND.founder.education.institution}, ${BRAND.founder.education.location}.`}
              accent="lime"
            />

            <Reveal delay={0.12} className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-ink-muted">
              {BRAND.founder.introduction.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/founder"
                className="inline-flex min-h-11 items-center gap-2 bg-brand-pink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-light transition-colors hover:bg-brand-orange"
              >
                <span>Founder Profile</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={BRAND.founder.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 border border-ink/20 bg-surface px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink hover:border-brand-pink hover:text-brand-pink"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND.founder.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 border border-ink/20 bg-surface px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink hover:border-brand-orange hover:text-brand-orange"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND.founder.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 border border-ink/20 bg-surface px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink hover:border-brand-lime hover:text-brand-lime"
              >
                <span>Portfolio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA (LIGHT EDITORIAL CONTRAST BEFORE DARK FOOTER) */}
      <section className="bg-light text-ink-dark py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center border border-brand-pink/35 bg-white text-brand-pink">
              <Compass className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-brand-orange">
              Connect With PHILPZO
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink-dark sm:text-5xl">
              Every Great Innovation Begins With a Conversation.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-dark-muted sm:text-lg">
              Have an idea, an opportunity, or a project in mind? Connect with PHILPZO and let&apos;s explore what we can create together.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex min-h-12 items-center gap-3 bg-brand-pink px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-orange"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex min-h-12 items-center gap-2.5 border border-ink-dark/25 bg-white px-6 py-4 text-xs font-medium uppercase tracking-[0.15em] text-ink-dark transition-colors hover:border-brand-pink hover:text-brand-pink"
              >
                <Mail className="h-4 w-4 text-brand-pink" />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
