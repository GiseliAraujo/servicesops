import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  
  // Normal Next.js flow, we pass the host forward in a custom header
  const response = NextResponse.next();
  response.headers.set('x-tenant-host', host);
  
  // If the user lands with a specific segment query parameter, we can preserve or set a cookie for convenience
  const url = new URL(request.url);
  const segmentParam = url.searchParams.get('segment');
  if (segmentParam) {
    response.cookies.set('tenant-segment-override', segmentParam, { path: '/' });
  }

  return response;
}

export const config = {
  matcher: [
    // Match all page paths, exclude static resources and api routes
    '/((?!_next/static|_next/image|favicon.ico|api/|logos/).*)',
  ],
};
