import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { stripDangerousKeys, timingSafeEqualStr } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
const CMS_LIVE_FILE = path.join(DATA_DIR, "cms-live.json");
const CMS_AUTH_FILE = path.join(DATA_DIR, "cms-auth.json");
const CMS_SECRET_FILE = path.join(DATA_DIR, ".cms-session-secret");

const SESSION_COOKIE = "namho_cms_sid";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_PAYLOAD_BYTES = 12_000_000; // 12 MB (allows one-time compaction of legacy base64 payloads)
const DATA_IMAGE_RE = /^data:image\/(png|jpe?g|webp);base64,([a-z0-9+/=\s]+)$/i;

const DEFAULT_PBKDF2_SALT = "namho-galaxy-signage-pbkdf2-v2-salt-2009";
const DEFAULT_PBKDF2_HASH =
  "fbf8b463795d81c1b716125e3bc60fed19b045efa4ba5898d384dd3d4d835485";
const PBKDF2_ITERATIONS = 120_000;

function ensureDataDir() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function ensureUploadsDir() {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function saveBase64ImageToDisk(dataUrl: string): string | null {
  const match = DATA_IMAGE_RE.exec(dataUrl.trim());
  if (!match) return null;
  const rawMime = match[1].toLowerCase();
  const ext = rawMime === "png" ? "png" : rawMime === "webp" ? "webp" : "jpg";
  const b64 = match[2].replace(/\s+/g, "");
  const buf = Buffer.from(b64, "base64");
  if (!buf.length || buf.length > 4_000_000) return null;

  ensureUploadsDir();
  const hash = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 32);
  const filename = `${hash}.${ext}`;
  const fullPath = path.join(UPLOADS_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    const tmpPath = `${fullPath}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    fs.writeFileSync(tmpPath, buf);
    fs.renameSync(tmpPath, fullPath);
  }
  return `/api/cms/media/${filename}`;
}

function extractInlineImages<T>(input: T, tracker = { changed: false }, depth = 0): T {
  if (depth > 12 || input === null || input === undefined) return input;
  if (typeof input === "string") {
    if (input.startsWith("data:image/") && input.length > 256) {
      const url = saveBase64ImageToDisk(input);
      if (url) {
        tracker.changed = true;
        return url as unknown as T;
      }
    }
    return input;
  }
  if (Array.isArray(input)) {
    return input.map((item) => extractInlineImages(item, tracker, depth + 1)) as unknown as T;
  }
  if (typeof input === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      out[k] = extractInlineImages(v, tracker, depth + 1);
    }
    return out as T;
  }
  return input;
}

function getSigningSecret(): string {
  if (process.env.CMS_SESSION_SECRET && process.env.CMS_SESSION_SECRET.length >= 32) {
    return process.env.CMS_SESSION_SECRET;
  }
  ensureDataDir();
  if (fs.existsSync(CMS_SECRET_FILE)) {
    const existing = fs.readFileSync(CMS_SECRET_FILE, "utf8").trim();
    if (existing.length >= 32) return existing;
  }
  const generated = crypto.randomBytes(48).toString("hex");
  fs.writeFileSync(CMS_SECRET_FILE, generated, { mode: 0o600 });
  return generated;
}

function signSessionToken(adminId: string): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ adminId, exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): { adminId: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  if (!timingSafeEqualStr(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      adminId?: string;
      exp?: number;
    };
    if (!parsed.adminId || !parsed.exp || parsed.exp < Date.now()) return null;
    return { adminId: parsed.adminId };
  } catch {
    return null;
  }
}

function verifyServerCredentials(adminId: string, password: string): boolean {
  const cleanId = String(adminId || "").trim().toLowerCase();
  const payload = `${cleanId}::${String(password || "")}`;

  if (fs.existsSync(CMS_AUTH_FILE)) {
    try {
      const saved = JSON.parse(fs.readFileSync(CMS_AUTH_FILE, "utf8")) as {
        salt?: string;
        iterations?: number;
        hash?: string;
      };
      if (saved.salt && saved.hash) {
        const derived = crypto
          .pbkdf2Sync(payload, saved.salt, saved.iterations || PBKDF2_ITERATIONS, 32, "sha256")
          .toString("hex");
        return timingSafeEqualStr(derived, saved.hash);
      }
    } catch {
      // fall through to default hash
    }
  }

  const derived = crypto
    .pbkdf2Sync(payload, DEFAULT_PBKDF2_SALT, PBKDF2_ITERATIONS, 32, "sha256")
    .toString("hex");
  return timingSafeEqualStr(derived, DEFAULT_PBKDF2_HASH);
}

function atomicWriteJson(filePath: string, data: unknown) {
  ensureDataDir();
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data), "utf8");
  fs.renameSync(tmpPath, filePath);
}

function validateStrongPassword(pw: string): string | null {
  if (pw.length < 10) return "Password must be at least 10 characters long.";
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw))
    return "Password must include both uppercase and lowercase letters.";
  if (!/\d/.test(pw)) return "Password must include at least one number.";
  if (!/[^A-Za-z0-9]/.test(pw))
    return "Password must include at least one special symbol.";
  return null;
}

export async function GET(req: NextRequest) {
  const session = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  const authed = Boolean(session);

  try {
    if (!fs.existsSync(CMS_LIVE_FILE)) {
      return NextResponse.json(
        { serverCms: true, authed, published: false, data: null },
        { headers: { "Cache-Control": "no-store, no-cache, must-revalidate, private" } }
      );
    }
    const raw = fs.readFileSync(CMS_LIVE_FILE, "utf8");
    const parsed = stripDangerousKeys(JSON.parse(raw));
    // Auto-migrate any existing inline base64 images out of cms-live.json into data/uploads/
    const tracker = { changed: false };
    const compacted = extractInlineImages(parsed, tracker);
    if (tracker.changed) {
      try {
        atomicWriteJson(CMS_LIVE_FILE, compacted);
      } catch {
        // best-effort compaction
      }
    }
    return NextResponse.json(
      {
        serverCms: true,
        authed,
        published: true,
        publishedAt: compacted?.publishedAt || 0,
        data: compacted,
      },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate, private" } }
    );
  } catch {
    return NextResponse.json(
      { serverCms: true, authed, published: false, data: null },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    // Same-origin CSRF check on POST mutations (reverse-proxy aware for Hostinger/Cloudflare)
    const origin = req.headers.get("origin");
    const forwardedHost = (req.headers.get("x-forwarded-host") || "").split(",")[0].trim();
    const directHost = (req.headers.get("host") || "").split(",")[0].trim();
    const allowedHosts = new Set(
      [forwardedHost, directHost]
        .filter(Boolean)
        .flatMap((h) => [h.toLowerCase(), h.toLowerCase().replace(/^www\./, "")])
    );
    if (origin && allowedHosts.size > 0) {
      try {
        const originHost = new URL(origin).host.toLowerCase();
        const originApex = originHost.replace(/^www\./, "");
        if (!allowedHosts.has(originHost) && !allowedHosts.has(originApex)) {
          return NextResponse.json({ ok: false, error: "Invalid origin" }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ ok: false, error: "Invalid origin" }, { status: 403 });
      }
    }

    const isHttps =
      req.nextUrl.protocol === "https:" ||
      (req.headers.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase() === "https";

    const rawBody = await req.text();
    if (rawBody.length > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Published payload is too large. Please try uploading smaller photos." },
        { status: 413 }
      );
    }

    const body = stripDangerousKeys(JSON.parse(rawBody)) as {
      action?: string;
      adminId?: string;
      password?: string;
      currentPassword?: string;
      newAdminId?: string;
      newPassword?: string;
      dataUrl?: string;
      data?: Record<string, unknown>;
    };

    // 1. LOGIN — verify credentials & issue HttpOnly signed cookie
    if (body.action === "login") {
      const ok = verifyServerCredentials(body.adminId || "", body.password || "");
      if (!ok) {
        return NextResponse.json(
          { ok: false, error: "Invalid Admin ID or Password." },
          { status: 401 }
        );
      }
      const cleanId = String(body.adminId || "").trim().toLowerCase();
      const token = signSessionToken(cleanId);
      const res = NextResponse.json({ ok: true, adminId: cleanId });
      res.cookies.set(SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: "strict",
        secure: isHttps,
        path: "/",
        maxAge: Math.floor(SESSION_TTL_MS / 1000),
      });
      return res;
    }

    // 2. LOGOUT — clear HttpOnly cookie
    if (body.action === "logout") {
      const res = NextResponse.json({ ok: true });
      res.cookies.set(SESSION_COOKIE, "", {
        httpOnly: true,
        sameSite: "strict",
        secure: isHttps,
        path: "/",
        maxAge: 0,
      });
      return res;
    }

    // All remaining actions require a valid signed admin session cookie
    const session = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    if (!session) {
      return NextResponse.json(
        { ok: false, error: "Admin session expired. Please sign in again." },
        { status: 401 }
      );
    }

    // 2B. UPLOAD SINGLE IMAGE — persist binary file to data/uploads/ and return tiny URL
    if (body.action === "upload-image") {
      const url = saveBase64ImageToDisk(String(body.dataUrl || ""));
      if (!url) {
        return NextResponse.json(
          { ok: false, error: "Invalid image format (JPG, PNG, or WEBP up to 4MB required)." },
          { status: 400 }
        );
      }
      return NextResponse.json({ ok: true, url });
    }

    // 3. PUBLISH — extract any inline base64 images to disk, persist tiny CMS JSON & revalidate
    if (body.action === "publish") {
      const cmsData = body.data;
      if (
        !cmsData ||
        typeof cmsData !== "object" ||
        !cmsData.brand ||
        !Array.isArray(cmsData.pages) ||
        cmsData.pages.length === 0 ||
        cmsData.pages.length > 100
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid CMS data structure." },
          { status: 400 }
        );
      }

      const publishedAt = Date.now();
      const compacted = extractInlineImages(cmsData);
      const toStore = { ...compacted, publishedAt, publishedBy: session.adminId };
      atomicWriteJson(CMS_LIVE_FILE, toStore);

      try {
        revalidatePath("/", "layout");
      } catch {
        // ignore if called outside revalidate context
      }

      return NextResponse.json({ ok: true, publishedAt, data: toStore });
    }

    // 4. RESET — remove live override and restore factory default website
    if (body.action === "reset") {
      if (fs.existsSync(CMS_LIVE_FILE)) {
        fs.unlinkSync(CMS_LIVE_FILE);
      }
      try {
        revalidatePath("/", "layout");
      } catch {
        // ignore
      }
      return NextResponse.json({ ok: true, reset: true });
    }

    // 5. CHANGE PASSWORD — persist new PBKDF2 credentials server-side
    if (body.action === "change-password") {
      const currentValid = verifyServerCredentials(
        session.adminId,
        body.currentPassword || ""
      );
      if (!currentValid) {
        return NextResponse.json(
          { ok: false, error: "Current password is incorrect." },
          { status: 401 }
        );
      }
      const nextId = String(body.newAdminId || "").trim().toLowerCase();
      const nextPw = String(body.newPassword || "");
      if (nextId.length < 4) {
        return NextResponse.json(
          { ok: false, error: "Admin ID must be at least 4 characters." },
          { status: 400 }
        );
      }
      const pwErr = validateStrongPassword(nextPw);
      if (pwErr) {
        return NextResponse.json({ ok: false, error: pwErr }, { status: 400 });
      }
      const salt = crypto.randomBytes(16).toString("hex");
      const hash = crypto
        .pbkdf2Sync(`${nextId}::${nextPw}`, salt, PBKDF2_ITERATIONS, 32, "sha256")
        .toString("hex");
      atomicWriteJson(CMS_AUTH_FILE, {
        id: nextId,
        salt,
        iterations: PBKDF2_ITERATIONS,
        hash,
        updatedAt: new Date().toISOString(),
      });
      const res = NextResponse.json({ ok: true, adminId: nextId });
      res.cookies.set(SESSION_COOKIE, signSessionToken(nextId), {
        httpOnly: true,
        sameSite: "strict",
        secure: isHttps,
        path: "/",
        maxAge: Math.floor(SESSION_TTL_MS / 1000),
      });
      return res;
    }

    return NextResponse.json({ ok: false, error: "Unsupported action" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to process CMS request." },
      { status: 500 }
    );
  }
}
