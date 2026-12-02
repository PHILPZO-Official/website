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

export function HomePage() {
  const prefersReduced = useReducedMotion()

  return (
    <>
      <SeoHead
        title="PHILPZO — THINK BEYOND. CREATE BEYOND."
        description="PHILPZO is an emerging technology and innovation brand exploring artificial intelligence, software engineering, intelligent automation, digital products, and creative technology."
        path="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-canvas bg-grid-dark">
        <div
          className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(242,27,105,0.12),transparent_68%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,100,29,0.09),transparent_68%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 border border-ink/15 bg-surface px-3.5 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-brand-lime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                {BRAND.location} · Emerging Technology Brand
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-serif text-4xl font-medium leading-[1.03] tracking-tight text-ink sm:text-6xl xl:text-[4.5rem]"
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
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/innovation"
                className="group inline-flex min-h-12 items-center gap-3 bg-brand-pink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-orange"
              >
                <span>Explore Innovations</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex min-h-12 items-center gap-2 border border-ink/25 bg-surface px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-brand-lime hover:text-brand-lime"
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
              {BRAND.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <span className="font-mono text-[11px] text-brand-orange">
                    {pillar.letter}
                  </span>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-ink">
                    {pillar.title}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Official Logo Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-ink/15 bg-logo-black p-4 sm:p-6">
              <div className="h-[2px] w-full brand-accent-bar mb-5" aria-hidden="true" />
              <div className="flex items-center justify-center py-4">
                <BrandLogo size="hero" />
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-[11px] font-mono uppercase tracking-[0.18em] text-ink-muted">
                <span>AI · Software · Digital Products</span>
                <span className="h-2 w-2 rounded-full bg-brand-lime" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INNOVATIONS & PRODUCTS — HIGHEST PRIORITY */}
      <section className="border-b border-ink/10 bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="01 · Innovations & Exploration"
              title="Areas PHILPZO Is Actively Exploring."
              subtitle="Our innovation categories reflect active research directions, prototypes in development, and future concepts—distinct from launched commercial products."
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

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INNOVATION_DIRECTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article
                  className={`flex h-full flex-col justify-between border border-ink/12 border-t-2 ${ACCENT_BORDER[item.accent]} bg-card p-6 sm:p-7 transition-colors duration-300 hover:border-ink/25`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-ink-muted">
                        {item.index}
                      </span>
                      <span
                        className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${ACCENT_BADGE[item.accent]}`}
                      >
                        {item.stage}
                      </span>
                    </div>

                    {/* Conceptual Studio Visual */}
                    <div className="mt-5 overflow-hidden border border-ink/12 bg-logo-black">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <p className="border-t border-ink/10 bg-surface px-3 py-1.5 font-mono text-[10px] text-ink-muted">
                        {item.imageCaption}
                      </p>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4">
                    {item.focusPoints.map((point) => (
                      <span
                        key={point}
                        className="border border-ink/12 bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY SOLUTIONS — WHAT WE DO (ALTERNATING LIGHT SECTION) */}
      <section className="border-b border-ink-dark/10 bg-light text-ink-dark bg-grid-light py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              theme="light"
              eyebrow="02 · Technology Solutions"
              title="What We Do Across AI, Software & Digital Craft."
              subtitle="Focused engineering and exploratory capabilities aimed at building clear, practical digital systems."
              accent="orange"
            />
            <Reveal delay={0.1}>
              <Link
                to="/what-we-do"
                className="inline-flex min-h-11 items-center gap-2 border border-ink-dark/25 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-dark transition-colors hover:border-brand-pink hover:text-brand-pink"
              >
                <span>View Solutions</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-orange" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_SOLUTIONS.map((sol, idx) => (
              <Reveal
                key={sol.id}
                delay={idx * 0.04}
                className="flex flex-col justify-between border border-ink-dark/12 bg-white p-6 transition-colors duration-300 hover:border-brand-pink/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-brand-pink">
                      {sol.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-dark-muted">
                      {sol.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink-dark leading-snug">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
                    {sol.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-ink-dark/10 pt-3 font-mono text-[11px] text-ink-dark/75">
                  {sol.focusNote}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="border-b border-ink/10 bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="03 · Featured Projects"
              title="Founder-Led & Collaborative Projects."
              subtitle="Hackathon and AI engineering initiatives contributed to by Sujan S.—clearly distinguished from official commercial PHILPZO products."
              accent="lime"
            />
            <Reveal delay={0.1}>
              <Link
                to="/innovation#projects"
                className="inline-flex min-h-11 items-center gap-2 border border-ink/20 bg-surface px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-brand-lime hover:text-brand-lime"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-pink" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="mt-8">
            <div className="inline-flex items-center gap-3 border border-ink/12 bg-surface px-4 py-2.5 text-xs text-ink-muted">
              <Users className="h-4 w-4 shrink-0 text-brand-orange" />
              <span>
                Collaborative and founder-led engineering projects—shared transparently with source repositories on GitHub.
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PUBLIC_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col border border-ink/12 bg-card transition-colors duration-300 hover:border-brand-pink/50">
                  <div className="relative aspect-[16/10] overflow-hidden bg-logo-black">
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

                  <div className="flex flex-1 flex-col justify-between p-6">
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
          <div className="lg:col-span-7">
            <SectionHeader
              theme="light"
              eyebrow="04 · About PHILPZO"
              title="Driven by Curiosity & Original Thinking."
              subtitle={BRAND.aboutSummary}
              accent="pink"
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-dark-muted lg:text-right">
              {BRAND.location}
            </p>
            <Link
              to="/about"
              className="group inline-flex min-h-12 items-center gap-3 bg-ink-dark px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-pink"
            >
              <span>Explore About PHILPZO</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. BRAND PHILOSOPHY & VISION */}
      <section className="border-b border-ink/10 bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader
            eyebrow="05 · Brand Philosophy & Vision"
            title={BRAND.philosophyHeadline}
            subtitle={BRAND.vision}
            accent="orange"
          />

          <div className="mt-14 grid grid-cols-1 gap-px bg-ink/12 border border-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND.pillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.06}
                className="bg-card p-7 sm:p-8 flex flex-col justify-between"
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
                <div className="mt-8 h-[2px] w-12 brand-accent-bar" aria-hidden="true" />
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
                <span>Full Founder Profile</span>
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

      {/* 8. CONTACT SECTION */}
      <section className="bg-surface text-ink py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center border border-brand-pink/40 bg-card text-brand-lime">
              <Compass className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-brand-orange">
              Connect With PHILPZO
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-ink sm:text-5xl">
              Every Great Innovation Begins With a Conversation.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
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
                className="inline-flex min-h-12 items-center gap-2.5 border border-ink/20 bg-card px-6 py-4 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-colors hover:border-brand-lime hover:text-brand-lime"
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
