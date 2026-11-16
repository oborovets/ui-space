import { getSessionCookie } from 'better-auth/cookies';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (!getSessionCookie(request)) {
    const url = new URL('/sign-in', request.url);
    const { pathname, search } = request.nextUrl;
    if (pathname !== '/') url.searchParams.set('next', `${pathname}${search}`);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api/auth|api/cron|_next/static|_next/image|favicon.ico|icon|apple-icon|pwa-icon|manifest.webmanifest|sign-in|sign-up).*)',
  ],
};
