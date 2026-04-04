import { NextResponse } from 'next/server';

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  const url = request.nextUrl.pathname;
  
  // Log pentru toate requesturile API
  console.log(`🌐 [${request.method}] ${url}`, {
    timestamp: new Date().toISOString(),
    origin: requestHeaders.get('origin') || 'direct',
    contentType: requestHeaders.get('content-type'),
  });

  // Adaugă headers pentru CORS dacă e necesar (pentru development)
  const response = NextResponse.next();
  
  // Pentru debugging, adaugă header cu timestamp
  response.headers.set('X-API-Debug', 'enabled');
  
  return response;
}

export const config = {
  matcher: [
    '/api/:path*',
    // Poți adăuga și alte rute care au nevoie de logging
  ],
};