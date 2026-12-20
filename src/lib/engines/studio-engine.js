// @ts-nocheck
export function initStudioEngine() {
  if (!document.getElementById("board-3d")) return () => {};
  const _studioRoot = document.querySelector(".studio-app");
  if (_studioRoot && _studioRoot.dataset.studioReady === "1") return () => {};
  if (_studioRoot) _studioRoot.dataset.studioReady = "1";
/**
 * Namho Galaxy Signage — Live 3D LED & ACP Signboard Designer Engine
 * True multi-layer 3D letter extrusion, realistic ACP finishes,
 * live custom logo upload, drag-to-orbit 3D stage, INR price calculator & PNG snapshot export.
 */

const ACP_MATERIALS = [
  {
    id: "matte-black",
    name: "Matte Charcoal Black",
    rate: 280,
    bg: "linear-gradient(160deg, #1e2026 0%, #131519 55%, #191b20 100%)",
    canvasColor: "#16181d",
    sideColor: "#121418"
  },
  {
    id: "brushed-gold",
    name: "Brushed Gold ACP",
    rate: 340,
    bg: "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 4px), linear-gradient(135deg, #c9a24b 0%, #9b7325 48%, #d7b45f 100%)",
    canvasColor: "#b48a34",
    sideColor: "#6e5117"
  },
  {
    id: "brushed-silver",
    name: "Brushed Silver Metallic",
    rate: 310,
    bg: "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 4px), linear-gradient(135deg, #cfd5dc 0%, #9aa3ad 50%, #dce1e7 100%)",
    canvasColor: "#b3bcc5",
    sideColor: "#6c747e"
  },
  {
    id: "walnut-wood",
    name: "Walnut Wood-Grain",
    rate: 330,
    bg: "repeating-linear-gradient(2deg, rgba(0,0,0,0.16) 0 2px, transparent 2px 9px), linear-gradient(145deg, #5a3a26 0%, #3a2316 55%, #66422b 100%)",
    canvasColor: "#4b2f1e",
    sideColor: "#2a190f"
  },
  {
    id: "royal-navy",
    name: "Royal Navy Blue",
    rate: 290,
    bg: "linear-gradient(155deg, #1b2f52 0%, #101e38 60%, #1a2d4f 100%)",
    canvasColor: "#152542",
    sideColor: "#0c1528"
  },
  {
    id: "crimson-red",
    name: "Glossy Crimson Red",
    rate: 295,
    bg: "linear-gradient(150deg, #9f1d24 0%, #6d1016 58%, #8f1920 100%)",
    canvasColor: "#85161d",
    sideColor: "#4d0b0f"
  },
  {
    id: "pearl-white",
    name: "Pure Pearl White",
    rate: 270,
    bg: "linear-gradient(155deg, #f8f7f3 0%, #e7e4dc 65%, #f4f2ec 100%)",
    canvasColor: "#efede6",
    sideColor: "#b9b5aa"
  },
  {
    id: "dark-marble",
    name: "Dark Granite Marble",
    rate: 350,
    bg: "radial-gradient(circle at 22% 35%, rgba(255,255,255,0.07), transparent 40%), radial-gradient(circle at 78% 70%, rgba(255,255,255,0.06), transparent 45%), linear-gradient(135deg, #25262a 0%, #121316 55%, #202226 100%)",
    canvasColor: "#1b1c20",
    sideColor: "#111215"
  }
];

const LETTER_TYPES = [
  {
    id: "gold-mirror",
    name: "Gold Mirror SS + Halo Backlit",
    sub: "Brushed gold 304 steel face with warm glowing rear halo",
    ratePerChar: 680,
    defaultFace: "#f2ce73",
    defaultSide: "#8c6718",
    defaultLed: "#f6c453",
    mode: "backlit"
  },
  {
    id: "acrylic-front",
    name: "3D Front-Lit Acrylic LED",
    sub: "Bright glowing cast acrylic face with solid 3D returns",
    ratePerChar: 560,
    defaultFace: "#ffffff",
    defaultSide: "#9aa2ad",
    defaultLed: "#ffffff",
    mode: "frontlit"
  },
  {
    id: "ss-halo",
    name: "Silver Stainless Steel Backlit",
    sub: "Brushed silver steel face with soft halo light on ACP",
    ratePerChar: 620,
    defaultFace: "#e2e7ee",
    defaultSide: "#68717d",
    defaultLed: "#7dd3fc",
    mode: "backlit"
  },
  {
    id: "rose-gold",
    name: "Rose Gold Titanium Channel",
    sub: "Warm copper-rose metallic 3D letters with ambient glow",
    ratePerChar: 720,
    defaultFace: "#eab19a",
    defaultSide: "#8a4f3b",
    defaultLed: "#ffba94",
    mode: "backlit"
  },
  {
    id: "neon-flex",
    name: "Silicone LED Neon Flex",
    sub: "Vibrant tubular neon glow with double light bloom",
    ratePerChar: 490,
    defaultFace: "#fff5fa",
    defaultSide: "#ec4899",
    defaultLed: "#ff4db8",
    mode: "neon"
  },
  {
    id: "non-lit",
    name: "Non-Lit 3D Raised Steel",
    sub: "Architectural daylight 3D solid metallic lettering",
    ratePerChar: 380,
    defaultFace: "#d8dee6",
    defaultSide: "#5b636e",
    defaultLed: "#ffffff",
    mode: "nonlit"
  }
];

const LED_COLORS = [
  { name: "Warm 3000K", hex: "#f6c453" },
  { name: "Cool White", hex: "#ffffff" },
  { name: "Golden", hex: "#f59e0b" },
  { name: "Ruby Red", hex: "#ef4444" },
  { name: "Royal Blue", hex: "#3b82f6" },
  { name: "Emerald", hex: "#10b981" },
  { name: "Ice Cyan", hex: "#22d3ee" },
  { name: "Hot Pink", hex: "#ec4899" }
];

const ICON_PRESETS = [
  { id: "none", label: "None", svg: "" },
  {
    id: "crown",
    label: "Jewellery",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 46L14 18L26 30L32 14L38 30L50 18L56 46H8Z"/><line x1="10" y1="54" x2="54" y2="54"/></svg>`
  },
  {
    id: "coffee",
    label: "Cafe",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 24H44V38C44 46.8 36.8 54 28 54C19.2 54 12 46.8 12 38V24Z"/><path d="M44 28H50C53.3 28 56 30.7 56 34C56 37.3 53.3 40 50 40H44"/><path d="M22 14C22 10 25 10 25 6"/><path d="M33 14C33 10 36 10 36 6"/></svg>`
  },
  {
    id: "medical",
    label: "Clinic",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round"><path d="M24 10H40V24H54V40H40V54H24V40H10V24H24V10Z"/></svg>`
  },
  {
    id: "optics",
    label: "Optics",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="19" cy="34" r="11"/><circle cx="45" cy="34" r="11"/><path d="M30 34H34"/><path d="M8 32L12 18"/><path d="M56 32L52 18"/></svg>`
  },
  {
    id: "bolt",
    label: "Electronics",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="36 6 12 36 30 36 26 58 52 28 34 28 36 6"/></svg>`
  },
  {
    id: "salon",
    label: "Salon",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="7"/><circle cx="18" cy="46" r="7"/><line x1="24" y1="22" x2="54" y2="46"/><line x1="24" y1="42" x2="54" y2="18"/></svg>`
  },
  {
    id: "building",
    label: "Realty",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 54V16L32 8L52 16V54"/><line x1="6" y1="54" x2="58" y2="54"/><rect x="24" y="38" width="16" height="16"/><line x1="24" y1="24" x2="28" y2="24"/><line x1="36" y1="24" x2="40" y2="24"/></svg>`
  }
];

// Initial Studio State (reads optional URL params from index.html quick launcher)
const params = new URLSearchParams(window.location.search);
const state = {
  shopName: params.get("shop") || "SHARMA JEWELLERS",
  tagline: "HALLMARK GOLD & DIAMOND SHOWROOM",
  font: "'Montserrat', sans-serif",
  fontSize: 54,
  letterSpacing: 4,
  logoDataUrl: null,
  logoFileName: "",
  iconPreset: "crown",
  logoPos: "left",
  logoSize: 68,
  logoGlow: true,
  acpId: params.get("acp") || "matte-black",
  showSeams: true,
  showFrame: true,
  showSpotlights: true,
  letterTypeId: params.get("letter") || "gold-mirror",
  ledColor: "#f6c453",
  faceColor: "#f2ce73",
  depthMm: 32,
  glowIntensity: 85,
  widthFt: 12,
  heightFt: 4,
  lighting: "night",
  wall: "concrete",
  rotY: -14,
  rotX: 6,
  autoRotate: false
};

// Apply initial letter preset defaults if passed via query string
if (params.get("letter")) {
  const lt = LETTER_TYPES.find((x) => x.id === params.get("letter"));
  if (lt) {
    state.ledColor = lt.defaultLed;
    state.faceColor = lt.defaultFace;
  }
}

// DOM Refs
const stageViewport = document.getElementById("stage-viewport");
const board3d = document.getElementById("board-3d");
const boardFront = document.getElementById("board-acp-surface");
const boardSpotlights = document.getElementById("board-spotlights");
const signLayout = document.getElementById("sign-layout");
const logo3dWrap = document.getElementById("logo-3d-wrap");
const shopName3d = document.getElementById("shop-name-3d");
const tagline3d = document.getElementById("tagline-3d");

const inpShopName = document.getElementById("inp-shop-name");
const inpTagline = document.getElementById("inp-tagline");
const selFont = document.getElementById("sel-font");
const rngFontSize = document.getElementById("rng-font-size");
const rngSpacing = document.getElementById("rng-spacing");
const inpLogoFile = document.getElementById("inp-logo-file");
const logoDropZone = document.getElementById("logo-drop-zone");
const logoUploadPrompt = document.getElementById("logo-upload-prompt");
const logoPreviewRow = document.getElementById("logo-preview-row");
const logoThumb = document.getElementById("logo-thumb");
const logoFilename = document.getElementById("logo-filename");
const rngLogoSize = document.getElementById("rng-logo-size");
const chkLogoGlow = document.getElementById("chk-logo-glow");

const chkSeams = document.getElementById("chk-seams");
const chkFrame = document.getElementById("chk-frame");
const chkSpotlights = document.getElementById("chk-spotlights");
const inpLedCustom = document.getElementById("inp-led-custom");
const inpFaceCustom = document.getElementById("inp-face-custom");
const rngDepth = document.getElementById("rng-depth");
const rngGlow = document.getElementById("rng-glow");
const rngWidthFt = document.getElementById("rng-width-ft");
const rngHeightFt = document.getElementById("rng-height-ft");
const rngRotY = document.getElementById("rng-rot-y");
const rngRotX = document.getElementById("rng-rot-x");
const toastEl = document.getElementById("studio-toast");

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.hidden = true), 2300);
}

function getAcp() {
  return ACP_MATERIALS.find((m) => m.id === state.acpId) || ACP_MATERIALS[0];
}

function getLetterType() {
  return LETTER_TYPES.find((l) => l.id === state.letterTypeId) || LETTER_TYPES[0];
}

function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function hexToRgba(hex, alpha) {
  const clean = (hex || "#ffffff").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function darkenHex(hex, factor = 0.45) {
  const clean = (hex || "#888888").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  const r = Math.round(((num >> 16) & 255) * factor);
  const g = Math.round(((num >> 8) & 255) * factor);
  const b = Math.round((num & 255) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

// Calculate Realistic Indian Signage Market Estimate
function computeEstimate() {
  const acp = getAcp();
  const lt = getLetterType();
  const area = state.widthFt * state.heightFt;
  const acpCost = area * acp.rate;
  const charCount = Math.max(4, state.shopName.replace(/\s+/g, "").length);
  const depthFactor = 0.8 + (state.depthMm / 40) * 0.4;
  const logoCost = state.logoDataUrl || state.iconPreset !== "none" ? 3200 : 0;
  const letterCost = charCount * lt.ratePerChar * depthFactor + logoCost;
  const installCost = 2000 + Math.round(area * 22);
  const total = acpCost + letterCost + installCost;
  return { area, acpCost, letterCost, installCost, total };
}

// =========================================================================
// TRUE 3D EXTRUDED RENDERER
// =========================================================================
function render3DBoard() {
  const acp = getAcp();
  const lt = getLetterType();

  // Stage Environment & Wall
  stageViewport.className = `stage-viewport lighting-${state.lighting} wall-${state.wall}`;

  // Board Rotation & Proportions
  board3d.style.transform = `rotateX(${state.rotX}deg) rotateY(${state.rotY}deg)`;
  const ratio = state.widthFt / Math.max(2, state.heightFt);
  const boardHeightPx = Math.max(210, Math.min(370, Math.round(780 / Math.max(1.8, ratio))));
  board3d.style.minHeight = `${boardHeightPx}px`;

  // ACP Surface & Fabrication Toggles
  boardFront.style.background = acp.bg;
  boardFront.classList.toggle("has-seams", state.showSeams);
  boardFront.classList.toggle("has-frame", state.showFrame);
  boardSpotlights.hidden = !state.showSpotlights;

  // Sign Layout Direction
  signLayout.className = `sign-layout pos-${state.logoPos}`;

  // Glow Multiplier based on Day / Dusk / Night
  const envMult = state.lighting === "night" ? 1 : state.lighting === "dusk" ? 0.68 : 0.22;
  const glowRatio = lt.mode === "nonlit" ? 0 : (state.glowIntensity / 100) * envMult;
  const depthPx = Math.max(6, Math.round(state.depthMm * 0.42)); // visual Z pixels
  const sliceCount = Math.min(18, Math.max(5, Math.round(depthPx * 0.85)));

  // Determine 3D side extrusion color & front glow shadows
  const sideBaseColor = lt.mode === "neon" ? state.ledColor : lt.mode === "frontlit" ? darkenHex(state.faceColor, 0.52) : lt.defaultSide;
  const frontTextColor = lt.mode === "neon" ? "#ffffff" : state.faceColor;

  let frontShadow = "0 2px 3px rgba(0,0,0,0.35)";
  let backHaloShadow = "0 10px 18px rgba(0,0,0,0.65)";

  if (glowRatio > 0.02) {
    const g1 = hexToRgba(state.ledColor, Math.min(1, 0.95 * glowRatio));
    const g2 = hexToRgba(state.ledColor, Math.min(1, 0.65 * glowRatio));
    const g3 = hexToRgba(state.ledColor, Math.min(1, 0.38 * glowRatio));

    if (lt.mode === "frontlit") {
      frontShadow = `0 0 ${Math.round(10 * glowRatio)}px ${g1}, 0 0 ${Math.round(28 * glowRatio)}px ${g2}, 0 0 ${Math.round(52 * glowRatio)}px ${g3}`;
      backHaloShadow = `0 6px 20px rgba(0,0,0,0.55), 0 0 ${Math.round(32 * glowRatio)}px ${g3}`;
    } else if (lt.mode === "backlit") {
      frontShadow = `0 1px 0 rgba(255,255,255,0.45), 0 0 ${Math.round(6 * glowRatio)}px ${g3}`;
      backHaloShadow = `0 0 ${Math.round(14 * glowRatio)}px ${g1}, 0 0 ${Math.round(34 * glowRatio)}px ${g2}, 0 0 ${Math.round(64 * glowRatio)}px ${g3}`;
    } else if (lt.mode === "neon") {
      frontShadow = `0 0 4px #ffffff, 0 0 ${Math.round(14 * glowRatio)}px ${g1}, 0 0 ${Math.round(34 * glowRatio)}px ${g2}, 0 0 ${Math.round(68 * glowRatio)}px ${g3}`;
      backHaloShadow = `0 0 ${Math.round(30 * glowRatio)}px ${g2}`;
    }
  }

  // Render Multi-Layer True 3D Extruded Shop Name
  const nameText = state.shopName.trim() || "YOUR SHOP NAME";
  shopName3d.style.fontFamily = state.font;
  shopName3d.style.fontSize = `${state.fontSize}px`;
  shopName3d.style.fontWeight = state.font.includes("Pacifico") ? "400" : "800";
  shopName3d.style.letterSpacing = `${state.letterSpacing}px`;

  let layersHTML = "";
  // Back Halo Layer sitting right above the ACP panel surface
  layersHTML += `<span class="txt-layer" aria-hidden="true" style="color:${lt.mode === "backlit" ? state.ledColor : "rgba(0,0,0,0.75)"};transform:translateZ(1px);text-shadow:${backHaloShadow};opacity:${lt.mode === "backlit" ? Math.max(0.25, glowRatio) : 0.9};">${escapeHTML(nameText)}</span>`;

  // Stacked 3D Physical Extrusion Slices
  for (let i = 1; i < sliceCount; i++) {
    const z = ((i / sliceCount) * depthPx).toFixed(2);
    const shade = 0.72 + (i / sliceCount) * 0.28;
    layersHTML += `<span class="txt-layer" aria-hidden="true" style="color:${sideBaseColor};filter:brightness(${shade.toFixed(2)});transform:translateZ(${z}px);">${escapeHTML(nameText)}</span>`;
  }

  // Front Beveled Face Layer
  const metallicExtra =
    lt.id === "gold-mirror" || lt.id === "ss-halo" || lt.id === "rose-gold"
      ? `filter:drop-shadow(0 0 1px rgba(255,255,255,0.45));`
      : "";
  layersHTML += `<span class="txt-front" style="color:${frontTextColor};transform:translateZ(${depthPx + 1}px);text-shadow:${frontShadow};${metallicExtra}">${escapeHTML(nameText)}</span>`;
  shopName3d.innerHTML = layersHTML;

  // Render Tagline (lighter 3D lift)
  const tagText = state.tagline.trim();
  if (tagText) {
    const tagGlow =
      glowRatio > 0.05
        ? `0 0 ${Math.round(12 * glowRatio)}px ${hexToRgba(state.ledColor, 0.75 * glowRatio)}`
        : "0 2px 4px rgba(0,0,0,0.4)";
    tagline3d.innerHTML = `<span style="display:block;color:${frontTextColor};transform:translateZ(${Math.round(depthPx * 0.55)}px);text-shadow:${tagGlow};opacity:0.92;">${escapeHTML(tagText)}</span>`;
  } else {
    tagline3d.innerHTML = "";
  }

  // Render 3D Logo (Custom Uploaded Image OR Built-In Shop Icon)
  logo3dWrap.innerHTML = "";
  const logoFilter =
    state.logoGlow && glowRatio > 0.02
      ? `drop-shadow(0 0 ${Math.round(12 * glowRatio)}px ${hexToRgba(state.ledColor, 0.9 * glowRatio)}) drop-shadow(0 0 ${Math.round(28 * glowRatio)}px ${hexToRgba(state.ledColor, 0.55 * glowRatio)})`
      : "drop-shadow(0 6px 12px rgba(0,0,0,0.45))";

  if (state.logoDataUrl) {
    logo3dWrap.style.width = `${state.logoSize}px`;
    logo3dWrap.style.height = `${state.logoSize}px`;
    const backLayers = Math.min(6, Math.max(3, Math.round(depthPx / 3)));
    let lHtml = "";
    for (let i = 1; i < backLayers; i++) {
      const z = ((i / backLayers) * depthPx).toFixed(1);
      lHtml += `<span class="logo-3d-layer" style="transform:translateZ(${z}px);opacity:0.45;filter:brightness(0.3);"><img src="${state.logoDataUrl}" alt="" style="max-width:100%;max-height:100%;object-fit:contain;" /></span>`;
    }
    lHtml += `<span class="logo-3d-front" style="transform:translateZ(${depthPx + 1}px);filter:${logoFilter};"><img src="${state.logoDataUrl}" alt="Shop Logo" style="max-width:100%;max-height:100%;object-fit:contain;" /></span>`;
    logo3dWrap.innerHTML = lHtml;
  } else if (state.iconPreset !== "none") {
    const iconDef = ICON_PRESETS.find((ic) => ic.id === state.iconPreset);
    if (iconDef?.svg) {
      logo3dWrap.style.width = `${state.logoSize}px`;
      logo3dWrap.style.height = `${state.logoSize}px`;
      const iconSlices = Math.min(8, Math.max(4, Math.round(depthPx / 2.2)));
      let lHtml = "";
      for (let i = 1; i < iconSlices; i++) {
        const z = ((i / iconSlices) * depthPx).toFixed(1);
        lHtml += `<span class="logo-3d-layer" style="color:${sideBaseColor};transform:translateZ(${z}px);">${iconDef.svg}</span>`;
      }
      lHtml += `<span class="logo-3d-front" style="color:${frontTextColor};transform:translateZ(${depthPx + 1}px);filter:${logoFilter};width:100%;height:100%;">${iconDef.svg}</span>`;
      logo3dWrap.innerHTML = lHtml;
    }
  } else {
    logo3dWrap.style.width = "0px";
    logo3dWrap.style.height = "0px";
  }

  // Update Live Spec Chips & INR Estimate
  document.getElementById("chip-acp").textContent = acp.name;
  document.getElementById("chip-letter").textContent = lt.name;
  document.getElementById("chip-size").textContent = `${state.widthFt} × ${state.heightFt} ft (${state.depthMm}mm 3D)`;

  const est = computeEstimate();
  document.getElementById("topbar-price").textContent = formatINR(est.total);
  document.getElementById("est-area").textContent = `${est.area} sq.ft`;
  document.getElementById("est-acp").textContent = formatINR(est.acpCost);
  document.getElementById("est-letters").textContent = formatINR(est.letterCost);
  document.getElementById("est-install").textContent = formatINR(est.installCost);
  document.getElementById("est-total").textContent = formatINR(est.total);
}

function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// =========================================================================
// BUILD CONTROL SWATCHES & PRESETS
// =========================================================================
function buildControlPalettes() {
  // Icon Presets
  const iconGrid = document.getElementById("icon-preset-grid");
  iconGrid.innerHTML = "";
  ICON_PRESETS.forEach((ic) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `icon-chip${!state.logoDataUrl && state.iconPreset === ic.id ? " is-active" : ""}`;
    btn.innerHTML = `${ic.svg ? `<span style="width:20px;height:20px;display:inline-flex">${ic.svg}</span>` : `<span style="font-size:15px">∅</span>`}<span>${ic.label}</span>`;
    btn.addEventListener("click", () => {
      state.logoDataUrl = null;
      state.iconPreset = ic.id;
      logoUploadPrompt.hidden = false;
      logoPreviewRow.hidden = true;
      buildControlPalettes();
      render3DBoard();
    });
    iconGrid.appendChild(btn);
  });

  // ACP Material Grid
  const acpGrid = document.getElementById("acp-material-grid");
  acpGrid.innerHTML = "";
  ACP_MATERIALS.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `acp-card${state.acpId === m.id ? " is-active" : ""}`;
    btn.innerHTML = `
      <div class="acp-thumb" style="background:${m.bg}"></div>
      <span class="acp-name">${m.name}</span>
      <span class="acp-rate">₹${m.rate} / sq.ft</span>
    `;
    btn.addEventListener("click", () => {
      state.acpId = m.id;
      buildControlPalettes();
      render3DBoard();
    });
    acpGrid.appendChild(btn);
  });

  // 3D Letter Types
  const ltGrid = document.getElementById("letter-type-grid");
  ltGrid.innerHTML = "";
  LETTER_TYPES.forEach((lt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `letter-card${state.letterTypeId === lt.id ? " is-active" : ""}`;
    btn.innerHTML = `
      <div>
        <span class="letter-card-title">${lt.name}</span>
        <span class="letter-card-sub">${lt.sub}</span>
      </div>
      <span class="letter-card-rate">₹${lt.ratePerChar}/ltr</span>
    `;
    btn.addEventListener("click", () => {
      state.letterTypeId = lt.id;
      state.faceColor = lt.defaultFace;
      state.ledColor = lt.defaultLed;
      inpFaceCustom.value = lt.defaultFace;
      inpLedCustom.value = lt.defaultLed;
      buildControlPalettes();
      render3DBoard();
    });
    ltGrid.appendChild(btn);
  });

  // LED Color Grid
  const ledGrid = document.getElementById("led-color-grid");
  ledGrid.innerHTML = "";
  LED_COLORS.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `color-swatch-btn${state.ledColor.toLowerCase() === c.hex.toLowerCase() ? " is-active" : ""}`;
    btn.innerHTML = `<span class="color-orb" style="background:${c.hex};box-shadow:0 0 8px ${c.hex}"></span><span>${c.name}</span>`;
    btn.addEventListener("click", () => {
      state.ledColor = c.hex;
      inpLedCustom.value = c.hex;
      buildControlPalettes();
      render3DBoard();
    });
    ledGrid.appendChild(btn);
  });
}

// =========================================================================
// CUSTOM LOGO FILE UPLOAD (PNG / SVG / JPG)
// =========================================================================
function handleLogoFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("Please upload a valid PNG, SVG, or JPG image");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    state.logoDataUrl = String(reader.result);
    state.logoFileName = file.name;
    state.iconPreset = "none";
    logoThumb.src = state.logoDataUrl;
    logoFilename.textContent = file.name;
    logoUploadPrompt.hidden = true;
    logoPreviewRow.hidden = false;
    buildControlPalettes();
    render3DBoard();
    showToast(`Added logo: ${file.name}`);
  };
  reader.readAsDataURL(file);
}

document.getElementById("btn-trigger-upload").addEventListener("click", () => inpLogoFile.click());
inpLogoFile.addEventListener("change", () => {
  if (inpLogoFile.files?.[0]) handleLogoFile(inpLogoFile.files[0]);
  inpLogoFile.value = "";
});
logoDropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  logoDropZone.classList.add("is-dragover");
});
logoDropZone.addEventListener("dragleave", () => logoDropZone.classList.remove("is-dragover"));
logoDropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  logoDropZone.classList.remove("is-dragover");
  if (e.dataTransfer.files?.[0]) handleLogoFile(e.dataTransfer.files[0]);
});
document.getElementById("btn-remove-logo").addEventListener("click", () => {
  state.logoDataUrl = null;
  state.logoFileName = "";
  logoUploadPrompt.hidden = false;
  logoPreviewRow.hidden = true;
  buildControlPalettes();
  render3DBoard();
  showToast("Removed custom logo");
});

// =========================================================================
// INTERACTIVE 3D DRAG-TO-ORBIT & AUTO-ROTATE
// =========================================================================
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let startRotY = state.rotY;
let startRotX = state.rotX;

stageViewport.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  isDragging = true;
  state.autoRotate = false;
  document.getElementById("btn-auto-rotate").textContent = "Auto-Rotate 3D";
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  startRotY = state.rotY;
  startRotX = state.rotX;
  stageViewport.setPointerCapture(e.pointerId);
});

stageViewport.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;
  state.rotY = Math.max(-42, Math.min(42, Math.round(startRotY + dx * 0.22)));
  state.rotX = Math.max(-22, Math.min(22, Math.round(startRotX - dy * 0.16)));
  rngRotY.value = state.rotY;
  rngRotX.value = state.rotX;
  document.getElementById("val-rot-y").textContent = `${state.rotY}°`;
  document.getElementById("val-rot-x").textContent = `${state.rotX}°`;
  board3d.style.transform = `rotateX(${state.rotX}deg) rotateY(${state.rotY}deg)`;
});

stageViewport.addEventListener("pointerup", () => {
  isDragging = false;
});

let animFrame = 0;
let animTick = 0;
function autoRotateLoop() {
  if (!state.autoRotate) return;
  animTick += 0.025;
  state.rotY = Math.round(Math.sin(animTick) * 28);
  state.rotX = Math.round(Math.cos(animTick * 0.7) * 8 + 4);
  rngRotY.value = state.rotY;
  rngRotX.value = state.rotX;
  document.getElementById("val-rot-y").textContent = `${state.rotY}°`;
  document.getElementById("val-rot-x").textContent = `${state.rotX}°`;
  board3d.style.transform = `rotateX(${state.rotX}deg) rotateY(${state.rotY}deg)`;
  animFrame = requestAnimationFrame(autoRotateLoop);
}

document.getElementById("btn-auto-rotate").addEventListener("click", (e) => {
  state.autoRotate = !state.autoRotate;
  e.target.textContent = state.autoRotate ? "Stop Auto-Rotate" : "Auto-Rotate 3D";
  if (state.autoRotate) {
    animFrame = requestAnimationFrame(autoRotateLoop);
  } else {
    cancelAnimationFrame(animFrame);
  }
});

document.getElementById("btn-reset-angle").addEventListener("click", () => {
  state.autoRotate = false;
  document.getElementById("btn-auto-rotate").textContent = "Auto-Rotate 3D";
  state.rotY = -14;
  state.rotX = 6;
  rngRotY.value = state.rotY;
  rngRotX.value = state.rotX;
  document.getElementById("val-rot-y").textContent = `${state.rotY}°`;
  document.getElementById("val-rot-x").textContent = `${state.rotX}°`;
  render3DBoard();
});

// =========================================================================
// QUICK SHOWCASE PRESETS (Jewellery / Cafe / Clinic / Neon / Hindi Shop)
// =========================================================================
const QUICK_PRESETS = {
  jewellery: {
    shopName: "SHARMA JEWELLERS",
    tagline: "HALLMARK GOLD & DIAMOND SHOWROOM",
    font: "'Playfair Display', Georgia, serif",
    acpId: "matte-black",
    letterTypeId: "gold-mirror",
    ledColor: "#f6c453",
    faceColor: "#f2ce73",
    iconPreset: "crown",
    lighting: "night",
    wall: "marble"
  },
  cafe: {
    shopName: "ROAST & CO CAFE",
    tagline: "ARTISAN COFFEE · FRESH BAKERY",
    font: "'Montserrat', sans-serif",
    acpId: "walnut-wood",
    letterTypeId: "acrylic-front",
    ledColor: "#ffffff",
    faceColor: "#ffffff",
    iconPreset: "coffee",
    lighting: "dusk",
    wall: "brick"
  },
  clinic: {
    shopName: "VERVE OPTICS",
    tagline: "EYE CARE & DESIGNER EYEWEAR",
    font: "'Plus Jakarta Sans', sans-serif",
    acpId: "brushed-silver",
    letterTypeId: "acrylic-front",
    ledColor: "#10b981",
    faceColor: "#ffffff",
    iconPreset: "optics",
    lighting: "night",
    wall: "concrete"
  },
  neon: {
    shopName: "Velvet Lounge",
    tagline: "ROOFTOP BISTRO & BAR",
    font: "'Pacifico', cursive",
    acpId: "dark-marble",
    letterTypeId: "neon-flex",
    ledColor: "#ec4899",
    faceColor: "#fff5fa",
    iconPreset: "none",
    lighting: "night",
    wall: "brick"
  },
  hindi: {
    shopName: "श्री बालाजी स्वीट्स",
    tagline: "शुद्ध देसी घी मिठाई एवं नमकीन",
    font: "'Noto Sans Devanagari', sans-serif",
    acpId: "crimson-red",
    letterTypeId: "gold-mirror",
    ledColor: "#f6c453",
    faceColor: "#ffe082",
    iconPreset: "crown",
    lighting: "night",
    wall: "concrete"
  }
};

function syncInputsFromState() {
  inpShopName.value = state.shopName;
  inpTagline.value = state.tagline;
  selFont.value = state.font;
  inpLedCustom.value = state.ledColor;
  inpFaceCustom.value = state.faceColor;
  document.querySelectorAll(".env-btn").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.lighting === state.lighting)
  );
  document.querySelectorAll("#wall-group .seg-btn").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.wall === state.wall)
  );
}

document.querySelectorAll(".preset-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = QUICK_PRESETS[btn.dataset.preset];
    if (!p) return;
    Object.assign(state, p);
    state.logoDataUrl = null;
    logoUploadPrompt.hidden = false;
    logoPreviewRow.hidden = true;
    syncInputsFromState();
    buildControlPalettes();
    render3DBoard();
    showToast(`Loaded ${btn.textContent} preset`);
  });
});

// =========================================================================
// WIRE ALL UI CONTROLS
// =========================================================================
document.querySelectorAll(".ctrl-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.tab;
    document.querySelectorAll(".ctrl-tab").forEach((t) => {
      const on = t.dataset.tab === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    ["text-logo", "acp", "letters", "scene"].forEach((id) => {
      document.getElementById(`tab-${id}`).hidden = id !== key;
    });
  });
});

document.querySelectorAll(".env-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.lighting = btn.dataset.lighting;
    document.querySelectorAll(".env-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    render3DBoard();
  });
});

document.querySelectorAll("#logo-pos-group .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.logoPos = btn.dataset.pos;
    document.querySelectorAll("#logo-pos-group .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    render3DBoard();
  });
});

document.querySelectorAll("#wall-group .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.wall = btn.dataset.wall;
    document.querySelectorAll("#wall-group .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    render3DBoard();
  });
});

inpShopName.addEventListener("input", () => {
  state.shopName = inpShopName.value;
  render3DBoard();
});
inpTagline.addEventListener("input", () => {
  state.tagline = inpTagline.value;
  render3DBoard();
});
selFont.addEventListener("change", () => {
  state.font = selFont.value;
  render3DBoard();
});
rngFontSize.addEventListener("input", () => {
  state.fontSize = Number(rngFontSize.value);
  document.getElementById("val-font-size").textContent = `${state.fontSize}px`;
  render3DBoard();
});
rngSpacing.addEventListener("input", () => {
  state.letterSpacing = Number(rngSpacing.value);
  document.getElementById("val-spacing").textContent = `${state.letterSpacing}px`;
  render3DBoard();
});
rngLogoSize.addEventListener("input", () => {
  state.logoSize = Number(rngLogoSize.value);
  document.getElementById("val-logo-size").textContent = `${state.logoSize}px`;
  render3DBoard();
});
chkLogoGlow.addEventListener("change", () => {
  state.logoGlow = chkLogoGlow.checked;
  render3DBoard();
});
chkSeams.addEventListener("change", () => {
  state.showSeams = chkSeams.checked;
  render3DBoard();
});
chkFrame.addEventListener("change", () => {
  state.showFrame = chkFrame.checked;
  render3DBoard();
});
chkSpotlights.addEventListener("change", () => {
  state.showSpotlights = chkSpotlights.checked;
  render3DBoard();
});
inpLedCustom.addEventListener("input", () => {
  state.ledColor = inpLedCustom.value;
  render3DBoard();
});
inpFaceCustom.addEventListener("input", () => {
  state.faceColor = inpFaceCustom.value;
  render3DBoard();
});
rngDepth.addEventListener("input", () => {
  state.depthMm = Number(rngDepth.value);
  document.getElementById("val-depth").textContent = `${state.depthMm}mm`;
  render3DBoard();
});
rngGlow.addEventListener("input", () => {
  state.glowIntensity = Number(rngGlow.value);
  document.getElementById("val-glow").textContent = `${state.glowIntensity}%`;
  render3DBoard();
});
rngWidthFt.addEventListener("input", () => {
  state.widthFt = Number(rngWidthFt.value);
  document.getElementById("val-width-ft").textContent = `${state.widthFt} ft`;
  render3DBoard();
});
rngHeightFt.addEventListener("input", () => {
  state.heightFt = Number(rngHeightFt.value);
  document.getElementById("val-height-ft").textContent = `${state.heightFt} ft`;
  render3DBoard();
});
rngRotY.addEventListener("input", () => {
  state.rotY = Number(rngRotY.value);
  document.getElementById("val-rot-y").textContent = `${state.rotY}°`;
  render3DBoard();
});
rngRotX.addEventListener("input", () => {
  state.rotX = Number(rngRotX.value);
  document.getElementById("val-rot-x").textContent = `${state.rotX}°`;
  render3DBoard();
});

// =========================================================================
// DOWNLOAD HIGH-RES PNG MOCKUP SNAPSHOT
// =========================================================================
document.getElementById("btn-download-png").addEventListener("click", async () => {
  const acp = getAcp();
  const lt = getLetterType();
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");

  // Background wall
  ctx.fillStyle = state.lighting === "day" ? "#d5dbe2" : "#0e1015";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // ACP Board Box
  const bx = 130, by = 140, bw = 1140, bh = 380;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.65)";
  ctx.shadowBlur = 45;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = acp.canvasColor;
  ctx.fillRect(bx, by, bw, bh);
  ctx.restore();

  // Panel Seams
  if (state.showSeams) {
    ctx.strokeStyle = "rgba(0,0,0,0.28)";
    ctx.lineWidth = 2;
    [0.25, 0.5, 0.75].forEach((p) => {
      ctx.beginPath();
      ctx.moveTo(bx + bw * p, by);
      ctx.lineTo(bx + bw * p, by + bh);
      ctx.stroke();
    });
  }
  if (state.showFrame) {
    ctx.strokeStyle = "#484d58";
    ctx.lineWidth = 6;
    ctx.strokeRect(bx + 3, by + 3, bw - 6, bh - 6);
  }

  // Optional Uploaded Logo on Canvas
  let textCenterX = canvas.width / 2;
  if (state.logoDataUrl) {
    await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const ls = Math.min(130, state.logoSize * 1.4);
        const lx = state.logoPos === "right" ? bx + bw - ls - 70 : state.logoPos === "top" ? canvas.width / 2 - ls / 2 : bx + 70;
        const ly = state.logoPos === "top" ? by + 40 : by + bh / 2 - ls / 2;
        if (state.logoGlow && lt.mode !== "nonlit") {
          ctx.shadowColor = state.ledColor;
          ctx.shadowBlur = 24;
        }
        ctx.drawImage(img, lx, ly, ls, ls);
        ctx.shadowBlur = 0;
        if (state.logoPos === "left") textCenterX += 56;
        if (state.logoPos === "right") textCenterX -= 56;
        resolve();
      };
      img.onerror = resolve;
      img.src = state.logoDataUrl;
    });
  }

  // 3D Extruded Shop Name Text
  const textY = state.tagline.trim() ? by + bh / 2 - 6 : by + bh / 2 + 16;
  ctx.font = `800 ${Math.round(state.fontSize * 1.35)}px ${state.font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const depthSteps = Math.max(5, Math.round(state.depthMm * 0.35));
  if (lt.mode !== "nonlit" && state.glowIntensity > 5) {
    ctx.save();
    ctx.shadowColor = state.ledColor;
    ctx.shadowBlur = 42 * (state.glowIntensity / 100);
    ctx.fillStyle = state.ledColor;
    ctx.fillText(state.shopName || "YOUR SHOP NAME", textCenterX, textY);
    ctx.restore();
  }
  for (let i = depthSteps; i >= 1; i--) {
    ctx.fillStyle = lt.defaultSide;
    ctx.fillText(state.shopName || "YOUR SHOP NAME", textCenterX - i * 0.7, textY + i * 0.7);
  }
  ctx.fillStyle = lt.mode === "neon" ? "#ffffff" : state.faceColor;
  ctx.fillText(state.shopName || "YOUR SHOP NAME", textCenterX, textY);

  if (state.tagline.trim()) {
    ctx.font = `700 22px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = state.faceColor;
    ctx.fillText(state.tagline.toUpperCase(), textCenterX, textY + 72);
  }

  // Footer Spec Watermark
  ctx.font = `600 18px "Plus Jakarta Sans", sans-serif`;
  ctx.fillStyle = state.lighting === "day" ? "#333" : "#a1a6b2";
  ctx.fillText(
    `Namho Galaxy Signage 3D Mockup · ${acp.name} · ${lt.name} · ${state.widthFt}×${state.heightFt} ft (${state.depthMm}mm 3D)`,
    canvas.width / 2,
    620
  );

  const link = document.createElement("a");
  link.download = `${(state.shopName || "signboard").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-3d-mockup.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Downloaded HD 3D Signboard Mockup PNG");
});

// =========================================================================
// QUOTE / WHATSAPP SPECIFICATION MODAL
// =========================================================================
const quoteModal = document.getElementById("quote-modal");
const quoteSummaryText = document.getElementById("quote-summary-text");
const btnWhatsappQuote = document.getElementById("btn-whatsapp-quote");

document.getElementById("btn-open-quote").addEventListener("click", () => {
  const acp = getAcp();
  const lt = getLetterType();
  const est = computeEstimate();
  const specText = [
    "Namho Galaxy Signage — Custom 3D LED & ACP Signboard Spec",
    "------------------------------------------------",
    `Shop Name      : ${state.shopName || "N/A"}`,
    `Tagline        : ${state.tagline || "None"}`,
    `Logo Included  : ${state.logoDataUrl ? `Custom Upload (${state.logoFileName})` : state.iconPreset !== "none" ? `Emblem (${state.iconPreset})` : "None"}`,
    `ACP Board      : ${acp.name} (4mm Exterior PVDF)`,
    `3D Letter Type : ${lt.name}`,
    `3D Depth       : ${state.depthMm} mm`,
    `LED Glow Color : ${state.ledColor}`,
    `Board Size     : ${state.widthFt} ft × ${state.heightFt} ft (${est.area} sq.ft)`,
    `Estimated Cost : ${formatINR(est.total)} (incl. IP67 SMPS & installation)`
  ].join("\n");

  quoteSummaryText.textContent = specText;
  btnWhatsappQuote.href = `https://wa.me/917688817000?text=${encodeURIComponent(specText)}`;
  quoteModal.hidden = false;
});

document.getElementById("btn-close-quote").addEventListener("click", () => (quoteModal.hidden = true));
quoteModal.addEventListener("click", (e) => {
  if (e.target === quoteModal) quoteModal.hidden = true;
});
document.getElementById("btn-copy-quote").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(quoteSummaryText.textContent);
    showToast("Copied signboard specs to clipboard");
  } catch {
    showToast("Could not access clipboard");
  }
});

// Bootstrap
syncInputsFromState();
buildControlPalettes();
render3DBoard();

  // Support ?city= query param from city landing pages
  const _cityParam = new URLSearchParams(window.location.search).get("city");
  if (_cityParam && !new URLSearchParams(window.location.search).get("shop")) {
    state.tagline = `CUSTOM 3D SIGNBOARD FOR ${_cityParam.toUpperCase()}`;
    syncInputsFromState();
    render3DBoard();
  }
  return () => {
    if (typeof autoRotateId !== "undefined" && autoRotateId) cancelAnimationFrame(autoRotateId);
  };
}
