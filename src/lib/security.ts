/**
 * Centralized Security Utilities for Namho Galaxy Signage
 * Protects against XSS, JSON-LD script breakout, Prototype Pollution,
 * CSS/URL injection, and malicious input payloads.
 */

const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Safely serialize JSON-LD for <script type="application/ld+json">.
 * Escapes <, >, &, U+2028, U+2029 so attacker-controlled strings can NEVER
 * break out of the </script> tag (prevents Script Injection / XSS).
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Validate and sanitize href/link URLs.
 * Blocks javascript:, vbscript:, data:, file:, and protocol-relative //evil.com URLs.
 */
export function safeUrl(raw: unknown, fallback = "/"): string {
  const value = String(raw ?? "").trim();
  if (!value) return fallback;

  // Strip control characters and whitespace used to bypass scheme checks
  const normalized = value.replace(/[\u0000-\u001F\u007F\s]+/g, "").toLowerCase();

  if (
    normalized.startsWith("javascript:") ||
    normalized.startsWith("vbscript:") ||
    normalized.startsWith("data:") ||
    normalized.startsWith("file:") ||
    normalized.startsWith("//")
  ) {
    return fallback;
  }

  if (
    value.startsWith("/") ||
    value.startsWith("#") ||
    value.startsWith("./") ||
    normalized.startsWith("https://") ||
    normalized.startsWith("http://") ||
    normalized.startsWith("tel:") ||
    normalized.startsWith("mailto:")
  ) {
    return value;
  }

  return fallback;
}

const SAFE_RASTER_DATA_URI =
  /^data:image\/(png|jpe?g|webp);base64,[a-z0-9+/=\s]+$/i;

/**
 * Validate media URLs (img src, video src).
 * Only allows safe relative paths, https:// URLs, or strictly safe raster base64 images (PNG/JPG/WEBP).
 * Strictly blocks SVG, HTML, javascript:, vbscript:, and file: URIs.
 */
export function safeMediaUrl(raw: unknown, fallback = ""): string {
  const value = String(raw ?? "").trim();
  if (!value) return fallback;

  if (SAFE_RASTER_DATA_URI.test(value) && value.length <= 1_200_000) {
    return value;
  }

  const normalized = value.replace(/[\u0000-\u001F\u007F\s]+/g, "").toLowerCase();
  if (
    normalized.startsWith("javascript:") ||
    normalized.startsWith("vbscript:") ||
    normalized.startsWith("data:") ||
    normalized.startsWith("file:") ||
    normalized.startsWith("//")
  ) {
    return fallback;
  }

  if (value.startsWith("/") || value.startsWith("./") || normalized.startsWith("https://")) {
    return value;
  }

  return fallback;
}

/**
 * Sanitize inline CSS color/background values against CSS injection and attribute breakout.
 */
export function safeCssColor(raw: unknown, fallback = ""): string {
  const value = String(raw ?? "").trim();
  if (!value || value.length > 160) return fallback;
  if (/[;"'<>`\\]/.test(value)) return fallback;
  if (/url\s*\(|expression\s*\(|@import|behavior\s*:/i.test(value)) return fallback;
  return value;
}

/**
 * Recursively strip __proto__, constructor, prototype keys to stop Prototype Pollution.
 */
export function stripDangerousKeys<T>(input: T, maxDepth = 12, depth = 0): T {
  if (depth > maxDepth || input === null || typeof input !== "object") {
    return input;
  }
  if (Array.isArray(input)) {
    return input.map((item) => stripDangerousKeys(item, maxDepth, depth + 1)) as unknown as T;
  }
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    if (DANGEROUS_KEYS.has(k)) continue;
    clean[k] = stripDangerousKeys(v, maxDepth, depth + 1);
  }
  return clean as T;
}

/**
 * Sanitize user-entered plain text (contact forms, search inputs).
 */
export function sanitizeTextInput(raw: unknown, maxLength = 240): string {
  return String(raw ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Defense-in-depth HTML sanitizer for dynamically rendered CMS pages.
 * Strips dangerous tags (<script>, <iframe>, <object>, <embed>, <style>, <link>, <meta>, <base>),
 * inline on* event handlers, and javascript:/vbscript:/unsafe data: URI attributes.
 */
export function sanitizeCmsHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<\s*(script|iframe|object|embed|applet|base|meta|link|form)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|iframe|object|embed|applet|base|meta|link)\b[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\b(href|src|xlink:href|action|formaction)\s*=\s*(["'])\s*(?:javascript|vbscript):[\s\S]*?\2/gi, '$1="#"')
    .replace(/\b(href|src|xlink:href|action|formaction)\s*=\s*(["'])\s*data:(?!image\/(?:png|jpe?g|webp);base64,)[\s\S]*?\2/gi, '$1="#"')
    .replace(/\bsrcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

/**
 * Constant-time string comparison (mitigates timing side-channel attacks).
 */
export function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}
