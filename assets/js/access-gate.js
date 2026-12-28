/**
 * Site availability gate — fetches sama_killswitch.json (≤1s).
 * Checks sites.<key>.enabled only (optional top-level enabled still honored).
 * Fail-open on timeout/error/missing data.
 */
(function () {
  "use strict";

  const SITE_KEY = "apps";
  const GIST_URL =
    "https://gist.githubusercontent.com/Sama-ndari/f8862a3c7b0415485dd35b6d8efd31e2/raw/sama_killswitch.json";
  const TIMEOUT_MS = 1000;
  const LANG_KEY = "sama-lang";
  const THEME_KEY = "sama-theme";
  const SCRIPT_EL = document.currentScript;

  const APP_META = {
    esama: { name: "E-Sama" },
    velora: { name: "Velora" },
    fabwash: { name: "FabWash" },
    notifspy: { name: "NotifSpy" }
  };

  const COPY = {
    en: {
      title: "Closed for works",
      body: "We are improving the site. Come back in a moment, your apps still work on your phone.",
      brand: "Sama Apps",
      note: "Back soon"
    },
    fr: {
      title: "Fermé pour travaux",
      body: "Nous améliorons le site. Revenez dans un moment, vos apps marchent toujours sur votre téléphone.",
      brand: "Sama Apps",
      note: "Retour bientôt"
    }
  };

  /* Self-contained: this script also runs on pages that do not load shops.css. */
  const GATE_CSS =
    "#sama-access-gate{position:fixed;inset:0;z-index:99999;overflow:auto;display:flex;justify-content:space-between;" +
    "align-items:flex-end;gap:48px;padding:0 max(5vw,calc((100vw - 1296px)/2));background:#17479b;color:#fff;" +
    "border-bottom:26px solid #d5d8db;font-family:Figtree,system-ui,sans-serif}" +
    "#sama-access-gate[data-theme=dark]{border-color:#2a303a}" +
    "#sama-access-gate .gate-text{align-self:center;max-width:600px;padding:32px 0}" +
    "#sama-access-gate .gate-sign{display:inline-block;padding:.38em .56em;border-radius:14px;background:#ffc928;color:#14171c;" +
    "font:400 clamp(2.4rem,4.5vw,4rem)/1.05 Bungee,Figtree,sans-serif;white-space:nowrap}" +
    "#sama-access-gate h1{margin:32px 0 16px;font-size:clamp(2.3rem,4vw,3.4rem);font-weight:800;line-height:1.12;letter-spacing:-.03em}" +
    "#sama-access-gate p{margin:0;font-size:1.2rem;line-height:1.6;color:#d3def2}" +
    "#sama-access-gate .gate-front{--w:min(600px,42vw);--s:calc(var(--w)/20);flex:none;width:var(--w);display:flex;flex-direction:column;align-items:center}" +
    "#sama-access-gate .gate-awning{width:100%;height:calc(var(--s)*2.5);" +
    "background:repeating-linear-gradient(90deg,#ffc928 0 var(--s),#fff var(--s) calc(var(--s)*2))}" +
    "#sama-access-gate .gate-shutter{width:94%;height:min(470px,60vh);display:flex;justify-content:center;align-items:flex-start;" +
    "padding-top:120px;border-bottom:18px solid #7c848e;background:repeating-linear-gradient(#b4bac2 0 20px,#c9ced4 20px 40px)}" +
    "#sama-access-gate .gate-note{padding:12px 18px;border-radius:8px;background:#fff;color:#14171c;font-size:1.3rem;font-weight:700}" +
    "@media(max-width:860px){#sama-access-gate{flex-direction:column;align-items:center;justify-content:space-between;gap:0}" +
    "#sama-access-gate .gate-text{align-self:stretch}#sama-access-gate .gate-front{--w:min(600px,90vw);--s:calc(var(--w)/14)}" +
    "#sama-access-gate .gate-shutter{height:300px;padding-top:90px}}";

  const html = document.documentElement;
  html.classList.add("sama-gate-checking");
  // Set before the first paint, so a page never flashes in the other theme.
  if (html.hasAttribute("data-theme")) html.setAttribute("data-theme", resolveTheme());

  function resolveAsset(relFromJsDir) {
    try {
      if (SCRIPT_EL && SCRIPT_EL.src) {
        return new URL(relFromJsDir, SCRIPT_EL.src).href;
      }
    } catch (error) {
      /* keep relative fallback */
    }
    return relFromJsDir;
  }

  function detectAppId() {
    const path = String(window.location.pathname || "").toLowerCase();
    const fromPath = path.match(/\/apps\/([a-z0-9_-]+)(?:\/|$)/);
    if (fromPath && APP_META[fromPath[1]]) return fromPath[1];
    try {
      const id = (new URLSearchParams(window.location.search).get("id") || "").toLowerCase();
      if (APP_META[id]) return id;
    } catch (error) {
      /* ignore bad search params */
    }
    return null;
  }

  function resolveGateContext(lang) {
    const base = COPY[lang] || COPY.en;
    const appId = detectAppId();
    return {
      brand: appId ? APP_META[appId].name : base.brand,
      title: base.title,
      body: base.body,
      note: base.note,
      favSrc: resolveAsset(appId ? "../apps/" + appId + "/icon.webp" : "../img/logo-mark.webp")
    };
  }

  function ensureFavicon(href) {
    const head = document.head || document.documentElement;
    const stale = document.querySelectorAll(
      'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]'
    );
    for (let i = 0; i < stale.length; i++) {
      stale[i].parentNode.removeChild(stale[i]);
    }
    const icon = document.createElement("link");
    icon.setAttribute("rel", "icon");
    const mime =
      href.indexOf(".ico") >= 0
        ? "image/x-icon"
        : href.indexOf(".webp") >= 0
          ? "image/webp"
          : "image/png";
    icon.setAttribute("type", mime);
    icon.setAttribute("sizes", "any");
    icon.setAttribute("href", href + (href.indexOf("?") >= 0 ? "&" : "?") + "v=app");
    head.appendChild(icon);
    const apple = document.createElement("link");
    apple.setAttribute("rel", "apple-touch-icon");
    apple.setAttribute("href", href);
    head.appendChild(apple);
  }

  function applyProjectFavicon() {
    ensureFavicon(resolveGateContext(resolveLang()).favSrc);
  }

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function resolveLang() {
    return readStorage(LANG_KEY) === "fr" ? "fr" : "en";
  }

  function resolveTheme() {
    return readStorage(THEME_KEY) === "dark" ? "dark" : "light";
  }

  function isSiteAllowed(data) {
    if (!data || typeof data !== "object") return true;
    if (data.enabled === false) return false;
    const site = data.sites && data.sites[SITE_KEY];
    if (site && site.enabled === false) return false;
    return true;
  }

  function allowAccess() {
    html.classList.remove("sama-gate-checking", "sama-gate-blocked");
    applyProjectFavicon();
  }

  function buildOfflineMarkup(ctx) {
    return (
      "<style>" + GATE_CSS + "</style>" +
      '<div class="gate-text"><span class="gate-sign">' + ctx.brand + "</span>" +
      '<h1 id="sama-gate-title">' + ctx.title + "</h1><p>" + ctx.body + "</p></div>" +
      '<div class="gate-front" aria-hidden="true"><div class="gate-awning"></div>' +
      '<div class="gate-shutter"><span class="gate-note">' + ctx.note + "</span></div></div>"
    );
  }

  function attachGate(root) {
    if (document.getElementById("sama-access-gate")) return;
    document.body.appendChild(root);
    document.body.style.overflow = "hidden";
  }

  function mountOfflineUi() {
    html.classList.remove("sama-gate-checking");
    html.classList.add("sama-gate-blocked");
    const ctx = resolveGateContext(resolveLang());
    applyProjectFavicon();
    const root = document.createElement("div");
    root.id = "sama-access-gate";
    root.setAttribute("role", "alertdialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "sama-gate-title");
    root.setAttribute("data-theme", resolveTheme());
    root.innerHTML = buildOfflineMarkup(ctx);
    if (document.body) attachGate(root);
    else document.addEventListener("DOMContentLoaded", function () {
      attachGate(root);
    });
  }

  function fetchAccessConfig() {
    const controller = new AbortController();
    const timer = setTimeout(function () {
      controller.abort();
    }, TIMEOUT_MS);
    return fetch(GIST_URL + "?t=" + Date.now(), {
      signal: controller.signal,
      cache: "no-store"
    })
      .then(function (response) {
        clearTimeout(timer);
        if (!response.ok) throw new Error("access-gate http " + response.status);
        return response.json();
      })
      .catch(function () {
        clearTimeout(timer);
        return null;
      });
  }

  applyProjectFavicon();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyProjectFavicon);
  } else {
    applyProjectFavicon();
  }
  // Re-assert after parse — HTML may inject store favicon after this script.
  window.setTimeout(applyProjectFavicon, 0);
  window.setTimeout(applyProjectFavicon, 100);

  fetchAccessConfig().then(function (data) {
    if (isSiteAllowed(data)) allowAccess();
    else mountOfflineUi();
  });
})();
