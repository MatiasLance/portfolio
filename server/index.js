// Standalone contact endpoint for the portfolio project.
// Receives inquiry payloads from the public contact form, validates them,
// and emails the submission to the portfolio owner's Gmail.

import express from 'express'
import nodemailer from 'nodemailer'
import crypto from 'node:crypto'

const app = express()

// ---------------------------------------------------------------------------
// Configuration (via environment variables)
// ---------------------------------------------------------------------------

const CONTACT_API_TOKEN = process.env.CONTACT_API_TOKEN
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX ?? 5)
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60000)
const GMAIL_USER = process.env.GMAIL_USER
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD
const CONTACT_TO = process.env.CONTACT_TO || GMAIL_USER

// ---------------------------------------------------------------------------
// Rate limit: global fixed window, counts every request (including rejected ones)
// ---------------------------------------------------------------------------

let requestCount = 0
let resetAt = Date.now() + RATE_LIMIT_WINDOW_MS

function rateLimit(req, res, next) {
  const now = Date.now()
  if (now > resetAt) {
    requestCount = 0
    resetAt = now + RATE_LIMIT_WINDOW_MS
  }
  if (requestCount >= RATE_LIMIT_MAX) {
    res.setHeader('Retry-After', Math.ceil((resetAt - now) / 1000))
    return res.status(429).json({ error: 'Too many requests. Try again later.' })
  }
  requestCount += 1
  next()
}

// ---------------------------------------------------------------------------
// Auth: Bearer token comparison (timing-safe)
// ---------------------------------------------------------------------------

function timingSafeEqualStr(a, b) {
  const bufA = Buffer.from(String(a))
  const bufB = Buffer.from(String(b))
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

function requireApiKey(req, res, next) {
  if (!CONTACT_API_TOKEN) {
    return res.status(500).json({ error: 'CONTACT_API_TOKEN is not configured.' })
  }
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing Bearer token.' })
  }
  const token = header.slice('Bearer '.length)
  if (!timingSafeEqualStr(token, CONTACT_API_TOKEN)) {
    return res.status(401).json({ error: 'Invalid token.' })
  }
  next()
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SCOPES = ['web-app', 'ecommerce', 'devops', 'wordpress']
const ALLOWED_FIELDS = ['name', 'email', 'company', 'scope', 'message']

function validatePayload(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' }
  }

  const unknown = Object.keys(body).filter((k) => !ALLOWED_FIELDS.includes(k))
  if (unknown.length > 0) {
    return { error: `Unknown fields: ${unknown.join(', ')}` }
  }

  const errors = {}

  if (typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (typeof body.email !== 'string' || !EMAIL_REGEX.test(body.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (body.company !== undefined && typeof body.company !== 'string') {
    errors.company = 'Company must be a string.'
  }

  if (body.scope !== undefined && !SCOPES.includes(body.scope)) {
    errors.scope = 'Invalid scope.'
  }

  if (typeof body.message !== 'string' || body.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.'
  }

  if (Object.keys(errors).length > 0) return { errors }

  return {
    value: {
      name: body.name.trim(),
      email: body.email.trim(),
      company: typeof body.company === 'string' ? body.company.trim() : '',
      scope: body.scope || 'web-app',
      message: body.message.trim(),
    },
  }
}

// ---------------------------------------------------------------------------
// Email sending (Gmail SMTP via nodemailer)
// ---------------------------------------------------------------------------

const SCOPE_LABELS = {
  'web-app': 'Web App',
  'ecommerce': 'E-Commerce',
  'devops': 'DevOps / Audit',
  'wordpress': 'WordPress',
}

async function sendInquiryEmail({ name, email, company, scope, message }) {
  const scopeLabel = SCOPE_LABELS[scope] || scope
  const subject = `Project inquiry — ${scopeLabel} — ${name}`
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : '',
    `Scope: ${scopeLabel}`,
    '',
    message,
  ]
    .filter(Boolean)
    .join('\n')

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  })

  await transporter.sendMail({
    from: GMAIL_USER,
    to: CONTACT_TO || GMAIL_USER,
    subject,
    text,
  })
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

app.use(express.json({ limit: '1mb' }))

app.post('/api/contact', rateLimit, requireApiKey, async (req, res) => {
  const result = validatePayload(req.body)
  if (result.error) {
    return res.status(400).json({ error: result.error })
  }
  if (result.errors) {
    return res.status(400).json({ errors: result.errors })
  }

  const { name, email, company, scope, message } = result.value

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return res.status(500).json({ error: 'Gmail SMTP is not configured (GMAIL_USER / GMAIL_APP_PASSWORD missing).' })
  }

  try {
    await sendInquiryEmail({ name, email, company, scope, message })
    return res.status(200).json({ ok: true, message: 'Message sent.' })
  } catch (err) {
    console.error('Failed to send inquiry email:', err?.message || err)
    return res.status(502).json({ error: 'Failed to send email.' })
  }
})

// JSON parse / body errors
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  return res.status(err.status || 400).json({ error: err.message || 'Invalid request.' })
})

const PORT = Number(process.env.PORT || 3000)

app.listen(PORT, () => {
  console.log(`Contact endpoint listening on port ${PORT}`)
})
