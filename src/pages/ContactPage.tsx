import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Reveal } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'
import { BRAND } from '../config/brand'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto-ready' | 'error'

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const hasBackendEndpoint = Boolean(BRAND.contactEndpoint.trim())

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {}
    if (data.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (data.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject for your inquiry.'
    }
    if (data.message.trim().length < 15) {
      next.message = 'Please share a bit more detail (at least 15 characters).'
    }
    return next
  }

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(`[PHILPZO Inquiry] ${data.subject.trim()}`)
    const body = encodeURIComponent(
      `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`,
    )
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('error')
      setStatusMessage('Please review the highlighted fields before submitting.')
      return
    }

    if (!hasBackendEndpoint) {
      setSubmitState('mailto-ready')
      setStatusMessage(
        `No web-form backend endpoint is configured yet, so this form has not been submitted to a server. Your validated inquiry is ready in your email application addressed to ${BRAND.email}.`,
      )
      window.location.href = buildMailtoHref(values)
      return
    }

    setSubmitState('submitting')
    setStatusMessage('')

    try {
      const response = await fetch(BRAND.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          brand: BRAND.name,
        }),
      })

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}`)
      }

      setSubmitState('sent')
      setStatusMessage(
        'Your message has been delivered. Thank you for reaching out to PHILPZO.',
      )
      setValues(INITIAL_VALUES)
    } catch {
      setSubmitState('error')
      setStatusMessage(
        `We could not reach the submission service right now. You can email ${BRAND.email} directly.`,
      )
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard fallback ignored silently
    }
  }

  return (
    <>
      <SeoHead
        title="Contact"
        description="Connect with PHILPZO (philpzo.official@gmail.com) in Coimbatore, Tamil Nadu, India to explore artificial intelligence, software engineering, or digital innovation."
        path="/contact"
      />

      {/* Hero */}
      <section className="border-b border-ink/10 bg-canvas bg-grid-dark py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader
            as="h1"
            eyebrow="Contact PHILPZO"
            title="Every Great Innovation Begins With a Conversation."
            subtitle="Have an idea, an opportunity, or a project in mind? We would love to hear from you. Connect with PHILPZO and let’s explore what we can create together."
            accent="pink"
          />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex min-h-11 items-center gap-2.5 bg-brand-pink px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-orange"
            >
              <Mail className="h-4 w-4" />
              <span>Contact PHILPZO</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Grid (Alternating Light Surface for high readability) */}
      <section className="bg-light text-ink-dark py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Left Column: Direct Details */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="border border-ink-dark/12 bg-white p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-pink">
                Direct Channels
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink-dark">
                Reach PHILPZO Directly
              </h2>

              <div className="mt-7 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dark-muted">
                    Official Email
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink-dark hover:text-brand-pink"
                    >
                      <Mail className="h-4 w-4 text-brand-pink" />
                      <span>{BRAND.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 border border-ink-dark/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dark hover:border-brand-pink hover:text-brand-pink"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-brand-pink" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dark-muted">
                    Location
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base text-ink-dark">
                    <MapPin className="h-4 w-4 text-brand-orange" />
                    <span>{BRAND.location}</span>
                  </p>
                </div>

                <div className="border-t border-ink-dark/10 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dark-muted">
                    Founder Profiles
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={BRAND.founder.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 border border-ink-dark/20 bg-light px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-ink-dark hover:border-brand-pink hover:text-brand-pink"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={BRAND.founder.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 border border-ink-dark/20 bg-light px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-ink-dark hover:border-brand-orange hover:text-brand-orange"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={BRAND.founder.links.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 border border-ink-dark/20 bg-light px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-ink-dark hover:border-brand-pink hover:text-brand-pink"
                    >
                      <span>Portfolio</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-ink-dark/12 bg-white p-7 sm:p-10"
            >
              <div className="mb-8 border-b border-ink-dark/10 pb-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-pink">
                  Start a Conversation
                </p>
                <p className="mt-1.5 text-sm text-ink-dark-muted">
                  {hasBackendEndpoint
                    ? 'Complete the fields below to send your message directly.'
                    : `Complete and validate your inquiry below to open your email application addressed to ${BRAND.email}.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-dark"
                  >
                    Name <span className="text-brand-pink">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }))
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }))
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full border border-ink-dark/20 bg-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 focus:border-brand-pink focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-brand-pink" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-dark"
                  >
                    Email <span className="text-brand-pink">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }))
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }))
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full border border-ink-dark/20 bg-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 focus:border-brand-pink focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-brand-pink" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-dark"
                >
                  Subject <span className="text-brand-pink">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, subject: e.target.value }))
                    if (errors.subject) setErrors((err) => ({ ...err, subject: undefined }))
                  }}
                  placeholder="AI Project / Software Collaboration / General Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-2 w-full border border-ink-dark/20 bg-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 focus:border-brand-pink focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-brand-pink" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-dark"
                >
                  Message <span className="text-brand-pink">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }))
                    if (errors.message) setErrors((err) => ({ ...err, message: undefined }))
                  }}
                  placeholder="Tell us about your idea, goals, or how you would like to collaborate..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-y border border-ink-dark/20 bg-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 focus:border-brand-pink focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-brand-pink" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 flex items-start gap-3 border p-4 text-sm ${
                    submitState === 'sent' || submitState === 'mailto-ready'
                      ? 'border-brand-orange/60 bg-light text-ink-dark'
                      : 'border-brand-pink/50 bg-brand-pink/5 text-brand-pink'
                  }`}
                >
                  {submitState === 'sent' || submitState === 'mailto-ready' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" />
                  )}
                  <div>
                    <p>{statusMessage}</p>
                    {submitState === 'mailto-ready' && (
                      <a
                        href={buildMailtoHref(values)}
                        className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-brand-pink underline underline-offset-4"
                      >
                        <span>Open Email Application</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-12 items-center gap-3 bg-brand-pink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-light transition-colors hover:bg-brand-orange disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {submitState === 'submitting'
                      ? 'Sending...'
                      : 'Start a Conversation'}
                  </span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
