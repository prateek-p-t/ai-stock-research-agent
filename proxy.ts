import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const response = NextResponse.next();

    response.headers.set(
      "X-Frame-Options",
      "DENY"
    );

    response.headers.set(
      "X-Content-Type-Options",
      "nosniff"
    );

    response.headers.set(
      "Referrer-Policy",
      "strict-origin-when-cross-origin"
    );

    return response;
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/generate-report",
    "/api/reports/:path*",
    "/api/watchlist/:path*",
    "/api/stats",
  ],
};