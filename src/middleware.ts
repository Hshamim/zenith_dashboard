import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'zenith-secret-key-1234567890-secure-enough'
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('zenith-auth-token')?.value;

  const isAuthPage = pathname.startsWith('/auth');
  const isPublicFile = pathname.match(/\.(.*)$/) || pathname.startsWith('/_next') || pathname.startsWith('/api');

  if (isPublicFile) {
    return NextResponse.next();
  }

  // 1. If trying to access dashboard but no token, REDIRECT to login
  if (!isAuthPage && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // 2. If token exists, verify it
  if (token) {
    try {
      await jwtVerify(token, SECRET);
      
      // If valid token and on login/register page, REDIRECT to dashboard
      if (isAuthPage) {
        return NextResponse.redirect(new URL('/', request.url));
      }
    } catch (error) {
      // If invalid token and NOT on auth page, REDIRECT to login
      if (!isAuthPage) {
        const response = NextResponse.redirect(new URL('/auth/login', request.url));
        response.cookies.delete('zenith-auth-token');
        return response;
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
