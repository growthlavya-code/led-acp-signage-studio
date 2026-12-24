"use client";

import { stripDangerousKeys } from "@/lib/security";
import { withBasePath } from "@/data/site";

export const CMS_STORAGE_KEY = "namho_galaxy_cms_v3";
export const CMS_UPDATED_EVENT = "namho-cms-updated";

export interface PublishedCmsBrand {
  name?: string;
  logo?: string;
  tagline?: string;
  phonePrimary?: string;
  phoneOffice?: string;
  whatsappDigits?: string;
  email?: string;
  gst?: string;
  hours?: string;
  addressJodhpur?: string;
  addressPali?: string;
  addressMumbai?: string;
}

export interface PublishedCmsPage {
  id: string;
  slug: string;
  title: string;
  navVisible?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  sections: Array<{
    id: string;
    type: string;
    hidden?: boolean;
    style?: Record<string, unknown>;
    data?: Record<string, unknown>;
  }>;
}

export interface PublishedCmsData {
  publishedAt?: number;
  brand: PublishedCmsBrand;
  pages: PublishedCmsPage[];
}

let cachedData: PublishedCmsData | null | undefined = undefined;
let cachedAt = 0;
let inFlight: Promise<PublishedCmsData | null> | null = null;

function readLocalCms(): PublishedCmsData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw || raw.length > 4_500_000) return null;
    const parsed = stripDangerousKeys(JSON.parse(raw)) as PublishedCmsData;
    if (parsed && parsed.brand && Array.isArray(parsed.pages) && parsed.pages.length > 0) {
      return parsed;
    }
  } catch {
    // ignore corrupt localStorage
  }
  return null;
}

async function fetchServerCms(): Promise<{ available: boolean; data: PublishedCmsData | null }> {
  try {
    const res = await fetch(withBasePath(`/api/cms/?t=${Date.now()}`), {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!res.ok) return { available: false, data: null };
    const json = (await res.json()) as {
      serverCms?: boolean;
      published?: boolean;
      data?: PublishedCmsData | null;
    };
    if (json?.published && json.data && json.data.brand && Array.isArray(json.data.pages)) {
      return { available: true, data: stripDangerousKeys(json.data) };
    }
    return { available: Boolean(json?.serverCms), data: null };
  } catch {
    // Static hosts (e.g. GitHub Pages) don't have /api/cms — gracefully fall back to localStorage
  }
  return { available: false, data: null };
}

export function invalidateCmsLiveCache() {
  cachedData = undefined;
  cachedAt = 0;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CMS_UPDATED_EVENT));
  }
}

/**
 * Loads the latest published CMS snapshot for live pages, Header, and Footer.
 * - On Hostinger Node.js (namhogalaxysignage.com): fetches live server-persisted CMS JSON
 *   (with cache-buster and compact /api/cms/media/ URLs) so ALL visitors globally immediately
 *   see published CMS edits without reverting.
 * - On static hosts (GitHub Pages): falls back cleanly to browser localStorage.
 */
export async function fetchPublishedCmsData(force = false): Promise<PublishedCmsData | null> {
  const now = Date.now();
  if (!force && cachedData !== undefined && now - cachedAt < 1500) {
    return cachedData;
  }
  if (!force && inFlight) {
    return inFlight;
  }

  inFlight = (async () => {
    const [serverRes, localData] = await Promise.all([
      fetchServerCms(),
      Promise.resolve(readLocalCms()),
    ]);

    const serverData = serverRes.data;
    let winner: PublishedCmsData | null = null;

    if (serverRes.available) {
      // On real Node.js host (Hostinger), serverData is the single source of truth for all visitors.
      winner = serverData;
      if (serverData) {
        try {
          const serialized = JSON.stringify(serverData);
          if (serialized.length < 2_400_000) {
            localStorage.setItem(CMS_STORAGE_KEY, serialized);
          }
        } catch {
          // ignore storage quota errors
        }
      }
    } else if (serverData && localData) {
      const sTs = Number(serverData.publishedAt || 0);
      const lTs = Number(localData.publishedAt || 0);
      winner = sTs >= lTs ? serverData : localData;
    } else {
      winner = serverData || localData || null;
    }

    cachedData = winner;
    cachedAt = Date.now();
    inFlight = null;
    return winner;
  })();

  return inFlight;
}

/**
 * Wires interactive controls inside dangerouslySetInnerHTML-rendered CMS sections
 * (Anatomy layer switcher, Projects category filters, and Contact WhatsApp quote form).
 */
export function attachCmsLiveInteractions(
  root: HTMLElement | null,
  brand?: PublishedCmsBrand
): () => void {
  if (!root) return () => {};

  const applyCatalogFilter = (section: HTMLElement) => {
    const searchVal = (section.querySelector<HTMLInputElement>("[data-catalog-search]")?.value || "")
      .trim()
      .toLowerCase();
    const activeCat = section.dataset.activeCat || "All";
    let visibleCount = 0;
    section.querySelectorAll<HTMLElement>("[data-prod-cat]").forEach((card) => {
      const cat = card.dataset.prodCat || "";
      const blob = card.dataset.prodSearch || "";
      const catOk = activeCat === "All" || cat === activeCat;
      const qOk = !searchVal || blob.includes(searchVal);
      const show = catOk && qOk;
      card.style.display = show ? "flex" : "none";
      if (show) visibleCount += 1;
    });
    const emptyBox = section.querySelector<HTMLElement>("[data-catalog-empty]");
    if (emptyBox) emptyBox.hidden = visibleCount > 0;
  };

  const onClick = (ev: MouseEvent) => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    // 1. Anatomy 5-layer diagram buttons
    const layerBtn = target.closest<HTMLElement>("[data-layer-btn]");
    if (layerBtn) {
      const section = layerBtn.closest("section");
      const layerId = layerBtn.dataset.layerBtn;
      if (section && layerId) {
        section.querySelectorAll<HTMLElement>("[data-layer-btn]").forEach((b) => {
          b.classList.toggle("is-active", b === layerBtn);
        });
        section.querySelectorAll<SVGElement>("[data-svg-layer]").forEach((g) => {
          g.classList.toggle("is-active", g.getAttribute("data-svg-layer") === layerId);
        });
      }
      return;
    }

    // 2. Projects Gallery filter buttons
    const filterBtn = target.closest<HTMLElement>("[data-filter]");
    if (filterBtn) {
      const section = filterBtn.closest("section");
      const filter = filterBtn.dataset.filter || "all";
      if (section) {
        section.querySelectorAll<HTMLElement>("[data-filter]").forEach((b) => {
          b.classList.toggle("is-active", b === filterBtn);
        });
        section.querySelectorAll<HTMLElement>("[data-category]").forEach((card) => {
          const cat = card.dataset.category || "";
          card.style.display = filter === "all" || cat === filter ? "" : "none";
        });
      }
      return;
    }

    // 3. Products Catalogue category filter buttons
    const catBtn = target.closest<HTMLElement>("[data-catalog-cat]");
    if (catBtn) {
      const section = catBtn.closest<HTMLElement>("[data-catalog-section]");
      const cat = catBtn.dataset.catalogCat || "All";
      if (section) {
        section.dataset.activeCat = cat;
        section.querySelectorAll<HTMLElement>("[data-catalog-cat]").forEach((b) => {
          const on = b === catBtn;
          b.classList.toggle("btn-black", on);
          b.classList.toggle("btn-outline-dark", !on);
        });
        applyCatalogFilter(section);
      }
    }
  };

  const onInput = (ev: Event) => {
    const inp = (ev.target as HTMLElement | null)?.closest<HTMLInputElement>("[data-catalog-search]");
    if (!inp) return;
    const section = inp.closest<HTMLElement>("[data-catalog-section]");
    if (section) applyCatalogFilter(section);
  };

  const onSubmit = (ev: Event) => {
    const form = (ev.target as HTMLElement | null)?.closest<HTMLFormElement>("#quote-form");
    if (!form) return;
    ev.preventDefault();
    const name = (form.querySelector<HTMLInputElement>("#q-name")?.value || "").trim();
    const phone = (form.querySelector<HTMLInputElement>("#q-phone")?.value || "").trim();
    const type = (form.querySelector<HTMLSelectElement>("#q-type")?.value || "LED & ACP Sign Board").trim();
    const notes = (form.querySelector<HTMLTextAreaElement>("#q-notes")?.value || "").trim();
    const waDigits = String(brand?.whatsappDigits || "917688817000").replace(/\D/g, "") || "917688817000";
    const msg = `Hi ${brand?.name || "Namho Galaxy Signage"}, Quote Request:%0AName/Shop: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ABoard Type: ${encodeURIComponent(type)}%0ADetails: ${encodeURIComponent(notes)}`;
    const waUrl = `https://wa.me/${waDigits}?text=${msg}`;
    const directLink = form.querySelector<HTMLAnchorElement>("#q-wa-direct");
    if (directLink) {
      directLink.href = waUrl;
      directLink.hidden = false;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  root.addEventListener("click", onClick);
  root.addEventListener("input", onInput);
  root.addEventListener("submit", onSubmit);
  return () => {
    root.removeEventListener("click", onClick);
    root.removeEventListener("input", onInput);
    root.removeEventListener("submit", onSubmit);
  };
}
