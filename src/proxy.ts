import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import {
  HOME_PATHS,
  agentLinkHeader,
  prefersMarkdown,
  robotsTxtBody,
} from '@/lib/agent-discovery'
import { isValidLocale } from '@/lib/i18n/config'
import { localeFromAcceptLanguage } from '@/lib/locale-negotiate'

const CANONICAL_HOST = 'wayofprocessing.com'

function withAgentHeaders(response: NextResponse) {
  response.headers.set('Link', agentLinkHeader())
  response.headers.set('Vary', 'Accept')
  return response
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const host = (request.headers.get('host') ?? '').split(':')[0]

  if (host === `www.${CANONICAL_HOST}` || host.startsWith('www.')) {
    const url = request.nextUrl.clone()
    url.protocol = 'https'
    url.hostname = host.replace(/^www\./, '')
    url.port = ''
    return NextResponse.redirect(url, 301)
  }

  if (pathname === '/robots.txt') {
    return new NextResponse(robotsTxtBody(), {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    })
  }

  // Locale homes only — bare `/` is language-negotiated below.
  if (pathname !== '/' && HOME_PATHS.has(pathname)) {
    const accept = request.headers.get('accept')
    if (prefersMarkdown(accept)) {
      const url = request.nextUrl.clone()
      url.pathname = '/api/agent-markdown'
      url.search = ''
      return withAgentHeaders(NextResponse.rewrite(url))
    }
    return withAgentHeaders(NextResponse.next())
  }

  if (pathname.includes('.')) {
    return NextResponse.next()
  }

  const segment = pathname.split('/').filter(Boolean)[0]

  if (segment && isValidLocale(segment)) {
    return NextResponse.next()
  }

  const locale = localeFromAcceptLanguage(request.headers.get('accept-language'))
  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`
  const response = NextResponse.redirect(url, 301)
  response.headers.set('Vary', 'Accept-Language')
  return response
}

export const config = {
  matcher: ['/((?!api|_next|_vercel).*)'],
}
