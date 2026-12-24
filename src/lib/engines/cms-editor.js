// @ts-nocheck
/**
 * Namho Galaxy Signage — Shopify Theme Editor + Elementor Visual CMS Controller
 */

import {
  CMSStore,
  SECTION_TYPES,
  CMS_GALLERY_ASSETS,
  CMS_PHOTO_SPECS,
  PRODUCT_CATEGORIES,
  ensureRequiredPages
} from "./cms-data";
import {
  exportPageToStandaloneHTML,
  getSectionLabel,
  pageHref,
  renderFooterHTML,
  renderHeaderHTML,
  renderSectionMarkup
} from "./cms-renderer";
import { safeMediaUrl } from "@/lib/security";
import { withBasePath } from "@/data/site";
import { invalidateCmsLiveCache } from "@/lib/cms-live";

export function initCmsEditorEngine() {
  const shell = document.querySelector(".cms-shell");
  if (!shell || shell.dataset.cmsReady === "1") return () => {};
  shell.dataset.cmsReady = "1";


const store = new CMSStore();

// DOM Refs
const selPage = document.getElementById("sel-page");
const linkLiveSite = document.getElementById("link-live-site");
const btnNewPage = document.getElementById("btn-new-page");
const btnNewPageSide = document.getElementById("btn-new-page-side");
const btnUndo = document.getElementById("btn-undo");
const btnRedo = document.getElementById("btn-redo");
const btnExportHtml = document.getElementById("btn-export-html");
const btnPublish = document.getElementById("btn-publish");

const secListEl = document.getElementById("cms-sec-list");
const btnToggleAddSec = document.getElementById("btn-toggle-add-sec");
const catalogBox = document.getElementById("cms-catalog-box");
const pagesListEl = document.getElementById("cms-pages-list");
const pageSeoBox = document.getElementById("cms-page-seo-box");
const brandFormEl = document.getElementById("cms-brand-form");

const viewportEl = document.getElementById("cms-viewport");
const canvasEl = document.getElementById("cms-canvas");
const inspHeading = document.getElementById("insp-heading");
const inspBody = document.getElementById("cms-insp-body");
const btnInspDup = document.getElementById("btn-insp-dup");
const btnInspDel = document.getElementById("btn-insp-del");

const modalNewPage = document.getElementById("modal-new-page");
const formNewPage = document.getElementById("form-new-page");
const modalExport = document.getElementById("modal-export");
const expTitle = document.getElementById("exp-title");
const expCode = document.querySelector("#exp-code code");
const inpImportJson = document.getElementById("inp-import-json");
const toastEl = document.getElementById("cms-toast");

let activeInspTab = "content";
let dragFromIdx = null;
let toastTimer = null;
let userHasEdited = false;

function toast(msg, ms = 2800) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.hidden = true), ms);
}

async function uploadImageToServer(dataUrl) {
  try {
    const res = await fetch(withBasePath("/api/cms/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ action: "upload-image", dataUrl })
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.ok && json.url) return json.url;
    }
  } catch {
    // Static host fallback — keep compressed data URL
  }
  return dataUrl;
}

function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "className") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== undefined && v !== null) n.setAttribute(k, String(v));
  }
  for (const c of Array.isArray(children) ? children : [children]) {
    if (c == null) continue;
    n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return n;
}

function fieldInput(label, val, onChange, { area = false, rows = 3, type = "text", placeholder = "", inspKey = "" } = {}) {
  const inp = el(area ? "textarea" : "input", {
    className: area ? "cms-textarea" : "cms-input",
    ...(area ? { rows } : { type }),
    ...(inspKey ? { "data-insp-key": inspKey } : {}),
    placeholder
  });
  inp.value = val ?? "";
  let rec = false;
  inp.addEventListener("input", () => {
    onChange(inp.value, !rec);
    rec = true;
  });
  inp.addEventListener("blur", () => (rec = false));
  return el("div", { className: "cms-field" }, [el("label", { text: label }), inp]);
}

function fieldSelect(label, val, opts, onChange) {
  const sel = el("select", { className: "cms-select" });
  const normalizedOpts = opts.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  if (val && !normalizedOpts.some((o) => o.value === val)) {
    normalizedOpts.unshift({ value: val, label: val });
  }
  normalizedOpts.forEach((o) => {
    const opt = el("option", { value: o.value, text: o.label });
    if (String(o.value) === String(val)) opt.selected = true;
    sel.appendChild(opt);
  });
  sel.addEventListener("change", () => onChange(sel.value, true));
  return el("div", { className: "cms-field" }, [el("label", { text: label }), sel]);
}

function compressUploadedImage(file, spec) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\/(png|jpe?g|webp)$/i.test(file.type)) {
      reject(new Error("Please upload a JPG, PNG, or WEBP image."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read selected image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const maxW = spec?.maxW || 1200;
        const maxH = spec?.maxH || 800;
        const scale = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const usePng = Boolean(spec?.preservePng || file.type === "image/png");
        const dataUrl = usePng
          ? canvas.toDataURL("image/png")
          : canvas.toDataURL("image/jpeg", 0.84);
        resolve({ dataUrl, width: w, height: h });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function fieldImage(label, val, spec, onChange, { photoKey = "" } = {}) {
  const safeVal = safeMediaUrl(val, "");
  const thumb = el("img", {
    className: "cms-img-thumb",
    src: safeVal || CMS_GALLERY_ASSETS[0].src,
    alt: label
  });
  const liveDim = el("span", {
    className: "cms-img-live-dim",
    text: safeVal ? "Reading current size…" : "No photo set (using color swatch)"
  });
  const syncLiveDim = () => {
    if (safeVal && thumb.naturalWidth && thumb.naturalHeight) {
      liveDim.textContent = `Current: ${thumb.naturalWidth} × ${thumb.naturalHeight} px`;
    }
  };
  thumb.addEventListener("load", syncLiveDim);
  if (thumb.complete) syncLiveDim();

  const fileInput = el("input", {
    type: "file",
    accept: "image/png,image/jpeg,image/webp",
    hidden: "true"
  });
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      toast("Uploading photo…", 4000);
      const { dataUrl, width, height } = await compressUploadedImage(file, spec);
      const finalUrl = await uploadImageToServer(dataUrl);
      onChange(finalUrl, true);
      toast(`✓ Photo replaced (${width} × ${height} px)`);
    } catch (err) {
      toast(err.message || "Photo upload failed", 4500);
    } finally {
      fileInput.value = "";
    }
  });

  const urlInp = el("input", {
    className: "cms-input",
    type: "text",
    placeholder: "Paste image URL (https://... or /assets/...)"
  });
  urlInp.value = safeVal.startsWith("data:") ? "(Uploaded local photo — paste URL to override)" : safeVal;
  urlInp.addEventListener("change", () => {
    const raw = urlInp.value.trim();
    if (!raw || raw.startsWith("(Uploaded")) return;
    const cleaned = safeMediaUrl(raw, "");
    if (!cleaned) {
      toast("Invalid image URL. Use https:// or /assets/...");
      return;
    }
    onChange(cleaned, true);
    toast("Photo URL updated");
  });

  const galleryGrid = el("div", { className: "cms-gallery-grid", hidden: "true" });
  CMS_GALLERY_ASSETS.forEach((asset) => {
    const btn = el(
      "button",
      {
        type: "button",
        className: `cms-gallery-thumb${safeVal === asset.src ? " is-active" : ""}`,
        title: `Use ${asset.label}`,
        onClick: () => {
          onChange(asset.src, true);
          toast(`Selected "${asset.label}"`);
        }
      },
      [el("img", { src: asset.src, alt: asset.label, loading: "lazy" }), el("span", { text: asset.label })]
    );
    galleryGrid.appendChild(btn);
  });

  const btnGallery = el("button", {
    type: "button",
    className: "cms-btn",
    text: "🖼 Gallery",
    onClick: () => {
      galleryGrid.hidden = !galleryGrid.hidden;
    }
  });

  const btnUpload = el("button", {
    type: "button",
    className: "cms-btn cms-btn-dark",
    text: "📤 Upload Photo",
    onClick: () => fileInput.click()
  });

  const box = el(
    "div",
    {
      className: "cms-img-editor",
      ...(photoKey ? { "data-photo-editor": photoKey } : {})
    },
    [
      el("div", { className: "cms-img-preview-row" }, [
        thumb,
        el("div", { className: "cms-img-meta" }, [
          el("div", {
            className: "cms-img-spec-badge",
            text: `📐 Recommended: ${spec?.recommended || "1200 × 800 px (3:2) · JPG/WEBP · Max 300 KB"}`
          }),
          liveDim
        ])
      ]),
      el("div", { className: "cms-img-btn-row" }, [btnUpload, btnGallery]),
      urlInp,
      galleryGrid,
      fileInput
    ]
  );

  return el("div", { className: "cms-field" }, [el("label", { text: label }), box]);
}

function fieldSeg(label, val, opts, onChange) {
  return el("div", { className: "cms-field" }, [
    el("label", { text: label }),
    el(
      "div",
      { className: "cms-seg" },
      opts.map((o) =>
        el("button", {
          type: "button",
          className: String(o.value) === String(val) ? "is-active" : "",
          text: o.label,
          onClick: () => onChange(o.value)
        })
      )
    )
  ]);
}

function fieldGroup(title, children, actionNode = null) {
  return el("div", { className: "cms-group" }, [
    el("div", { className: "cms-group-head" }, [el("span", { text: title }), actionNode]),
    ...children
  ]);
}

// =========================================================================
// RENDER LEFT PANEL: SECTIONS CATALOG, OUTLINE, PAGES & SITE INFO
// =========================================================================
function revealAndFocusSection(secId, toastMsg = null) {
  if (toastMsg) toast(toastMsg);
  requestAnimationFrame(() => {
    const selEl = canvasEl.querySelector(`[data-cms-sec="${secId}"]`);
    if (selEl) selEl.scrollIntoView({ behavior: "smooth", block: "center" });
    focusInspectorEditor();
  });
}

function buildSectionCatalog() {
  catalogBox.innerHTML = "";
  SECTION_TYPES.forEach((st) => {
    const btn = el("button", {
      type: "button",
      className: "cms-catalog-btn",
      onClick: () => {
        const added = store.addSection(st.type);
        catalogBox.hidden = true;
        if (added) revealAndFocusSection(added.id, `Added ${st.label} — edit text directly or in right panel`);
      }
    }, [el("strong", { text: `+ ${st.label}` }), el("span", { text: st.desc })]);
    catalogBox.appendChild(btn);
  });
}

function renderPageSelector() {
  selPage.innerHTML = "";
  store.data.pages.forEach((p) => {
    const opt = el("option", { value: p.id, text: `Page: ${p.title}` });
    if (p.id === store.activePageId) opt.selected = true;
    selPage.appendChild(opt);
  });
  const active = store.getActivePage();
  if (active) linkLiveSite.href = pageHref(active);
}

function renderSectionsOutline() {
  const page = store.getActivePage();
  secListEl.innerHTML = "";
  if (!page || !page.sections.length) {
    secListEl.appendChild(el("li", { style: "font-size:12px;color:#78808e;padding:10px 2px;", text: "No sections yet. Click + Add Section below." }));
    return;
  }

  page.sections.forEach((sec, idx) => {
    const title = sec.data?.headline || sec.data?.heading || getSectionLabel(sec.type);
    const li = el("li", {
      className: `cms-sec-row${sec.id === store.selectedSectionId ? " is-selected" : ""}${sec.hidden ? " is-hidden" : ""}`,
      draggable: "true"
    });
    li.innerHTML = `
      <span style="cursor:grab;color:#78808e" title="Drag to reorder">⋮⋮</span>
      <span class="cms-sec-info">
        <span class="cms-sec-name"></span>
        <span class="cms-sec-type">${getSectionLabel(sec.type)}</span>
      </span>
      <span class="cms-row-actions">
        <button type="button" class="cms-mini-icon" data-a="dup" title="Duplicate section">⧉</button>
        <button type="button" class="cms-mini-icon" data-a="vis" title="${sec.hidden ? "Show" : "Hide"}">${sec.hidden ? "○" : "●"}</button>
        <button type="button" class="cms-mini-icon danger" data-a="del" title="Delete">✕</button>
      </span>
    `;
    li.querySelector(".cms-sec-name").textContent = title;

    li.addEventListener("click", (e) => {
      const act = e.target.closest("[data-a]")?.dataset.a;
      if (act) {
        e.stopPropagation();
        if (act === "dup") {
          const copy = store.duplicateSection(sec.id);
          if (copy) revealAndFocusSection(copy.id, "Section duplicated — edit text now");
        }
        if (act === "vis") store.toggleSectionVisibility(sec.id);
        if (act === "del") {
          store.deleteSection(sec.id);
          toast("Section removed");
        }
        return;
      }
      store.selectSection(sec.id);
      canvasEl.querySelector(`[data-cms-sec="${sec.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    li.addEventListener("dragstart", () => (dragFromIdx = idx));
    li.addEventListener("dragend", () => {
      dragFromIdx = null;
      secListEl.querySelectorAll(".drag-over").forEach((n) => n.classList.remove("drag-over"));
    });
    li.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (dragFromIdx !== null && dragFromIdx !== idx) li.classList.add("drag-over");
    });
    li.addEventListener("dragleave", () => li.classList.remove("drag-over"));
    li.addEventListener("drop", (e) => {
      e.preventDefault();
      li.classList.remove("drag-over");
      if (dragFromIdx !== null && dragFromIdx !== idx) {
        store.moveSection(dragFromIdx, idx);
        toast("Reordered section");
      }
    });

    secListEl.appendChild(li);
  });
}

function renderPagesPanel() {
  pagesListEl.innerHTML = "";
  store.data.pages.forEach((p) => {
    const card = el("div", {
      className: `cms-page-card${p.id === store.activePageId ? " is-active" : ""}`,
      onClick: () => store.selectPage(p.id)
    }, [
      el("div", { style: "min-width:0;flex:1" }, [
        el("div", { style: "font-weight:700;font-size:12.5px;", text: p.title }),
        el("div", { style: "font-size:10.5px;color:#78808e;", text: `/${p.slug} · ${p.sections.length} sections` })
      ]),
      el("div", { style: "display:flex;gap:2px;" }, [
        el("button", {
          type: "button",
          className: "cms-mini-icon",
          title: "Duplicate page",
          text: "⧉",
          onClick: (e) => {
            e.stopPropagation();
            store.duplicatePage(p.id);
            toast("Duplicated page");
          }
        }),
        store.data.pages.length > 1
          ? el("button", {
              type: "button",
              className: "cms-mini-icon danger",
              title: "Delete page",
              text: "✕",
              onClick: (e) => {
                e.stopPropagation();
                store.deletePage(p.id);
                toast("Deleted page");
              }
            })
          : null
      ])
    ]);
    pagesListEl.appendChild(card);
  });

  // Active Page SEO & Navbar Settings
  const active = store.getActivePage();
  pageSeoBox.innerHTML = "";
  if (!active) return;

  const navToggle = el("input", { type: "checkbox" });
  navToggle.checked = Boolean(active.navVisible);
  navToggle.addEventListener("change", () => store.updatePageMeta(active.id, { navVisible: navToggle.checked }, true));

  pageSeoBox.appendChild(
    fieldGroup(`SEO & Settings · ${active.title}`, [
      fieldInput("Page Name", active.title, (v, rec) => store.updatePageMeta(active.id, { title: v }, rec)),
      fieldInput("SEO Meta Title", active.seoTitle, (v, rec) => store.updatePageMeta(active.id, { seoTitle: v }, rec)),
      fieldInput("SEO Meta Description", active.seoDescription, (v, rec) => store.updatePageMeta(active.id, { seoDescription: v }, rec), { area: true, rows: 3 }),
      el("label", { style: "display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;cursor:pointer;" }, [
        el("span", { text: "Show in Website Header" }),
        navToggle
      ])
    ])
  );
}

function renderBrandForm() {
  const b = store.data.brand;
  brandFormEl.innerHTML = "";
  brandFormEl.appendChild(
    fieldGroup("Company Logo & Brand Media", [
      fieldImage(
        "Header & Footer Logo",
        b.logo || CMS_GALLERY_ASSETS[13].src,
        CMS_PHOTO_SPECS.logo,
        (v, r) => store.updateBrand({ logo: v }, r, true),
        { photoKey: "brand-logo" }
      )
    ])
  );
  brandFormEl.appendChild(
    fieldGroup("Namho Galaxy Signage Details", [
      fieldInput("Company Name", b.name, (v, r) => store.updateBrand({ name: v }, r)),
      fieldInput("Header Tagline", b.tagline, (v, r) => store.updateBrand({ tagline: v }, r)),
      fieldInput("Primary Phone / WhatsApp", b.phonePrimary, (v, r) => store.updateBrand({ phonePrimary: v, whatsappDigits: v.replace(/\D/g, "") }, r)),
      fieldInput("Office Phone", b.phoneOffice, (v, r) => store.updateBrand({ phoneOffice: v }, r)),
      fieldInput("Email", b.email, (v, r) => store.updateBrand({ email: v }, r)),
      fieldInput("GST Number", b.gst, (v, r) => store.updateBrand({ gst: v }, r)),
      fieldInput("Business Hours", b.hours, (v, r) => store.updateBrand({ hours: v }, r)),
      fieldInput("Jodhpur Head Office", b.addressJodhpur, (v, r) => store.updateBrand({ addressJodhpur: v }, r), { area: true, rows: 2 }),
      fieldInput("Pali Branch", b.addressPali, (v, r) => store.updateBrand({ addressPali: v }, r), { area: true, rows: 2 }),
      fieldInput("Mumbai Office", b.addressMumbai, (v, r) => store.updateBrand({ addressMumbai: v }, r), { area: true, rows: 2 })
    ])
  );
}

// =========================================================================
// RENDER LIVE CANVAS WITH ELEMENTOR-STYLE STICKY SECTION HANDLES
// =========================================================================
function focusInspectorEditor(itemIdx = null, { focusPhotoKey = null, openFileDialog = false } = {}) {
  if (activeInspTab !== "content") {
    const contentTabBtn = document.querySelector('[data-insp="content"]');
    if (contentTabBtn) contentTabBtn.click();
  }
  requestAnimationFrame(() => {
    if (focusPhotoKey || itemIdx !== null) {
      const searchInp = inspBody.querySelector("[data-insp-item-search]");
      if (searchInp && searchInp.value) {
        searchInp.value = "";
        inspBody.querySelectorAll(".cms-rep-card").forEach((c) => (c.hidden = false));
      }
    }
    if (focusPhotoKey) {
      const photoBox = inspBody.querySelector(`[data-photo-editor="${focusPhotoKey}"]`);
      if (photoBox) {
        photoBox.scrollIntoView({ behavior: "smooth", block: "center" });
        const parentCard = photoBox.closest(".cms-rep-card") || photoBox;
        parentCard.classList.add("is-flash");
        setTimeout(() => parentCard.classList.remove("is-flash"), 1200);
        if (openFileDialog) {
          const fInp = photoBox.querySelector('input[type="file"]');
          if (fInp) fInp.click();
        }
        return;
      }
    }
    if (itemIdx !== null) {
      const repCard = inspBody.querySelector(`[data-rep-idx="${itemIdx}"]`);
      if (repCard) {
        repCard.scrollIntoView({ behavior: "smooth", block: "center" });
        repCard.classList.add("is-flash");
        setTimeout(() => repCard.classList.remove("is-flash"), 1100);
        const inp = repCard.querySelector("[data-insp-key], input:not([type='file']), textarea");
        if (inp) inp.focus();
        return;
      }
    }
    inspBody.scrollTop = 0;
    const firstInput = inspBody.querySelector("[data-insp-key], input:not([type='file']), textarea");
    if (firstInput) {
      firstInput.focus();
      firstInput.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

function renderCanvas() {
  const page = store.getActivePage();
  if (!page) return;

  canvasEl.innerHTML = "";
  const headerWrap = document.createElement("div");
  headerWrap.className = "cms-brand-clickable";
  headerWrap.title = "Click to edit Header, Logo & Site Info";
  headerWrap.innerHTML = renderHeaderHTML(store.data, page.slug);
  headerWrap.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  headerWrap.addEventListener("click", () => {
    const brandBtn = document.querySelector('[data-left-tab="brand"]');
    if (brandBtn) brandBtn.click();
    toast("Editing Header Logo & Site Info (Recommended Logo: 480×140 px PNG)");
  });
  canvasEl.appendChild(headerWrap);

  const mainEl = document.createElement("main");
  page.sections.forEach((sec, idx) => {
    const wrap = document.createElement("div");
    wrap.className = `cms-canvas-wrap${sec.id === store.selectedSectionId ? " is-selected" : ""}${sec.hidden ? " is-hidden-sec" : ""}`;
    wrap.dataset.cmsSec = sec.id;

    // Elementor-style sticky floating action bar (always visible even in tall sections!)
    const rail = document.createElement("div");
    rail.className = "cms-sec-handle-rail";

    const handle = document.createElement("div");
    handle.className = "cms-sec-handle";
    handle.innerHTML = `
      <span class="cms-handle-tag">${getSectionLabel(sec.type)}</span>
      <button type="button" class="cms-handle-btn primary" data-ha="edit" title="Edit this section">✎ Edit</button>
      <button type="button" class="cms-handle-btn dup" data-ha="dup" title="Duplicate this section">⧉ Duplicate</button>
      <button type="button" class="cms-handle-btn" data-ha="up" title="Move Up">↑</button>
      <button type="button" class="cms-handle-btn" data-ha="down" title="Move Down">↓</button>
      <button type="button" class="cms-handle-btn" data-ha="hide" title="${sec.hidden ? "Show Section" : "Hide Section"}">${sec.hidden ? "Show" : "Hide"}</button>
      <button type="button" class="cms-handle-btn" data-ha="copy" title="Copy Style">Copy Style</button>
      <button type="button" class="cms-handle-btn" data-ha="paste" title="Paste Style">Paste</button>
      <button type="button" class="cms-handle-btn danger" data-ha="del" title="Delete Section">✕</button>
    `;
    handle.addEventListener("click", (e) => {
      const act = e.target.closest("[data-ha]")?.dataset.ha;
      if (!act) return;
      e.stopPropagation();
      if (act === "edit") {
        store.selectSection(sec.id);
        focusInspectorEditor();
        toast(`Editing ${getSectionLabel(sec.type)}`);
      }
      if (act === "up") store.moveSection(idx, idx - 1);
      if (act === "down") store.moveSection(idx, idx + 1);
      if (act === "hide") {
        store.toggleSectionVisibility(sec.id);
        toast(sec.hidden ? "Section shown" : "Section hidden");
      }
      if (act === "dup") {
        const copy = store.duplicateSection(sec.id);
        if (copy) revealAndFocusSection(copy.id, `Duplicated ${getSectionLabel(sec.type)} — edit text now`);
      }
      if (act === "copy") {
        if (store.copyStyle(sec.id)) toast("Style copied");
      }
      if (act === "paste") {
        if (store.pasteStyle(sec.id)) toast("Style pasted");
        else toast("Copy a section style first");
      }
      if (act === "del") {
        store.deleteSection(sec.id);
        toast("Deleted section");
      }
    });
    rail.appendChild(handle);

    const content = document.createElement("div");
    content.className = "cms-sec-content";
    content.innerHTML = renderSectionMarkup(sec, store.data.brand, { editable: true });
    bindSectionContent(content, sec);

    wrap.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-inline-field]") || ev.target.closest("[data-replace-photo]") || ev.target.closest("[data-replace-item-photo]")) return;
      const changed = store.selectedSectionId !== sec.id;
      store.selectSection(sec.id);
      if (changed) {
        focusInspectorEditor();
        toast(`Editing ${getSectionLabel(sec.type)}`);
      }
    });
    wrap.appendChild(rail);
    wrap.appendChild(content);
    mainEl.appendChild(wrap);
  });
  canvasEl.appendChild(mainEl);

  const footerWrap = document.createElement("div");
  footerWrap.className = "cms-brand-clickable";
  footerWrap.title = "Click to edit Footer, Logo & Site Info";
  footerWrap.innerHTML = renderFooterHTML(store.data);
  footerWrap.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  footerWrap.addEventListener("click", () => {
    const brandBtn = document.querySelector('[data-left-tab="brand"]');
    if (brandBtn) brandBtn.click();
    toast("Editing Footer, Logo & Site Info");
  });
  canvasEl.appendChild(footerWrap);
}

const DEFAULT_LIGHTING_FALLBACK = [
  { diagram: "front", title: "Front-Lit Acrylic LED", description: "Direct bright glow through 3mm virgin cast acrylic with IP67 Samsung/LG LEDs." },
  { diagram: "halo", title: "SS 304 Halo / Back-Lit", description: "Raised Gold or Rose Gold 304 steel casting a luxury warm 3000K architectural halo." },
  { diagram: "neon", title: "Silicone Neon Flex", description: "Shatterproof 12V LED neon flex CNC-grooved for cafes, bars & selfie points." }
];

const MULTILINE_INLINE_FIELDS = new Set(["body", "description", "answer", "quote", "subtitle", "subheading"]);

function bindSectionContent(content, sec) {
  const secId = sec.id;
  content.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  content.querySelectorAll("form").forEach((f) => f.addEventListener("submit", (e) => e.preventDefault()));

  // Live two-way inline text editing for EVERY section field & card item field
  content.querySelectorAll("[data-inline-field]").forEach((node) => {
    const f = node.dataset.inlineField;
    const listKey = node.dataset.inlineList || "";
    const itemIdx = node.dataset.inlineIdx !== undefined ? Number(node.dataset.inlineIdx) : -1;
    let recordedThisFocus = false;

    node.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (store.selectedSectionId !== secId) {
        store.selectSection(secId);
      }
    });

    node.addEventListener("focus", () => {
      recordedThisFocus = false;
      if (store.selectedSectionId !== secId) {
        store.selectSection(secId);
      }
    });

    node.addEventListener("paste", (ev) => {
      ev.preventDefault();
      const plain = (ev.clipboardData || window.clipboardData)?.getData("text/plain") || "";
      const cleaned = MULTILINE_INLINE_FIELDS.has(f) ? plain : plain.replace(/\r?\n/g, " ");
      if (document.queryCommandSupported && document.queryCommandSupported("insertText")) {
        document.execCommand("insertText", false, cleaned);
      } else {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
          sel.deleteFromDocument();
          sel.getRangeAt(0).insertNode(document.createTextNode(cleaned));
          sel.collapseToEnd();
        }
      }
    });

    node.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && !MULTILINE_INLINE_FIELDS.has(f)) {
        ev.preventDefault();
        node.blur();
      }
    });

    node.addEventListener("input", () => {
      const raw = node.innerText || "";
      const val = MULTILINE_INLINE_FIELDS.has(f)
        ? raw.replace(/\r\n/g, "\n").trim()
        : raw.replace(/\r?\n/g, " ").trim();

      store.mutateSectionById(
        secId,
        (s) => {
          if (listKey && itemIdx >= 0) {
            if (s.type === "lighting-diagram" && listKey === "items" && !Array.isArray(s.data.items)) {
              s.data.items = JSON.parse(JSON.stringify(DEFAULT_LIGHTING_FALLBACK));
            }
            const arr = Array.isArray(s.data[listKey]) ? s.data[listKey] : [];
            if (!arr[itemIdx]) return;
            const next = [...arr];
            next[itemIdx] = { ...arr[itemIdx], [f]: val };
            s.data[listKey] = next;
          } else {
            s.data[f] = val;
          }
        },
        { recordHistory: !recordedThisFocus, skipCanvas: true }
      );
      recordedThisFocus = true;

      // Sync matching Right Inspector field in place without rebuilding DOM
      const inspKey = listKey && itemIdx >= 0 ? `${listKey}:${itemIdx}:${f}` : `field:${f}`;
      const matchInp = inspBody.querySelector(`[data-insp-key="${inspKey}"]`);
      if (matchInp && document.activeElement !== matchInp) {
        matchInp.value = val;
      }
    });

    node.addEventListener("blur", () => {
      recordedThisFocus = false;
    });
  });

  // Direct canvas photo replace buttons (Hero Poster & Card Photos)
  content.querySelectorAll("[data-replace-photo]").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const key = btn.dataset.replacePhoto;
      store.selectSection(secId);
      focusInspectorEditor(null, { focusPhotoKey: key, openFileDialog: false });
      toast("Upload or choose photo in right panel (Recommended: 1920×1080 px)");
    });
  });

  content.querySelectorAll("[data-replace-item-photo]").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const itemIdx = Number(btn.dataset.replaceItemPhoto);
      store.selectSection(secId);
      focusInspectorEditor(itemIdx, { focusPhotoKey: `item-photo-${itemIdx}`, openFileDialog: false });
      toast(`Replace photo for Item ${itemIdx + 1} in right panel`);
    });
  });

  // Click any card/item directly inside a section to select & jump straight to its editor card
  const cardSelector = "article.feature-card, article.project-card, .trust-card, .step-card, .faq-item, .layer-btn";
  const cards = Array.from(content.querySelectorAll(cardSelector));
  cards.forEach((cardNode, cardIdx) => {
    cardNode.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-inline-field]") || ev.target.closest("[data-replace-item-photo]")) return;
      ev.stopPropagation();
      store.selectSection(secId);
      const explicitIdx = cardNode.dataset.cmsItemIdx !== undefined ? Number(cardNode.dataset.cmsItemIdx) : cardIdx;
      const liveSec = store.getActivePage()?.sections.find((s) => s.id === secId);
      const list = Array.isArray(liveSec?.data?.items)
        ? liveSec.data.items
        : Array.isArray(liveSec?.data?.layers)
          ? liveSec.data.layers
          : null;
      if (list && explicitIdx < list.length) {
        focusInspectorEditor(explicitIdx);
        toast(`Editing Item ${explicitIdx + 1} in ${getSectionLabel(sec.type)}`);
      } else {
        focusInspectorEditor();
      }
    });
  });
}

function renderSingleSection(secId) {
  const page = store.getActivePage();
  const sec = page?.sections.find((s) => s.id === secId);
  const wrap = canvasEl.querySelector(`.cms-canvas-wrap[data-cms-sec="${secId}"]`);
  const content = wrap?.querySelector(".cms-sec-content");
  if (!sec || !wrap || !content) return false;
  content.innerHTML = renderSectionMarkup(sec, store.data.brand, { editable: true });
  bindSectionContent(content, sec);
  return true;
}

// =========================================================================
// RENDER RIGHT ELEMENTOR-STYLE INSPECTOR (CONTENT | STYLE | ADVANCED)
// =========================================================================
function renderInspector() {
  const sec = store.getSelectedSection();
  inspBody.innerHTML = "";
  if (!sec) {
    inspHeading.textContent = "No Section Selected";
    inspBody.appendChild(el("p", { style: "color:#78808e;font-size:12px;", text: "Click any section on the scrollable preview or left outline to customize it." }));
    return;
  }
  const secId = sec.id;
  inspHeading.textContent = `Edit ${getSectionLabel(sec.type)}`;

  const setD = (patch, rec = false, rb = false) =>
    store.mutateSectionById(secId, (s) => Object.assign(s.data, patch), { recordHistory: rec, rebuildInspector: rb });
  const setS = (patch, rec = false, rb = false) =>
    store.mutateSectionById(secId, (s) => Object.assign(s.style, patch), { recordHistory: rec, rebuildInspector: rb });

  // Live-read list item mutator (eliminates stale closure bugs when editing multiple fields on the same card!)
  const setListItem = (listKey, index, patch, rec = false, rb = false) => {
    store.mutateSectionById(
      secId,
      (s) => {
        if (s.type === "lighting-diagram" && listKey === "items" && !Array.isArray(s.data.items)) {
          s.data.items = JSON.parse(JSON.stringify(DEFAULT_LIGHTING_FALLBACK));
        }
        const cur = Array.isArray(s.data[listKey]) ? s.data[listKey] : [];
        if (!cur[index]) return;
        const next = [...cur];
        next[index] = { ...cur[index], ...patch };
        s.data[listKey] = next;
      },
      { recordHistory: rec, rebuildInspector: rb }
    );
  };

  // TAB 1: CONTENT
  if (activeInspTab === "content") {
    const d = sec.data;
    const textFields = [];
    if ("kicker" in d) textFields.push(fieldInput("Kicker", d.kicker, (v, r) => setD({ kicker: v }, r), { inspKey: "field:kicker" }));
    if ("eyebrow" in d) textFields.push(fieldInput("Eyebrow Label", d.eyebrow, (v, r) => setD({ eyebrow: v }, r), { inspKey: "field:eyebrow" }));
    if ("headline" in d) textFields.push(fieldInput("Headline", d.headline, (v, r) => setD({ headline: v }, r), { area: true, rows: 2, inspKey: "field:headline" }));
    if ("heading" in d) textFields.push(fieldInput("Section Heading", d.heading, (v, r) => setD({ heading: v }, r), { area: true, rows: 2, inspKey: "field:heading" }));
    if ("subtitle" in d) textFields.push(fieldInput("Subtitle", d.subtitle, (v, r) => setD({ subtitle: v }, r), { area: true, rows: 2, inspKey: "field:subtitle" }));
    if ("subheading" in d) textFields.push(fieldInput("Subheading", d.subheading, (v, r) => setD({ subheading: v }, r), { area: true, rows: 2, inspKey: "field:subheading" }));
    if ("body" in d) textFields.push(fieldInput("Body Text", d.body, (v, r) => setD({ body: v }, r), { area: true, rows: 3, inspKey: "field:body" }));

    if (sec.type === "hero-video") {
      const pLabel = d.primaryLabel ?? d.ctaLabel ?? "Explore 28 Products →";
      const pField = "primaryLabel" in d ? "primaryLabel" : "ctaLabel";
      const pHref = d.primaryHref ?? d.secondaryHref ?? withBasePath("/products/");
      const sLabel = d.secondaryLabel ?? "WhatsApp Quote";
      const sHref = "primaryLabel" in d ? (d.secondaryHref ?? withBasePath("/contact/")) : withBasePath("/contact/");
      textFields.push(
        fieldInput("Primary Button", pLabel, (v, r) => setD({ primaryLabel: v, ctaLabel: v }, r), { inspKey: `field:${pField}` }),
        fieldInput("Primary URL", pHref, (v, r) => setD({ primaryHref: v }, r), { inspKey: "field:primaryHref" }),
        fieldInput("Secondary Button", sLabel, (v, r) => setD({ secondaryLabel: v }, r), { inspKey: "field:secondaryLabel" }),
        fieldInput("Secondary URL", sHref, (v, r) => setD({ secondaryHref: v }, r), { inspKey: "field:secondaryHref" })
      );
    } else {
      if ("ctaLabel" in d) textFields.push(fieldInput("Button Text", d.ctaLabel, (v, r) => setD({ ctaLabel: v }, r), { inspKey: "field:ctaLabel" }));
      if ("primaryLabel" in d) {
        textFields.push(
          fieldInput("Primary Button", d.primaryLabel, (v, r) => setD({ primaryLabel: v }, r), { inspKey: "field:primaryLabel" }),
          fieldInput("Primary URL", d.primaryHref, (v, r) => setD({ primaryHref: v }, r), { inspKey: "field:primaryHref" })
        );
      }
      if ("secondaryLabel" in d) {
        textFields.push(
          fieldInput("Secondary Button", d.secondaryLabel, (v, r) => setD({ secondaryLabel: v }, r), { inspKey: "field:secondaryLabel" }),
          fieldInput("Secondary URL", d.secondaryHref, (v, r) => setD({ secondaryHref: v }, r), { inspKey: "field:secondaryHref" })
        );
      }
    }
    if (textFields.length) inspBody.appendChild(fieldGroup("Copy & Links", textFields));

    // Hero Background Poster & Video Media
    if (sec.type === "hero-video") {
      inspBody.appendChild(
        fieldGroup("Hero Background Media", [
          fieldImage(
            "Hero Background / Poster Photo",
            d.posterSrc,
            CMS_PHOTO_SPECS.heroPoster,
            (v, r) => setD({ posterSrc: v }, r, true),
            { photoKey: "posterSrc" }
          ),
          fieldInput("Background Video URL (.mp4)", d.videoSrc, (v, r) => setD({ videoSrc: v }, r))
        ])
      );
    }

    // Products Catalogue display toggles & matrix headings
    if (sec.type === "products-catalog") {
      const mkToggle = (label, checked, key) => {
        const cb = el("input", { type: "checkbox" });
        cb.checked = checked;
        cb.addEventListener("change", () => setD({ [key]: cb.checked }, true, false));
        return el("label", { style: "display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;cursor:pointer;" }, [
          el("span", { text: label }),
          cb
        ]);
      };
      inspBody.appendChild(
        fieldGroup("Catalogue Display & Specs Matrix", [
          mkToggle("Show Live Search Bar", d.showSearch !== false, "showSearch"),
          mkToggle("Show Category Filter Buttons", d.showFilters !== false, "showFilters"),
          mkToggle("Show Specs Comparison Table", d.showSpecTable !== false, "showSpecTable"),
          fieldInput("Matrix Eyebrow", d.matrixEyebrow || "COMPLETE SIGNAGE MATRIX", (v, r) => setD({ matrixEyebrow: v }, r), { inspKey: "field:matrixEyebrow" }),
          fieldInput("Matrix Heading", d.matrixHeading || "Namho Galaxy Signage Product Specifications", (v, r) => setD({ matrixHeading: v }, r), { area: true, rows: 2, inspKey: "field:matrixHeading" })
        ])
      );
    }

    // Repeatable Items or Layers Editor (Full Products Catalogue, Products Grid, Projects, ACP Finishes, Lighting, Anatomy Layers, Testimonials, FAQs, Trust Stats)
    const listKey =
      Array.isArray(d.items) || sec.type === "lighting-diagram"
        ? "items"
        : Array.isArray(d.layers)
          ? "layers"
          : null;

    if (listKey) {
      const liveList =
        listKey === "items" && sec.type === "lighting-diagram" && !Array.isArray(d.items)
          ? DEFAULT_LIGHTING_FALLBACK
          : d[listKey] || [];

      const itemPhotoSpec =
        sec.type === "projects-gallery"
          ? CMS_PHOTO_SPECS.project
          : sec.type === "acp-finishes"
            ? CMS_PHOTO_SPECS.material
            : CMS_PHOTO_SPECS.product;
      const supportsPhoto =
        listKey === "items" &&
        (sec.type === "products-catalog" ||
          sec.type === "products-grid" ||
          sec.type === "projects-gallery" ||
          sec.type === "acp-finishes");

      const itemUnitLabel =
        listKey === "layers"
          ? "Layer"
          : sec.type === "products-catalog"
            ? "Product"
            : "Item";

      const addBtn = el("button", {
        type: "button",
        className: "cms-link-btn",
        text: `+ Add ${itemUnitLabel}`,
        onClick: () => {
          store.mutateSectionById(
            secId,
            (s) => {
              if (s.type === "lighting-diagram" && !Array.isArray(s.data.items)) {
                s.data.items = JSON.parse(JSON.stringify(DEFAULT_LIGHTING_FALLBACK));
              }
              const cur = Array.isArray(s.data[listKey]) ? s.data[listKey] : [];
              const sample = cur[0]
                ? JSON.parse(JSON.stringify(cur[0]))
                : sec.type === "products-catalog"
                  ? {
                      id: `prod-${Date.now().toString(36)}`,
                      name: "New Custom Signage Product",
                      category: PRODUCT_CATEGORIES[0],
                      badge: "NEW PRODUCT",
                      delivery: "3–5 Working Days",
                      description: "Custom engineered LED & ACP signage manufactured at Namho Galaxy Signage.",
                      bestFor: "Showrooms, Shops & Commercial Spaces",
                      image: CMS_GALLERY_ASSETS[0].src,
                      specs: [
                        { label: "Material", value: "4mm PVDF ACP + Cast Acrylic" },
                        { label: "Protection", value: "IP67 Waterproof LED" },
                        { label: "Warranty", value: "3–5 Years" }
                      ]
                    }
                  : { title: "New Item" };
              if (sample.title) sample.title = `${sample.title} (New)`;
              if (sample.name) sample.name = `${sample.name} (New)`;
              if (sample.question) sample.question = "New Question?";
              if (sec.type === "products-catalog") {
                sample.id = `prod-${Date.now().toString(36)}`;
              }
              if (listKey === "layers") {
                sample.id = `layer-${cur.length + 1}`;
                sample.num = String(cur.length + 1).padStart(2, "0");
              }
              s.data[listKey] = [...cur, sample];
            },
            { recordHistory: true, rebuildInspector: true }
          );
          toast(`Added new ${itemUnitLabel.toLowerCase()} — scroll down to edit`);
          requestAnimationFrame(() => {
            const lastCard = inspBody.querySelector(`[data-rep-idx="${liveList.length}"]`);
            if (lastCard) {
              lastCard.scrollIntoView({ behavior: "smooth", block: "center" });
              lastCard.classList.add("is-flash");
              setTimeout(() => lastCard.classList.remove("is-flash"), 1200);
            }
          });
        }
      });

      const cards = liveList.map((item, i) => {
        const rows = [];
        if (supportsPhoto) {
          rows.push(
            fieldImage(
              itemPhotoSpec.label,
              item.image || "",
              itemPhotoSpec,
              (v, r) => setListItem(listKey, i, { image: v }, r, true),
              { photoKey: `item-photo-${i}` }
            )
          );
        }
        if ("value" in item) rows.push(fieldInput("Value", item.value, (v, r) => setListItem(listKey, i, { value: v }, r), { inspKey: `${listKey}:${i}:value` }));
        if ("label" in item) rows.push(fieldInput("Label", item.label, (v, r) => setListItem(listKey, i, { label: v }, r), { inspKey: `${listKey}:${i}:label` }));
        if ("title" in item) rows.push(fieldInput("Title", item.title, (v, r) => setListItem(listKey, i, { title: v }, r), { inspKey: `${listKey}:${i}:title` }));
        if ("name" in item) {
          rows.push(
            fieldInput(
              sec.type === "products-catalog" ? "Product Name" : "Finish Name",
              item.name,
              (v, r) => setListItem(listKey, i, { name: v }, r),
              { inspKey: `${listKey}:${i}:name` }
            )
          );
        }
        if (sec.type === "products-catalog" && "category" in item) {
          rows.push(
            fieldSelect("Category", item.category || PRODUCT_CATEGORIES[0], PRODUCT_CATEGORIES, (v, r) =>
              setListItem(listKey, i, { category: v }, r)
            )
          );
        } else if (sec.type === "projects-gallery" && "category" in item) {
          rows.push(
            fieldSelect(
              "Filter Category",
              item.category || "retail",
              [
                { value: "jewellery", label: "Jewellery" },
                { value: "cafe", label: "Cafe & Food" },
                { value: "retail", label: "Retail & Clinics" }
              ],
              (v, r) => setListItem(listKey, i, { category: v }, r)
            )
          );
        }
        if (sec.type === "products-catalog" && "badge" in item) {
          rows.push(fieldInput("Badge Tag", item.badge, (v, r) => setListItem(listKey, i, { badge: v }, r), { inspKey: `${listKey}:${i}:badge` }));
        }
        if ("delivery" in item) {
          rows.push(fieldInput("Dispatch Time", item.delivery, (v, r) => setListItem(listKey, i, { delivery: v }, r), { inspKey: `${listKey}:${i}:delivery` }));
        }
        if ("spec" in item) rows.push(fieldInput("Dimensions & Spec", item.spec, (v, r) => setListItem(listKey, i, { spec: v }, r), { inspKey: `${listKey}:${i}:spec` }));
        if ("city" in item) rows.push(fieldInput("City / Location", item.city, (v, r) => setListItem(listKey, i, { city: v }, r), { inspKey: `${listKey}:${i}:city` }));
        if ("price" in item) rows.push(fieldInput("Highlight / Quote Tag", item.price, (v, r) => setListItem(listKey, i, { price: v }, r), { inspKey: `${listKey}:${i}:price` }));
        if ("linkLabel" in item) rows.push(fieldInput("Link Text", item.linkLabel, (v, r) => setListItem(listKey, i, { linkLabel: v }, r), { inspKey: `${listKey}:${i}:linkLabel` }));
        if ("description" in item) rows.push(fieldInput("Description", item.description, (v, r) => setListItem(listKey, i, { description: v }, r), { area: true, rows: 2, inspKey: `${listKey}:${i}:description` }));
        if ("bestFor" in item) rows.push(fieldInput("Best Suited For", item.bestFor, (v, r) => setListItem(listKey, i, { bestFor: v }, r), { inspKey: `${listKey}:${i}:bestFor` }));
        if ("desc" in item) rows.push(fieldInput("Spec Details", item.desc, (v, r) => setListItem(listKey, i, { desc: v }, r), { area: true, rows: 2, inspKey: `${listKey}:${i}:desc` }));
        if ("quote" in item) rows.push(fieldInput("Review Quote", item.quote, (v, r) => setListItem(listKey, i, { quote: v }, r), { area: true, rows: 2, inspKey: `${listKey}:${i}:quote` }));
        if ("author" in item) rows.push(fieldInput("Client Name", item.author, (v, r) => setListItem(listKey, i, { author: v }, r), { inspKey: `${listKey}:${i}:author` }));
        if ("role" in item) rows.push(fieldInput("City / Business", item.role, (v, r) => setListItem(listKey, i, { role: v }, r), { inspKey: `${listKey}:${i}:role` }));
        if ("question" in item) rows.push(fieldInput("Question", item.question, (v, r) => setListItem(listKey, i, { question: v }, r), { inspKey: `${listKey}:${i}:question` }));
        if ("answer" in item) rows.push(fieldInput("Answer", item.answer, (v, r) => setListItem(listKey, i, { answer: v }, r), { area: true, rows: 2, inspKey: `${listKey}:${i}:answer` }));

        if (Array.isArray(item.specs) && item.specs.length > 0) {
          item.specs.forEach((sp, spIdx) => {
            rows.push(
              fieldInput(
                `Spec ${spIdx + 1}: ${sp.label || "Detail"}`,
                sp.value || "",
                (v, r) => {
                  store.mutateSectionById(
                    secId,
                    (s) => {
                      const cur = Array.isArray(s.data[listKey]) ? s.data[listKey] : [];
                      if (!cur[i]) return;
                      const next = [...cur];
                      const nextSpecs = Array.isArray(cur[i].specs) ? [...cur[i].specs] : [];
                      nextSpecs[spIdx] = { ...(nextSpecs[spIdx] || { label: `Spec ${spIdx + 1}` }), value: v };
                      next[i] = { ...cur[i], specs: nextSpecs };
                      s.data[listKey] = next;
                    },
                    { recordHistory: r }
                  );
                }
              )
            );
          });
        }

        const cardTitle = `${itemUnitLabel} ${i + 1}${item.name || item.title ? ` · ${String(item.name || item.title).slice(0, 22)}` : ""}`;
        const searchBlob = `${item.name || ""} ${item.title || ""} ${item.category || ""} ${item.badge || ""}`.toLowerCase();

        return el("div", { className: "cms-rep-card", "data-rep-idx": i, "data-rep-search": searchBlob }, [
          el("div", { className: "cms-rep-top" }, [
            el("span", { text: cardTitle, style: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:155px;" }),
            el("div", { style: "display:flex;gap:8px;align-items:center;flex-shrink:0;" }, [
              el("button", {
                type: "button",
                className: "cms-link-btn",
                text: "⧉ Duplicate",
                onClick: () => {
                  store.mutateSectionById(
                    secId,
                    (s) => {
                      if (s.type === "lighting-diagram" && !Array.isArray(s.data.items)) {
                        s.data.items = JSON.parse(JSON.stringify(DEFAULT_LIGHTING_FALLBACK));
                      }
                      const cur = Array.isArray(s.data[listKey]) ? s.data[listKey] : [];
                      if (!cur[i]) return;
                      const clone = JSON.parse(JSON.stringify(cur[i]));
                      if (sec.type === "products-catalog") {
                        clone.id = `prod-${Date.now().toString(36)}`;
                      }
                      const next = [...cur];
                      next.splice(i + 1, 0, clone);
                      s.data[listKey] = next;
                    },
                    { recordHistory: true, rebuildInspector: true }
                  );
                  toast(`Duplicated ${itemUnitLabel} ${i + 1}`);
                }
              }),
              el("button", {
                type: "button",
                className: "cms-link-btn danger",
                text: "Remove",
                onClick: () => {
                  store.mutateSectionById(
                    secId,
                    (s) => {
                      if (s.type === "lighting-diagram" && !Array.isArray(s.data.items)) {
                        s.data.items = JSON.parse(JSON.stringify(DEFAULT_LIGHTING_FALLBACK));
                      }
                      const cur = Array.isArray(s.data[listKey]) ? s.data[listKey] : [];
                      s.data[listKey] = cur.filter((_, idx) => idx !== i);
                    },
                    { recordHistory: true, rebuildInspector: true }
                  );
                }
              })
            ])
          ]),
          ...rows
        ]);
      });

      const groupChildren = [];
      if (liveList.length >= 8) {
        const filterInp = el("input", {
          type: "search",
          className: "cms-input",
          "data-insp-item-search": "1",
          placeholder: `Filter ${liveList.length} ${itemUnitLabel.toLowerCase()}s by name or category…`
        });
        filterInp.addEventListener("input", () => {
          const q = filterInp.value.trim().toLowerCase();
          cards.forEach((c) => {
            const blob = c.getAttribute("data-rep-search") || "";
            c.hidden = Boolean(q) && !blob.includes(q);
          });
        });
        groupChildren.push(filterInp);
      }
      groupChildren.push(...cards);

      inspBody.appendChild(
        fieldGroup(
          `${listKey === "layers" ? "Anatomy Layers" : sec.type === "products-catalog" ? "Products" : "Items"} (${liveList.length})`,
          groupChildren,
          addBtn
        )
      );
    }
    return;
  }

  // TAB 2: STYLE (Elementor Style Controls)
  if (activeInspTab === "style") {
    const s = sec.style;
    const bgColorInp = el("input", { type: "color", value: s.customBg || "#ffffff", style: "width:42px;height:28px;border:1px solid #dde0e5;border-radius:5px;cursor:pointer;" });
    bgColorInp.addEventListener("input", () => setS({ customBg: bgColorInp.value }, false));
    const accentInp = el("input", { type: "color", value: s.accentColor || "#d99b18", style: "width:42px;height:28px;border:1px solid #dde0e5;border-radius:5px;cursor:pointer;" });
    accentInp.addEventListener("input", () => setS({ accentColor: accentInp.value }, false));

    inspBody.appendChild(
      fieldGroup("Section Theme & Surface", [
        fieldSeg(
          "White / Black Theme",
          s.surface || "white",
          [
            { value: "white", label: "White" },
            { value: "soft", label: "Soft Glass" },
            { value: "black", label: "Jet Black" }
          ],
          (v) => setS({ surface: v, customBg: "" }, true, true)
        ),
        fieldSeg(
          "Header Alignment",
          s.align || "left",
          [
            { value: "left", label: "Left" },
            { value: "center", label: "Centered" }
          ],
          (v) => setS({ align: v }, true, true)
        ),
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;" }, [
          el("span", { style: "font-size:11.5px;font-weight:600;color:#4e545f;", text: "Custom Background" }),
          el("div", { style: "display:flex;gap:6px;align-items:center;" }, [
            bgColorInp,
            el("button", { type: "button", className: "cms-btn", style: "height:26px;font-size:11px;", text: "Reset", onClick: () => setS({ customBg: "" }, true, true) })
          ])
        ]),
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;" }, [
          el("span", { style: "font-size:11.5px;font-weight:600;color:#4e545f;", text: "Section Accent Color" }),
          accentInp
        ])
      ])
    );

    const radRange = el("input", { type: "range", min: 0, max: 28, value: Number(s.radius ?? 16), style: "width:100%" });
    const radVal = el("strong", { text: `${Number(s.radius ?? 16)}px` });
    radRange.addEventListener("input", () => {
      radVal.textContent = `${radRange.value}px`;
      setS({ radius: Number(radRange.value) }, false);
    });
    inspBody.appendChild(
      fieldGroup("Card Shape", [
        el("div", { style: "display:flex;justify-content:space-between;font-size:11.5px;" }, [el("span", { text: "Corner Radius" }), radVal]),
        radRange
      ])
    );
    return;
  }

  // TAB 3: ADVANCED
  if (activeInspTab === "advanced") {
    const s = sec.style;
    const padRange = el("input", { type: "range", min: 20, max: 140, step: 4, value: Number(s.paddingY ?? 80), style: "width:100%" });
    const padVal = el("strong", { text: `${Number(s.paddingY ?? 80)}px` });
    padRange.addEventListener("input", () => {
      padVal.textContent = `${padRange.value}px`;
      setS({ paddingY: Number(padRange.value) }, false);
    });

    const hideMob = el("input", { type: "checkbox" });
    hideMob.checked = Boolean(s.hideMobile);
    hideMob.addEventListener("change", () => setS({ hideMobile: hideMob.checked }, true, true));

    inspBody.appendChild(
      fieldGroup("Spacing & ID", [
        el("div", { style: "display:flex;justify-content:space-between;font-size:11.5px;" }, [el("span", { text: "Vertical Padding" }), padVal]),
        padRange,
        fieldInput("HTML Anchor ID", s.anchorId || "", (v, r) => setS({ anchorId: v.replace(/[^a-zA-Z0-9_-]/g, "") }, r), { placeholder: "e.g. pricing" }),
        el("label", { style: "display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;cursor:pointer;" }, [
          el("span", { text: "Hide on Mobile Screens" }),
          hideMob
        ])
      ])
    );

    inspBody.appendChild(
      fieldGroup("Quick Elementor Actions", [
        el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:6px;" }, [
          el("button", {
            type: "button",
            className: "cms-btn",
            text: "⧉ Duplicate",
            onClick: () => {
              const copy = store.duplicateSection(secId);
              if (copy) revealAndFocusSection(copy.id, "Section duplicated — edit text now");
            }
          }),
          el("button", { type: "button", className: "cms-btn", text: "Copy Style", onClick: () => { store.copyStyle(secId); toast("Style copied"); } }),
          el("button", { type: "button", className: "cms-btn", text: "Paste Style", onClick: () => { if (store.pasteStyle(secId)) toast("Style pasted"); else toast("Copy a style first"); } }),
          el("button", { type: "button", className: "cms-btn", style: "color:#d63638;", text: "Delete", onClick: () => { store.deleteSection(secId); toast("Section deleted"); } })
        ])
      ])
    );
  }
}

// =========================================================================
// STORE SUBSCRIPTION & EVENTS
// =========================================================================
let prevSelId = null;
let prevPageId = null;
const stageEl = document.querySelector(".cms-stage");

store.subscribe((data, activePageId, selectedSectionId, meta) => {
  if (["live", "inline-live", "structure", "brand", "history"].includes(meta.source)) {
    userHasEdited = true;
  }
  btnUndo.disabled = store.history.length === 0;
  btnRedo.disabled = store.future.length === 0;

  renderPageSelector();
  renderSectionsOutline();

  if (meta.source === "inline-live") {
    // User is actively typing directly inside contenteditable on canvas — keep caret untouched!
  } else if (meta.source === "selection" && activePageId === prevPageId && canvasEl.children.length > 0) {
    // Fast in-place selection update: zero scroll jump, zero flicker!
    canvasEl.querySelectorAll(".cms-canvas-wrap").forEach((w) => {
      w.classList.toggle("is-selected", w.dataset.cmsSec === selectedSectionId);
    });
  } else if (meta.source === "live" && meta.sectionId && activePageId === prevPageId && renderSingleSection(meta.sectionId)) {
    // Single-section partial update when editing in Right Inspector: zero video reload & zero scroll jump!
  } else {
    const savedScroll = stageEl ? stageEl.scrollTop : 0;
    renderCanvas();
    if (stageEl && activePageId === prevPageId) {
      stageEl.scrollTop = savedScroll;
    } else if (stageEl && activePageId !== prevPageId) {
      stageEl.scrollTop = 0;
    }
  }

  const selChanged = selectedSectionId !== prevSelId || activePageId !== prevPageId;
  prevSelId = selectedSectionId;
  prevPageId = activePageId;

  if (meta.source !== "inline-live" && (selChanged || ["structure", "history", "reset", "page-change"].includes(meta.source))) {
    renderInspector();
    renderPagesPanel();
  }
  if (["reset", "history", "init"].includes(meta.source) || meta.rebuildBrand) {
    renderBrandForm();
  }
});

// Wire Left Tabs
document.querySelectorAll("[data-left-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.leftTab;
    document.querySelectorAll("[data-left-tab]").forEach((b) => {
      const on = b.dataset.leftTab === key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    ["sections", "pages", "brand"].forEach((k) => {
      document.getElementById(`left-${k}`).hidden = k !== key;
    });
  });
});

// Wire Inspector Tabs
document.querySelectorAll("[data-insp]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeInspTab = btn.dataset.insp;
    document.querySelectorAll("[data-insp]").forEach((b) => {
      const on = b.dataset.insp === activeInspTab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    renderInspector();
  });
});

// Viewport Switcher
document.querySelectorAll(".cms-vp-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const vp = btn.dataset.vp;
    document.querySelectorAll(".cms-vp-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    viewportEl.classList.remove("vp-desktop", "vp-tablet", "vp-mobile");
    viewportEl.classList.add(`vp-${vp}`);
  });
});

selPage.addEventListener("change", () => store.selectPage(selPage.value));
btnToggleAddSec.addEventListener("click", () => (catalogBox.hidden = !catalogBox.hidden));
btnUndo.addEventListener("click", () => { if (store.undo()) toast("Undid last change"); });
btnRedo.addEventListener("click", () => { if (store.redo()) toast("Redid change"); });

btnInspDup.addEventListener("click", () => {
  if (!store.selectedSectionId) return;
  const copy = store.duplicateSection(store.selectedSectionId);
  if (copy) revealAndFocusSection(copy.id, "Section duplicated — edit text now");
});
btnInspDel.addEventListener("click", () => {
  if (!store.selectedSectionId) return;
  store.deleteSection(store.selectedSectionId);
  toast("Section deleted");
});

// Real Live Publish helper: persists to server /api/cms FIRST (for ALL visitors),
// receives compacted JSON with /api/cms/media/ URLs, and syncs localStorage cleanly.
async function publishLive(customMsg = null) {
  const prevText = btnPublish.textContent;
  btnPublish.disabled = true;
  btnPublish.textContent = "Publishing…";
  try {
    let serverMode = "static";
    let serverErr = "";
    let serverData = null;

    try {
      const res = await fetch(withBasePath("/api/cms/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ action: "publish", data: store.data })
      });
      if (res.ok) {
        const json = await res.json().catch(() => ({}));
        serverMode = "live";
        if (json?.data && json.data.brand && Array.isArray(json.data.pages)) {
          serverData = json.data;
        } else if (json?.publishedAt) {
          store.data.publishedAt = json.publishedAt;
        }
      } else if (res.status === 401) {
        serverMode = "auth-expired";
      } else if (res.status === 403 || res.status === 413 || res.status === 429 || res.status >= 500) {
        serverMode = "error";
        const j = await res.json().catch(() => ({}));
        serverErr = j.error || `Server publish failed (HTTP ${res.status}).`;
      } else if (res.status === 404 || res.status === 405) {
        serverMode = "static";
      } else {
        serverMode = "error";
        const j = await res.json().catch(() => ({}));
        serverErr = j.error || `Publish failed (HTTP ${res.status}).`;
      }
    } catch {
      serverMode = "static";
    }

    if (serverMode === "live") {
      if (serverData) {
        store.data = serverData;
      } else {
        store.data.publishedAt = Date.now();
      }
      userHasEdited = false;
      try {
        store.publishToStorage();
      } catch {
        // ignore storage quota errors
      }
      invalidateCmsLiveCache();
      toast(customMsg || "✓ Published LIVE on website! Sabhi visitors ko ab updated site dikhegi.", 4500);
    } else if (serverMode === "auth-expired") {
      try {
        store.publishToStorage();
      } catch {
        // ignore
      }
      toast("Session expired — please sign in again & click Save & Publish (your draft is safe).", 5500);
      setTimeout(() => window.dispatchEvent(new Event("namho-cms-reauth")), 1200);
    } else if (serverMode === "error") {
      toast(`Publish failed: ${serverErr}`, 6000);
    } else {
      store.data.publishedAt = Date.now();
      try {
        store.publishToStorage();
      } catch {
        // ignore
      }
      invalidateCmsLiveCache();
      toast(customMsg || "✓ Saved in this browser! Global live deploy ke liye namhogalaxysignage.com/admin-cms/ par Publish karein.", 4500);
    }
  } finally {
    btnPublish.disabled = false;
    btnPublish.textContent = prevText;
  }
}

btnPublish.addEventListener("click", () => {
  publishLive();
});

// Add New Page Modal
const openNewPageModal = () => {
  formNewPage.reset();
  modalNewPage.hidden = false;
  document.getElementById("np-title").focus();
};
btnNewPage.addEventListener("click", openNewPageModal);
btnNewPageSide.addEventListener("click", openNewPageModal);
document.getElementById("btn-close-newpage").addEventListener("click", () => (modalNewPage.hidden = true));
document.getElementById("btn-cancel-newpage").addEventListener("click", () => (modalNewPage.hidden = true));
formNewPage.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("np-title").value.trim();
  const slug = document.getElementById("np-slug").value.trim();
  const template = document.getElementById("np-tpl").value;
  if (!title) return;
  const created = store.addPage({ title, slug, template });
  modalNewPage.hidden = true;
  publishLive(`✓ Created & published "${created.title}" live!`);
});

// Export Page HTML Modal
let latestExport = "";
btnExportHtml.addEventListener("click", () => {
  const page = store.getActivePage();
  latestExport = exportPageToStandaloneHTML(store.data, page);
  expTitle.textContent = `Export ${page.slug}.html`;
  expCode.textContent = latestExport;
  modalExport.hidden = false;
});
document.getElementById("btn-close-export").addEventListener("click", () => (modalExport.hidden = true));
document.getElementById("btn-copy-html").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(latestExport);
    toast("Copied page HTML");
  } catch {
    toast("Copy failed");
  }
});
document.getElementById("btn-dl-html").addEventListener("click", () => {
  const page = store.getActivePage();
  const blob = new Blob([latestExport], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${page.slug === "home" ? "index" : page.slug}.html`;
  a.click();
  URL.revokeObjectURL(url);
  toast(`Downloaded ${a.download}`);
});

// Backup / Restore JSON / Reset
document.getElementById("btn-backup-json").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(store.data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "namho-galaxy-cms-backup.json";
  a.click();
  URL.revokeObjectURL(url);
  toast("Downloaded CMS JSON backup");
});
document.getElementById("btn-import-json").addEventListener("click", () => inpImportJson.click());
inpImportJson.addEventListener("change", () => {
  const file = inpImportJson.files?.[0];
  if (!file) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      store.importJSON(JSON.parse(String(rd.result)));
      publishLive("✓ Restored CMS backup & published live!");
    } catch (err) {
      toast(err.message || "Invalid JSON");
    }
  };
  rd.readAsText(file);
  inpImportJson.value = "";
});
document.getElementById("btn-reset-cms").addEventListener("click", async () => {
  const ok = window.confirm(
    "Reset entire live website back to factory default? This will erase your published CMS changes."
  );
  if (!ok) return;
  store.resetToFactoryDefault();
  userHasEdited = false;
  invalidateCmsLiveCache();
  try {
    const res = await fetch(withBasePath("/api/cms/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ action: "reset" })
    });
    if (res.status === 401) {
      toast("Session expired — please sign in again to reset live server.", 5000);
      window.dispatchEvent(new Event("namho-cms-reauth"));
      return;
    }
  } catch {
    // ignore on static host
  }
  toast("✓ Reset to default Namho Galaxy Signage website (live restored)", 4000);
});

// Keyboard shortcuts
const onKeyDown = (e) => {
  if (e.key === "Escape") {
    modalNewPage.hidden = true;
    modalExport.hidden = true;
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    publishLive();
    return;
  }
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if (typing) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
    e.preventDefault();
    if (e.shiftKey) store.redo();
    else store.undo();
  }
};
document.addEventListener("keydown", onKeyDown);

// Bootstrap + Hydrate latest live server CMS data if newer than localStorage
buildSectionCatalog();
renderBrandForm();
renderPagesPanel();
store.notify({ source: "init" });

(async () => {
  try {
    const res = await fetch(withBasePath(`/api/cms/?t=${Date.now()}`), {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin"
    });
    if (!res.ok) return;
    const json = await res.json();
    if (json?.serverCms && json.authed === false) {
      window.dispatchEvent(new Event("namho-cms-reauth"));
      return;
    }
    if (json?.published && json.data && !userHasEdited) {
      const normalized = ensureRequiredPages(json.data);
      const serverTs = Number(normalized.publishedAt || 0);
      const localTs = Number(store.data?.publishedAt || 0);
      if (serverTs >= localTs) {
        store.data = normalized;
        if (!store.getActivePage()) store.activePageId = store.data.pages[0]?.id || "home";
        if (!store.getSelectedSection()) store.selectedSectionId = store.getActivePage()?.sections[0]?.id || null;
        try {
          store.publishToStorage();
        } catch {
          // ignore
        }
        store.notify({ source: "init" });
        renderBrandForm();
        renderPagesPanel();
        if (serverTs > localTs) {
          toast("Loaded latest live published website into CMS");
        }
      }
    }
  } catch {
    // static host fallback
  }
})();

  return () => {
    document.removeEventListener("keydown", onKeyDown);
    if (shell) shell.dataset.cmsReady = "";
  };
}
