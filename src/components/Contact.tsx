import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { GitHubIcon, HackerRankIcon, LeetCodeIcon } from './Icons'
import { SectionHeader } from './SectionHeader'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
  website: string // honeypot field
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'loading' }
  | { type: 'success'; message: string }
  | { type: 'unconfigured'; message: string }
  | { type: 'error'; message: string }

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' })
  const [copied, setCopied] = useState(false)

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject (at least 3 characters).'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters so I have context.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status.type !== 'idle' && status.type !== 'loading') {
      setStatus({ type: 'idle' })
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return

    setStatus({ type: 'loading' })

    try {
      const response = await fetch(PORTFOLIO_DATA.contact.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const contentType = response.headers.get('content-type') ?? ''
      const data = contentType.includes('application/json')
        ? ((await response.json()) as {
            ok?: boolean
            error?: string
            message?: string
            code?: string
          })
        : null

      if (response.ok && data?.ok !== false) {
        setStatus({
          type: 'success',
          message:
            data?.message || 'Thanks for reaching out — your message has been sent.',
        })
        setForm(INITIAL_FORM)
        return
      }

      if (
        response.status === 503 ||
        response.status === 404 ||
        data?.code === 'EMAIL_NOT_CONFIGURED' ||
        !contentType.includes('application/json')
      ) {
        setStatus({
          type: 'unconfigured',
          message:
            'The live email endpoint is not configured in this environment yet. Please configure RESEND_API_KEY on Vercel (see .env.example) or send me an email directly below.',
        })
        return
      }

      setStatus({
        type: 'error',
        message:
          data?.error ||
          'Something went wrong while sending your message. Please try again or email me directly.',
      })
    } catch {
      setStatus({
        type: 'unconfigured',
        message:
          'Unable to reach the email delivery endpoint right now. If running locally with Vite only, start with Vercel CLI or email me directly below.',
      })
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  }

  const mailtoHref = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    form.message
      ? `Hi Joel,\n\n${form.message}\n\n— ${form.name || ''}`
      : 'Hi Joel,\n\n',
  )}`

  return (
    <section id="contact" className="section-shell border-t border-white/[0.06]">
      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Direct Info & Profiles */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="10"
              eyebrow={PORTFOLIO_DATA.contact.eyebrow}
              title={PORTFOLIO_DATA.contact.title}
              italicWord="Build Something."
              description={PORTFOLIO_DATA.contact.description}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1, duration: 0.55 }}
              className="mt-9 space-y-4"
            >
              {/* Direct Email Card */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E0B15A]/30 bg-[#E0B15A]/12 text-[#E0B15A]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7687]">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                        className="block truncate text-sm font-medium text-[#F3F1EC] transition-colors hover:text-[#E0B15A]"
                      >
                        {PORTFOLIO_DATA.personal.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A8B0BE] transition-colors hover:border-[#E0B15A]/45 hover:text-[#E0B15A]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#34D399]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Location Card */}
              <div className="surface-card flex items-center gap-3.5 rounded-2xl p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#5BB8FF]/30 bg-[#5BB8FF]/10 text-[#5BB8FF]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7687]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#F3F1EC]">
                    {PORTFOLIO_DATA.personal.location}
                  </p>
                </div>
              </div>

              {/* Social Links — GitHub, LeetCode, HackerRank ONLY (No LinkedIn) */}
              <div className="pt-2">
                <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#6E7687]">
                  Connect Elsewhere
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <a
                    href={PORTFOLIO_DATA.personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card-interactive flex flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-center hover:border-white/30"
                  >
                    <GitHubIcon className="h-5 w-5 text-[#F3F1EC]" />
                    <span className="text-xs font-medium text-[#A8B0BE]">GitHub</span>
                  </a>
                  <a
                    href={PORTFOLIO_DATA.personal.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card-interactive flex flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-center hover:border-[#E0B15A]/45"
                  >
                    <LeetCodeIcon className="h-5 w-5 text-[#E0B15A]" />
                    <span className="text-xs font-medium text-[#A8B0BE]">LeetCode</span>
                  </a>
                  <a
                    href={PORTFOLIO_DATA.personal.socials.hackerrank}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card-interactive flex flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-center hover:border-[#34D399]/45"
                  >
                    <HackerRankIcon className="h-5 w-5 text-[#34D399]" />
                    <span className="text-xs font-medium text-[#A8B0BE]">
                      HackerRank
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-3xl p-6 sm:p-9"
            >
              {/* Honeypot spam trap — hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B0BE]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full rounded-xl border bg-[#06070A] px-4 py-3 text-sm text-[#F3F1EC] placeholder-[#6E7687] transition-colors focus:border-[#E0B15A] focus:outline-none ${
                      errors.name ? 'border-[#FB7185]/70' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-[#FB7185]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B0BE]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-xl border bg-[#06070A] px-4 py-3 text-sm text-[#F3F1EC] placeholder-[#6E7687] transition-colors focus:border-[#E0B15A] focus:outline-none ${
                      errors.email ? 'border-[#FB7185]/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-[#FB7185]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B0BE]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Project collaboration, opportunity or question"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full rounded-xl border bg-[#06070A] px-4 py-3 text-sm text-[#F3F1EC] placeholder-[#6E7687] transition-colors focus:border-[#E0B15A] focus:outline-none ${
                    errors.subject ? 'border-[#FB7185]/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-[#FB7185]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B0BE]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your idea, role or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full resize-y rounded-xl border bg-[#06070A] px-4 py-3 text-sm text-[#F3F1EC] placeholder-[#6E7687] transition-colors focus:border-[#E0B15A] focus:outline-none ${
                    errors.message ? 'border-[#FB7185]/70' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-[#FB7185]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banners — Honest Feedback */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#34D399]/35 bg-[#34D399]/10 p-4 text-sm text-[#34D399]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="alert"
                  className="mt-5 space-y-3 rounded-xl border border-[#E0B15A]/35 bg-[#E0B15A]/10 p-4 text-xs leading-relaxed text-[#F3F1EC]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B15A]" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B15A]/45 bg-[#06070A]/70 px-3.5 py-1.5 font-medium text-[#E0B15A] transition-colors hover:bg-[#E0B15A]/15"
                  >
                    Open in Email Client
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#FB7185]/35 bg-[#FB7185]/10 p-4 text-xs leading-relaxed text-[#FB7185]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-end gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E0B15A] px-6 py-3 text-sm font-semibold text-[#06070A] transition-all hover:bg-[#EDC271] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
