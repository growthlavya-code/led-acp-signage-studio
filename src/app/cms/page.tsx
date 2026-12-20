"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import "@/styles/cms.css";
import { initCmsEditorEngine } from "@/lib/engines/cms-editor";

export default function CmsPage() {
  useEffect(() => {
    const cleanup = initCmsEditorEngine();
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, []);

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

      <div id="cms-toast" className="cms-toast" hidden role="status" aria-live="polite" />
    </div>
  );
}
