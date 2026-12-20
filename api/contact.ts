/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Delivers contact form messages to joelglackson004@gmail.com using Resend.
 * Configure environment variables in Vercel Project Settings (or `.env.local` with `vercel dev`):
 *   - RESEND_API_KEY
 *   - RESEND_FROM_EMAIL (optional, defaults to Resend onboarding sender for testing)
 *   - CONTACT_RECEIVER_EMAIL (optional, defaults to joelglackson004@gmail.com)
 */

interface MinimalRequest {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
}

interface MinimalResponse {
  status: (code: number) => MinimalResponse
  setHeader: (name: string, value: string) => void
  json: (payload: Record<string, unknown>) => void
}

interface ContactPayload {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  website?: unknown // honeypot spam field
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const ipBuckets = new Map<string, number[]>()

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function getHeader(req: MinimalRequest, name: string): string {
  const value = req.headers[name.toLowerCase()]
  if (Array.isArray(value)) return value[0] ?? ''
  return value ?? ''
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (ipBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  )
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps)
    return true
  }
  timestamps.push(now)
  ipBuckets.set(ip, timestamps)
  return false
}

function parseBody(body: unknown): ContactPayload {
  if (!body) return {}
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as ContactPayload
    } catch {
      return {}
    }
  }
  if (typeof body === 'object') {
    return body as ContactPayload
  }
  return {}
}

export default async function handler(req: MinimalRequest, res: MinimalResponse) {
  res.setHeader('Content-Type', 'application/json')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({
      error: 'Method not allowed. Please send a POST request.',
      code: 'METHOD_NOT_ALLOWED',
    })
  }

  // Optional origin check when ALLOWED_ORIGINS is configured
  const allowedOriginsEnv = process.env.ALLOWED_ORIGINS?.trim()
  const origin = getHeader(req, 'origin')
  if (allowedOriginsEnv && origin) {
    const allowed = allowedOriginsEnv
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
    if (allowed.length > 0 && !allowed.includes(origin)) {
      return res.status(403).json({
        error: 'Request origin is not permitted.',
        code: 'FORBIDDEN_ORIGIN',
      })
    }
  }

  // Basic per-IP rate limiting
  const forwarded = getHeader(req, 'x-forwarded-for')
  const clientIp = (forwarded.split(',')[0] ?? '').trim() || 'unknown'
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many messages sent recently. Please try again in a few minutes.',
      code: 'RATE_LIMITED',
    })
  }

  const payload = parseBody(req.body)

  // Honeypot check — silently accept bot submissions without sending email
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return res.status(200).json({
      ok: true,
      message: 'Message received.',
    })
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''

  // Server-side validation
  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({
      error: 'Please enter your name (2–100 characters).',
      code: 'INVALID_NAME',
    })
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return res.status(400).json({
      error: 'Please provide a valid email address.',
      code: 'INVALID_EMAIL',
    })
  }

  if (subject.length < 3 || subject.length > 160) {
    return res.status(400).json({
      error: 'Please include a subject (3–160 characters).',
      code: 'INVALID_SUBJECT',
    })
  }

  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({
      error: 'Please enter a message between 10 and 4,000 characters.',
      code: 'INVALID_MESSAGE',
    })
  }

  // Ensure Resend API key is genuinely configured
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey || apiKey === 're_your_api_key_here') {
    return res.status(503).json({
      error:
        'Email delivery is not configured yet. Set RESEND_API_KEY in your environment variables, or reach out directly via email.',
      code: 'EMAIL_NOT_CONFIGURED',
    })
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'Joel Glackson Portfolio <onboarding@resend.dev>'
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || 'joelglackson004@gmail.com'

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [receiverEmail],
        reply_to: email,
        subject: `[Portfolio Contact] ${subject}`,
        text: [
          `New message from joelglackson.me`,
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          '',
          'Message:',
          message,
        ].join('\n'),
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
            <h2 style="margin: 0 0 16px; font-size: 18px; color: #06070a;">New Portfolio Inquiry</h2>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Email:</strong> ${safeEmail}</p>
            <p style="margin: 6px 0 18px; font-size: 14px;"><strong>Subject:</strong> ${safeSubject}</p>
            <div style="background: #f9fafb; padding: 16px; border-radius: 8px; font-size: 14px; line-height: 1.6; color: #1f2937;">
              ${safeMessage}
            </div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #6b7280;">Sent via joelglackson.me contact form</p>
          </div>
        `,
      }),
    })

    if (!resendResponse.ok) {
      const details = await resendResponse.text().catch(() => '')
      console.error('Resend API error:', resendResponse.status, details)
      return res.status(502).json({
        error:
          'The email service rejected the request. Please verify your Resend domain/sender configuration or email me directly.',
        code: 'RESEND_ERROR',
      })
    }

    return res.status(200).json({
      ok: true,
      message: 'Your message has been delivered successfully.',
    })
  } catch (err) {
    console.error('Contact handler error:', err)
    return res.status(500).json({
      error: 'An unexpected error occurred while sending your message. Please try again later.',
      code: 'SERVER_ERROR',
    })
  }
}
