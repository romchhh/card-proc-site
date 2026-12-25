import { NextResponse } from 'next/server'
import { isValidEmail, isValidTelegram, isValidWhatsapp } from '@/lib/contact-fields'
import {
  clientIp,
  honeypotTripped,
  isAllowedOrigin,
  isDuplicateLead,
  issueChallenge,
  looksLikeProbe,
  looksLikeSpam,
  limitChallenge,
  limitSubmit,
  verifyChallenge,
  type GuardFail,
} from '@/lib/contact-guard'
import { isTelegramConfigured, sendLeadToTelegram } from '@/lib/telegram'

const MAX_NAME = 120
const MAX_CONTACT = 80
const MAX_EMAIL = 120
const MAX_COMMENT = 2000
const MAX_SOURCE = 120
const MAX_BODY = 8_000

type ContactBody = {
  name?: string
  telegram?: string
  whatsapp?: string
  email?: string
  /** @deprecated legacy single contact field */
  phone?: string
  comment?: string
  source?: string
  website?: string
  fax?: string
  challenge?: unknown
}

function trimField(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, max)
}

function normalizeSource(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9/_-]/g, '').slice(0, MAX_SOURCE)
  return cleaned || 'unknown'
}

function fail(result: GuardFail) {
  const headers = result.retryAfter ? { 'Retry-After': String(result.retryAfter) } : undefined
  return NextResponse.json({ error: result.error }, { status: result.status, headers })
}

export async function GET(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const limited = limitChallenge(clientIp(request))
  if (!limited.ok) return fail(limited)

  return NextResponse.json(issueChallenge(), {
    headers: { 'Cache-Control': 'no-store' },
  })
}

export async function POST(request: Request) {
  if (!isTelegramConfigured()) {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 })
  }

  if (!isAllowedOrigin(request, { require: true })) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const contentType = request.headers.get('content-type') ?? ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 415 })
  }

  const ip = clientIp(request)
  const limited = limitSubmit(ip)
  if (!limited.ok) return fail(limited)

  let raw: string
  try {
    raw = await request.text()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (raw.length > MAX_BODY) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 413 })
  }

  let body: ContactBody
  try {
    body = JSON.parse(raw) as ContactBody
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (honeypotTripped(body.website) || honeypotTripped(body.fax)) {
    return NextResponse.json({ ok: true })
  }

  const challenge = verifyChallenge(body.challenge)
  if (!challenge.ok) return fail(challenge)

  const name = trimField(body.name, MAX_NAME)
  const telegram = trimField(body.telegram ?? body.phone, MAX_CONTACT)
  const whatsapp = trimField(body.whatsapp, MAX_CONTACT)
  const email = trimField(body.email, MAX_EMAIL)
  const comment = trimField(body.comment, MAX_COMMENT)
  const source = normalizeSource(trimField(body.source, MAX_SOURCE))

  if (!name || !isValidTelegram(telegram) || !isValidWhatsapp(whatsapp)) {
    return NextResponse.json(
      { error: 'Name, Telegram and WhatsApp are required' },
      { status: 400 },
    )
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  }

  if (looksLikeSpam(name, comment) || looksLikeProbe({ name, telegram, whatsapp, email, comment })) {
    return NextResponse.json({ ok: true })
  }

  if (isDuplicateLead(ip, telegram, whatsapp)) {
    return NextResponse.json({ ok: true })
  }

  const sent = await sendLeadToTelegram({
    name,
    telegram,
    whatsapp,
    email: email || undefined,
    comment,
    source,
  })

  if (!sent) {
    return NextResponse.json({ error: 'Failed to send' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
