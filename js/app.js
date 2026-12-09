import { profile } from "../data/profile.js";
import { projects, projectCategories } from "../data/projects.js";
import { uiStrings } from "./i18n.js";
import {
  SpringValue,
  VelocityTracker,
  rubberband,
  projectMomentum,
  prefersReducedMotion
} from "./fluid.js";

const STORAGE_KEY = "vn_portfolio_lang";

let currentLang = getInitialLanguage();
let activeCategory = "all";
let activeSectionId = "overview";
let navClickLockUntil = 0;
let openProjectId = null;
let lastFocusedElement = null;
let hasInitializedOverlays = false;

// État des lecteurs vidéo & de la visionneuse plein écran
let cardVideoObserver = null;
let modalVideoObserver = null;
const visibleCardVideos = new Set();
const visibleModalVideos = new Set();
let isLightboxOpen = false;
let lastLightboxTrigger = null;
let isDraggingSheet = false;

function isVideoSource(src) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(src || "");
}

function isGifSource(src) {
  return /\.gif(\?.*)?$/i.test(src || "");
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function renderPlayIcon(size = 14) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="6 4 20 12 6 20 6 4"></polygon>
    </svg>
  `;
}

function renderPauseIcon(size = 14) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1"></rect>
      <rect x="14" y="4" width="4" height="16" rx="1"></rect>
    </svg>
  `;
}

function renderMuteIcon(muted) {
  if (muted) {
    return `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <line x1="23" y1="9" x2="17" y2="15"></line>
        <line x1="17" y1="9" x2="23" y2="15"></line>
      </svg>
    `;
  }
  return `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    </svg>
  `;
}

function renderExpandIcon(size = 13) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="15 3 21 3 21 9"></polyline>
      <polyline points="9 21 3 21 3 15"></polyline>
      <line x1="21" y1="3" x2="14" y2="10"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
  `;
}

function renderCardMediaMarkup({ src, poster = "", alt = "", fit = "cover" }) {
  if (!src) return "";
  const fitClass = fit === "contain" ? "media-contain" : "";
  const classAttr = fitClass ? ` class="${fitClass}"` : "";
  const modalStrings = uiStrings[currentLang].modal;

  if (isVideoSource(src)) {
    const posterAttr = poster ? ` poster="${escapeHtml(poster)}"` : "";
    return `
      <video${classAttr} src="${escapeHtml(src)}"${posterAttr} autoplay muted loop playsinline preload="auto" aria-label="${escapeHtml(alt)}"></video>
      <span class="card-media-badge" aria-hidden="true">
        ${renderPlayIcon(10)}
        <span data-card-video-dur>${escapeHtml(modalStrings.videoBadge)}</span>
      </span>
    `;
  }

  const gifBadge = isGifSource(src)
    ? `<span class="card-media-badge" aria-hidden="true">GIF</span>`
    : "";

  return `
    <img${classAttr} src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" />
    ${gifBadge}
  `;
}

function primePausedVideoFrame(video) {
  if (!video || video.getAttribute("poster")) return;
  const setInitialTime = () => {
    if (video.paused && video.currentTime === 0 && video.duration > 0.1) {
      try {
        video.currentTime = 0.05;
      } catch {
        // Ignorer si non supporté avant buffer
      }
    }
  };
  if (video.readyState >= 1) {
    setInitialTime();
  } else {
    video.addEventListener("loadedmetadata", setInitialTime, { once: true });
  }
}

function syncCardVideosPlayback() {
  document.querySelectorAll("#projects-container video").forEach((video) => {
    video.defaultMuted = true;
    video.muted = true;
    const shouldPlay = !openProjectId && visibleCardVideos.has(video);
    if (shouldPlay) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
}

function setupCardVideoObserver(container) {
  if (cardVideoObserver) {
    cardVideoObserver.disconnect();
    cardVideoObserver = null;
  }
  visibleCardVideos.clear();

  const videos = container.querySelectorAll("video");
  if (!videos.length) return;

  videos.forEach((v) => {
    v.defaultMuted = true;
    v.muted = true;
    const durBadge = v.parentElement?.querySelector("[data-card-video-dur]");
    const updateBadge = () => {
      if (durBadge && Number.isFinite(v.duration) && v.duration > 0) {
        durBadge.textContent = formatDuration(v.duration);
      }
    };
    if (v.readyState >= 1) {
      updateBadge();
    } else {
      v.addEventListener("loadedmetadata", updateBadge, { once: true });
    }
    v.addEventListener("canplay", () => {
      if (!openProjectId && visibleCardVideos.has(v) && v.paused) {
        v.play().catch(() => {});
      }
    });
  });

  if (typeof IntersectionObserver === "undefined") {
    videos.forEach((v) => visibleCardVideos.add(v));
    syncCardVideosPlayback();
    return;
  }

  cardVideoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleCardVideos.add(entry.target);
        } else {
          visibleCardVideos.delete(entry.target);
        }
      });
      syncCardVideosPlayback();
    },
    { threshold: 0.05 }
  );

  videos.forEach((v) => {
    visibleCardVideos.add(v);
    cardVideoObserver.observe(v);
  });
  syncCardVideosPlayback();
}

function getInitialLanguage() {
  try {
    const urlLang = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
    if (urlLang === "fr" || urlLang === "en") {
      try {
        localStorage.setItem(STORAGE_KEY, urlLang);
      } catch {
        // Ignorer si localStorage indisponible
      }
      return urlLang;
    }
  } catch {
    // Ignorer si URLSearchParams indisponible
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    // Ignorer si localStorage indisponible
  }
  return "fr";
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   Positionnement exact 2D (X, Y, Width, Height) des overlays de boutons actifs
   Utilise `offsetLeft` / `offsetTop` / `offsetWidth` / `offsetHeight` (insensible
   aux `transform: scale()` sur `:active` et compatible multi-lignes + reduced-motion)
   ========================================================================== */

function placeOverlayOnActive(container, activeEl, overlayEl, animate = true) {
  if (!container || !activeEl || !overlayEl) return;

  const w = activeEl.offsetWidth;
  const h = activeEl.offsetHeight;
  if (w === 0 || h === 0) {
    overlayEl.style.opacity = "0";
    return;
  }

  const x = activeEl.offsetLeft;
  const y = activeEl.offsetTop;

  if (!animate || prefersReducedMotion()) {
    overlayEl.style.transition = "none";
  }

  overlayEl.style.width = `${w}px`;
  overlayEl.style.height = `${h}px`;
  overlayEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  overlayEl.style.opacity = "1";

  if (!animate && !prefersReducedMotion()) {
    overlayEl.getBoundingClientRect();
    overlayEl.style.transition = "";
  }
}

function syncNavPillIndicator(animate = true) {
  const nav = document.getElementById("site-nav");
  const indicator = document.getElementById("nav-pill-indicator");
  const activeLink = nav?.querySelector(`.chrome-nav-link[data-section="${activeSectionId}"]`);
  placeOverlayOnActive(nav, activeLink, indicator, animate);
}

function syncLangThumb(animate = true) {
  const container = document.getElementById("lang-segmented");
  const thumb = document.getElementById("lang-thumb");
  const activeBtn = container?.querySelector(`.segmented-btn[data-lang="${currentLang}"]`);
  placeOverlayOnActive(container, activeBtn, thumb, animate);
}

function syncFilterThumb(animate = true) {
  const container = document.getElementById("project-filters");
  const thumb = container?.querySelector(".segmented-thumb");
  const activeBtn = container?.querySelector(`.segmented-btn[data-filter="${activeCategory}"]`);
  placeOverlayOnActive(container, activeBtn, thumb, animate);
}

function syncAllOverlays(animate = true) {
  syncLangThumb(animate);
  syncNavPillIndicator(animate);
  syncFilterThumb(animate);
}

/* ==========================================================================
   Changement de langue fluide (déplacement immédiat du curseur FR/EN)
   ========================================================================== */

function syncBilingualNavLabels() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-nav-i18n]").forEach((el) => {
    const key = el.getAttribute("data-nav-i18n");
    const frSpan = el.querySelector('[data-lang-label="fr"]');
    const enSpan = el.querySelector('[data-lang-label="en"]');
    if (frSpan) {
      frSpan.textContent = getNestedValue(uiStrings.fr, key);
      frSpan.toggleAttribute("aria-hidden", currentLang !== "fr");
    }
    if (enSpan) {
      enSpan.textContent = getNestedValue(uiStrings.en, key);
      enSpan.toggleAttribute("aria-hidden", currentLang !== "en");
    }
  });
}

function setLanguage(lang) {
  if ((lang !== "fr" && lang !== "en") || lang === currentLang) return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignorer
  }
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    }
  } catch {
    // Ignorer
  }

  // Déplace immédiatement l'overlay FR/EN et bascule les libellés de la capsule sans décalage
  document.querySelectorAll("#lang-segmented .segmented-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
  syncBilingualNavLabels();
  syncLangThumb(true);

  const root = document.getElementById("translatable-root");
  if (root && !prefersReducedMotion()) {
    root.classList.add("lang-switching");
    setTimeout(() => {
      renderAll(true);
      requestAnimationFrame(() => root.classList.remove("lang-switching"));
    }, 90);
  } else {
    renderAll(true);
  }
}

/* ==========================================================================
   Rendu des contenus (Présentation, Projets, Parcours, Compétences & Langues)
   ========================================================================== */

function renderStaticUiStrings() {
  const strings = uiStrings[currentLang];
  syncBilingualNavLabels();
  document.title = strings.pageTitle;

  const metaDesc = document.getElementById("meta-description");
  if (metaDesc) metaDesc.setAttribute("content", strings.metaDescription);
  document.getElementById("og-title")?.setAttribute("content", strings.pageTitle);
  document.getElementById("twitter-title")?.setAttribute("content", strings.pageTitle);
  document.getElementById("og-description")?.setAttribute("content", strings.metaDescription);
  document.getElementById("twitter-description")?.setAttribute("content", strings.metaDescription);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translated = getNestedValue(strings, key);
    if (translated) el.textContent = translated;
  });

  document.getElementById("modal-close-btn")?.setAttribute("aria-label", strings.modal.closeAria);
  document.getElementById("lightbox-close-btn")?.setAttribute("aria-label", strings.modal.closeLightbox);

  document.querySelectorAll("#lang-segmented .segmented-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderHeroAndContact() {
  document.getElementById("brand-initials").textContent = profile.initials;
  document.getElementById("brand-name").textContent = profile.name;
  document.getElementById("hero-eyebrow").textContent = profile.eyebrow[currentLang];
  document.getElementById("hero-name").textContent = profile.name;
  document.getElementById("hero-role").textContent = profile.role[currentLang];
  document.getElementById("hero-tagline").textContent = profile.tagline[currentLang];
  document.getElementById("hero-about").textContent = profile.about[currentLang];

  document.getElementById("pillars-container").innerHTML = profile.pillars
    .map(
      (pillar) => `
        <div class="bento-tile">
          <span class="tile-caption">${escapeHtml(pillar.label[currentLang])}</span>
          <strong class="tile-heading">${escapeHtml(pillar.title[currentLang])}</strong>
          <p class="tile-desc">${escapeHtml(pillar.description[currentLang])}</p>
        </div>
      `
    )
    .join("");

  document.getElementById("hero-socials").innerHTML = `
    <a href="${escapeHtml(profile.contact.githubUrl)}" target="_blank" rel="noopener noreferrer" class="social-pill pressable" aria-label="GitHub">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/>
      </svg>
      <span>GitHub</span>
    </a>
    <a href="${escapeHtml(profile.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="social-pill pressable" aria-label="LinkedIn">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"/>
      </svg>
      <span>LinkedIn</span>
    </a>
  `;

  document.getElementById("contact-email-text").textContent = profile.contact.email;
  document.getElementById("contact-mailto").setAttribute("href", `mailto:${profile.contact.email}`);

  document.getElementById("contact-links").innerHTML = `
    <a href="${escapeHtml(profile.contact.githubUrl)}" target="_blank" rel="noopener noreferrer" class="chevron-link">
      <span>${escapeHtml(profile.contact.githubLabel)}</span>
      <span aria-hidden="true">↗</span>
    </a>
    <a href="${escapeHtml(profile.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="chevron-link">
      <span>${escapeHtml(profile.contact.linkedinLabel)}</span>
      <span aria-hidden="true">↗</span>
    </a>
  `;
}

function renderProjectFilters(animateThumb = false) {
  const filterContainer = document.getElementById("project-filters");
  const usedCategories = new Set(projects.map((p) => p.category));
  const availableKeys = Object.keys(projectCategories).filter(
    (key) => key === "all" || usedCategories.has(key)
  );

  if (!availableKeys.includes(activeCategory)) {
    activeCategory = "all";
  }

  const buttonsHtml = availableKeys
    .map((key) => {
      const label = projectCategories[key][currentLang];
      const isActive = key === activeCategory;
      return `
        <button
          type="button"
          class="segmented-btn ${isActive ? "active" : ""}"
          data-filter="${escapeHtml(key)}"
          role="tab"
          aria-selected="${isActive}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    })
    .join("");

  filterContainer.innerHTML = `<span class="segmented-thumb" aria-hidden="true"></span>${buttonsHtml}`;

  filterContainer.querySelectorAll(".segmented-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.getAttribute("data-filter");
      if (nextFilter === activeCategory) return;
      activeCategory = nextFilter;

      filterContainer.querySelectorAll(".segmented-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      syncFilterThumb(true);
      renderProjects();
    });
  });

  syncFilterThumb(animateThumb);
}

function renderProjectActions(project) {
  const strings = uiStrings[currentLang].projects;
  const items = [];

  if (project.caseStudy) {
    items.push(`
      <button type="button" class="apple-btn apple-btn-primary pressable js-open-case-study" data-project-id="${escapeHtml(project.id)}">
        <span>${escapeHtml(strings.openCaseStudy)}</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6"></path>
        </svg>
      </button>
    `);
  }

  if (project.githubUrl) {
    items.push(`
      <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="apple-btn apple-btn-secondary pressable">
        <span>${escapeHtml(strings.viewCode)}</span>
        <span aria-hidden="true">↗</span>
      </a>
    `);
  }

  if (project.demoUrl) {
    items.push(`
      <a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="apple-btn apple-btn-secondary pressable">
        <span>${escapeHtml(strings.viewDemo)}</span>
        <span aria-hidden="true">↗</span>
      </a>
    `);
  }

  return items.length ? `<div class="card-actions">${items.join("")}</div>` : "";
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  const strings = uiStrings[currentLang].projects;

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featuredProjects = filtered.filter((p) => p.featured);
  const regularProjects = filtered.filter((p) => !p.featured);

  const featuredHtml = featuredProjects
    .map((project) => {
      const chipsHtml = project.tags
        .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
        .join("");

      const visualStyle = project.imageBg
        ? ` style="background:${escapeHtml(project.imageBg)}"`
        : "";
      const visualHtml = project.image
        ? `
          <div class="showcase-visual"${visualStyle}>
            ${renderCardMediaMarkup({
              src: project.image,
              poster: project.imagePoster || "",
              alt: project.title[currentLang],
              fit: project.imageFit || "cover"
            })}
          </div>
        `
        : "";

      return `
        <article class="showcase-card" data-showcase-id="${escapeHtml(project.id)}">
          ${visualHtml}
          <div class="showcase-content">
            <div>
              <div class="card-meta-row">
                <span class="pill-badge">${escapeHtml(strings.featuredBadge)}</span>
                <span class="mono-caption">${escapeHtml(project.period[currentLang])}</span>
              </div>
              <p class="card-context">${escapeHtml(project.context[currentLang])}</p>
              <h3 class="card-title-lg">${escapeHtml(project.title[currentLang])}</h3>
              <p class="card-summary">${escapeHtml(project.summary[currentLang])}</p>
            </div>
            <div>
              <div class="chip-list">${chipsHtml}</div>
              ${renderProjectActions(project)}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  const regularHtml = regularProjects.length
    ? `
      <div class="projects-subgrid">
        ${regularProjects
          .map((project) => {
            const chipsHtml = project.tags
              .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
              .join("");

            const hasDeepDive = Boolean(project.caseStudy);
            const cardAttrs = hasDeepDive
              ? `class="bento-project-card has-deep-dive" data-showcase-id="${escapeHtml(project.id)}"`
              : `class="bento-project-card"`;
            const visualStyle = project.imageBg
              ? ` style="background:${escapeHtml(project.imageBg)}"`
              : "";
            const bentoVisualHtml = project.image
              ? `
                <div class="bento-visual"${visualStyle}>
                  ${renderCardMediaMarkup({
                    src: project.image,
                    poster: project.imagePoster || "",
                    alt: project.title[currentLang],
                    fit: project.imageFit || "cover"
                  })}
                </div>
              `
              : "";

            return `
              <article ${cardAttrs}>
                <div>
                  ${bentoVisualHtml}
                  <div class="card-meta-row">
                    <span class="card-context">${escapeHtml(project.context[currentLang])}</span>
                    <span class="mono-caption">${escapeHtml(project.period[currentLang])}</span>
                  </div>
                  <h3 class="card-title-md">${escapeHtml(project.title[currentLang])}</h3>
                  <p class="card-summary">${escapeHtml(project.summary[currentLang])}</p>
                </div>
                <div>
                  <div class="chip-list">${chipsHtml}</div>
                  ${renderProjectActions(project)}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `
    : "";

  container.innerHTML = featuredHtml + regularHtml;

  let lastTouchOpenAt = 0;

  const bindCaseStudyTrigger = (el, getProjectId, { ignoreInteractive = false } = {}) => {
    let tapPointerId = null;
    let tapStartX = 0;
    let tapStartY = 0;
    let tapStartScrollY = 0;

    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch" || !e.isPrimary || openProjectId) return;
      if (ignoreInteractive && e.target.closest("a, button")) return;
      tapPointerId = e.pointerId;
      tapStartX = e.clientX;
      tapStartY = e.clientY;
      tapStartScrollY = window.scrollY;
    });

    el.addEventListener("pointercancel", (e) => {
      if (e.pointerId === tapPointerId) tapPointerId = null;
    });

    el.addEventListener("pointerup", (e) => {
      if (e.pointerId !== tapPointerId) return;
      tapPointerId = null;
      if (openProjectId) return;
      if (ignoreInteractive && e.target.closest("a, button")) return;
      const moved = Math.hypot(e.clientX - tapStartX, e.clientY - tapStartY);
      const scrolled = Math.abs(window.scrollY - tapStartScrollY);
      if (moved < 12 && scrolled < 4) {
        lastTouchOpenAt = performance.now();
        e.stopPropagation();
        openCaseStudy(getProjectId(), el);
      }
    });

    el.addEventListener("click", (e) => {
      if (performance.now() - lastTouchOpenAt < 450) {
        e.stopPropagation();
        return;
      }
      if (ignoreInteractive && e.target.closest("a, button")) return;
      if (!ignoreInteractive) e.stopPropagation();
      openCaseStudy(getProjectId(), el);
    });
  };

  container.querySelectorAll(".js-open-case-study").forEach((btn) => {
    bindCaseStudyTrigger(btn, () => btn.getAttribute("data-project-id"));
  });

  container.querySelectorAll("[data-showcase-id]").forEach((card) => {
    bindCaseStudyTrigger(card, () => card.getAttribute("data-showcase-id"), {
      ignoreInteractive: true
    });
  });

  setupCardVideoObserver(container);
}

function renderExperienceAndEducation() {
  const expContainer = document.getElementById("experience-container");
  const eduContainer = document.getElementById("education-container");
  const strings = uiStrings[currentLang].experience;

  expContainer.innerHTML = profile.experiences
    .map((exp) => {
      const bulletsHtml = exp.highlights[currentLang]
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");

      const chipsHtml = exp.tags
        .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
        .join("");

      const relatedBtn = exp.relatedProjectId
        ? `
          <button type="button" class="chevron-link pressable js-exp-case-study" data-project-id="${escapeHtml(exp.relatedProjectId)}">
            <span>${escapeHtml(strings.viewRelatedCaseStudy)}</span>
            <span aria-hidden="true">›</span>
          </button>
        `
        : "";

      return `
        <article class="exp-card">
          <div class="exp-top">
            <h4 class="exp-role">${escapeHtml(exp.role[currentLang])}</h4>
            <span class="mono-caption">${escapeHtml(exp.period[currentLang])}</span>
          </div>
          <p class="exp-org">${escapeHtml(exp.organization[currentLang])}</p>
          <ul class="exp-bullets">${bulletsHtml}</ul>
          <div class="exp-bottom">
            <div class="chip-list">${chipsHtml}</div>
            ${relatedBtn}
          </div>
        </article>
      `;
    })
    .join("");

  expContainer.querySelectorAll(".js-exp-case-study").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCaseStudy(btn.getAttribute("data-project-id"), btn);
    });
  });

  eduContainer.innerHTML = profile.education
    .map(
      (edu) => `
        <article class="edu-card">
          <div class="edu-meta">
            <span class="mono-caption">${escapeHtml(edu.period[currentLang])}</span>
          </div>
          <h4 class="edu-school">${escapeHtml(edu.school[currentLang])}</h4>
          <p class="edu-degree">${escapeHtml(edu.degree[currentLang])}</p>
          <p class="edu-details">${escapeHtml(edu.details[currentLang])}</p>
        </article>
      `
    )
    .join("");
}

function renderSkillsAndLanguages() {
  const skillsContainer = document.getElementById("skills-container");
  const languagesContainer = document.getElementById("languages-container");

  skillsContainer.innerHTML = profile.skillCategories
    .map((cat) => {
      const list = cat.items || cat.itemsByLang[currentLang] || [];
      const chipsHtml = list.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("");

      return `
        <div class="skill-bento-card">
          <h4 class="skill-bento-title">${escapeHtml(cat.title[currentLang])}</h4>
          <div class="chip-list">${chipsHtml}</div>
        </div>
      `;
    })
    .join("");

  languagesContainer.innerHTML = profile.spokenLanguages
    .map(
      (item) => `
        <div class="language-card">
          <div class="language-top">
            <h4 class="language-name">${escapeHtml(item.language[currentLang])}</h4>
            <span class="language-badge">${escapeHtml(item.level[currentLang])}</span>
          </div>
          <p class="language-detail">${escapeHtml(item.detail[currentLang])}</p>
        </div>
      `
    )
    .join("");
}

/* ==========================================================================
   Feuille d'Étude de Cas Fluide & Galerie 1:1
   ========================================================================== */

const sheetLayer = document.getElementById("case-study-modal");
const sheetScrim = document.getElementById("sheet-scrim");
const sheetCard = document.getElementById("sheet-card");
const appStage = document.getElementById("app-stage");
const desktopModalQuery = window.matchMedia("(min-width: 861px)");
const DESKTOP_CLOSED_OFFSET = 100;

function isDesktopModal() {
  return desktopModalQuery.matches;
}

function getSheetHeight() {
  return sheetCard.offsetHeight || window.innerHeight * 0.86;
}

function getModalClosedOffset() {
  return isDesktopModal() ? DESKTOP_CLOSED_OFFSET : getSheetHeight();
}

const sheetSpringY = new SpringValue(getModalClosedOffset(), (y) => {
  if (isDesktopModal()) {
    const progress = Math.max(0, Math.min(1, 1 - y / DESKTOP_CLOSED_OFFSET));
    const liftPx = (1 - progress) * 14;
    const scale = 0.96 + progress * 0.04;

    sheetCard.style.opacity = String(progress);
    sheetCard.style.transform = `translate3d(0, ${liftPx.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    sheetScrim.style.opacity = String(progress);
    appStage.style.transform = "";
    return;
  }

  const maxH = Math.max(1, getSheetHeight());
  const progress = Math.max(0, Math.min(1, 1 - y / maxH));

  sheetCard.style.opacity = "1";
  sheetCard.style.transform = `translate3d(0, ${y}px, 0)`;
  sheetScrim.style.opacity = String(progress);

  if (!prefersReducedMotion()) {
    const stageScale = 1 - progress * 0.024;
    appStage.style.transform =
      progress > 0.002 ? `scale(${stageScale.toFixed(4)})` : "";
  } else {
    appStage.style.transform = "";
  }

  if (!openProjectId && y >= maxH) {
    sheetSpringY.stop();
    sheetLayer.classList.remove("is-open", "is-closing");
    sheetLayer.setAttribute("aria-hidden", "true");
    appStage.style.transform = "";
  }
});

/* ==========================================================================
   Figures Éditoriales, Lecteur Vidéo Interactif & Visionneuse Lightbox
   ========================================================================== */

const lightboxLayer = document.getElementById("media-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function setBackgroundInert(isInert) {
  const header = document.getElementById("top");
  if (header) header.inert = isInert;
  if (appStage) appStage.inert = isInert;
}

function trapFocusInContainer(event, container) {
  if (!container) return;
  const focusables = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hidden && el.offsetParent !== null
  );
  if (focusables.length === 0) {
    event.preventDefault();
    container.focus({ preventScroll: true });
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (event.shiftKey) {
    if (active === first || !container.contains(active) || active === container) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

function openLightbox(src, captionText, triggerEl = null) {
  if (!src || !lightboxLayer) return;
  isLightboxOpen = true;
  lastLightboxTrigger = triggerEl || document.activeElement;

  lightboxImg.src = src;
  lightboxImg.alt = captionText || "";
  lightboxCaption.textContent = captionText || "";

  if (sheetLayer) sheetLayer.inert = true;
  lightboxLayer.classList.add("is-open");
  lightboxLayer.setAttribute("aria-hidden", "false");
  document.getElementById("lightbox-content")?.focus({ preventScroll: true });
}

function closeLightbox() {
  if (!isLightboxOpen || !lightboxLayer) return;
  isLightboxOpen = false;
  lightboxLayer.classList.remove("is-open");
  lightboxLayer.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  if (sheetLayer) sheetLayer.inert = false;

  if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
    lastLightboxTrigger.focus({ preventScroll: true });
  }
}

function renderCaseFigureMarkup(item, altFallback) {
  if (!item || !item.src) return "";
  const modalStrings = uiStrings[currentLang].modal;
  const captionText = (item.caption && item.caption[currentLang]) || "";
  const altText = captionText || altFallback;
  const halfClass = item.span === "half" ? " is-half" : "";
  const bgStyle = item.bg ? ` style="background:${escapeHtml(item.bg)}"` : "";
  const captionHtml = captionText
    ? `<figcaption class="case-figcaption">${escapeHtml(captionText)}</figcaption>`
    : "";

  // 1. Lecteur vidéo interactif complet (.mp4 / .webm) - en lecture par défaut
  if (isVideoSource(item.src)) {
    const posterAttr = item.poster ? ` poster="${escapeHtml(item.poster)}"` : "";
    const soundBtnHtml = item.silent
      ? ""
      : `
          <button type="button" class="player-pill-btn pressable" data-video-mute aria-pressed="false" aria-label="${escapeHtml(modalStrings.unmuteVideo)}">
            <span data-mute-icon>${renderMuteIcon(true)}</span>
            <span data-mute-label>${escapeHtml(modalStrings.soundOffShort)}</span>
          </button>
        `;
    return `
      <figure class="case-figure${halfClass}" data-video-figure>
        <div class="case-media-stage is-video is-playing"${bgStyle} data-video-stage>
          <video src="${escapeHtml(item.src)}"${posterAttr} autoplay muted loop playsinline preload="auto" aria-label="${escapeHtml(altText)}"></video>
          <button type="button" class="video-center-play pressable" data-video-play-overlay aria-label="${escapeHtml(modalStrings.playVideo)}">
            ${renderPlayIcon(22)}
          </button>
        </div>
        <div class="video-control-strip">
          <button type="button" class="player-icon-btn pressable" data-video-toggle aria-label="${escapeHtml(modalStrings.pauseVideo)}">
            ${renderPauseIcon(13)}
          </button>
          <div class="video-scrubber" data-video-scrubber role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Timeline">
            <div class="video-scrubber-track">
              <div class="video-scrubber-fill" data-video-fill>
                <span class="video-scrubber-thumb"></span>
              </div>
            </div>
          </div>
          <span class="video-timecode" data-video-time>0:00 / 0:00</span>
          ${soundBtnHtml}
          <button type="button" class="player-icon-btn pressable" data-video-fullscreen aria-label="${escapeHtml(modalStrings.fullscreenVideo)}">
            ${renderExpandIcon(13)}
          </button>
        </div>
        ${captionHtml}
      </figure>
    `;
  }

  // 2. Animation GIF contrôlable (en lecture par défaut + agrandissement)
  if (isGifSource(item.src) && item.poster) {
    return `
      <figure class="case-figure${halfClass}" data-gif-figure>
        <div
          class="case-media-stage is-zoomable"${bgStyle}
          role="button"
          tabindex="0"
          data-zoom-src="${escapeHtml(item.src)}"
          data-zoom-caption="${escapeHtml(captionText)}"
          aria-label="${escapeHtml(modalStrings.zoomImage)}"
        >
          <img
            src="${escapeHtml(item.src)}"
            alt="${escapeHtml(altText)}"
            data-gif-img
            data-anim-src="${escapeHtml(item.src)}"
            data-poster-src="${escapeHtml(item.poster)}"
            data-playing="true"
          />
        </div>
        <div class="video-control-strip">
          <button
            type="button"
            class="player-icon-btn pressable"
            data-gif-toggle
            aria-label="${escapeHtml(modalStrings.pauseAnimation)}"
          >
            ${renderPauseIcon(13)}
          </button>
          <span class="gif-status-label">${escapeHtml(modalStrings.gifBadge)}</span>
          <button
            type="button"
            class="player-pill-btn pressable"
            data-zoom-btn
            data-zoom-src="${escapeHtml(item.src)}"
            data-zoom-caption="${escapeHtml(captionText)}"
          >
            ${renderExpandIcon(12)}
            <span>${escapeHtml(modalStrings.zoomImage)}</span>
          </button>
        </div>
        ${captionHtml}
      </figure>
    `;
  }

  // 3. Capture d'écran haute résolution zoomable (.png / .jpg / .svg)
  return `
    <figure class="case-figure${halfClass}">
      <div
        class="case-media-stage is-zoomable"${bgStyle}
        role="button"
        tabindex="0"
        data-zoom-src="${escapeHtml(item.src)}"
        data-zoom-caption="${escapeHtml(captionText)}"
        aria-label="${escapeHtml(modalStrings.zoomImage)}"
      >
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(altText)}" loading="lazy" />
        <span class="media-zoom-pill" aria-hidden="true">
          ${renderExpandIcon(12)}
          <span>${escapeHtml(modalStrings.zoomImage)}</span>
        </span>
      </div>
      ${captionHtml}
    </figure>
  `;
}

function renderCaseMediaGrid(items, altFallback) {
  if (!Array.isArray(items) || !items.length) return "";
  const figures = items
    .map((item, idx) => renderCaseFigureMarkup(item, `${altFallback} - ${idx + 1}`))
    .join("");
  return `<div class="case-media-grid">${figures}</div>`;
}

function syncModalVideosPlayback() {
  document.querySelectorAll("#modal-body [data-video-figure] video").forEach((video) => {
    if (!openProjectId) {
      video.pause();
      video.muted = true;
      return;
    }

    const userPaused = video.dataset.userPaused === "true";
    if (!userPaused) {
      video.play().catch(() => {});
    }
  });
}

function wireCaseMediaInteractions(rootContainer) {
  if (modalVideoObserver) {
    modalVideoObserver.disconnect();
    modalVideoObserver = null;
  }
  visibleModalVideos.clear();

  const modalStrings = uiStrings[currentLang].modal;

  // 1. Câblage des lecteurs vidéo personnalisés
  const videoFigures = rootContainer.querySelectorAll("[data-video-figure]");
  videoFigures.forEach((fig) => {
    const stage = fig.querySelector("[data-video-stage]");
    const video = fig.querySelector("video");
    const toggleBtn = fig.querySelector("[data-video-toggle]");
    const overlayBtn = fig.querySelector("[data-video-play-overlay]");
    const scrubber = fig.querySelector("[data-video-scrubber]");
    const fill = fig.querySelector("[data-video-fill]");
    const timeEl = fig.querySelector("[data-video-time]");
    const muteBtn = fig.querySelector("[data-video-mute]");
    const muteIcon = fig.querySelector("[data-mute-icon]");
    const muteLabel = fig.querySelector("[data-mute-label]");
    const fsBtn = fig.querySelector("[data-video-fullscreen]");

    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;

    const refreshPlayState = () => {
      const playing = !video.paused && !video.ended;
      stage.classList.toggle("is-playing", playing);
      toggleBtn.innerHTML = playing ? renderPauseIcon(13) : renderPlayIcon(13);
      toggleBtn.setAttribute(
        "aria-label",
        playing ? modalStrings.pauseVideo : modalStrings.playVideo
      );
    };

    const refreshMuteState = () => {
      if (!muteBtn) return;
      const unmuted = !video.muted;
      muteBtn.classList.toggle("is-active", unmuted);
      muteBtn.setAttribute("aria-pressed", String(unmuted));
      muteBtn.setAttribute(
        "aria-label",
        unmuted ? modalStrings.muteVideo : modalStrings.unmuteVideo
      );
      if (muteIcon) muteIcon.innerHTML = renderMuteIcon(!unmuted);
      if (muteLabel) {
        muteLabel.textContent = unmuted
          ? modalStrings.soundOnShort
          : modalStrings.soundOffShort;
      }
    };

    const refreshTimeState = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const cur = Number.isFinite(video.currentTime) ? video.currentTime : 0;
      const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
      if (fill) fill.style.width = `${pct.toFixed(2)}%`;
      if (scrubber) scrubber.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (timeEl) timeEl.textContent = `${formatDuration(cur)} / ${formatDuration(dur)}`;
    };

    const togglePlay = () => {
      if (video.paused) {
        video.dataset.userPaused = "false";
        video.dataset.userPlayed = "true";
        video.play().catch(() => {});
      } else {
        video.dataset.userPaused = "true";
        video.pause();
      }
    };

    stage.addEventListener("click", (e) => {
      if (e.target.closest("[data-video-play-overlay]")) return;
      togglePlay();
    });
    overlayBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });
    toggleBtn?.addEventListener("click", togglePlay);

    muteBtn?.addEventListener("click", () => {
      const nextMuted = !video.muted;
      if (!nextMuted) {
        // Coupe le son des éventuelles autres vidéos de la fiche
        rootContainer.querySelectorAll("[data-video-figure] video").forEach((other) => {
          if (other !== video && !other.muted) {
            other.muted = true;
            other.dispatchEvent(new Event("volumechange"));
          }
        });
      }
      video.muted = nextMuted;
      if (!nextMuted && video.paused) {
        video.dataset.userPaused = "false";
        video.dataset.userPlayed = "true";
        video.play().catch(() => {});
      }
      refreshMuteState();
    });

    fsBtn?.addEventListener("click", () => {
      const enterWebkitFullscreen = () => {
        if (typeof video.webkitEnterFullscreen === "function") {
          try {
            if (video.readyState === 0) video.load();
            video.webkitEnterFullscreen();
            return true;
          } catch {
            return false;
          }
        }
        return false;
      };

      if (typeof video.requestFullscreen === "function") {
        video.requestFullscreen().catch(() => {
          enterWebkitFullscreen();
        });
      } else if (!enterWebkitFullscreen() && typeof video.webkitRequestFullscreen === "function") {
        video.webkitRequestFullscreen();
      }
    });

    // Scrubber 1:1 Pointer Events + clavier
    let scrubPointerId = null;
    let wasPlayingBeforeScrub = false;

    const seekToClientX = (clientX) => {
      const rect = scrubber.getBoundingClientRect();
      if (!rect.width || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      video.currentTime = ratio * video.duration;
      refreshTimeState();
    };

    scrubber?.addEventListener("pointerdown", (e) => {
      if (scrubPointerId !== null) return;
      scrubPointerId = e.pointerId;
      scrubber.setPointerCapture(e.pointerId);
      wasPlayingBeforeScrub = !video.paused;
      video.pause();
      seekToClientX(e.clientX);
    });

    scrubber?.addEventListener("pointermove", (e) => {
      if (e.pointerId !== scrubPointerId) return;
      seekToClientX(e.clientX);
    });

    const endScrub = (e) => {
      if (e.pointerId !== scrubPointerId) return;
      scrubPointerId = null;
      if (wasPlayingBeforeScrub) {
        video.play().catch(() => {});
      }
    };
    scrubber?.addEventListener("pointerup", endScrub);
    scrubber?.addEventListener("pointercancel", endScrub);

    scrubber?.addEventListener("keydown", (e) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        video.currentTime = Math.min(video.duration, video.currentTime + 2);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        video.currentTime = Math.max(0, video.currentTime - 2);
      }
    });

    video.addEventListener("play", refreshPlayState);
    video.addEventListener("pause", refreshPlayState);
    video.addEventListener("volumechange", refreshMuteState);
    video.addEventListener("loadedmetadata", refreshTimeState);
    video.addEventListener("timeupdate", refreshTimeState);
    video.addEventListener("canplay", () => {
      if (openProjectId && video.dataset.userPaused !== "true" && video.paused) {
        video.play().catch(() => {});
      }
    });

    refreshMuteState();
    refreshTimeState();
    video.play().then(refreshPlayState).catch(refreshPlayState);
  });

  // Lancement immédiat de toutes les vidéos de la fiche ouverte
  syncModalVideosPlayback();

  // 2. Câblage des animations GIF contrôlables
  rootContainer.querySelectorAll("[data-gif-figure]").forEach((fig) => {
    const img = fig.querySelector("[data-gif-img]");
    const btn = fig.querySelector("[data-gif-toggle]");
    if (!img || !btn) return;

    btn.addEventListener("click", () => {
      const playing = img.getAttribute("data-playing") === "true";
      const nextPlaying = !playing;
      img.setAttribute("data-playing", String(nextPlaying));
      img.src = nextPlaying
        ? img.getAttribute("data-anim-src")
        : img.getAttribute("data-poster-src");
      btn.innerHTML = nextPlaying ? renderPauseIcon(13) : renderPlayIcon(13);
      btn.setAttribute(
        "aria-label",
        nextPlaying ? modalStrings.pauseAnimation : modalStrings.playAnimation
      );
    });
  });

  // 3. Câblage du zoom plein écran (Lightbox) sur les captures fixes et GIF
  rootContainer.querySelectorAll("[data-zoom-src]").forEach((el) => {
    const triggerZoom = (e) => {
      e.stopPropagation();
      openLightbox(
        el.getAttribute("data-zoom-src"),
        el.getAttribute("data-zoom-caption") || "",
        el
      );
    };

    el.addEventListener("click", triggerZoom);
    if (el.tagName !== "BUTTON") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerZoom(e);
        }
      });
    }
  });
}

function populateCaseStudyModal(project) {
  if (!project || !project.caseStudy) return;
  const cs = project.caseStudy;
  const modalBody = document.getElementById("modal-body");
  const heroMediaContainer = document.getElementById("modal-hero-media");

  document.getElementById("modal-context").textContent = project.context[currentLang];
  document.getElementById("modal-period").textContent = project.period[currentLang];
  document.getElementById("modal-title").textContent = project.title[currentLang];
  document.getElementById("modal-subtitle").textContent = cs.subtitle[currentLang];

  if (heroMediaContainer) {
    if (cs.heroMedia && cs.heroMedia.src) {
      heroMediaContainer.hidden = false;
      heroMediaContainer.innerHTML = renderCaseMediaGrid(
        [cs.heroMedia],
        project.title[currentLang]
      );
    } else {
      heroMediaContainer.hidden = true;
      heroMediaContainer.innerHTML = "";
    }
  }

  document.getElementById("modal-metrics").innerHTML = cs.metrics
    .map((m) => {
      const value = typeof m.value === "string" ? m.value : m.value[currentLang];
      return `
        <div class="metric-tile">
          <span class="metric-val">${escapeHtml(value)}</span>
          <span class="metric-lbl">${escapeHtml(m.label[currentLang])}</span>
        </div>
      `;
    })
    .join("");

  document.getElementById("modal-sections").innerHTML = cs.sections
    .map((section) => {
      const paragraphs = (section.paragraphs[currentLang] || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");

      const bullets =
        section.bullets && section.bullets[currentLang]
          ? `<ul>${section.bullets[currentLang].map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : "";

      const sectionMediaHtml = Array.isArray(section.media) && section.media.length
        ? renderCaseMediaGrid(section.media, section.title[currentLang])
        : "";

      return `
        <section class="case-block">
          <h3 class="case-block-title">${escapeHtml(section.title[currentLang])}</h3>
          ${paragraphs}
          ${bullets}
          ${sectionMediaHtml}
        </section>
      `;
    })
    .join("");

  document.getElementById("modal-tags").innerHTML = project.tags
    .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
    .join("");

  if (modalBody) {
    wireCaseMediaInteractions(modalBody);
  }
}

const PROJECT_HASH_PREFIX = "#project=";

function getProjectIdFromHash(hash = window.location.hash) {
  if (!hash || !hash.startsWith(PROJECT_HASH_PREFIX)) return null;
  let candidate = "";
  try {
    candidate = decodeURIComponent(hash.slice(PROJECT_HASH_PREFIX.length).trim());
  } catch {
    return null;
  }
  const match = projects.find((p) => p.id === candidate && p.caseStudy);
  return match ? match.id : null;
}

function syncModalWithUrlHash({ scrollToProjectsOnBoot = false } = {}) {
  const hashProjectId = getProjectIdFromHash();
  if (hashProjectId) {
    if (scrollToProjectsOnBoot) {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        window.scrollTo({
          top: Math.max(0, projectsSection.offsetTop - 88),
          behavior: "instant"
        });
        setActiveSection("projects", false);
      }
    }
    if (openProjectId !== hashProjectId) {
      openCaseStudy(hashProjectId, null, { syncUrl: false });
    }
  } else if (openProjectId) {
    closeCaseStudy(0, { syncUrl: false });
  }
}

function openCaseStudy(projectId, triggerElement = null, { syncUrl = true } = {}) {
  const project = projects.find((p) => p.id === projectId);
  if (!project || !project.caseStudy) return;

  const wasAlreadyOpen = Boolean(openProjectId);
  openProjectId = projectId;
  if (triggerElement) {
    lastFocusedElement = triggerElement;
  } else if (!wasAlreadyOpen) {
    lastFocusedElement = document.activeElement;
  }

  if (syncUrl) {
    const targetHash = `${PROJECT_HASH_PREFIX}${encodeURIComponent(projectId)}`;
    if (window.location.hash !== targetHash) {
      if (wasAlreadyOpen) {
        history.replaceState({ projectId }, "", targetHash);
      } else {
        history.pushState({ projectId }, "", targetHash);
      }
    }
  }

  syncCardVideosPlayback();
  populateCaseStudyModal(project);

  sheetLayer.classList.remove("is-closing");
  sheetLayer.classList.add("is-open");
  sheetLayer.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.classList.add("sheet-locked");

  const body = document.getElementById("modal-body");
  if (body) body.scrollTop = 0;

  const closedOffset = getModalClosedOffset();
  if (!wasAlreadyOpen) {
    const startY =
      sheetSpringY.value >= closedOffset * 0.95
        ? closedOffset
        : Math.max(0, sheetSpringY.value);
    sheetSpringY.set(startY, 0);
  }

  const openResponse = isDesktopModal() ? 0.25 : 0.38;
  sheetSpringY.animateTo(0, { damping: 1.0, response: openResponse, velocity: 0 });
  if (isDesktopModal()) {
    sheetCard?.focus({ preventScroll: true });
  }
}

function closeCaseStudy(releaseVelocity = 0, { syncUrl = true } = {}) {
  if (!openProjectId) return;
  closeLightbox();
  openProjectId = null;

  if (syncUrl && window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
    history.pushState(null, "", `${window.location.pathname}${window.location.search}`);
  }

  if (modalVideoObserver) {
    modalVideoObserver.disconnect();
    modalVideoObserver = null;
  }
  visibleModalVideos.clear();
  syncModalVideosPlayback();
  syncCardVideosPlayback();

  sheetLayer.classList.add("is-closing");
  document.body.classList.remove("sheet-locked");

  const desktop = isDesktopModal();
  const targetY = desktop ? DESKTOP_CLOSED_OFFSET : getSheetHeight() + 32;
  const clampedVelocity = desktop ? 0 : Math.min(Math.max(releaseVelocity, 0), 1800);
  sheetSpringY.animateTo(targetY, {
    damping: 1.0,
    response: desktop ? 0.18 : 0.28,
    velocity: clampedVelocity,
    onComplete: () => {
      if (!openProjectId) {
        sheetLayer.classList.remove("is-open", "is-closing");
        sheetLayer.setAttribute("aria-hidden", "true");
        appStage.style.transform = "";
      }
    }
  });

  setBackgroundInert(false);
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus({ preventScroll: true });
  }
}

/* ==========================================================================
   Gestes Pointer Events 1:1 (Feuille & Galerie)
   ========================================================================== */

function setupSheetGestures() {
  const dragZone = document.getElementById("sheet-drag-zone");
  const tracker = new VelocityTracker();
  let activePointerId = null;
  let grabStartY = 0;
  let sheetStartY = 0;
  let hasPassedHysteresis = false;

  dragZone.addEventListener("pointerdown", (e) => {
    if (isDesktopModal() || !openProjectId || !e.isPrimary) return;
    if (e.target.closest("button")) return;
    if (activePointerId !== null) return;

    activePointerId = e.pointerId;
    isDraggingSheet = true;

    sheetSpringY.stop();
    grabStartY = e.clientY;
    sheetStartY = sheetSpringY.value;
    hasPassedHysteresis = false;

    tracker.reset();
    tracker.addPoint(e.clientX, e.clientY);
  });

  window.addEventListener("pointermove", (e) => {
    if (e.pointerId !== activePointerId) return;
    tracker.addPoint(e.clientX, e.clientY);

    const deltaY = e.clientY - grabStartY;
    if (!hasPassedHysteresis && Math.abs(deltaY) < 8) return;
    hasPassedHysteresis = true;

    const rawY = sheetStartY + deltaY;
    const height = getSheetHeight();
    const nextY = rawY < 0 ? rubberband(rawY, height, 0.35) : rawY;
    sheetSpringY.set(nextY, 0);
  });

  const finishSheetDrag = (e) => {
    if (e.pointerId !== activePointerId) return;
    activePointerId = null;
    isDraggingSheet = false;

    if (!openProjectId) return;

    if (!hasPassedHysteresis) {
      if (Math.abs(sheetSpringY.value) > 0.5) {
        sheetSpringY.animateTo(0, { damping: 0.9, response: 0.3 });
      }
      return;
    }

    const { vy } = tracker.getVelocity();
    const safeVy = Number.isFinite(vy) ? vy : 0;
    const projectedY = sheetSpringY.value + projectMomentum(safeVy, 0.996);
    const dismissThreshold = getSheetHeight() * 0.32;

    if (projectedY > dismissThreshold || safeVy > 520) {
      closeCaseStudy(safeVy);
    } else {
      sheetSpringY.animateTo(0, {
        damping: 0.88,
        response: 0.34,
        velocity: safeVy
      });
    }
  };

  window.addEventListener("pointerup", finishSheetDrag);
  window.addEventListener("pointercancel", finishSheetDrag);
}

/* ==========================================================================
   Suivi précis de la section active (au clic ET au défilement jusqu'en bas)
   ========================================================================== */

function setActiveSection(sectionId, animate = true) {
  if (!sectionId || sectionId === activeSectionId) return;
  activeSectionId = sectionId;
  document.querySelectorAll(".chrome-nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-section") === activeSectionId);
  });
  syncNavPillIndicator(animate);
}

function setupScrollWayfinding() {
  const sectionIds = ["overview", "projects", "experience", "skills", "contact"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  // Déplacement immédiat de l'overlay au clic sur un lien de navigation
  document.querySelectorAll(".chrome-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const targetSection = link.getAttribute("data-section");
      navClickLockUntil = performance.now() + 650;
      setActiveSection(targetSection, true);
    });
  });

  const updateSectionOnScroll = () => {
    if (performance.now() < navClickLockUntil) return;

    // Détection fiable du bas de page pour la section Contact
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
    if (nearBottom) {
      setActiveSection("contact", true);
      return;
    }

    const probeY = window.scrollY + Math.min(220, window.innerHeight * 0.32);
    let current = sections[0]?.id || "overview";

    for (const sec of sections) {
      if (sec.offsetTop <= probeY) {
        current = sec.id;
      }
    }
    setActiveSection(current, true);
  };

  window.addEventListener("scroll", updateSectionOnScroll, { passive: true });
}

/* ==========================================================================
   Observation automatique des tailles (polices chargées, redimensionnement)
   ========================================================================== */

function setupOverlayObservers() {
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      syncAllOverlays(false);
    });

    const nav = document.getElementById("site-nav");
    const lang = document.getElementById("lang-segmented");
    const filters = document.getElementById("project-filters");

    if (nav) ro.observe(nav);
    if (lang) ro.observe(lang);
    if (filters) ro.observe(filters);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      syncAllOverlays(false);
    });
  }
}

/* ==========================================================================
   Initialisation Globale
   ========================================================================== */

function renderAll(animateOverlays = false) {
  renderStaticUiStrings();
  renderHeroAndContact();
  renderProjectFilters(false);
  renderProjects();
  renderExperienceAndEducation();
  renderSkillsAndLanguages();

  if (openProjectId) {
    const project = projects.find((p) => p.id === openProjectId);
    populateCaseStudyModal(project);
  }

  requestAnimationFrame(() => {
    syncLangThumb(animateOverlays && hasInitializedOverlays);
    syncNavPillIndicator(animateOverlays && hasInitializedOverlays);
    syncFilterThumb(false);
    hasInitializedOverlays = true;
  });
}

function setupEventListeners() {
  document.querySelectorAll("#lang-segmented .segmented-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Popover Mobile
  const menuToggle = document.getElementById("menu-toggle");
  const mobilePopover = document.getElementById("mobile-popover");

  const closeMobileMenu = () => {
    if (mobilePopover.hidden) return;
    mobilePopover.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    if (mobilePopover.hidden) {
      mobilePopover.hidden = false;
      mobilePopover.classList.add("entering");
      menuToggle.setAttribute("aria-expanded", "true");
      requestAnimationFrame(() => mobilePopover.classList.remove("entering"));
    } else {
      closeMobileMenu();
    }
  });

  mobilePopover.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", (e) => {
    if (!mobilePopover.hidden && !e.target.closest("#mobile-popover, #menu-toggle")) {
      closeMobileMenu();
    }
  });

  // Copie rapide de l'e-mail avec retour discret directement dans le bouton
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabelDefault = copyBtn?.querySelector(".copy-label-default");
  const copyLabelCopied = copyBtn?.querySelector(".copy-label-copied");
  let copyTimer = null;

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      copyBtn.classList.add("is-copied");
      copyLabelDefault?.setAttribute("aria-hidden", "true");
      copyLabelCopied?.setAttribute("aria-hidden", "false");

      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyLabelDefault?.setAttribute("aria-hidden", "false");
        copyLabelCopied?.setAttribute("aria-hidden", "true");
      }, 1800);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  });

  // Fermeture de la feuille d'étude de cas & de la visionneuse plein écran
  document.getElementById("modal-close-btn").addEventListener("click", () => closeCaseStudy(0));
  sheetScrim.addEventListener("click", () => closeCaseStudy(0));

  document.getElementById("lightbox-close-btn")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-scrim")?.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (isLightboxOpen) {
        event.preventDefault();
        closeLightbox();
      } else if (openProjectId) {
        closeCaseStudy(0);
      }
    } else if (event.key === "Tab") {
      if (isLightboxOpen) {
        trapFocusInContainer(event, document.getElementById("lightbox-content"));
      } else if (openProjectId) {
        trapFocusInContainer(event, sheetCard);
      }
    }
  });

  window.addEventListener("popstate", () => {
    syncModalWithUrlHash();
  });

  window.addEventListener("hashchange", () => {
    syncModalWithUrlHash();
  });

  window.addEventListener("resize", () => {
    syncAllOverlays(false);
    if (openProjectId) {
      if (!isDraggingSheet) sheetSpringY.set(0, 0);
    } else {
      sheetSpringY.set(getModalClosedOffset(), 0);
    }
  });
}

setupEventListeners();
setupSheetGestures();
setupScrollWayfinding();
renderAll(false);
setupOverlayObservers();
syncModalWithUrlHash({ scrollToProjectsOnBoot: true });
