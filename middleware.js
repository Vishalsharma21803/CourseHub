
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(request) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get('token')?.value;

  if (path.startsWith('/api/protected')) {
    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    try {
      // Just verify token; don’t decode here
      jwt.verify(token, process.env.JWT_SECRET);
      return NextResponse.next(); // Allow to pass
    } catch (err) {
      console.error("JWT verification failed:", err.message);
      const response = NextResponse.json(
        { error: "Unauthorized: Invalid token" },
        { status: 401 }
      );
      response.cookies.delete('token');
      return response;
    }
  }

  return NextResponse.next(); // Non-protected routes
}

export const config = {
  matcher: ['/api/protected/:path*', '/api/protected'],
};
