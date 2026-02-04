

import { NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/auth/auth";

export default async function middleware(request: NextRequest) {
  // Handle CORS for API routes
  if (request.nextUrl.pathname.startsWith("/api")) {
    // Handle preflight OPTIONS request
    if (request.method === "OPTIONS") {
      return new NextResponse(null, {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Date, X-Api-Version",
          "Access-Control-Allow-Credentials": "true",
        },
      });
    }

    // Add CORS headers to all API responses
    const response = NextResponse.next();
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Date, X-Api-Version");
    response.headers.set("Access-Control-Allow-Credentials", "true");
    return response;
  }

  // Your existing auth logic
  const session = await getSession();

  const isSignInPage = request.nextUrl.pathname.startsWith("/signIn");
  const isSignUpPage = request.nextUrl.pathname.startsWith("/signUp");

  if ((isSignInPage || isSignUpPage) && session?.user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Make sure the matcher includes API routes
export const config = {
  matcher: [
    "/api/:path*",
    "/signIn",
    "/signUp",
    "/dashboard/:path*"
  ],
};