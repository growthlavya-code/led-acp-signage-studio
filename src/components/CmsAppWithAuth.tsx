"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, LogOut, KeyRound, ShieldCheck } from "lucide-react";
import "@/styles/cms.css";
import { initCmsEditorEngine } from "@/lib/engines/cms-editor";
import { SITE_INFO, withBasePath } from "@/data/site";

import { timingSafeEqualStr } from "@/lib/security";

const AUTH_SESSION_KEY = "namho_cms_auth_session_v2";
const AUTH_CRED_KEY = "namho_cms_custom_cred_v2";
const AUTH_LOCKOUT_KEY = "namho_cms_lockout_v1";
const SESSION_IDLE_MS = 30 * 60 * 1000; // 30 minutes auto-logout
const PBKDF2_ITERATIONS = 120_000;

const DEFAULT_ADMIN_ID = "namho-admin";
const DEFAULT_PBKDF2_SALT = "namho-galaxy-signage-pbkdf2-v2-salt-2009";
// Salted PBKDF2-SHA256 (120,000 iterations) — no plaintext secret stored in bundle
const DEFAULT_PBKDF2_HASH =
  "fbf8b463795d81c1b716125e3bc60fed19b045efa4ba5898d384dd3d4d835485";
// Pure-JS SHA-256 fallback digest only when Web Crypto SubtleCrypto is unavailable (non-HTTPS localhost)
const DEFAULT_SHA256_FALLBACK =
  "4dc62460a72428e3dfda050f814e1f8ef9aa066b9dd8858b199d6b3d37298049";

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateSaltHex(): string {
  const arr = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return bytesToHex(arr);
}

// Minimal RFC 6234 SHA-256 fallback for insecure HTTP localhost contexts where crypto.subtle is unavailable
function sha256PureJs(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;
  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;
  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15],
        w2 = w[i - 2];
      const a = hash[0],
        e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

async function derivePbkdf2Hex(
  secret: string,
  salt: string,
  iterations = PBKDF2_ITERATIONS
): Promise<string | null> {
  if (typeof crypto === "undefined" || !crypto.subtle) return null;
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(salt), iterations, hash: "SHA-256" },
    baseKey,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

async function verifyLogin(adminId: string, password: string): Promise<boolean> {
  const cleanId = adminId.trim().toLowerCase();
  const payload = `${cleanId}::${password}`;
  const storedRaw = localStorage.getItem(AUTH_CRED_KEY);

  if (storedRaw) {
    try {
      const parsed = JSON.parse(storedRaw) as {
        algo?: string;
        salt?: string;
        iterations?: number;
        hash?: string;
      };
      if (parsed.hash && parsed.algo === "pbkdf2-sha256" && parsed.salt) {
        const derived = await derivePbkdf2Hex(
          payload,
          parsed.salt,
          parsed.iterations || PBKDF2_ITERATIONS
        );
        if (derived) return timingSafeEqualStr(derived, parsed.hash);
      }
      if (parsed.hash && parsed.algo === "sha256" && parsed.salt) {
        return timingSafeEqualStr(
          sha256PureJs(`${parsed.salt}::${payload}`),
          parsed.hash
        );
      }
    } catch {
      // fall through to default credential check
    }
  }

  const pbkdf2 = await derivePbkdf2Hex(payload, DEFAULT_PBKDF2_SALT);
  if (pbkdf2) {
    return timingSafeEqualStr(pbkdf2, DEFAULT_PBKDF2_HASH);
  }
  return timingSafeEqualStr(sha256PureJs(payload), DEFAULT_SHA256_FALLBACK);
}

interface LockoutState {
  fails: number;
  lockedUntil: number;
}

function readLockout(): LockoutState {
  try {
    const raw = localStorage.getItem(AUTH_LOCKOUT_KEY);
    if (!raw) return { fails: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<LockoutState>;
    return {
      fails: typeof parsed.fails === "number" ? parsed.fails : 0,
      lockedUntil: typeof parsed.lockedUntil === "number" ? parsed.lockedUntil : 0,
    };
  } catch {
    return { fails: 0, lockedUntil: 0 };
  }
}

function writeLockout(state: LockoutState) {
  try {
    localStorage.setItem(AUTH_LOCKOUT_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function validateStrongPassword(pw: string): string | null {
  if (pw.length < 10) return "Password must be at least 10 characters long.";
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw))
    return "Password must include both uppercase and lowercase letters.";
  if (!/\d/.test(pw)) return "Password must include at least one number.";
  if (!/[^A-Za-z0-9]/.test(pw))
    return "Password must include at least one special symbol (e.g. @, #, !).";
  return null;
}

export default function CmsAppWithAuth() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Change password modal state
  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [currentPass, setCurrentPass] = useState("");
  const [newId, setNewId] = useState(DEFAULT_ADMIN_ID);
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    let active = true;
    const initAuth = async () => {
      try {
        const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { ok?: boolean; lastActive?: number };
          if (parsed.ok && parsed.lastActive && Date.now() - parsed.lastActive < SESSION_IDLE_MS) {
            // Verify real server-side HttpOnly session cookie so Publish never fails with 401
            let serverOk = true;
            try {
              const res = await fetch(withBasePath(`/api/cms/?t=${Date.now()}`), {
                method: "GET",
                cache: "no-store",
                credentials: "same-origin",
              });
              if (res.ok) {
                const json = (await res.json()) as { serverCms?: boolean; authed?: boolean };
                if (json.serverCms && json.authed === false) {
                  serverOk = false;
                }
              }
            } catch {
              // Static host fallback (no /api/cms server)
            }
            if (!active) return;
            if (serverOk) {
              setAuthed(true);
            } else {
              sessionStorage.removeItem(AUTH_SESSION_KEY);
              setError("Session expired after server restart/redeploy. Please sign in once to publish live.");
            }
          } else {
            sessionStorage.removeItem(AUTH_SESSION_KEY);
          }
        }
      } catch {
        sessionStorage.removeItem(AUTH_SESSION_KEY);
      } finally {
        if (active) setChecking(false);
      }
    };
    initAuth();

    const onReauth = () => {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      setAuthed(false);
      setError("Your draft is saved in this browser, but your live server session expired. Sign in again and click Save & Publish.");
    };
    window.addEventListener("namho-cms-reauth", onReauth);
    return () => {
      active = false;
      window.removeEventListener("namho-cms-reauth", onReauth);
    };
  }, []);

  // Auto-logout after 30 minutes of inactivity
  useEffect(() => {
    if (!authed) return;
    const touchSession = () => {
      try {
        sessionStorage.setItem(
          AUTH_SESSION_KEY,
          JSON.stringify({ ok: true, lastActive: Date.now() })
        );
      } catch {
        // ignore
      }
    };
    const checkIdle = window.setInterval(() => {
      try {
        const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
        if (!raw) {
          setAuthed(false);
          return;
        }
        const parsed = JSON.parse(raw) as { lastActive?: number };
        if (!parsed.lastActive || Date.now() - parsed.lastActive >= SESSION_IDLE_MS) {
          sessionStorage.removeItem(AUTH_SESSION_KEY);
          setAuthed(false);
          setError("Session timed out after 30 minutes of inactivity. Please sign in again.");
        }
      } catch {
        setAuthed(false);
      }
    }, 30_000);

    window.addEventListener("pointerdown", touchSession, { passive: true });
    window.addEventListener("keydown", touchSession, { passive: true });
    return () => {
      window.clearInterval(checkIdle);
      window.removeEventListener("pointerdown", touchSession);
      window.removeEventListener("keydown", touchSession);
    };
  }, [authed]);

  useEffect(() => {
    if (!authed) return;
    const cleanup = initCmsEditorEngine();
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, [authed]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const lock = readLockout();
    if (lock.lockedUntil > Date.now()) {
      const mins = Math.ceil((lock.lockedUntil - Date.now()) / 60_000);
      setError(`Too many failed attempts. Login locked for ${mins} minute(s).`);
      return;
    }

    if (!adminId.trim() || !password) {
      setError("Please enter both Admin ID and Password.");
      return;
    }

    setSubmitting(true);
    try {
      let ok = false;
      // Try real server-side authentication first (sets HttpOnly signed session cookie for global live publish)
      try {
        const res = await fetch(withBasePath("/api/cms/"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            action: "login",
            adminId: adminId.trim().toLowerCase(),
            password,
          }),
        });
        if (res.ok) {
          ok = true;
        } else if (res.status === 401) {
          ok = false;
        } else {
          // Static host (404/405): fall back to client PBKDF2 check
          ok = await verifyLogin(adminId, password);
        }
      } catch {
        ok = await verifyLogin(adminId, password);
      }

      if (ok) {
        writeLockout({ fails: 0, lockedUntil: 0 });
        sessionStorage.setItem(
          AUTH_SESSION_KEY,
          JSON.stringify({ ok: true, lastActive: Date.now(), adminId: adminId.trim().toLowerCase() })
        );
        setAuthed(true);
        setPassword("");
      } else {
        // Constant throttle against brute-force bots
        await new Promise((r) => setTimeout(r, 450));
        const nextFails = lock.fails + 1;
        let lockedUntil = 0;
        if (nextFails >= 8) {
          lockedUntil = Date.now() + 15 * 60_000;
        } else if (nextFails >= 5) {
          lockedUntil = Date.now() + 5 * 60_000;
        }
        writeLockout({ fails: nextFails, lockedUntil });
        if (lockedUntil > 0) {
          const mins = Math.ceil((lockedUntil - Date.now()) / 60_000);
          setError(`Account temporarily locked for ${mins} minutes after repeated failed logins.`);
        } else {
          setError(
            `Invalid Admin ID or Password. (${Math.max(0, 5 - nextFails)} attempt(s) left before lockout)`
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    fetch(withBasePath("/api/cms/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ action: "logout" }),
    }).catch(() => {});
    setAuthed(false);
    setAdminId("");
    setPassword("");
  };

  const handleSaveNewCreds = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg("");

    const sessionRaw = sessionStorage.getItem(AUTH_SESSION_KEY);
    const activeId = (() => {
      try {
        return JSON.parse(sessionRaw || "{}").adminId || DEFAULT_ADMIN_ID;
      } catch {
        return DEFAULT_ADMIN_ID;
      }
    })();

    if (!newId.trim() || newId.trim().length < 4) {
      setPwMsg("Admin ID must be at least 4 characters.");
      return;
    }
    const policyErr = validateStrongPassword(newPass);
    if (policyErr) {
      setPwMsg(policyErr);
      return;
    }
    if (newPass !== confirmPass) {
      setPwMsg("Passwords do not match.");
      return;
    }

    const cleanId = newId.trim().toLowerCase();

    // Sync password change to server API if available
    try {
      const res = await fetch(withBasePath("/api/cms/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          action: "change-password",
          currentPassword: currentPass,
          newAdminId: cleanId,
          newPassword: newPass,
        }),
      });
      if (res.status === 401 || res.status === 400) {
        const errJson = (await res.json().catch(() => ({}))) as { error?: string };
        setPwMsg(errJson.error || "Current password is incorrect.");
        return;
      }
      if (!res.ok) {
        const currentValid = await verifyLogin(activeId, currentPass);
        if (!currentValid) {
          setPwMsg("Current password is incorrect.");
          return;
        }
      }
    } catch {
      const currentValid = await verifyLogin(activeId, currentPass);
      if (!currentValid) {
        setPwMsg("Current password is incorrect.");
        return;
      }
    }

    const salt = generateSaltHex();
    const payload = `${cleanId}::${newPass}`;
    const pbkdf2 = await derivePbkdf2Hex(payload, salt, PBKDF2_ITERATIONS);

    localStorage.setItem(
      AUTH_CRED_KEY,
      JSON.stringify(
        pbkdf2
          ? {
              id: cleanId,
              algo: "pbkdf2-sha256",
              salt,
              iterations: PBKDF2_ITERATIONS,
              hash: pbkdf2,
              updatedAt: new Date().toISOString(),
            }
          : {
              id: cleanId,
              algo: "sha256",
              salt,
              hash: sha256PureJs(`${salt}::${payload}`),
              updatedAt: new Date().toISOString(),
            }
      )
    );
    sessionStorage.setItem(
      AUTH_SESSION_KEY,
      JSON.stringify({ ok: true, lastActive: Date.now(), adminId: cleanId })
    );
    setPwMsg("Admin ID & Password updated securely!");
    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
    setTimeout(() => {
      setPwModalOpen(false);
      setPwMsg("");
    }, 1100);
  };

  if (checking) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0a0c10",
          color: "#f5f7fa",
          fontFamily: "var(--font-sans)",
        }}
      >
        Checking admin session…
      </div>
    );
  }

  if (!authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          background:
            "radial-gradient(circle at 20% 20%, rgba(245, 184, 50, 0.16), transparent 42%), radial-gradient(circle at 80% 80%, rgba(0, 128, 96, 0.16), transparent 44%), #0a0c10",
          fontFamily: "var(--font-sans)",
        }}
      >
        <div
          className="glass-dark"
          style={{
            width: "100%",
            maxWidth: 420,
            padding: "36px 32px",
            color: "#ffffff",
            borderRadius: 20,
          }}
        >
          <div style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
            <img
              src={withBasePath(SITE_INFO.logo)}
              alt="Namho Galaxy Signage"
              style={{ height: 36, width: "auto", display: "block" }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "rgba(245, 184, 50, 0.16)",
                border: "1px solid rgba(245, 184, 50, 0.35)",
                color: "#f5b832",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Lock size={20} />
            </span>
            <div>
              <h1
                style={{
                  margin: 0,
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                  lineHeight: 1.15,
                }}
              >
                Admin CMS Login
              </h1>
              <span style={{ fontSize: 12.5, color: "#aeb6c4" }}>
                {SITE_INFO.brandName} · Private Portal
              </span>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} style={{ display: "grid", gap: 15 }}>
            <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700, color: "#dce1ea" }}>
              Admin ID
              <input
                type="text"
                autoComplete="username"
                placeholder="Enter Admin ID"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                required
                style={{
                  padding: "12px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.07)",
                  color: "#ffffff",
                  fontSize: 14.5,
                  outline: "none",
                }}
              />
            </label>

            <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700, color: "#dce1ea" }}>
              Password
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 42px 12px 14px",
                    borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "rgba(255,255,255,0.07)",
                    color: "#ffffff",
                    fontSize: 14.5,
                    outline: "none",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  style={{
                    position: "absolute",
                    right: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "transparent",
                    border: "none",
                    color: "#aeb6c4",
                    cursor: "pointer",
                    display: "inline-flex",
                    padding: 4,
                  }}
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            {error && (
              <div
                role="alert"
                style={{
                  padding: "10px 12px",
                  borderRadius: 9,
                  background: "rgba(220, 38, 38, 0.2)",
                  border: "1px solid rgba(248, 113, 113, 0.45)",
                  color: "#fecaca",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-gold"
              style={{ width: "100%", marginTop: 4, padding: "13px 18px" }}
            >
              <ShieldCheck size={16} />
              {submitting ? "Verifying…" : "Sign In to Visual CMS"}
            </button>
          </form>

          <div
            style={{
              marginTop: 22,
              paddingTop: 16,
              borderTop: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 12.5,
              color: "#9da4b3",
            }}
          >
            <Link href="/" style={{ color: "#f5b832", fontWeight: 700 }}>
              ← Back to Website
            </Link>
            <span>Authorized Staff Only</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cms-shell">
      <header className="cms-topbar">
        <div className="cms-bar-left">
          <Link id="link-live-site" href="/" className="cms-exit-link" title="View Live Website">
            ← Live Site
          </Link>
          <select id="sel-page" className="cms-page-select" aria-label="Select page to edit" />
          <button id="btn-new-page" className="cms-btn cms-btn-dark" title="Create a new website page">
            + New Page
          </button>
        </div>

        <div className="cms-bar-center">
          <div className="cms-vp-group" role="group" aria-label="Preview viewport">
            <button className="cms-vp-btn is-active" data-vp="desktop">Desktop</button>
            <button className="cms-vp-btn" data-vp="tablet">Tablet</button>
            <button className="cms-vp-btn" data-vp="mobile">Mobile</button>
          </div>
        </div>

        <div className="cms-bar-right">
          <button id="btn-undo" className="cms-btn" title="Undo (Ctrl+Z)" disabled>Undo</button>
          <button id="btn-redo" className="cms-btn" title="Redo (Ctrl+Y)" disabled>Redo</button>
          <button id="btn-export-html" className="cms-btn" title="Export clean standalone HTML for this page">
            Export HTML
          </button>
          <button id="btn-publish" className="cms-btn cms-btn-save" title="Save & Publish changes to live site">
            Save &amp; Publish
          </button>
          <button
            type="button"
            className="cms-btn"
            title="Change Admin ID & Password"
            onClick={() => setPwModalOpen(true)}
            style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          >
            <KeyRound size={13} /> Password
          </button>
          <button
            type="button"
            className="cms-btn"
            title="Logout from Admin CMS"
            onClick={handleLogout}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              color: "#dc2626",
              borderColor: "#fecaca",
            }}
          >
            <LogOut size={13} /> Logout
          </button>
        </div>
      </header>

      <div className="cms-workspace">
        <aside className="cms-left" aria-label="Sections and Pages Manager">
          <div className="cms-left-tabs" role="tablist">
            <button className="cms-tab-btn is-active" data-left-tab="sections" role="tab" aria-selected="true">
              Sections
            </button>
            <button className="cms-tab-btn" data-left-tab="pages" role="tab" aria-selected="false">
              Pages
            </button>
            <button className="cms-tab-btn" data-left-tab="brand" role="tab" aria-selected="false">
              Site Info
            </button>
          </div>

          <div id="left-sections" className="cms-panel-scroll">
            <ul id="cms-sec-list" className="cms-sec-list" />
            <button id="btn-toggle-add-sec" className="cms-btn cms-btn-dark" style={{ width: "100%" }}>
              + Add Section
            </button>
            <div id="cms-catalog-box" className="cms-catalog-grid" hidden />
          </div>

          <div id="left-pages" className="cms-panel-scroll" hidden>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <strong style={{ fontSize: 12 }}>Website Pages</strong>
              <button id="btn-new-page-side" className="cms-link-btn">+ Add Page</button>
            </div>
            <div id="cms-pages-list" />
            <div id="cms-page-seo-box" style={{ marginTop: 14 }} />
          </div>

          <div id="left-brand" className="cms-panel-scroll" hidden>
            <div id="cms-brand-form" style={{ display: "flex", flexDirection: "column", gap: 10 }} />
          </div>

          <div className="cms-left-footer">
            <button id="btn-backup-json" className="cms-btn" title="Download full CMS JSON backup">Backup JSON</button>
            <button id="btn-import-json" className="cms-btn" title="Restore CMS JSON backup">Restore</button>
            <button id="btn-reset-cms" className="cms-btn" title="Reset to default Namho Galaxy data">Reset</button>
            <input id="inp-import-json" type="file" accept="application/json,.json" hidden />
          </div>
        </aside>

        <main className="cms-stage" aria-label="Live Website Preview">
          <div id="cms-viewport" className="cms-viewport vp-desktop">
            <div id="cms-canvas" />
          </div>
        </main>

        <aside className="cms-right" aria-label="Section Inspector">
          <div className="cms-right-head">
            <h2 id="insp-heading" className="cms-right-title">Edit Section</h2>
            <div style={{ display: "flex", gap: 4 }}>
              <button id="btn-insp-dup" className="cms-mini-icon" title="Duplicate Section">⧉</button>
              <button id="btn-insp-del" className="cms-mini-icon danger" title="Delete Section">✕</button>
            </div>
          </div>
          <div className="cms-insp-tabs" role="tablist">
            <button className="cms-insp-tab is-active" data-insp="content" role="tab" aria-selected="true">Content</button>
            <button className="cms-insp-tab" data-insp="style" role="tab" aria-selected="false">Style</button>
            <button className="cms-insp-tab" data-insp="advanced" role="tab" aria-selected="false">Advanced</button>
          </div>
          <div id="cms-insp-body" className="cms-insp-body" />
        </aside>
      </div>

      {/* Add New Page Modal */}
      <div id="modal-new-page" className="cms-modal-bg" hidden role="dialog" aria-modal="true">
        <div className="cms-modal">
          <div className="cms-modal-head">
            <h2>Create New Website Page</h2>
            <button id="btn-close-newpage" className="cms-mini-icon">✕</button>
          </div>
          <form id="form-new-page" className="cms-modal-body">
            <div className="cms-field">
              <label htmlFor="np-title">Page Title</label>
              <input id="np-title" className="cms-input" type="text" placeholder="e.g. Neon Signboards Jodhpur" required />
            </div>
            <div className="cms-field">
              <label htmlFor="np-slug">URL Slug</label>
              <input id="np-slug" className="cms-input" type="text" placeholder="e.g. neon-signboards" />
            </div>
            <div className="cms-field">
              <label htmlFor="np-tpl">Starter Layout</label>
              <select id="np-tpl" className="cms-select">
                <option value="service">Service / Product Page (Banner + Products + CTA)</option>
                <option value="landing">Campaign Landing Page (Video Hero + Trust + Quote)</option>
                <option value="blank">Simple Page (Banner + CTA)</option>
              </select>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 6 }}>
              <button type="button" id="btn-cancel-newpage" className="cms-btn">Cancel</button>
              <button type="submit" className="cms-btn cms-btn-save">Create Page</button>
            </div>
          </form>
        </div>
      </div>

      {/* Export Page HTML Modal */}
      <div id="modal-export" className="cms-modal-bg" hidden role="dialog" aria-modal="true">
        <div className="cms-modal wide">
          <div className="cms-modal-head">
            <h2 id="exp-title">Export Page HTML</h2>
            <div style={{ display: "flex", gap: 8 }}>
              <button id="btn-copy-html" className="cms-btn">Copy HTML</button>
              <button id="btn-dl-html" className="cms-btn cms-btn-save">Download .html</button>
              <button id="btn-close-export" className="cms-mini-icon">✕</button>
            </div>
          </div>
          <div className="cms-modal-body">
            <pre id="exp-code" className="cms-code"><code /></pre>
          </div>
        </div>
      </div>

      {/* Change Admin Password Modal */}
      {pwModalOpen && (
        <div className="cms-modal-bg" role="dialog" aria-modal="true">
          <div className="cms-modal">
            <div className="cms-modal-head">
              <h2>Update Admin ID &amp; Password</h2>
              <button type="button" className="cms-mini-icon" onClick={() => setPwModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSaveNewCreds} className="cms-modal-body">
              <div className="cms-field">
                <label htmlFor="adm-cur-pass">Current Password</label>
                <input
                  id="adm-cur-pass"
                  className="cms-input"
                  type="password"
                  autoComplete="current-password"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  required
                />
              </div>
              <div className="cms-field">
                <label htmlFor="adm-new-id">New Admin ID</label>
                <input
                  id="adm-new-id"
                  className="cms-input"
                  type="text"
                  maxLength={60}
                  value={newId}
                  onChange={(e) => setNewId(e.target.value)}
                  required
                />
              </div>
              <div className="cms-field">
                <label htmlFor="adm-new-pass">
                  New Strong Password (10+ chars, Upper, Lower, Number &amp; Symbol)
                </label>
                <input
                  id="adm-new-pass"
                  className="cms-input"
                  type="password"
                  autoComplete="new-password"
                  minLength={10}
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  required
                />
              </div>
              <div className="cms-field">
                <label htmlFor="adm-conf-pass">Confirm Password</label>
                <input
                  id="adm-conf-pass"
                  className="cms-input"
                  type="password"
                  autoComplete="new-password"
                  minLength={10}
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
              </div>
              {pwMsg && (
                <div style={{ fontSize: 12.5, fontWeight: 700, color: pwMsg.includes("securely") ? "#008060" : "#dc2626" }}>
                  {pwMsg}
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 6 }}>
                <button type="button" className="cms-btn" onClick={() => setPwModalOpen(false)}>Cancel</button>
                <button type="submit" className="cms-btn cms-btn-save">Save Credentials</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div id="cms-toast" className="cms-toast" hidden role="status" aria-live="polite" />
    </div>
  );
}
