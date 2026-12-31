import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Pass requests through unchanged. This ensures Next.js emits the middleware
 * manifest expected by the AWS Amplify OpenNext adapter without changing
 * application routing or response behavior.
 */
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
