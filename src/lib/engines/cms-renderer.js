// @ts-nocheck
const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";
/**
 * Namho Galaxy Signage — Live CMS Section & Full-Page Renderer
 * Shared between the Shopify+Elementor Visual CMS canvas and live public pages.
 */

import { SECTION_TYPES } from "./cms-data";
import { safeUrl, safeMediaUrl, safeCssColor } from "@/lib/security";

export function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSectionMeta(type) {
  return SECTION_TYPES.find((s) => s.type === type) || { label: type };
}

export function getSectionLabel(type) {
  return getSectionMeta(type).label;
}

function getTrustIcon(name) {
  const map = {
    award: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
  };
  return map[name] || map.award;
}

export function pageHref(page) {
  if (page.slug === "home") return `${BP}/`;
  if (["products", "materials", "projects", "contact"].includes(page.slug)) return `${BP}/${page.slug}/`;
  return `${BP}/page/?p=${encodeURIComponent(page.slug)}`;
}

export function renderHeaderHTML(siteData, activeSlug) {
  const { brand, pages } = siteData;
  const logoSrc = safeMediaUrl(brand.logo, `${BP}/assets/brand/namho-logo.png`);
  const navLinks = pages
    .filter((p) => p.navVisible)
    .map(
      (p) =>
        `<a href="${pageHref(p)}" class="${p.slug === activeSlug ? "is-active" : ""}">${esc(p.title)}</a>`
    )
    .join("");

  return `
  <header class="site-header">
    <div class="header-inner">
      <a href="${BP}/" class="brand-logo" aria-label="${esc(brand.name)} Home">
        <span class="brand-logo-pill">
          <img src="${esc(logoSrc)}" alt="${esc(brand.name)}" class="brand-logo-img" />
        </span>
      </a>
      <nav class="nav-links" aria-label="Main navigation">
        ${navLinks}
      </nav>
      <div class="nav-cta-group">
        <a href="${BP}/contact/" class="btn btn-black">Get Quote →</a>
        <button id="btn-mobile-menu" class="nav-menu-btn" type="button" aria-label="Toggle menu" aria-expanded="false">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
    <nav id="mobile-nav-drawer" class="mobile-nav-drawer" hidden aria-label="Mobile navigation">
      ${navLinks}
      <a href="${BP}/contact/" style="color:#9e6c08;font-weight:700;">Get Custom Quote →</a>
    </nav>
  </header>`;
}

export function renderFooterHTML(siteData) {
  const { brand, pages } = siteData;
  const logoSrc = safeMediaUrl(brand.logo, `${BP}/assets/brand/namho-logo.png`);
  const pageLinks = pages.map((p) => `<li><a href="${pageHref(p)}">${esc(p.title)}</a></li>`).join("");
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <img src="${esc(logoSrc)}" alt="${esc(brand.name)}" class="footer-brand-logo-img" />
          <p style="margin:0 0 8px;font-size:13.5px;max-width:32ch;">Signage is more than brand identification — it is a vital business asset. Est. 2009 · GST: ${esc(brand.gst)}</p>
          <div class="social-links-bar social-links-dark">
            <a href="https://www.instagram.com/namhogalaxysignage/" target="_blank" rel="noopener noreferrer" class="social-pill social-instagram" title="Instagram">IG</a>
            <a href="https://www.facebook.com/namhogalaxywavesignage" target="_blank" rel="noopener noreferrer" class="social-pill social-facebook" title="Facebook">FB</a>
            <a href="https://www.youtube.com/@NAMHOGALAXYSIGNAGE" target="_blank" rel="noopener noreferrer" class="social-pill social-youtube" title="YouTube">YT</a>
            <a href="https://www.threads.com/@namhogalaxysignage" target="_blank" rel="noopener noreferrer" class="social-pill social-threads" title="Threads">@</a>
            <a href="https://in.pinterest.com/namhogalaxysignage/" target="_blank" rel="noopener noreferrer" class="social-pill social-pinterest" title="Pinterest">P</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Pages</h4>
          <ul>${pageLinks}</ul>
        </div>
        <div class="footer-col">
          <h4>Workshops</h4>
          <ul>
            <li><strong>Jodhpur:</strong> ${esc(brand.addressJodhpur)}</li>
            <li><strong>Pali:</strong> ${esc(brand.addressPali)}</li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Direct Sales</h4>
          <ul>
            <li><a href="tel:${esc(brand.phonePrimary.replace(/\s+/g, ""))}">Mobile: ${esc(brand.phonePrimary)}</a></li>
            <li><a href="tel:${esc(brand.phoneOffice.replace(/\s+/g, ""))}">Office: ${esc(brand.phoneOffice)}</a></li>
            <li>${esc(brand.hours)}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${esc(brand.name)}. All rights reserved.</span>
        <span>Jodhpur · Pali · Barmer · Mumbai · Pan-India</span>
      </div>
    </div>
  </footer>
  <a href="https://wa.me/${esc(String(brand.whatsappDigits || "").replace(/\D/g, ""))}?text=${encodeURIComponent(`Hi ${brand.name}, I want a quote for a 3D LED & ACP signboard!`)}" class="whatsapp-fab" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.88 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
    <span>WhatsApp Quote</span>
  </a>`;
}

function ed(editable, field) {
  return editable ? ` contenteditable="true" spellcheck="false" data-inline-field="${field}"` : "";
}

function edItem(editable, listKey, idx, field) {
  return editable
    ? ` contenteditable="true" spellcheck="false" data-inline-list="${listKey}" data-inline-idx="${idx}" data-inline-field="${field}"`
    : "";
}

const LIGHTING_SVGS = {
  front: `<svg viewBox="0 0 280 130" style="width:100%;height:auto;border-radius:10px;background:#0a0c10;"><rect x="24" y="24" width="14" height="82" rx="2" fill="#334155"/><rect x="38" y="34" width="52" height="62" rx="4" fill="#1e293b" stroke="#64748b"/><rect x="86" y="34" width="10" height="62" rx="2" fill="#fff"/><g class="svg-led-pulse"><line x1="104" y1="45" x2="245" y2="30" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/><line x1="104" y1="65" x2="255" y2="65" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/><line x1="104" y1="85" x2="245" y2="100" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/></g><text x="145" y="118" fill="#cbd5e1" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="700">FORWARD BEAM · 160°</text></svg>`,
  halo: `<svg viewBox="0 0 280 130" style="width:100%;height:auto;border-radius:10px;background:#0a0c10;"><rect x="24" y="18" width="14" height="94" rx="2" fill="#27272a"/><g class="svg-led-pulse"><ellipse cx="42" cy="65" rx="18" ry="44" fill="#f5b832" opacity="0.45"/></g><line x1="38" y1="48" x2="72" y2="48" stroke="#94a3b8" stroke-width="2"/><line x1="38" y1="82" x2="72" y2="82" stroke="#94a3b8" stroke-width="2"/><rect x="72" y="34" width="44" height="62" rx="4" fill="#d99b18" stroke="#fde68a"/><text x="135" y="69" fill="#fde68a" font-family="Plus Jakarta Sans,sans-serif" font-size="10.5" font-weight="700">304 SS GOLD FACE</text><text x="135" y="118" fill="#cbd5e1" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="700">REAR HALO BOUNCE</text></svg>`,
  neon: `<svg viewBox="0 0 280 130" style="width:100%;height:auto;border-radius:10px;background:#0a0c10;"><rect x="24" y="24" width="14" height="82" rx="2" fill="#334155"/><g class="svg-led-pulse"><circle cx="90" cy="65" r="34" fill="#ec4899" opacity="0.32"/><circle cx="90" cy="65" r="22" fill="#ec4899" opacity="0.5"/></g><circle cx="90" cy="65" r="11" fill="#fff5fa" stroke="#ec4899" stroke-width="3"/><text x="138" y="69" fill="#fbcfe8" font-family="Plus Jakarta Sans,sans-serif" font-size="10.5" font-weight="700">360° SILICONE TUBE</text></svg>`
};

const DEFAULT_LIGHTING_ITEMS = [
  { diagram: "front", title: "Front-Lit Acrylic LED", description: "Direct bright glow through 3mm virgin cast acrylic with IP67 Samsung/LG LEDs." },
  { diagram: "halo", title: "SS 304 Halo / Back-Lit", description: "Raised Gold or Rose Gold 304 steel casting a luxury warm 3000K architectural halo." },
  { diagram: "neon", title: "Silicone Neon Flex", description: "Shatterproof 12V LED neon flex CNC-grooved for cafes, bars & selfie points." }
];

export function renderSectionMarkup(section, brand, { editable = false } = {}) {
  const { type, data = {}, style = {} } = section;
  const surface = ["white", "soft", "black"].includes(style.surface) ? style.surface : "white";
  const isDark = surface === "black";
  const glassCls = isDark ? "glass-dark" : "glass-light";
  const secCls = `section section-${surface}${style.hideMobile ? " cms-hide-mobile" : ""}`;
  const padY = Math.max(0, Math.min(240, Number(style.paddingY ?? 80) || 80));
  const cleanBg = safeCssColor(style.customBg);
  const cleanAccent = safeCssColor(style.accentColor);
  const inlineCss = `padding-top:${padY}px;padding-bottom:${padY}px;${cleanBg ? `background:${cleanBg};` : ""}${cleanAccent ? `--gold:${cleanAccent};--gold-bright:${cleanAccent};` : ""}`;
  const anchorAttr = style.anchorId ? ` id="${esc(String(style.anchorId).replace(/[^a-zA-Z0-9_-]/g, ""))}"` : "";
  const headAlign = style.align === "center" ? "text-align:center;margin-left:auto;margin-right:auto;" : "";

  switch (type) {
    case "hero-video": {
      const pLabel = data.primaryLabel ?? data.ctaLabel ?? "Explore 28 Products →";
      const pField = "primaryLabel" in data ? "primaryLabel" : "ctaLabel";
      const pHref = data.primaryHref ?? data.secondaryHref ?? `${BP}/products/`;
      const sLabel = data.secondaryLabel ?? "WhatsApp Quote";
      const sHref = "primaryLabel" in data ? (data.secondaryHref ?? `${BP}/contact/`) : `${BP}/contact/`;
      return `
      <section class="hero"${anchorAttr}>
        <div class="hero-video-wrap" aria-hidden="true">
          <video id="hero-bg-video" class="hero-video" autoplay muted loop playsinline preload="auto" poster="${esc(safeMediaUrl(data.posterSrc, `${BP}/assets/jewellery-board.jpg`))}">
            <source src="${esc(safeMediaUrl(data.videoSrc, `${BP}/assets/hero-bg.mp4`))}" type="video/mp4" />
          </video>
          <div class="hero-video-scrim"></div>
        </div>
        ${
          editable
            ? `<div class="cms-hero-photo-bar">
                 <button type="button" class="cms-photo-replace-btn" data-replace-photo="posterSrc">
                   📷 Replace Hero Photo
                 </button>
                 <span class="cms-photo-size-pill">1920×1080 px (16:9)</span>
               </div>`
            : ""
        }
        <div class="container hero-center">
          <p class="hero-kicker"${ed(editable, "kicker")}>${esc(data.kicker)}</p>
          <h1${ed(editable, "headline")}>${esc(data.headline)}</h1>
          <p class="hero-sub"${ed(editable, "subtitle")}>${esc(data.subtitle)}</p>
          <div class="hero-actions">
            ${
              editable
                ? `<span class="btn btn-gold"${ed(editable, pField)}>${esc(pLabel)}</span>
                   <span class="btn btn-whatsapp"${ed(editable, "secondaryLabel")}>${esc(sLabel)}</span>`
                : `<a href="${esc(safeUrl(pHref, `${BP}/products/`))}" class="btn btn-gold">${esc(pLabel)}</a>
                   <a href="${esc(safeUrl(sHref, `${BP}/contact/`))}" class="btn btn-whatsapp">${esc(sLabel)}</a>`
            }
          </div>
        </div>
      </section>`;
    }

    case "page-banner":
      return `
      <section class="page-banner${style.hideMobile ? " cms-hide-mobile" : ""}"${anchorAttr} style="${cleanBg ? `background:${cleanBg};` : ""}">
        <div class="container" style="${headAlign}">
          ${editable || data.eyebrow ? `<p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>` : ""}
          <h1${ed(editable, "headline")}>${esc(data.headline)}</h1>
          ${editable || data.subtitle ? `<p${ed(editable, "subtitle")}>${esc(data.subtitle)}</p>` : ""}
        </div>
      </section>`;

    case "trust-strip":
      return `
      <section class="trust-strip section-${surface}${style.hideMobile ? " cms-hide-mobile" : ""}"${anchorAttr} style="${inlineCss}">
        <div class="container trust-grid">
          ${(data.items || [])
            .map(
              (it, itemIdx) => `
            <div class="trust-card ${glassCls}" data-cms-item-idx="${itemIdx}" style="border-radius:${Number(style.radius ?? 16)}px">
              <span class="icon-box-badge" aria-hidden="true">${getTrustIcon(it.icon)}</span>
              <div>
                <div class="trust-num"${edItem(editable, "items", itemIdx, "value")}>${esc(it.value)}</div>
                <div class="trust-label"${edItem(editable, "items", itemIdx, "label")}>${esc(it.label)}</div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </section>`;

    case "anatomy-diagram":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
            <p${ed(editable, "subheading")}>${esc(data.subheading)}</p>
          </div>
          <div class="diagram-grid">
            <div class="diagram-stage ${glassCls}">
              <svg class="anatomy-svg" viewBox="0 0 560 400" role="img" aria-label="Exploded 5-layer LED ACP signboard anatomy diagram">
                <g class="diagram-layer" data-svg-layer="frame">
                  <polygon points="75,270 435,205 495,245 135,310" fill="#1e222b" stroke="#0a0c10" stroke-width="2"/>
                  <line x1="165" y1="254" x2="225" y2="294" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>
                  <line x1="255" y1="238" x2="315" y2="278" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>
                  <line x1="345" y1="221" x2="405" y2="261" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>
                  <text x="150" y="330" fill="${isDark ? "#cbd5e1" : "#4a505c"}" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="700">01 · MS STEEL FRAME</text>
                </g>
                <g class="diagram-layer" data-svg-layer="acp">
                  <polygon points="75,215 435,150 495,190 135,255" fill="#111318" stroke="#d99b18" stroke-width="1.8"/>
                  <line x1="195" y1="193" x2="255" y2="233" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.5"/>
                  <line x1="315" y1="172" x2="375" y2="212" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.5"/>
                  <text x="396" y="130" fill="${isDark ? "#f8fafc" : "#111318"}" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="700">02 · 4MM ACP SHEET</text>
                </g>
                <g class="diagram-layer is-active" data-svg-layer="led">
                  <g class="svg-led-pulse">
                    <ellipse cx="195" cy="176" rx="14" ry="7" fill="#f5b832" opacity="0.35"/>
                    <ellipse cx="265" cy="163" rx="14" ry="7" fill="#f5b832" opacity="0.35"/>
                    <ellipse cx="335" cy="150" rx="14" ry="7" fill="#f5b832" opacity="0.35"/>
                    <ellipse cx="400" cy="138" rx="14" ry="7" fill="#f5b832" opacity="0.35"/>
                  </g>
                  <path d="M195 176 L265 163 L335 150 L400 138" stroke="#f5b832" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
                  <circle cx="195" cy="176" r="5" fill="#fff7d6" stroke="#d99b18" stroke-width="2"/>
                  <circle cx="265" cy="163" r="5" fill="#fff7d6" stroke="#d99b18" stroke-width="2"/>
                  <circle cx="335" cy="150" r="5" fill="#fff7d6" stroke="#d99b18" stroke-width="2"/>
                  <circle cx="400" cy="138" r="5" fill="#fff7d6" stroke="#d99b18" stroke-width="2"/>
                  <text x="54" y="160" fill="#d99b18" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="700">03 · IP67 LED</text>
                </g>
                <g class="diagram-layer" data-svg-layer="letters">
                  <g transform="translate(155, 84) skewX(-18) rotate(-10)">
                    <text x="8" y="42" fill="#111318" font-family="Outfit,sans-serif" font-size="40" font-weight="800" letter-spacing="4">NAMHO</text>
                    <text x="4" y="38" fill="#ffffff" stroke="#111318" stroke-width="1.5" font-family="Outfit,sans-serif" font-size="40" font-weight="800" letter-spacing="4">NAMHO</text>
                  </g>
                  <text x="155" y="48" fill="${isDark ? "#f8fafc" : "#111318"}" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="700">04 · 3D EXTRUDED LETTERS (15–55MM)</text>
                </g>
                <g class="diagram-layer" data-svg-layer="smps">
                  <rect x="424" y="286" width="94" height="44" rx="8" fill="#111318" stroke="#f5b832" stroke-width="2"/>
                  <text x="471" y="313" text-anchor="middle" fill="#f5b832" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">12V SMPS</text>
                  <path d="M424 308 C395 308, 395 258, 375 245" stroke="#d99b18" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
                </g>
              </svg>
            </div>
            <div class="layer-list">
              ${(data.layers || [])
                .map(
                  (l, idx) =>
                    editable
                      ? `<div class="layer-btn${idx === 2 ? " is-active" : ""}" data-layer-btn="${esc(l.id)}" data-cms-item-idx="${idx}">
                           <span class="layer-num">${esc(l.num)}</span>
                           <div><strong${edItem(editable, "layers", idx, "title")}>${esc(l.title)}</strong><span${edItem(editable, "layers", idx, "desc")}>${esc(l.desc)}</span></div>
                         </div>`
                      : `<button type="button" class="layer-btn${idx === 2 ? " is-active" : ""}" data-layer-btn="${esc(l.id)}">
                           <span class="layer-num">${esc(l.num)}</span>
                           <div><strong>${esc(l.title)}</strong><span>${esc(l.desc)}</span></div>
                         </button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>`;

    case "products-grid":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
            ${editable || data.subheading ? `<p${ed(editable, "subheading")}>${esc(data.subheading)}</p>` : ""}
          </div>
          <div class="cards-3">
            ${(data.items || [])
              .map(
                (it, itemIdx) => `
              <article class="feature-card ${glassCls}" data-cms-item-idx="${itemIdx}" style="border-radius:${Math.max(0, Math.min(48, Number(style.radius ?? 16) || 16))}px">
                ${
                  it.image
                    ? `<div class="cms-photo-box" style="margin-bottom:12px;">
                         <img src="${esc(safeMediaUrl(it.image, `${BP}/assets/products/acp-led-showroom.jpg`))}" alt="${esc(it.title)}" loading="lazy" />
                         ${
                           editable
                             ? `<div class="cms-photo-overlay">
                                  <button type="button" class="cms-photo-replace-btn" data-replace-item-photo="${itemIdx}">📷 Replace Photo</button>
                                  <span class="cms-photo-size-pill">1200×800 px (3:2)</span>
                                </div>`
                             : ""
                         }
                       </div>`
                    : `<div class="swatch-bar" style="background:${esc(safeCssColor(it.swatchBg, "#141619"))};color:${esc(safeCssColor(it.swatchColor, "#fff"))};">${esc(it.badge)}</div>`
                }
                <h3${edItem(editable, "items", itemIdx, "title")}>${esc(it.title)}</h3>
                <p${edItem(editable, "items", itemIdx, "description")}>${esc(it.description)}</p>
                <div class="card-foot">
                  <span${edItem(editable, "items", itemIdx, "price")}>${esc(it.price)}</span>
                  ${
                    editable
                      ? `<span style="color:var(--gold);font-weight:700;"${edItem(editable, "items", itemIdx, "linkLabel")}>${esc(it.linkLabel || "Get Quote →")}</span>`
                      : `<a href="${esc(safeUrl(it.linkHref, `${BP}/contact/`))}" style="color:var(--gold);">${esc(it.linkLabel || "Get Quote →")}</a>`
                  }
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`;

    case "lighting-diagram": {
      const lightItems = Array.isArray(data.items) && data.items.length ? data.items : DEFAULT_LIGHTING_ITEMS;
      const svgKeys = ["front", "halo", "neon"];
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
            <p${ed(editable, "subheading")}>${esc(data.subheading)}</p>
          </div>
          <div class="cards-3">
            ${lightItems
              .map(
                (it, itemIdx) => `
              <article class="feature-card ${glassCls}" data-cms-item-idx="${itemIdx}" style="border-radius:${Math.max(0, Math.min(48, Number(style.radius ?? 16) || 16))}px">
                ${LIGHTING_SVGS[it.diagram] || LIGHTING_SVGS[svgKeys[itemIdx % svgKeys.length]]}
                <h3${edItem(editable, "items", itemIdx, "title")}>${esc(it.title)}</h3>
                <p${edItem(editable, "items", itemIdx, "description")}>${esc(it.description)}</p>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`;
    }

    case "acp-finishes":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
            <p${ed(editable, "subheading")}>${esc(data.subheading)}</p>
          </div>
          <div class="steps-4">
            ${(data.items || [])
              .map(
                (it, itemIdx) => `
              <article class="feature-card ${glassCls}" data-cms-item-idx="${itemIdx}">
                ${
                  it.image
                    ? `<div class="cms-photo-box" style="margin-bottom:10px;">
                         <img src="${esc(safeMediaUrl(it.image, `${BP}/assets/products/acp-building-elevation.jpg`))}" alt="${esc(it.name)}" style="height:120px;" loading="lazy" />
                         ${
                           editable
                             ? `<div class="cms-photo-overlay">
                                  <button type="button" class="cms-photo-replace-btn" data-replace-item-photo="${itemIdx}">📷 Replace Photo</button>
                                  <span class="cms-photo-size-pill">800×500 px</span>
                                </div>`
                             : ""
                         }
                       </div>`
                    : `<div class="swatch-bar" style="background:${esc(safeCssColor(it.bg, "#141619"))};color:${esc(safeCssColor(it.color, "#fff"))};">${esc(it.badge)}</div>`
                }
                <h3${edItem(editable, "items", itemIdx, "name")}>${esc(it.name)}</h3>
                <p${edItem(editable, "items", itemIdx, "desc")}>${esc(it.desc)}</p>
                <div class="card-foot"><a href="${BP}/contact/" style="color:var(--gold);">Get Quote →</a></div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`;

    case "projects-gallery":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
          </div>
          ${
            data.showFilters
              ? `<div class="filter-row" role="group">
                   <button type="button" class="filter-btn is-active" data-filter="all">All Projects</button>
                   <button type="button" class="filter-btn" data-filter="jewellery">Jewellery</button>
                   <button type="button" class="filter-btn" data-filter="cafe">Cafe &amp; Food</button>
                   <button type="button" class="filter-btn" data-filter="retail">Retail &amp; Clinics</button>
                 </div>`
              : ""
          }
          <div class="cards-3">
            ${(data.items || [])
              .map(
                (it, itemIdx) => `
              <article class="project-card ${glassCls}" data-category="${esc(it.category || "retail")}" data-cms-item-idx="${itemIdx}">
                <div class="cms-photo-box" style="border-radius:0;">
                  <img src="${esc(safeMediaUrl(it.image, `${BP}/assets/jewellery-board.jpg`))}" alt="${esc(it.title)}" loading="lazy" />
                  ${
                    editable
                      ? `<div class="cms-photo-overlay">
                           <button type="button" class="cms-photo-replace-btn" data-replace-item-photo="${itemIdx}">📷 Replace Photo</button>
                           <span class="cms-photo-size-pill">1200×800 px (3:2)</span>
                         </div>`
                      : ""
                  }
                </div>
                <div class="project-body">
                  <span class="project-spec"${edItem(editable, "items", itemIdx, "spec")}>${esc(it.spec)}</span>
                  <h3${edItem(editable, "items", itemIdx, "title")}>${esc(it.title)}</h3>
                  <p${edItem(editable, "items", itemIdx, "description")}>${esc(it.description)}</p>
                  <div class="card-foot" style="margin-top:10px;">
                    <span${edItem(editable, "items", itemIdx, "city")}>${esc(it.city || "India")}</span>
                    <a href="${esc(safeUrl(it.studioUrl, `${BP}/contact/`))}" style="color:var(--gold);">Request Similar Quote →</a>
                  </div>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`;

    case "testimonials":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
          </div>
          <div class="cards-2">
            ${(data.items || [])
              .map(
                (t, itemIdx) => `
              <article class="feature-card ${glassCls}" data-cms-item-idx="${itemIdx}">
                <div style="color:var(--gold-bright);letter-spacing:2px;">★★★★★</div>
                <p${edItem(editable, "items", itemIdx, "quote")}>${esc(t.quote)}</p>
                <div class="card-foot">
                  <strong${edItem(editable, "items", itemIdx, "author")}>${esc(t.author)}</strong>
                  <span${edItem(editable, "items", itemIdx, "role")}>${esc(t.role)}</span>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`;

    case "faq":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
          </div>
          <div class="faq-stack">
            ${(data.items || [])
              .map(
                (it, i) =>
                  editable
                    ? `<div class="faq-item ${glassCls}" data-cms-item-idx="${i}" style="padding:16px 20px;">
                         <div style="font-weight:700;font-size:1.02rem;margin-bottom:8px;"${edItem(editable, "items", i, "question")}>${esc(it.question)}</div>
                         <p style="margin:0;opacity:0.9;"${edItem(editable, "items", i, "answer")}>${esc(it.answer)}</p>
                       </div>`
                    : `<details class="faq-item ${glassCls}"${i === 0 ? " open" : ""}>
                         <summary>${esc(it.question)}</summary>
                         <p>${esc(it.answer)}</p>
                       </details>`
              )
              .join("")}
          </div>
        </div>
      </section>`;

    case "contact-block":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="section-head" style="${headAlign}">
            <p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>
            <h2${ed(editable, "heading")}>${esc(data.heading)}</h2>
            <p${ed(editable, "subheading")}>${esc(data.subheading)}</p>
          </div>
          <div class="contact-grid">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="trust-card ${glassCls}">
                <span class="icon-box-badge">${getTrustIcon("clock")}</span>
                <div><strong>Jodhpur Head Office &amp; Factory</strong><div class="trust-label">${esc(brand.addressJodhpur)}</div></div>
              </div>
              <div class="trust-card ${glassCls}">
                <span class="icon-box-badge">${getTrustIcon("layers")}</span>
                <div><strong>Pali Branch</strong><div class="trust-label">${esc(brand.addressPali)}</div></div>
              </div>
              <div class="trust-card ${glassCls}">
                <span class="icon-box-badge">${getTrustIcon("award")}</span>
                <div><strong>Mumbai Office</strong><div class="trust-label">${esc(brand.addressMumbai)}</div></div>
              </div>
              <div class="trust-card ${glassCls}">
                <span class="icon-box-badge">${getTrustIcon("shield")}</span>
                <div><strong>Direct Phone &amp; WhatsApp</strong><div class="trust-label">${esc(brand.phonePrimary)} · Office: ${esc(brand.phoneOffice)} · GST: ${esc(brand.gst)}</div></div>
              </div>
            </div>
            <form class="form-box ${glassCls}" id="quote-form">
              <div class="form-field"><label>Your Name / Shop Name</label><input id="q-name" type="text" placeholder="e.g. Sharma Jewellers" required /></div>
              <div class="form-field"><label>Phone / WhatsApp</label><input id="q-phone" type="tel" placeholder="+91 98XXX XXXXX" required /></div>
              <div class="form-field"><label>Board Type</label><select id="q-type"><option>ACP LED Sign Board &amp; Elevation</option><option>3D Acrylic &amp; Golden LED Letters</option><option>S.S. 304 Gold / Rose Gold Letters</option><option>Custom Silicone Neon &amp; Glow Sign Board</option><option>P10 Running / Pixel LED Display</option><option>Flex Printing / UV Printing / LED Name Plate</option></select></div>
              <div class="form-field"><label>Size &amp; City</label><textarea id="q-notes" rows="3" placeholder="e.g. 12×4 ft signboard in Jodhpur"></textarea></div>
              <button type="submit" class="btn btn-black" id="q-submit-btn">Send Factory Quote Request</button>
              <a id="q-wa-direct" class="btn btn-gold" target="_blank" rel="noopener noreferrer" hidden>Open in WhatsApp →</a>
            </form>
          </div>
        </div>
      </section>`;

    case "cta-band":
      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}">
        <div class="container">
          <div class="${glassCls}" style="padding:44px 30px;text-align:center;max-width:860px;margin:0 auto;">
            ${editable || data.eyebrow ? `<p class="eyebrow" style="justify-content:center;"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>` : ""}
            <h2 style="font-family:var(--font-display);font-size:clamp(1.75rem,3.3vw,2.5rem);letter-spacing:-0.03em;margin:0 0 12px;"${ed(editable, "heading")}>${esc(data.heading)}</h2>
            <p style="max-width:56ch;margin:0 auto 24px;"${ed(editable, "body")}>${esc(data.body)}</p>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:12px;">
              ${
                editable
                  ? `<span class="btn ${isDark ? "btn-gold" : "btn-black"}"${ed(editable, "primaryLabel")}>${esc(data.primaryLabel || "Primary Button")}</span>
                     <span class="btn ${isDark ? "btn-outline-light" : "btn-outline-dark"}"${ed(editable, "secondaryLabel")}>${esc(data.secondaryLabel || "Secondary Button")}</span>`
                  : `${data.primaryLabel ? `<a href="${esc(safeUrl(data.primaryHref, `${BP}/contact/`))}" class="btn ${isDark ? "btn-gold" : "btn-black"}">${esc(data.primaryLabel)}</a>` : ""}
                     ${data.secondaryLabel ? `<a href="${esc(safeUrl(data.secondaryHref, `${BP}/contact/`))}" class="btn ${isDark ? "btn-outline-light" : "btn-outline-dark"}">${esc(data.secondaryLabel)}</a>` : ""}`
              }
            </div>
          </div>
        </div>
      </section>`;

    case "products-catalog": {
      const items = Array.isArray(data.items) ? data.items : [];
      const cats = Array.from(new Set(items.map((it) => it.category).filter(Boolean)));
      const waDigits = String(brand?.whatsappDigits || "917688817000").replace(/\D/g, "") || "917688817000";
      const showSearch = data.showSearch !== false;
      const showFilters = data.showFilters !== false;
      const showSpecTable = data.showSpecTable !== false;
      const curYear = new Date().getFullYear();

      const cardsHTML = items
        .map((it, itemIdx) => {
          const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(`Hi ${brand?.name || "Namho Galaxy Signage"}, I want a custom quote & samples for "${it.name || "Signboard"}".`)}`;
          const specsList = Array.isArray(it.specs) ? it.specs : [];
          const searchBlob = `${it.name || ""} ${it.category || ""} ${it.badge || ""} ${it.description || ""} ${it.bestFor || ""}`.toLowerCase();
          return `
            <article class="feature-card ${glassCls}" data-cms-item-idx="${itemIdx}" data-prod-cat="${esc(it.category || "")}" data-prod-search="${esc(searchBlob)}" style="display:flex;flex-direction:column;border-radius:${Math.max(0, Math.min(48, Number(style.radius ?? 16) || 16))}px">
              <div class="product-photo-wrap cms-photo-box" style="margin-bottom:14px;">
                <img src="${esc(safeMediaUrl(it.image, `${BP}/assets/products/acp-led-showroom.jpg`))}" alt="${esc(it.name || "Signage Product")}" loading="lazy" />
                <span class="product-photo-badge"${edItem(editable, "items", itemIdx, "badge")}>${esc(it.badge || "CUSTOM")}</span>
                <span class="product-photo-cat">${esc(it.category || "Signage")}</span>
                ${
                  editable
                    ? `<div class="cms-photo-overlay">
                         <button type="button" class="cms-photo-replace-btn" data-replace-item-photo="${itemIdx}">📷 Replace Photo</button>
                         <span class="cms-photo-size-pill">1200×800 px (3:2)</span>
                       </div>`
                    : ""
                }
              </div>
              <h3 style="margin:0 0 6px;"${edItem(editable, "items", itemIdx, "name")}>${esc(it.name)}</h3>
              <p style="margin:0 0 12px;font-size:13.8px;line-height:1.55;"${edItem(editable, "items", itemIdx, "description")}>${esc(it.description)}</p>
              <ul style="list-style:none;margin:0 0 14px;padding:10px 12px;border-radius:10px;background:${isDark ? "rgba(255,255,255,0.06)" : "rgba(17,19,24,0.035)"};display:grid;gap:6px;font-size:12.5px;">
                ${specsList
                  .map(
                    (s) =>
                      `<li style="display:flex;align-items:flex-start;gap:6px;"><span style="color:#d99b18;font-weight:800;">✓</span><span><strong>${esc(s.label)}:</strong> ${esc(s.value)}</span></li>`
                  )
                  .join("")}
                <li style="display:flex;align-items:center;gap:6px;opacity:0.82;">
                  <span>⏱</span>
                  <span><strong>Dispatch:</strong> <span${edItem(editable, "items", itemIdx, "delivery")}>${esc(it.delivery || "3–5 Working Days")}</span></span>
                </li>
              </ul>
              <div style="margin-top:auto;display:flex;padding-top:10px;border-top:1px solid ${isDark ? "rgba(255,255,255,0.12)" : "var(--border-light)"};">
                ${
                  editable
                    ? `<span class="btn btn-whatsapp btn-sm" style="flex:1 1 auto;">Request Custom Quote</span>`
                    : `<a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" style="flex:1 1 auto;">Request Custom Quote</a>`
                }
              </div>
            </article>`;
        })
        .join("");

      const matrixHTML = showSpecTable
        ? `
        <section class="section section-soft" style="padding-top:64px;padding-bottom:64px;">
          <div class="container">
            <div class="section-head" style="${headAlign}">
              <p class="eyebrow"${ed(editable, "matrixEyebrow")}>${esc(data.matrixEyebrow || `${curYear} COMPLETE SIGNAGE MATRIX`)}</p>
              <h2${ed(editable, "matrixHeading")}>${esc(data.matrixHeading || `Namho Galaxy Signage Product Specifications (${curYear})`)}</h2>
            </div>
            <div class="pricing-table-wrap glass-light">
              <table class="pricing-table">
                <thead>
                  <tr>
                    <th>Product / Signage Type</th>
                    <th>Category</th>
                    <th>Quotation</th>
                    <th>Dispatch Time</th>
                    <th>Best Suited For</th>
                  </tr>
                </thead>
                <tbody>
                  ${items
                    .map(
                      (p) => `
                    <tr>
                      <td><strong>${esc(p.name)}</strong></td>
                      <td>${esc(p.category)}</td>
                      <td class="pricing-price-cell">Custom Quote</td>
                      <td style="white-space:nowrap;">${esc(p.delivery || "3–5 Working Days")}</td>
                      <td>${esc(p.bestFor || "")}</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>`
        : "";

      return `
      <section class="${secCls}"${anchorAttr} style="${inlineCss}" data-catalog-section="1">
        <div class="container">
          ${
            editable || data.eyebrow || data.heading || data.subheading
              ? `<div class="section-head" style="${headAlign}">
                   ${editable || data.eyebrow ? `<p class="eyebrow"${ed(editable, "eyebrow")}>${esc(data.eyebrow)}</p>` : ""}
                   ${editable || data.heading ? `<h2${ed(editable, "heading")}>${esc(data.heading)}</h2>` : ""}
                   ${editable || data.subheading ? `<p${ed(editable, "subheading")}>${esc(data.subheading)}</p>` : ""}
                 </div>`
              : ""
          }
          ${
            showSearch || showFilters
              ? `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:24px;">
                   ${
                     showSearch
                       ? `<div style="position:relative;flex:1 1 280px;max-width:420px;">
                            <input type="text" class="city-finder-input" data-catalog-search="1" style="width:100%;" placeholder="Search ${items.length} signage products, materials or services..." aria-label="Search signage products" ${editable ? "disabled" : ""} />
                          </div>`
                       : ""
                   }
                   ${
                     showFilters
                       ? `<div style="display:flex;flex-wrap:wrap;gap:6px;" role="group" aria-label="Filter by product category">
                            <button type="button" class="btn btn-sm btn-black" data-catalog-cat="All">All (${items.length})</button>
                            ${cats
                              .map(
                                (cat) =>
                                  `<button type="button" class="btn btn-sm btn-outline-dark" data-catalog-cat="${esc(cat)}">${esc(cat)}</button>`
                              )
                              .join("")}
                          </div>`
                       : ""
                   }
                 </div>`
              : ""
          }
          <div class="cards-3" data-catalog-grid="1">
            ${cardsHTML}
          </div>
          <div class="glass-light" data-catalog-empty="1" hidden style="padding:32px;text-align:center;margin-top:18px;">
            <p style="margin:0 0 12px;">No product matched your search. We also manufacture 100% custom signage designs!</p>
            <a href="https://wa.me/${esc(waDigits)}?text=${encodeURIComponent(`Hi ${brand?.name || "Namho Galaxy Signage"}, I am looking for a custom signboard.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Ask Factory on WhatsApp</a>
          </div>
        </div>
      </section>${matrixHTML}`;
    }

    default:
      return "";
  }
}

export function exportPageToStandaloneHTML(siteData, page) {
  const sectionsHTML = page.sections
    .filter((s) => !s.hidden)
    .map((s) => renderSectionMarkup(s, siteData.brand, { editable: false }))
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(page.seoTitle || page.title)}</title>
  <meta name="description" content="${esc(page.seoDescription || "")}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./css/site.css" />
</head>
<body>
${renderHeaderHTML(siteData, page.slug)}
<main>
${sectionsHTML}
</main>
${renderFooterHTML(siteData)}
<script src="./js/site.js"></script>
</body>
</html>
`;
}
