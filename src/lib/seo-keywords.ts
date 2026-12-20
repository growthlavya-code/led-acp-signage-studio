/**
 * Dynamic All-India SEO / AEO / GEO Keyword Engine
 * Adapts all 50+ commercial signage, printing, ACP elevation & LED display keywords
 * automatically for ANY Indian City ({City}) and State ({State}).
 */

export interface CityKeywordPack {
  coreLocal: string[];
  longTail: string[];
  stateLevel: string[];
  allKeywords: string[];
}

export function buildCityKeywords(cityName: string, stateName: string): CityKeywordPack {
  const c = cityName.trim();
  const s = stateName && stateName !== "India" ? stateName.trim() : "India";

  // 20 Core Local Keywords (adapted for every {City})
  const coreLocal = [
    `LED Board Manufacturer in ${c}`,
    `LED Sign Board Manufacturer in ${c}`,
    `Sign Board Maker in ${c}`,
    `Sign Board Manufacturer in ${c}`,
    `Signage Company in ${c}`,
    `Signage Manufacturer in ${c}`,
    `Acrylic Letter in ${c}`,
    `Acrylic LED Sign Board in ${c}`,
    `ACP Elevation in ${c}`,
    `ACP Sign Board in ${c}`,
    `LED Display in ${c}`,
    `Neon Sign Board in ${c}`,
    `Glow Sign Board in ${c}`,
    `Flex Printing in ${c}`,
    `UV Printing in ${c}`,
    `Advertising Agency in ${c}`,
    `Shop Front Design in ${c}`,
    `LED Name Plate in ${c}`,
    `3D Letter Manufacturer in ${c}`,
    `ACP Cladding in ${c}`,
    `Digital Printing in ${c}`,
    `Signage Fabrication in ${c}`,
    `Outdoor Advertising in ${c}`,
    `Acrylic Sign Board in ${c}`,
    `Stainless Steel Letter in ${c}`,
  ];

  // 20 High-Intent Long-Tail Commercial Keywords
  const longTail = [
    `Best LED Sign Board Manufacturer in ${c}`,
    `Affordable LED Sign Board for Shop`,
    `Custom Acrylic LED Sign Board`,
    `Premium Shop Front LED Board`,
    `Waterproof Outdoor LED Sign Board`,
    `Best ACP Elevation for Shop`,
    `3D Acrylic Letter with LED Light`,
    `Golden Acrylic Letter for Showroom`,
    `Stainless Steel LED Letter Board`,
    `Custom Neon Sign Board for Business`,
    `LED Advertising Board for Shops`,
    `Outdoor Digital LED Display Board`,
    `P10 Running LED Display Board`,
    `Commercial Building ACP Elevation`,
    `Custom Logo Signage for Office`,
    `LED Sign Board Design and Installation`,
    `Professional Signage Manufacturer ${s}`,
    `Shop Branding and Signage Solutions`,
    `Acrylic Logo Board for Reception`,
    `Best Sign Board Company Near Me`,
    `3D Acrylic Letter Manufacturer`,
    `Glow Sign Board Manufacturer`,
    `P10 LED Display Board`,
    `Digital LED Display Board`,
  ];

  // 10 State-Level Authority Keywords (adapted for every {State})
  const stateLevel = [
    `Signage Manufacturer in ${s}`,
    `LED Sign Board Manufacturer in ${s}`,
    `Advertising Company in ${s}`,
    `Acrylic Signage in ${s}`,
    `ACP Elevation Work in ${s}`,
    `LED Display Board Supplier ${s}`,
    `Digital Signage Company ${s}`,
    `Sign Board Fabrication ${s}`,
    `Commercial Branding ${s}`,
    `Outdoor LED Signage ${s}`,
  ];

  return {
    coreLocal,
    longTail,
    stateLevel,
    allKeywords: Array.from(new Set([...coreLocal, ...longTail, ...stateLevel])),
  };
}

// Site-wide default keyword pack centered on Jodhpur, Pali & Rajasthan + Pan-India
export const GLOBAL_SEO_KEYWORDS: string[] = Array.from(
  new Set([
    "Namho Galaxy Signage",
    ...buildCityKeywords("Jodhpur", "Rajasthan").allKeywords,
    ...buildCityKeywords("Pali", "Rajasthan").coreLocal,
    "LED Sign Board Manufacturer in India",
    "ACP Elevation Contractor India",
    "3D Acrylic Letter Manufacturer India",
  ])
);
