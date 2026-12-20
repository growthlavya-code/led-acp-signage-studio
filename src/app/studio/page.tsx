"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import "@/styles/studio.css";
import { initStudioEngine } from "@/lib/engines/studio-engine";

export default function StudioPage() {
  useEffect(() => {
    const cleanup = initStudioEngine();
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, []);

  return (
    <div className="studio-app">
      <header className="studio-bar">
        <div className="bar-left">
          <Link href="/" className="back-link" title="Back to Namho Galaxy Signage Website">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>Namho Galaxy Signage</span>
          </Link>
          <span className="bar-sep" />
          <nav className="studio-nav-links" aria-label="Site pages">
            <Link href="/products/">Products</Link>
            <Link href="/materials/">Materials</Link>
            <Link href="/projects/">Projects</Link>
            <Link href="/cities/">All India</Link>
            <Link href="/contact/">Contact</Link>
            <Link href="/cms/" style={{ color: "#008060", fontWeight: 700 }}>
              CMS Editor
            </Link>
          </nav>
        </div>

        <div className="bar-center" role="group" aria-label="Lighting environment">
          <button className="env-btn is-active" data-lighting="night" id="btn-light-night">
            Night LED View
          </button>
          <button className="env-btn" data-lighting="dusk" id="btn-light-dusk">
            Evening Dusk
          </button>
          <button className="env-btn" data-lighting="day" id="btn-light-day">
            Daylight
          </button>
        </div>

        <div className="bar-right">
          <div className="price-pill" title="Instant estimated manufacturing cost">
            <span className="price-pill-label">Est. Cost</span>
            <strong id="topbar-price">₹28,400</strong>
          </div>
          <button
            id="btn-download-png"
            className="studio-btn studio-btn-outline"
            title="Download HD PNG preview of your signboard"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download PNG</span>
          </button>
          <button id="btn-open-quote" className="studio-btn studio-btn-gold">
            Order / Get Quote
          </button>
        </div>
      </header>

      <div className="studio-body">
        <aside className="controls-panel" aria-label="Signboard customizer controls">
          <div className="ctrl-tabs" role="tablist">
            <button className="ctrl-tab is-active" data-tab="text-logo" role="tab" aria-selected="true">
              Text &amp; Logo
            </button>
            <button className="ctrl-tab" data-tab="acp" role="tab" aria-selected="false">
              ACP Board
            </button>
            <button className="ctrl-tab" data-tab="letters" role="tab" aria-selected="false">
              3D Letters
            </button>
            <button className="ctrl-tab" data-tab="scene" role="tab" aria-selected="false">
              Size &amp; 3D
            </button>
          </div>

          <div className="ctrl-scroll">
            <div id="tab-text-logo" className="tab-pane is-active">
              <div className="ctrl-group">
                <div className="group-title">Shop Name &amp; Tagline</div>
                <label className="field">
                  <span>Shop / Brand Name (English or हिंदी)</span>
                  <input id="inp-shop-name" type="text" defaultValue="SHARMA JEWELLERS" maxLength={38} placeholder="Enter your shop name…" />
                </label>
                <label className="field">
                  <span>Tagline / Subtitle (Optional)</span>
                  <input id="inp-tagline" type="text" defaultValue="HALLMARK GOLD & DIAMOND SHOWROOM" maxLength={54} placeholder="e.g. Fine Jewellery · Est. 1998" />
                </label>
                <label className="field">
                  <span>Letter Font Style</span>
                  <select id="sel-font" defaultValue="'Montserrat', sans-serif">
                    <option value="'Montserrat', sans-serif">Montserrat Bold (Modern Retail)</option>
                    <option value="'Plus Jakarta Sans', sans-serif">Plus Jakarta Sans (Clean Geometric)</option>
                    <option value="'Oswald', sans-serif">Oswald Heavy (Tall Condensed)</option>
                    <option value="'Playfair Display', Georgia, serif">Playfair Display (Luxury Serif)</option>
                    <option value="'Pacifico', cursive">Pacifico (Cafe / Neon Script)</option>
                    <option value="'Noto Sans Devanagari', sans-serif">Noto Sans Devanagari (हिंदी / Hindi)</option>
                  </select>
                </label>
                <div className="slider-field">
                  <div className="slider-head"><span>Letter Size</span><strong id="val-font-size">54px</strong></div>
                  <input id="rng-font-size" type="range" min="26" max="86" defaultValue="54" />
                </div>
                <div className="slider-field">
                  <div className="slider-head"><span>Letter Spacing</span><strong id="val-spacing">4px</strong></div>
                  <input id="rng-spacing" type="range" min="0" max="16" defaultValue="4" />
                </div>
              </div>

              <div className="ctrl-group">
                <div className="group-title">Live Shop Logo</div>
                <div className="upload-box" id="logo-drop-zone">
                  <input id="inp-logo-file" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden />
                  <div id="logo-upload-prompt">
                    <button type="button" id="btn-trigger-upload" className="studio-btn studio-btn-outline btn-full">
                      + Upload Your Shop Logo (PNG / SVG / JPG)
                    </button>
                    <p className="upload-hint">Transparent PNG or SVG looks best on ACP boards</p>
                  </div>
                  <div id="logo-preview-row" className="logo-preview-row" hidden>
                    <img id="logo-thumb" alt="Uploaded logo thumbnail" />
                    <div className="logo-preview-meta">
                      <span id="logo-filename">custom-logo.png</span>
                      <button type="button" id="btn-remove-logo" className="text-danger-btn">
                        Remove Logo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="field">
                  <span>Or Pick Ready-Made Shop Emblem</span>
                  <div id="icon-preset-grid" className="icon-preset-grid" />
                </div>

                <div className="field">
                  <span>Logo Position</span>
                  <div className="seg-row" id="logo-pos-group">
                    <button type="button" className="seg-btn is-active" data-pos="left">Left</button>
                    <button type="button" className="seg-btn" data-pos="top">Top</button>
                    <button type="button" className="seg-btn" data-pos="right">Right</button>
                  </div>
                </div>

                <div className="slider-field">
                  <div className="slider-head"><span>Logo Size</span><strong id="val-logo-size">68px</strong></div>
                  <input id="rng-logo-size" type="range" min="36" max="128" defaultValue="68" />
                </div>

                <label className="toggle-row">
                  <span>Illuminate Logo with LED Glow</span>
                  <input id="chk-logo-glow" type="checkbox" defaultChecked />
                </label>
              </div>
            </div>

            <div id="tab-acp" className="tab-pane" hidden>
              <div className="ctrl-group">
                <div className="group-title">ACP Sheet Material &amp; Finish (4mm Exterior PVDF)</div>
                <div id="acp-material-grid" className="swatch-grid" />
              </div>

              <div className="ctrl-group">
                <div className="group-title">Fabrication Details</div>
                <label className="toggle-row">
                  <span>Show CNC Routed ACP Panel Seams</span>
                  <input id="chk-seams" type="checkbox" defaultChecked />
                </label>
                <label className="toggle-row">
                  <span>Brushed Aluminum Edge Frame</span>
                  <input id="chk-frame" type="checkbox" defaultChecked />
                </label>
                <label className="toggle-row">
                  <span>Top Fascia Downlight Spotlights</span>
                  <input id="chk-spotlights" type="checkbox" defaultChecked />
                </label>
              </div>
            </div>

            <div id="tab-letters" className="tab-pane" hidden>
              <div className="ctrl-group">
                <div className="group-title">3D Letter Material &amp; Lighting Type</div>
                <div id="letter-type-grid" className="letter-type-list" />
              </div>

              <div className="ctrl-group">
                <div className="group-title">LED Glow Color</div>
                <div id="led-color-grid" className="color-dot-grid" />
                <label className="color-custom-row">
                  <span>Custom LED Hex Color</span>
                  <input id="inp-led-custom" type="color" defaultValue="#f6c453" />
                </label>
                <label className="color-custom-row">
                  <span>Custom Letter Face Color</span>
                  <input id="inp-face-custom" type="color" defaultValue="#f3d27a" />
                </label>
              </div>

              <div className="ctrl-group">
                <div className="group-title">3D Extrusion Depth &amp; Brightness</div>
                <div className="slider-field">
                  <div className="slider-head"><span>3D Letter Depth (Thickness)</span><strong id="val-depth">32mm</strong></div>
                  <input id="rng-depth" type="range" min="10" max="55" defaultValue="32" />
                </div>
                <div className="slider-field">
                  <div className="slider-head"><span>LED Glow Intensity</span><strong id="val-glow">85%</strong></div>
                  <input id="rng-glow" type="range" min="0" max="100" defaultValue="85" />
                </div>
              </div>
            </div>

            <div id="tab-scene" className="tab-pane" hidden>
              <div className="ctrl-group">
                <div className="group-title">Board Dimensions &amp; Live Price</div>
                <div className="slider-field">
                  <div className="slider-head"><span>Board Width</span><strong id="val-width-ft">12 ft</strong></div>
                  <input id="rng-width-ft" type="range" min="4" max="28" step="1" defaultValue="12" />
                </div>
                <div className="slider-field">
                  <div className="slider-head"><span>Board Height</span><strong id="val-height-ft">4 ft</strong></div>
                  <input id="rng-height-ft" type="range" min="2" max="8" step="0.5" defaultValue="4" />
                </div>

                <div className="estimate-card">
                  <div className="est-row"><span>Total Area</span><strong id="est-area">48 sq.ft</strong></div>
                  <div className="est-row"><span>4mm ACP Sheet + MS Frame</span><strong id="est-acp">₹13,440</strong></div>
                  <div className="est-row"><span>3D LED Letters &amp; Logo</span><strong id="est-letters">₹12,460</strong></div>
                  <div className="est-row"><span>IP67 SMPS Power + Fitting</span><strong id="est-install">₹2,500</strong></div>
                  <div className="est-total"><span>Estimated Total</span><strong id="est-total">₹28,400</strong></div>
                </div>
              </div>

              <div className="ctrl-group">
                <div className="group-title">3D Camera &amp; Wall Facade</div>
                <div className="field">
                  <span>Storefront Wall Backdrop</span>
                  <div className="seg-row" id="wall-group">
                    <button type="button" className="seg-btn is-active" data-wall="concrete">Concrete</button>
                    <button type="button" className="seg-btn" data-wall="brick">Brick</button>
                    <button type="button" className="seg-btn" data-wall="marble">Marble</button>
                    <button type="button" className="seg-btn" data-wall="studio">Studio</button>
                  </div>
                </div>
                <div className="slider-field">
                  <div className="slider-head"><span>3D Horizontal Orbit (Y)</span><strong id="val-rot-y">-14°</strong></div>
                  <input id="rng-rot-y" type="range" min="-42" max="42" defaultValue="-14" />
                </div>
                <div className="slider-field">
                  <div className="slider-head"><span>3D Vertical Tilt (X)</span><strong id="val-rot-x">6°</strong></div>
                  <input id="rng-rot-x" type="range" min="-22" max="22" defaultValue="6" />
                </div>
                <div className="cam-btn-row">
                  <button type="button" id="btn-auto-rotate" className="studio-btn studio-btn-outline">Auto-Rotate 3D</button>
                  <button type="button" id="btn-reset-angle" className="studio-btn studio-btn-outline">Reset Angle</button>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main id="stage-viewport" className="stage-viewport lighting-night wall-concrete" aria-label="Live 3D signboard preview">
          <div className="stage-overlay-top">
            <div className="spec-chips" id="live-spec-chips">
              <span id="chip-acp">Matte Charcoal ACP</span>
              <span id="chip-letter">Gold Mirror SS Backlit</span>
              <span id="chip-size">12 × 4 ft</span>
            </div>
            <div className="stage-drag-hint">Drag anywhere to rotate 3D board &amp; inspect letter depth</div>
          </div>

          <div id="scene-3d" className="scene-3d">
            <div id="board-3d" className="board-3d">
              <div className="board-face board-side-right" />
              <div className="board-face board-side-left" />
              <div className="board-face board-side-top" />
              <div className="board-face board-side-bottom" />

              <div id="board-front" className="board-face board-front">
                <div id="board-acp-surface" className="board-acp-surface has-seams has-frame">
                  <div id="board-spotlights" className="board-spotlights" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>

                <div id="sign-layout" className="sign-layout pos-left">
                  <div id="logo-3d-wrap" className="logo-3d-wrap" />
                  <div className="text-3d-stack">
                    <div id="shop-name-3d" className="extruded-text-3d" aria-live="polite" />
                    <div id="tagline-3d" className="extruded-tagline-3d" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="stage-overlay-bottom">
            <span className="preset-label">Quick Presets:</span>
            <button type="button" className="preset-chip" data-preset="jewellery">Gold Jewellery (Backlit)</button>
            <button type="button" className="preset-chip" data-preset="cafe">Wood ACP Cafe (3D Acrylic)</button>
            <button type="button" className="preset-chip" data-preset="clinic">Silver ACP Optics (LED)</button>
            <button type="button" className="preset-chip" data-preset="neon">Neon Lounge</button>
            <button type="button" className="preset-chip" data-preset="hindi">हिंदी दूकान बोर्ड</button>
          </div>
        </main>
      </div>

      <div id="quote-modal" className="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="quote-modal-title">
        <div className="modal-box">
          <div className="modal-head">
            <div>
              <h2 id="quote-modal-title">Your Custom 3D Signboard Specification</h2>
              <p>Share these exact specs with our factory team for final fabrication pricing.</p>
            </div>
            <button id="btn-close-quote" className="close-btn" aria-label="Close">✕</button>
          </div>
          <div className="modal-body">
            <pre id="quote-summary-text" className="quote-spec-box" />
            <div className="modal-actions">
              <button type="button" id="btn-copy-quote" className="studio-btn studio-btn-outline">Copy Specs</button>
              <a id="btn-whatsapp-quote" className="studio-btn studio-btn-gold" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
            </div>
          </div>
        </div>
      </div>

      <div id="studio-toast" className="studio-toast" hidden role="status" aria-live="polite" />
    </div>
  );
}
