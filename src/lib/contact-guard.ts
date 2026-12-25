import { createHmac, randomBytes, timingSafeEqual } from 'crypto'

const TOKEN_TTL_MS = 2 * 60 * 60 * 1000
const TOKEN_MIN_AGE_MS = 2_000
const BURST_MS = 60_000
const WINDOW_MS = 15 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000
const MAX_PER_WINDOW = 3
const MAX_PER_DAY = 6
const MAX_CHALLENGE_PER_WINDOW = 20
const DUPLICATE_MS = 10 * 60 * 1000

type HitStore = Map<string, number[]>

const postHits: HitStore = new Map()
const challengeHits: HitStore = new Map()
const usedTokens = new Map<string, number>()
const recentLeads = new Map<string, number>()

export type ContactChallenge = {
  ts: number
  nonce: string
  sig: string
}

function secret(): string {
  return (
    process.env.CONTACT_FORM_SECRET ||
    process.env.TELEGRAM_BOT_TOKEN ||
    'dev-only-contact-secret'
  )
}

function sign(ts: number, nonce: string): string {
  return createHmac('sha256', secret()).update(`${ts}.${nonce}`).digest('hex')
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

function pruneHits(store: HitStore, now: number, horizon: number) {
  if (store.size < 500) return
  for (const [key, stamps] of store) {
    const next = stamps.filter((t) => now - t < horizon)
    if (next.length) store.set(key, next)
    else store.delete(key)
  }
}

function pruneMap(store: Map<string, number>, now: number) {
  if (store.size < 500) return
  for (const [key, until] of store) {
    if (until <= now) store.delete(key)
  }
}

function takeHits(store: HitStore, key: string, now: number, horizon: number): number[] {
  const next = (store.get(key) ?? []).filter((t) => now - t < horizon)
  store.set(key, next)
  return next
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first.slice(0, 64)
  }
  const real = request.headers.get('x-real-ip')?.trim()
  if (real) return real.slice(0, 64)
  return 'unknown'
}

function allowedHosts(): Set<string> {
  const hosts = new Set(['wayofprocessing.com', 'www.wayofprocessing.com', 'localhost', '127.0.0.1'])
  const site = process.env.NEXT_PUBLIC_SITE_URL
  if (site) {
    try {
      hosts.add(new URL(site).hostname)
    } catch {
      // ignore invalid env
    }
  }
  return hosts
}

function hostFromUrl(value: string | null): string | null {
  if (!value) return null
  try {
    return new URL(value).hostname
  } catch {
    return null
  }
}

/**
 * POST always includes Origin in modern browsers.
 * GET challenge often has only Referer; some privacy tools strip both.
 */
export function isAllowedOrigin(request: Request, opts?: { require?: boolean }): boolean {
  const hosts = allowedHosts()
  const originHost = hostFromUrl(request.headers.get('origin'))
  if (originHost) return hosts.has(originHost)

  const refererHost = hostFromUrl(request.headers.get('referer'))
  if (refererHost) return hosts.has(refererHost)

  return !opts?.require
}

export function issueChallenge(): ContactChallenge {
  const ts = Date.now()
  const nonce = randomBytes(16).toString('hex')
  return { ts, nonce, sig: sign(ts, nonce) }
}

export type GuardFail = {
  ok: false
  status: number
  error: string
  retryAfter?: number
  silentOk?: boolean
}

export type GuardOk = { ok: true }

function rateLimit(
  store: HitStore,
  key: string,
  now: number,
  opts: { burstMs?: number; windowMax: number; dayMax?: number },
): GuardFail | GuardOk {
  pruneHits(store, now, DAY_MS)
  const stamps = takeHits(store, key, now, DAY_MS)
  const last = stamps[stamps.length - 1]
  if (opts.burstMs && last && now - last < opts.burstMs) {
    return {
      ok: false,
      status: 429,
      error: 'Too many requests',
      retryAfter: Math.ceil((opts.burstMs - (now - last)) / 1000),
    }
  }
  const inWindow = stamps.filter((t) => now - t < WINDOW_MS).length
  if (inWindow >= opts.windowMax) {
    return { ok: false, status: 429, error: 'Too many requests', retryAfter: 60 }
  }
  if (opts.dayMax && stamps.length >= opts.dayMax) {
    return { ok: false, status: 429, error: 'Too many requests', retryAfter: 3600 }
  }
  stamps.push(now)
  store.set(key, stamps)
  return { ok: true }
}

export function limitChallenge(ip: string): GuardFail | GuardOk {
  return rateLimit(challengeHits, ip, Date.now(), { windowMax: MAX_CHALLENGE_PER_WINDOW })
}

export function limitSubmit(ip: string): GuardFail | GuardOk {
  return rateLimit(postHits, ip, Date.now(), {
    burstMs: BURST_MS,
    windowMax: MAX_PER_WINDOW,
    dayMax: MAX_PER_DAY,
  })
}

export function verifyChallenge(challenge: unknown): GuardFail | GuardOk {
  if (!challenge || typeof challenge !== 'object') {
    return { ok: false, status: 400, error: 'Invalid request' }
  }

  const raw = challenge as Partial<ContactChallenge>
  const ts = typeof raw.ts === 'number' ? raw.ts : Number(raw.ts)
  const nonce = typeof raw.nonce === 'string' ? raw.nonce : ''
  const sig = typeof raw.sig === 'string' ? raw.sig : ''

  if (!Number.isFinite(ts) || !/^[a-f0-9]{32}$/.test(nonce) || !/^[a-f0-9]{64}$/.test(sig)) {
    return { ok: false, status: 400, error: 'Invalid request' }
  }

  const now = Date.now()
  const age = now - ts
  if (age < TOKEN_MIN_AGE_MS || age > TOKEN_TTL_MS) {
    return { ok: false, status: 400, error: 'Invalid request' }
  }

  if (!safeEqual(sig, sign(ts, nonce))) {
    return { ok: false, status: 400, error: 'Invalid request' }
  }

  pruneMap(usedTokens, now)
  if (usedTokens.has(nonce)) {
    return { ok: false, status: 400, error: 'Invalid request' }
  }
  usedTokens.set(nonce, ts + TOKEN_TTL_MS)
  return { ok: true }
}

/** Bots fill hidden fields; reply as success so they do not adapt. */
export function honeypotTripped(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function looksLikeSpam(name: string, comment: string): boolean {
  const blob = `${name} ${comment}`
  const urls = blob.match(/https?:\/\/|www\./gi) ?? []
  if (urls.length >= 3) return true
  if (/(viagra|casino|crypto\s*giveaway|seo\s*backlink)/i.test(blob)) return true
  return false
}

/**
 * Automated scanners fill the real form in a browser, so honeypot/token pass.
 * Drop obvious validation probes before they reach Telegram.
 */
export function looksLikeProbe(input: {
  name: string
  telegram: string
  whatsapp: string
  email: string
  comment: string
}): boolean {
  const blob = `${input.name} ${input.telegram} ${input.email} ${input.comment}`.toLowerCase()
  const digits = input.whatsapp.replace(/\D/g, '')
  const placeholderPhone = /0{6,}$/.test(digits) || /^3800+$/.test(digits)

  if (/(test-security|security[_-]?test|security validation|benign (test|baseline)|authorized (security|validation)|please ignore)/i.test(blob)) {
    return true
  }
  if (/\bsec-test\b|\btest-i\d+/i.test(blob)) return true
  if (/@(example\.com|example\.org|mailinator\.com)\b/i.test(input.email) && placeholderPhone) {
    return true
  }
  if (placeholderPhone && /security|probe|scanner|pentest/i.test(blob)) return true
  if (/(\bunion\b.+\bselect\b|\bsleep\s*\(|\bor\b\s+1\s*=\s*1|--\s*-|\/\*|\bwaitfor\b)/i.test(input.comment)) {
    return true
  }
  return false
}

export function isDuplicateLead(ip: string, telegram: string, whatsapp: string): boolean {
  const now = Date.now()
  pruneMap(recentLeads, now)
  const key = `${ip}|${telegram.toLowerCase()}|${whatsapp}`
  const until = recentLeads.get(key)
  if (until && until > now) return true
  recentLeads.set(key, now + DUPLICATE_MS)
  return false
}
