/**
 * Namho Galaxy Signage — Live Site CMS Hydrator
 * Renders published CMS edits on index/materials/projects/contact pages
 * AND renders newly created custom pages via page.html?p=<slug>.
 */

import { getEffectiveSiteData, loadSavedSiteData } from "./cms-data.js";
import { renderFooterHTML, renderHeaderHTML, renderSectionMarkup } from "./cms-renderer.js";

function wireInteractiveBehaviors(brand) {
  const mobileBtn = document.getElementById("btn-mobile-menu");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
  }

  const quickForm = document.getElementById("quick-studio-form");
  if (quickForm) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("hero-shop-name")?.value.trim() || "SHARMA JEWELLERS";
      window.location.href = "./studio.html?shop=" + encodeURIComponent(name);
    });
  }

  const layerBtns = document.querySelectorAll("[data-layer-btn]");
  const svgLayers = document.querySelectorAll("[data-svg-layer]");
  if (layerBtns.length && svgLayers.length) {
    const pick = (id) => {
      layerBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.layerBtn === id));
      svgLayers.forEach((g) => {
        const on = g.dataset.svgLayer === id;
        g.classList.toggle("is-active", on);
        g.classList.toggle("is-dimmed", !on);
      });
    };
    layerBtns.forEach((b) => {
      b.addEventListener("click", () => pick(b.dataset.layerBtn));
      b.addEventListener("mouseenter", () => pick(b.dataset.layerBtn));
    });
  }

  const filterBtns = document.querySelectorAll("[data-filter]");
  const filterItems = document.querySelectorAll("[data-category]");
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        filterItems.forEach((it) => (it.hidden = !(cat === "all" || it.dataset.category === cat)));
      });
    });
  }

  const quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = document.getElementById("q-submit-btn");
      if (btn) {
        btn.textContent = "Quote Request Sent ✓";
        btn.style.background = "#16a34a";
        btn.style.color = "#ffffff";
      }
      const wa = document.getElementById("q-wa-direct");
      if (wa) {
        const msg = `Hi ${brand.name}! Name: ${document.getElementById("q-name")?.value || ""}, Phone: ${document.getElementById("q-phone")?.value || ""}, Board: ${document.getElementById("q-type")?.value || ""}, Details: ${document.getElementById("q-notes")?.value || ""}`;
        wa.href = `https://wa.me/${brand.whatsappDigits}?text=${encodeURIComponent(msg)}`;
        wa.hidden = false;
      }
    });
  }
}

function hydrate() {
  const pageAttr = document.body.dataset.cmsPage;
  if (!pageAttr) return;

  const isCustomRoute = pageAttr === "custom";
  const saved = loadSavedSiteData();
  // Always hydrate custom pages; on built-in pages, hydrate whenever the user has published CMS changes
  if (!isCustomRoute && !saved) return;

  const siteData = getEffectiveSiteData();
  const slug = isCustomRoute ? new URLSearchParams(window.location.search).get("p") || "home" : pageAttr;
  const page = siteData.pages.find((p) => p.slug === slug) || siteData.pages[0];
  if (!page) return;

  document.title = page.seoTitle || `${page.title} — ${siteData.brand.name}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && page.seoDescription) metaDesc.setAttribute("content", page.seoDescription);

  const sectionsHTML = page.sections
    .filter((s) => !s.hidden)
    .map((s) => renderSectionMarkup(s, siteData.brand, { editable: false }))
    .join("\n");

  const fullHTML = `${renderHeaderHTML(siteData, page.slug)}<main>${sectionsHTML}</main>${renderFooterHTML(siteData)}`;
  const target = document.getElementById("cms-live-root") || document.body;
  target.innerHTML = fullHTML;
  wireInteractiveBehaviors(siteData.brand);
}

hydrate();
