import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Allowlist of common crawler/bot User-Agent tokens.
// Adjust or extend this list if you need additional crawlers.
const BOT_UA_REGEX =
  /(?:Googlebot|AdsBot-Google|Bingbot|Baiduspider|YandexBot|DuckDuckBot|Slurp|Sogou|Exabot|facebot|facebookexternalhit|Twitterbot|LinkedInBot|Applebot|PetalBot)/i;

export function middleware(req: NextRequest) {
  const ua = req.headers.get("user-agent") || "";

  // If the request comes from a recognized bot UA, allow it through.
  if (BOT_UA_REGEX.test(ua)) {
    return NextResponse.next();
  }

  // For all other requests (humans/browsers), respond with 404 Not Found so
  // the site appears to not exist.
  return new NextResponse("Not Found", { status: 404 });
}

// Apply middleware to all routes
export const config = {
  matcher: "/:path*",
};
