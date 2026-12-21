import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Namho Galaxy Signage — Edge / Node.js Security Firewall & OWASP Headers Middleware
 *
 * Defends against:
 * 1. Next.js CVE-2025-29927 (x-middleware-subrequest authorization bypass)
 * 2. Automated exploit scanners (/.env, /.git, /wp-admin, /wp-login.php, /xmlrpc.php, .php/.sql/.bak)
 * 3. Path traversal (../), null-byte injection (%00), SQLi & XSS probe payloads in URLs/queries
 * 4. L7 DDoS & brute-force floods via bounded per-IP sliding-window rate limiting
 * 5. Clickjacking, XSS, MIME sniffing, MITM downgrade, and cross-origin leaks via strict OWASP headers
 */

const BLOCKED_PATH_REGEX =
  /(\/\.(env|git|svn|htaccess|htpasswd|DS_Store)|\/(wp-admin|wp-login|wp-content|wp-includes|xmlrpc\.php|phpmyadmin|pma|cgi-bin|etc\/passwd|proc\/self|server-status|actuator|config\.php|phpinfo)|\.(php|asp|aspx|jsp|cgi|sql|bak|old|orig|swp|env|ini|log)$)/i;

const MALICIOUS_PAYLOAD_REGEX =
  /(%00|\x00|\.\.[/\\]|%2e%2e|%252e%252e|<\s*script|javascript:|vbscript:|onerror\s*=|onload\s*=|union(\+|%20|\s)+select|sleep\s*\(|benchmark\s*\(|information_schema|base64_decode)/i;

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  "frame-src https://www.google.com https://maps.google.com",
  "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS: Record<string, string> = {
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-DNS-Prefetch-Control": "off",
  "X-Permitted-Cross-Domain-Policies": "none",
};

// Bounded in-memory rate limiter (prevents memory exhaustion under spoofed-IP DDoS)
const RATE_WINDOW_MS = 60_000;
const GENERAL_LIMIT = 150;
const ADMIN_LIMIT = 20;
const MAX_TRACKED_KEYS = 2000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, limit: number): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  if (rateBuckets.size >= MAX_TRACKED_KEYS) {
    for (const [k, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(k);
    }
    if (rateBuckets.size >= MAX_TRACKED_KEYS) {
      const oldestKey = rateBuckets.keys().next().value;
      if (oldestKey) rateBuckets.delete(oldestKey);
    }
  }

  const current = rateBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  current.count += 1;
  if (current.count > limit) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfter: 0 };
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
  return (req.headers.get("x-real-ip") || "unknown").trim().slice(0, 64);
}

function applySecurityHeaders(res: NextResponse, isPrivateAdmin: boolean): NextResponse {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    res.headers.set(k, v);
  }
  if (isPrivateAdmin) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    res.headers.set("Pragma", "no-cache");
  }
  return res;
}

export function middleware(req: NextRequest) {
  // 1. Mitigate Next.js CVE-2025-29927 (middleware subrequest header spoofing)
  if (req.headers.has("x-middleware-subrequest")) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const { pathname, search } = req.nextUrl;
  const fullTarget = `${pathname}${search}`;
  const isPrivateAdmin =
    pathname.startsWith("/admin-cms") ||
    pathname.startsWith("/cms") ||
    (pathname.startsWith("/api/cms") && req.method !== "GET");

  // 2. Reject abusive URL lengths (Buffer/ReDoS/Log flood prevention)
  if (fullTarget.length > 2048) {
    return applySecurityHeaders(
      new NextResponse("URI Too Long", { status: 414 }),
      isPrivateAdmin
    );
  }

  // 3. Block common exploit scanners & sensitive dotfile probes
  if (BLOCKED_PATH_REGEX.test(pathname)) {
    return applySecurityHeaders(
      new NextResponse("Not Found", { status: 404 }),
      false
    );
  }

  // 4. Block path traversal, null-byte, XSS & SQLi URL payloads
  let decodedTarget = fullTarget;
  try {
    decodedTarget = decodeURIComponent(fullTarget);
  } catch {
    return applySecurityHeaders(
      new NextResponse("Bad Request", { status: 400 }),
      isPrivateAdmin
    );
  }
  if (
    MALICIOUS_PAYLOAD_REGEX.test(fullTarget) ||
    MALICIOUS_PAYLOAD_REGEX.test(decodedTarget)
  ) {
    return applySecurityHeaders(
      new NextResponse("Bad Request", { status: 400 }),
      isPrivateAdmin
    );
  }

  // 5. Sliding-window per-IP rate limiting (stricter on private CMS routes)
  const ip = getClientIp(req);
  const bucketKey = `${isPrivateAdmin ? "admin" : "pub"}:${ip}`;
  const limit = isPrivateAdmin ? ADMIN_LIMIT : GENERAL_LIMIT;
  const rl = checkRateLimit(bucketKey, limit);
  if (!rl.allowed) {
    const res = new NextResponse("Too Many Requests", {
      status: 429,
      headers: { "Retry-After": String(rl.retryAfter) },
    });
    return applySecurityHeaders(res, isPrivateAdmin);
  }

  // 6. Proceed with hardened OWASP security headers
  return applySecurityHeaders(NextResponse.next(), isPrivateAdmin);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|assets/|favicon.ico|icon.png).*)",
  ],
};
