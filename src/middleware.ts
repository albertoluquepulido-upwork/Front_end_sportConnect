import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the authentication token from cookies
  const token = request.cookies.get('laravel_token')?.value;
  const sesionToken = request.cookies.get('sportconnect_session')?.value;
  // Check if the current path is a private route
  const isPrivateRoute =
    request.nextUrl.pathname.startsWith('/(private)') ||
    request.nextUrl.pathname.startsWith('/home') ||
    request.nextUrl.pathname.startsWith('/workouts') ||
    request.nextUrl.pathname.startsWith('/profile');

  // If accessing a private route without token, redirect to login
  if (isPrivateRoute && (!token || !sesionToken)) {
    const loginUrl = new URL('/login', request.url);

    // Only add callback URL if it's not the root path
    if (request.nextUrl.pathname !== '/login') {
      loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
      loginUrl.searchParams.set(
        'error',
        'Your session has expired. Please log in again.'
      );
    }

    return NextResponse.redirect(loginUrl);
  }

  // Optional: Add security headers
  const response = NextResponse.next();

  // Add security headers for private routes
  if (isPrivateRoute && token) {
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-XSS-Protection', '1; mode=block');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  }

  return response;
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    // Match all routes in the private group
    '/(private)/:path*',
    // Exclude API routes, static files, and Next.js internals
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
