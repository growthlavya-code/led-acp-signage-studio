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

async function fetchServerCms(): Promise<PublishedCmsData | null> {
  try {
    const res = await fetch(withBasePath("/api/cms/"), {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { published?: boolean; data?: PublishedCmsData | null };
    if (json?.published && json.data && json.data.brand && Array.isArray(json.data.pages)) {
      return stripDangerousKeys(json.data);
    }
  } catch {
    // Static hosts (e.g. GitHub Pages) don't have /api/cms — gracefully fall back to localStorage
  }
  return null;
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
 *   so ALL visitors globally immediately see published CMS edits.
 * - Also compares with browser localStorage so instant edits work on static hosts too.
 */
export async function fetchPublishedCmsData(force = false): Promise<PublishedCmsData | null> {
  const now = Date.now();
  if (!force && cachedData !== undefined && now - cachedAt < 3000) {
    return cachedData;
  }
  if (!force && inFlight) {
    return inFlight;
  }

  inFlight = (async () => {
    const [serverData, localData] = await Promise.all([
      fetchServerCms(),
      Promise.resolve(readLocalCms()),
    ]);

    let winner: PublishedCmsData | null = null;
    if (serverData && localData) {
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
