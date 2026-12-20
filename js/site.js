/**
 * Namho Galaxy Signage — Shared Site Interactions, Scroll Motions,
 * Mobile Navigation Drawer, Interactive Anatomy Diagram & Gallery Filters
 */

// Mobile Navigation Drawer
const mobileBtn = document.getElementById("btn-mobile-menu");
const mobileDrawer = document.getElementById("mobile-nav-drawer");
if (mobileBtn && mobileDrawer) {
  mobileBtn.addEventListener("click", () => {
    const opening = mobileDrawer.hidden;
    mobileDrawer.hidden = !opening;
    mobileBtn.setAttribute("aria-expanded", String(opening));
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Hero Video Play / Pause Toggle
const heroVideo = document.getElementById("hero-bg-video");
const videoToggle = document.getElementById("btn-video-toggle");
if (heroVideo && videoToggle) {
  const icon = document.getElementById("video-toggle-icon");
  const text = document.getElementById("video-toggle-text");
  videoToggle.addEventListener("click", () => {
    if (heroVideo.paused) {
      heroVideo.play();
      if (icon) icon.textContent = "❚❚";
      if (text) text.textContent = "Pause Video";
      videoToggle.setAttribute("aria-label", "Pause background video");
    } else {
      heroVideo.pause();
      if (icon) icon.textContent = "▶";
      if (text) text.textContent = "Play Video";
      videoToggle.setAttribute("aria-label", "Play background video");
    }
  });
}

// Hero Quick-Launch into 3D Studio
const quickForm = document.getElementById("quick-studio-form");
if (quickForm) {
  quickForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("hero-shop-name");
    const name = input ? input.value.trim() : "";
    window.location.href = "./studio.html?shop=" + encodeURIComponent(name || "SHARMA JEWELLERS");
  });
}

// Smooth Scroll Reveal Motion
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Interactive 3D Signboard Anatomy Diagram (index.html)
const layerButtons = document.querySelectorAll("[data-layer-btn]");
const svgLayers = document.querySelectorAll("[data-svg-layer]");
if (layerButtons.length && svgLayers.length) {
  const selectLayer = (layerId) => {
    layerButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.layerBtn === layerId));
    svgLayers.forEach((g) => {
      const match = g.dataset.svgLayer === layerId;
      g.classList.toggle("is-active", match);
      g.classList.toggle("is-dimmed", !match);
    });
  };
  layerButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectLayer(btn.dataset.layerBtn));
    btn.addEventListener("mouseenter", () => selectLayer(btn.dataset.layerBtn));
  });
  svgLayers.forEach((g) => {
    g.addEventListener("click", () => selectLayer(g.dataset.svgLayer));
  });
}

// Portfolio Category Filters (projects.html)
const filterBtns = document.querySelectorAll("[data-filter]");
const filterItems = document.querySelectorAll("[data-category]");
if (filterBtns.length && filterItems.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      filterItems.forEach((item) => {
        const show = cat === "all" || item.dataset.category === cat;
        item.hidden = !show;
      });
    });
  });
}

// Quote Form Handler (contact.html)
const quoteForm = document.getElementById("quote-form");
if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = document.getElementById("q-submit-btn");
    const name = document.getElementById("q-name")?.value || "";
    const phone = document.getElementById("q-phone")?.value || "";
    const type = document.getElementById("q-type")?.value || "";
    const notes = document.getElementById("q-notes")?.value || "";
    if (btn) {
      btn.textContent = "Quote Request Sent ✓";
      btn.style.background = "#16a34a";
      btn.style.color = "#ffffff";
    }
    const waLink = document.getElementById("q-wa-direct");
    if (waLink) {
      const msg = `Hi Namho Galaxy Signage! Name: ${name}, Phone: ${phone}, Board: ${type}, Details: ${notes}`;
      waLink.href = `https://wa.me/917688817000?text=${encodeURIComponent(msg)}`;
      waLink.hidden = false;
    }
  });
}
