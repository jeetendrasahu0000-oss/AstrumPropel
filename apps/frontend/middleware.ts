import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Minimal pass-through middleware so Next.js 15 always emits
 * `.next/server/middleware-manifest.json` required by AWS Amplify Hosting.
 */
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files and images so existing
     * routes, API endpoints, auth, and assets remain untouched.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|webmanifest|xml|txt)$).*)',
  ],
};
