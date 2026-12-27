import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";
import { APPS, HUB_DOWNLOAD, type AppInfo } from "./data";
import { icons } from "./icons";

document.documentElement.classList.add("js");

document.querySelectorAll<HTMLElement>("[data-icon]").forEach((el) => {
  const name = el.dataset.icon as keyof typeof icons;
  if (icons[name]) el.innerHTML = icons[name];
});

/* ============ Helpers ============ */

function must<T extends Element>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error("Missing required element: " + selector);
  return el;
}

function mustAll<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

function eventTarget(event: Event): Element | null {
  return event.target instanceof Element ? event.target : null;
}

/* ============ Release del instalador de LorroHub (datos en vivo) ============ */

interface HubReleaseInfo {
  version: string;
  sizeLabel: string;
  filename: string;
  href: string;
  sha256: string | null;
}

const FALLBACK_HUB_RELEASE: HubReleaseInfo = {
  version: HUB_DOWNLOAD.version,
  sizeLabel: HUB_DOWNLOAD.sizeLabel,
  filename: HUB_DOWNLOAD.filename,
  href: HUB_DOWNLOAD.href,
  sha256: HUB_DOWNLOAD.sha256,
};

let hubRelease: HubReleaseInfo = FALLBACK_HUB_RELEASE;

function applyHubRelease(info: HubReleaseInfo): void {
  hubRelease = info;

  document.querySelectorAll<HTMLElement>("[data-hub-version]").forEach((el) => {
    el.textContent = info.version;
  });
  document.querySelectorAll<HTMLElement>("[data-hub-size]").forEach((el) => {
    el.textContent = info.sizeLabel;
  });
  document.querySelectorAll<HTMLAnchorElement>("[data-hub-download]").forEach((a) => {
    a.href = info.href;
  });

  const shaEl = document.querySelector<HTMLElement>("#hub-sha");
  const copyBtn = document.querySelector<HTMLButtonElement>('.verify-card [data-copy="hub"]');
  const resultTitle = document.querySelector<HTMLElement>("#verify-result-title");
  const resultCaption = document.querySelector<HTMLElement>("#verify-result-caption");
  const card = document.querySelector<HTMLElement>(".verify-card");

  if (shaEl) {
    shaEl.textContent = info.sha256 ?? "Hash no publicado en la release más reciente.";
    shaEl.classList.toggle("is-missing", !info.sha256);
  }
  if (copyBtn) {
    copyBtn.hidden = !info.sha256;
    copyBtn.dataset.copy = "hub";
    copyBtn.classList.remove("is-copied");
    const label = copyBtn.querySelector<HTMLElement>(".copy-label");
    if (label) label.textContent = "Copiar hash";
  }
  if (resultTitle) {
    resultTitle.textContent = info.sha256 ? "Coincide" : "Hash no disponible";
  }
  if (resultCaption) {
    resultCaption.textContent = info.sha256
      ? info.filename + " · " + info.sizeLabel
      : "Consulta la release en GitHub antes de descargar.";
  }
  if (card) card.classList.toggle("is-unverified", !info.sha256);
}

async function loadLatestHubRelease(): Promise<void> {
  if (typeof fetch !== "function") return;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(HUB_DOWNLOAD.apiUrl, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) return;
    const raw: unknown = await res.json();
    if (!raw || typeof raw !== "object") return;
    const release = raw as {
      tag_name?: unknown;
      draft?: unknown;
      prerelease?: unknown;
      assets?: Array<{ name?: unknown; size?: unknown; digest?: unknown }>;
    };
    if (release.draft === true || release.prerelease === true) return;
    if (typeof release.tag_name !== "string") return;
    const version = release.tag_name.replace(/^v/i, "").trim();
    if (!/^[0-9A-Za-z][0-9A-Za-z._-]*$/.test(version)) return;

    const assets = Array.isArray(release.assets) ? release.assets : [];
    const asset = assets.find((item) => item && item.name === HUB_DOWNLOAD.filename);
    if (!asset || typeof asset.size !== "number" || !Number.isFinite(asset.size) || asset.size <= 0) return;

    let sha256: string | null = null;
    if (typeof asset.digest === "string") {
      const match = /^sha256:([0-9a-fA-F]{64})$/.exec(asset.digest.trim());
      if (match) sha256 = match[1].toLowerCase();
    }
    if (!sha256 && version === HUB_DOWNLOAD.version) sha256 = HUB_DOWNLOAD.sha256;

    const sizeLabel = (asset.size / 1_000_000).toFixed(1).replace(".", ",") + " MB";

    applyHubRelease({
      version,
      sizeLabel,
      filename: HUB_DOWNLOAD.filename,
      href: HUB_DOWNLOAD.href,
      sha256,
    });
  } catch {
    // Sin conexión, rate-limit o release todavía no publicada: se mantienen los valores de respaldo.
  } finally {
    window.clearTimeout(timeout);
  }
}

/* ============ Catálogo: tarjetas y filtros ============ */

const grid = must<HTMLElement>("#app-grid");
const resultCount = must<HTMLElement>("#result-count");

function renderCards(): void {
  grid.innerHTML = APPS.map((app, i) => {
    const cover = app.screenshots[0];
    return `<article class="app-card" data-category="${app.categoryKey}" data-reveal style="--accent:${app.accent};--accent-soft:${app.accentSoft};--reveal-delay:${Math.min(i, 2) * 70}ms">
  <div class="app-media">
    <img class="app-cover" src="${cover.src}" alt="${app.name}: ${cover.caption}" loading="lazy" decoding="async" width="1600" height="1000" />
    <span class="app-badge ${app.status === "stable" ? "is-stable" : "is-beta"}">${app.status === "stable" ? "Estable" : "Beta"}</span>
    <span class="app-version">v${app.version}</span>
    <span class="app-logo"><img src="${app.logo}" alt="" width="40" height="40" loading="lazy" /></span>
  </div>
  <div class="app-body">
    <p class="app-category">${app.category}</p>
    <h3 class="app-name">${app.name}</h3>
    <p class="app-tagline">${app.tagline}</p>
    <p class="app-blurb">${app.blurb}</p>
    <p class="app-meta"><span>Windows x64</span><span class="dot" aria-hidden="true">·</span><span>${app.sizeLabel}</span></p>
    <div class="app-actions">
      <a class="btn btn-primary btn-sm app-download" href="${app.downloadUrl}" target="_blank" rel="noopener noreferrer" aria-label="Descargar ${app.name} para Windows">${icons.download}<span>Descargar</span></a>
      <button type="button" class="btn btn-ghost btn-sm app-open" data-open-app="${app.slug}" aria-label="Ver ficha de ${app.name}"><span>Ver ficha</span>${icons.arrowUpRight}</button>
    </div>
  </div>
</article>`;
  }).join("");
}

const FILTER_KEYS = ["all", "juegos", "audio", "herramientas", "comunicacion"];

function applyFilter(key: string): void {
  const normalized = FILTER_KEYS.includes(key) ? key : "all";
  mustAll<HTMLButtonElement>(".filter-chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.filter === normalized));
  });
  let visible = 0;
  mustAll<HTMLElement>(".app-card").forEach((card) => {
    const matches = normalized === "all" || card.dataset.category === normalized;
    card.hidden = !matches;
    if (matches) {
      visible += 1;
      card.classList.add("is-visible");
      card.classList.remove("filter-pop");
      void card.offsetWidth;
      card.classList.add("filter-pop");
    }
  });
  resultCount.textContent = `Mostrando ${visible} de ${APPS.length} aplicaciones`;
}

grid.addEventListener("animationend", (event) => {
  const el = eventTarget(event);
  if (el && el.classList.contains("filter-pop")) el.classList.remove("filter-pop");
});

mustAll<HTMLButtonElement>(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.filter;
    if (key) applyFilter(key);
  });
});

/* Spotlight de las tarjetas: un solo listener en el grid. */
grid.addEventListener("pointermove", (event) => {
  const target = eventTarget(event);
  const card = target?.closest<HTMLElement>(".app-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  card.style.setProperty("--mx", (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + "%");
  card.style.setProperty("--my", (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + "%");
});

/* ============ Panel héroe: rotación de aplicaciones ============ */

let hubIndex = 0;
let hubTimer: number | undefined;
let hubUserPaused = false;
let hubHovered = false;
let hubFocused = false;

const hubPanel = document.querySelector<HTMLElement>(".hub-panel");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const hubRail = must<HTMLElement>("#hub-rail");
const hubLogo = must<HTMLImageElement>("#hub-logo");
const hubName = must<HTMLElement>("#hub-name");
const hubTagline = must<HTMLElement>("#hub-tagline");
const hubCategory = must<HTMLElement>("#hub-category");
const hubVersion = must<HTMLElement>("#hub-version");
const hubSize = must<HTMLElement>("#hub-size");
const hubShot = must<HTMLImageElement>("#hub-shot");
const hubOpen = must<HTMLButtonElement>("#hub-open");
const hubDownload = must<HTMLAnchorElement>("#hub-download");
const hubCounter = must<HTMLElement>("#hub-counter");
const hubPause = must<HTMLButtonElement>("#hub-pause");
const hubPauseIcon = must<HTMLElement>("#hub-pause-icon");
const hubPauseLabel = must<HTMLElement>("#hub-pause-label");
const hubCopy = document.querySelector<HTMLElement>(".hub-copy");

function renderHubRail(): void {
  hubRail.innerHTML = APPS.map((app, i) =>
    `<button type="button" class="rail-btn" data-hub-index="${i}" aria-label="Mostrar ${app.name}" aria-pressed="false"><img src="${app.logo}" alt="" width="34" height="34" /></button>`
  ).join("");
}

function setHubApp(index: number, restartTimer = false): void {
  if (!APPS.length) return;
  hubIndex = ((index % APPS.length) + APPS.length) % APPS.length;
  const app = APPS[hubIndex];

  mustAll<HTMLButtonElement>(".rail-btn").forEach((btn, i) => {
    const active = i === hubIndex;
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("is-active", active);
  });

  hubLogo.src = app.logo;
  hubLogo.alt = app.name;
  hubName.textContent = app.name;
  hubTagline.textContent = app.tagline;
  hubCategory.textContent = app.category;
  hubCategory.style.color = app.accent;
  hubVersion.textContent = "v" + app.version;
  hubSize.textContent = app.sizeLabel;

  hubDownload.href = app.downloadUrl;
  hubDownload.target = "_blank";
  hubDownload.rel = "noopener noreferrer";
  hubDownload.setAttribute("aria-label", "Descargar " + app.name + " para Windows");
  hubDownload.innerHTML = icons.download + "<span>Descargar</span>";

  hubOpen.dataset.openApp = app.slug;
  hubOpen.setAttribute("aria-label", "Ver ficha de " + app.name);

  hubCounter.textContent =
    String(hubIndex + 1).padStart(2, "0") + " / " + String(APPS.length).padStart(2, "0");

  hubShot.classList.remove("is-loaded");
  hubShot.alt = app.name + ": " + app.screenshots[0].caption;
  hubShot.src = app.screenshots[0].src;
  if (hubShot.complete && hubShot.naturalWidth > 0) hubShot.classList.add("is-loaded");

  if (hubCopy) {
    hubCopy.classList.remove("hub-enter");
    void hubCopy.offsetWidth;
    hubCopy.classList.add("hub-enter");
  }

  if (restartTimer) restartHubTimer();
}

hubShot.onload = () => hubShot.classList.add("is-loaded");
hubShot.onerror = () => hubShot.classList.remove("is-loaded");

function canAutoRotate(): boolean {
  return !hubUserPaused && !hubHovered && !hubFocused && !document.hidden && !reduceMotion.matches;
}

function restartHubTimer(): void {
  window.clearInterval(hubTimer);
  hubTimer = undefined;
  if (canAutoRotate()) {
    hubTimer = window.setInterval(() => setHubApp((hubIndex + 1) % APPS.length), 4200);
  }
}

hubRail.addEventListener("click", (event) => {
  const target = eventTarget(event);
  const btn = target?.closest<HTMLButtonElement>("[data-hub-index]");
  if (!btn) return;
  const i = Number(btn.dataset.hubIndex);
  if (!Number.isInteger(i)) return;
  setHubApp(i, true);
});

if (hubPanel) {
  hubPanel.addEventListener("pointerenter", () => {
    hubHovered = true;
    restartHubTimer();
  });
  hubPanel.addEventListener("pointerleave", () => {
    hubHovered = false;
    restartHubTimer();
  });
  hubPanel.addEventListener("focusin", () => {
    hubFocused = true;
    restartHubTimer();
  });
  hubPanel.addEventListener("focusout", (event) => {
    const next = event.relatedTarget;
    if (next instanceof Node && hubPanel.contains(next)) return;
    hubFocused = false;
    restartHubTimer();
  });
}

hubPause.addEventListener("click", () => {
  hubUserPaused = !hubUserPaused;
  hubPauseLabel.textContent = hubUserPaused ? "Reanudar" : "Pausar";
  hubPauseIcon.innerHTML = hubUserPaused ? icons.play : icons.pause;
  hubPause.setAttribute(
    "aria-label",
    hubUserPaused ? "Reanudar cambio automático de aplicación" : "Pausar cambio automático de aplicación"
  );
  restartHubTimer();
});

document.addEventListener("visibilitychange", restartHubTimer);
if (reduceMotion.addEventListener) {
  reduceMotion.addEventListener("change", restartHubTimer);
}

/* ============ Diálogo de ficha ============ */

let currentApp: AppInfo | null = null;
let galleryIndex = 0;

const appDialog = document.querySelector<HTMLDialogElement>("#app-dialog");
const dialogContent = document.querySelector<HTMLElement>("#dialog-content");

function renderDialog(app: AppInfo): void {
  if (!dialogContent) return;
  const first = app.screenshots[0];
  dialogContent.innerHTML = `<button type="button" class="dialog-close" data-close-dialog aria-label="Cerrar ficha">${icons.close}</button>
<div class="dialog-grid">
  <div class="dialog-gallery">
    <div class="gallery-stage">
      <img id="gallery-main" src="${first.src}" alt="${app.name}: ${first.caption}" width="1600" height="1000" />
      <button type="button" class="gallery-nav prev" data-gallery-prev aria-label="Captura anterior"${app.screenshots.length < 2 ? " hidden" : ""}>${icons.chevronLeft}</button>
      <button type="button" class="gallery-nav next" data-gallery-next aria-label="Captura siguiente"${app.screenshots.length < 2 ? " hidden" : ""}>${icons.chevronRight}</button>
      <span class="gallery-count" id="gallery-count">1 / ${app.screenshots.length}</span>
    </div>
    <p class="gallery-caption" id="gallery-caption">${first.caption}</p>
    <div class="gallery-thumbs" role="group" aria-label="Capturas de ${app.name}">
      ${app.screenshots.map((shot, i) => `<button type="button" class="gallery-thumb${i === 0 ? " is-active" : ""}" data-thumb-index="${i}" aria-label="Ver captura ${i + 1}: ${shot.caption}" aria-pressed="${i === 0}"><img src="${shot.src}" alt="" width="1600" height="1000" loading="lazy" decoding="async" /></button>`).join("")}
    </div>
  </div>
  <div class="dialog-info">
    <p class="dialog-eyebrow"><span style="color:${app.accent}">${app.category}</span><span aria-hidden="true">·</span><span>${app.status === "stable" ? "Estable" : "Beta"}</span></p>
    <h2 id="dialog-title">${app.name}</h2>
    <p class="dialog-tagline" style="color:${app.accent}">${app.tagline}</p>
    <p class="dialog-desc">${app.description}</p>
    ${app.note ? `<p class="dialog-note">${icons.warning}<span>${app.note}</span></p>` : ""}
    <div class="dialog-features">
      ${app.features.map((f) => `<div class="dialog-feature"><h3>${f.title}</h3><p>${f.text}</p></div>`).join("")}
    </div>
    <dl class="dialog-meta">
      <div><dt>Versión</dt><dd>v${app.version}</dd></div>
      <div><dt>Tamaño</dt><dd>${app.sizeLabel}</dd></div>
      <div><dt>Sistema</dt><dd>Windows x64</dd></div>
      <div><dt>Estado</dt><dd>${app.status === "stable" ? "Estable" : "Beta"}</dd></div>
    </dl>
    ${app.sha256
      ? `<div class="dialog-hash">
           <p class="dialog-hash-label">SHA-256</p>
           <p class="dialog-hash-value">${app.sha256}</p>
           <button type="button" class="copy-btn" data-copy="app" aria-label="Copiar hash SHA-256 de ${app.name}">${icons.copy}<span class="copy-label">Copiar hash</span></button>
         </div>`
      : `<div class="dialog-hash is-missing">
           <p class="dialog-hash-label">SHA-256</p>
           <p class="dialog-hash-value">Hash no publicado: LorroHub lo calcula tras la descarga.</p>
         </div>`}
    <div class="dialog-actions">
      <a class="btn btn-primary btn-lg dialog-download" href="${app.downloadUrl}" target="_blank" rel="noopener noreferrer" aria-label="Descargar ${app.name} para Windows">${icons.download}<span>Descargar para Windows</span></a>
      <p class="dialog-download-meta">${app.sizeLabel} · v${app.version}</p>
      <a class="text-link dialog-release" href="${app.releaseUrl}" target="_blank" rel="noopener noreferrer"><span>Ver release en GitHub</span>${icons.arrowUpRight}</a>
    </div>
  </div>
</div>`;
  setGallery(0, false);
}

function setGallery(index: number, animate = true): void {
  if (!currentApp || !dialogContent || !appDialog) return;
  const shots = currentApp.screenshots;
  if (!shots.length) return;
  const next = ((index % shots.length) + shots.length) % shots.length;
  galleryIndex = next;

  const main = dialogContent.querySelector<HTMLImageElement>("#gallery-main");
  const caption = dialogContent.querySelector<HTMLElement>("#gallery-caption");
  const count = dialogContent.querySelector<HTMLElement>("#gallery-count");
  const thumbs = mustAll<HTMLButtonElement>("[data-thumb-index]", dialogContent);

  if (main) {
    main.alt = currentApp.name + ": " + shots[next].caption;
    if (animate) {
      main.classList.add("is-swapping");
      main.src = shots[next].src;
      main.onload = () => main.classList.remove("is-swapping");
      if (main.complete && main.naturalWidth > 0) main.classList.remove("is-swapping");
    } else {
      main.classList.remove("is-swapping");
      main.src = shots[next].src;
    }
  }
  if (caption) caption.textContent = shots[next].caption;
  if (count) count.textContent = `${next + 1} / ${shots.length}`;

  thumbs.forEach((thumb) => {
    const active = Number(thumb.dataset.thumbIndex) === next;
    thumb.classList.toggle("is-active", active);
    thumb.setAttribute("aria-pressed", String(active));
  });

  shots.forEach((shot) => {
    const img = new Image();
    img.src = shot.src;
  });
}

function openApp(slug: string, pushUrl = true): void {
  const app = APPS.find((item) => item.slug === slug);
  if (!app || !appDialog || !dialogContent) return;
  currentApp = app;
  galleryIndex = 0;
  renderDialog(app);
  if (!appDialog.open) appDialog.showModal();
  document.documentElement.classList.add("modal-open");
  dialogContent.querySelector<HTMLButtonElement>("[data-close-dialog]")?.focus();
  if (pushUrl) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("app", slug);
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* file:// o entorno sin URL completa */
    }
  }
}

function closeApp(): void {
  if (appDialog?.open) appDialog.close();
}

if (appDialog) {
  appDialog.addEventListener("close", () => {
    document.documentElement.classList.remove("modal-open");
    currentApp = null;
    galleryIndex = 0;
    resetCopyState();
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("app");
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* ignorar */
    }
  });

  appDialog.addEventListener("click", (event) => {
    if (event.target === appDialog) {
      closeApp();
      return;
    }
    const target = eventTarget(event);
    if (!target || !currentApp) return;
    if (target.closest("[data-close-dialog]")) {
      closeApp();
      return;
    }
    if (target.closest("[data-gallery-prev]")) {
      setGallery(galleryIndex - 1);
      return;
    }
    if (target.closest("[data-gallery-next]")) {
      setGallery(galleryIndex + 1);
      return;
    }
    const thumb = target.closest<HTMLElement>("[data-thumb-index]");
    if (thumb) {
      const n = Number(thumb.dataset.thumbIndex);
      if (Number.isInteger(n)) setGallery(n);
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (!appDialog?.open) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    setGallery(galleryIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    setGallery(galleryIndex + 1);
  }
});

/* ============ Copiar hash ============ */

let copyResetTimer: number | undefined;
let copyTarget: HTMLButtonElement | null = null;
let copyOriginalLabel = "Copiar hash";

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // se usa el método heredado más abajo
  }
  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, value.length);
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function resetCopyState(): void {
  if (copyResetTimer !== undefined) {
    window.clearTimeout(copyResetTimer);
    copyResetTimer = undefined;
  }
  if (copyTarget) {
    copyTarget.classList.remove("is-copied");
    const label = copyTarget.querySelector<HTMLElement>(".copy-label");
    if (label) label.textContent = copyOriginalLabel;
  }
  copyTarget = null;
  copyOriginalLabel = "Copiar hash";
}

async function handleCopy(button: HTMLButtonElement, value: string): Promise<void> {
  if (copyTarget && copyTarget !== button) resetCopyState();
  if (copyResetTimer !== undefined) {
    window.clearTimeout(copyResetTimer);
    copyResetTimer = undefined;
  }
  const label = button.querySelector<HTMLElement>(".copy-label");
  copyTarget = button;
  copyOriginalLabel = label?.textContent ?? "Copiar hash";
  const ok = await copyText(value);
  if (copyTarget !== button) return;
  if (label) label.textContent = ok ? "Copiado" : "No se pudo copiar";
  button.classList.toggle("is-copied", ok);
  copyResetTimer = window.setTimeout(() => {
    resetCopyState();
  }, 1600);
}

/* ============ Menú móvil ============ */

const menuToggle = must<HTMLButtonElement>("#menu-toggle");
const mobileNav = must<HTMLElement>("#mobile-nav");

function isMenuOpen(): boolean {
  return !mobileNav.hidden;
}

function setMenu(open: boolean): void {
  mobileNav.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  const iconEl = menuToggle.querySelector<HTMLElement>(".icon");
  if (iconEl) iconEl.innerHTML = open ? icons.close : icons.menu;
}

menuToggle.addEventListener("click", () => setMenu(!isMenuOpen()));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    setMenu(false);
    menuToggle.focus();
  }
});

const desktopMq = window.matchMedia("(min-width: 880px)");
const onDesktopMqChange = () => {
  if (desktopMq.matches && isMenuOpen()) setMenu(false);
};
if (desktopMq.addEventListener) desktopMq.addEventListener("change", onDesktopMqChange);
else desktopMq.addListener(onDesktopMqChange);

/* ============ Clics delegados globales ============ */

document.addEventListener("click", (event) => {
  const target = eventTarget(event);
  if (!target) return;

  const copyBtn = target.closest<HTMLButtonElement>("[data-copy]");
  if (copyBtn) {
    const kind = copyBtn.dataset.copy;
    const value = kind === "hub" ? hubRelease.sha256 : kind === "app" ? currentApp?.sha256 ?? null : null;
    if (!value) return;
    event.preventDefault();
    void handleCopy(copyBtn, value);
    return;
  }

  const opener = target.closest<HTMLElement>("[data-open-app]");
  if (opener) {
    const slug = opener.dataset.openApp;
    if (slug) {
      event.preventDefault();
      openApp(slug);
    }
    return;
  }

  const navLink = target.closest<HTMLAnchorElement>("#mobile-nav a");
  if (navLink) setMenu(false);
});

/* ============ Progreso de scroll y header ============ */

const progressBar = must<HTMLElement>("#scroll-progress");
const siteHeader = must<HTMLElement>("#site-header");
let scrollTick = false;

function updateScroll(): void {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progressBar.style.transform = "scaleX(" + progress + ")";
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
}

function requestScrollUpdate(): void {
  if (scrollTick) return;
  scrollTick = true;
  window.requestAnimationFrame(() => {
    scrollTick = false;
    updateScroll();
  });
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);

/* ============ Scroll reveal ============ */

function initReveal(): void {
  const items = mustAll<HTMLElement>("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((el) => observer.observe(el));
}

/* ============ Arranque ============ */

applyHubRelease(FALLBACK_HUB_RELEASE);

renderCards();
renderHubRail();
setHubApp(0);
restartHubTimer();
initReveal();
updateScroll();

void loadLatestHubRelease();

const deepSlug = new URLSearchParams(window.location.search).get("app");
if (deepSlug && APPS.some((a) => a.slug === deepSlug)) {
  openApp(deepSlug, false);
}

window.addEventListener("load", () => {
  APPS.forEach((app) => {
    const img = new Image();
    img.src = app.screenshots[0].src;
  });
});