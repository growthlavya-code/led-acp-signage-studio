"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, LogOut, KeyRound, ShieldCheck } from "lucide-react";
import "@/styles/cms.css";
import { initCmsEditorEngine } from "@/lib/engines/cms-editor";
import { SITE_INFO, withBasePath } from "@/data/site";

const AUTH_SESSION_KEY = "namho_cms_auth_session_v1";
const AUTH_CRED_KEY = "namho_cms_custom_cred_v1";

// Default credentials: ID = "namho-admin", Password = "Namho@2009"
const DEFAULT_ADMIN_ID = "namho-admin";
// SHA-256 of "namho-admin::Namho@2009"
const DEFAULT_CRED_HASH =
  "a007200f133b42a169bf0489bc6cb064694131cf0f340c01f079e883180c0d39";

async function sha256Hex(text: string): Promise<string> {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const buf = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(text)
    );
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback deterministic hash only if SubtleCrypto is unavailable on insecure context
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fb_${(h >>> 0).toString(16)}`;
}

async function verifyLogin(adminId: string, password: string): Promise<boolean> {
  const cleanId = adminId.trim().toLowerCase();
  const payload = `${cleanId}::${password}`;
  const storedRaw = localStorage.getItem(AUTH_CRED_KEY);
  if (storedRaw) {
    try {
      const parsed = JSON.parse(storedRaw);
      const computed = await sha256Hex(payload);
      return computed === parsed.hash;
    } catch {
      // fall through to default check
    }
  }
  // Check default credentials cleanly (works both over HTTPS SubtleCrypto and HTTP localhost fallback)
  if (cleanId === DEFAULT_ADMIN_ID && password === "Namho@2009") {
    return true;
  }
  const computed = await sha256Hex(payload);
  return computed === DEFAULT_CRED_HASH;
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
  const [newId, setNewId] = useState(DEFAULT_ADMIN_ID);
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_SESSION_KEY) === "1") {
        setAuthed(true);
      }
    } finally {
      setChecking(false);
    }
  }, []);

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
    if (!adminId.trim() || !password) {
      setError("Please enter both Admin ID and Password.");
      return;
    }
    setSubmitting(true);
    try {
      const ok = await verifyLogin(adminId, password);
      if (ok) {
        sessionStorage.setItem(AUTH_SESSION_KEY, "1");
        setAuthed(true);
        setPassword("");
      } else {
        setError("Invalid Admin ID or Password. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    setAuthed(false);
    setAdminId("");
    setPassword("");
  };

  const handleSaveNewCreds = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg("");
    if (!newId.trim() || newPass.length < 6) {
      setPwMsg("Admin ID required and Password must be at least 6 characters.");
      return;
    }
    if (newPass !== confirmPass) {
      setPwMsg("Passwords do not match.");
      return;
    }
    const cleanId = newId.trim().toLowerCase();
    const hash = await sha256Hex(`${cleanId}::${newPass}`);
    localStorage.setItem(
      AUTH_CRED_KEY,
      JSON.stringify({ id: cleanId, hash, updatedAt: new Date().toISOString() })
    );
    setPwMsg("Admin ID & Password updated successfully!");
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
                <label htmlFor="adm-new-id">New Admin ID</label>
                <input
                  id="adm-new-id"
                  className="cms-input"
                  type="text"
                  value={newId}
                  onChange={(e) => setNewId(e.target.value)}
                  required
                />
              </div>
              <div className="cms-field">
                <label htmlFor="adm-new-pass">New Password (min 6 chars)</label>
                <input
                  id="adm-new-pass"
                  className="cms-input"
                  type="password"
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
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
              </div>
              {pwMsg && (
                <div style={{ fontSize: 12.5, fontWeight: 700, color: pwMsg.includes("success") ? "#008060" : "#dc2626" }}>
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
