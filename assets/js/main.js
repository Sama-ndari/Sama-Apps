var _lightingTimer = null;

document.addEventListener("DOMContentLoaded", function () {
  applyUrlLang();
  initTheme();
  initLangToggle();

  renderPage();
});

function renderPage() {
  if (document.getElementById("legalContent")) return;
  if (document.getElementById("appDetail")) {
    renderDetailPage();
  } else if (document.getElementById("street")) {
    renderHomePage();
  } else if (document.getElementById("notFound")) {
    applyCommonI18n();
    renderNotFound();
  }
}

function applyUrlLang() {
  var params = new URLSearchParams(window.location.search);
  var forceLang = params.get("lang");
  if (forceLang && typeof I18N !== "undefined" && I18N[forceLang]) {
    setLang(forceLang);
  }
  document.documentElement.lang = getLang();
}

function initTheme() {
  var saved = getTheme();
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);

  var themeBtn = document.getElementById("themeToggle");
  if (!themeBtn) return;
  themeBtn.addEventListener("click", function () {
    var current = document.documentElement.getAttribute("data-theme");
    var next = current === "dark" ? "light" : "dark";
    applyTheme(next, this);
  });
}

/** At nightfall the signs light up one after the other (motion.css). */
function lightSigns(theme) {
  var root = document.documentElement;
  clearTimeout(_lightingTimer);
  root.classList.toggle("is-lighting", theme === "dark");
  _lightingTimer = setTimeout(function () { root.classList.remove("is-lighting"); }, 2200);
}

function applyTheme(next, sourceBtn) {
  var apply = function () {
    document.documentElement.setAttribute("data-theme", next);
    lightSigns(next);
    setTheme(next);
    updateThemeIcon(next);
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion || !sourceBtn) {
    apply();
    return;
  }

  var rect = sourceBtn.getBoundingClientRect();
  var x = rect.left + rect.width / 2;
  var y = rect.top + rect.height / 2;
  var radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  var transition = document.startViewTransition(apply);
  transition.ready.then(function () {
    document.documentElement.animate(
      {
        clipPath: [
          "circle(0px at " + x + "px " + y + "px)",
          "circle(" + radius + "px at " + x + "px " + y + "px)"
        ]
      },
      {
        duration: 550,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)"
      }
    );
  }).catch(function () {});
}

function updateThemeIcon(theme) {
  var btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.innerHTML = theme === "dark"
    ? '<i class="bi bi-sun"></i>'
    : '<i class="bi bi-moon"></i>';
}

function initLangToggle() {
  var btn = document.getElementById("langToggle");
  if (!btn) return;
  /* legal.html owns its own multi-lang cycle (en/fr/sw) */
  if (document.getElementById("legalContent")) return;

  btn.textContent = getLang().toUpperCase();

  btn.addEventListener("click", function () {
    var next = getLang() === "en" ? "fr" : "en";
    setLang(next);
    btn.textContent = next.toUpperCase();
    document.documentElement.lang = next;

    var params = new URLSearchParams(window.location.search);
    params.set("lang", next);
    var qs = params.toString();
    history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));

    renderPage();
  });
}

function applyCommonI18n() {
  var footerRights = document.getElementById("footerRights");
  var footerBuilt = document.getElementById("footerBuilt");
  if (footerRights) footerRights.textContent = t("footer_rights").replace("{year}", new Date().getFullYear());
  if (footerBuilt) footerBuilt.textContent = t("footer_built");
  var langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.setAttribute("aria-label", t("toggle_lang"));
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) themeBtn.setAttribute("aria-label", t("toggle_theme"));
}

function priceLabel(app) {
  if (!app.price) return t("contact_us");
  if (app.price === "free") return t("free");
  if (app.price === "license") return t("license");
  return t("paid");
}

function categoryLabel(cat) {
  var map = { Business: "business", Productivity: "productivity", Utility: "utility" };
  return t(map[cat] || cat.toLowerCase());
}

/* ===== LIVE VERSIONS (from remote config Gists) ===== */
var _liveVersions = {};

function fetchLiveVersion(appId, callback) {
  if (typeof REMOTE_CONFIGS === "undefined") return;
  if (_liveVersions[appId]) { callback(_liveVersions[appId]); return; }

  var cfg = REMOTE_CONFIGS.find(function (c) { return c.id === appId; });
  if (!cfg) return;

  fetch(cfg.url + "?t=" + Date.now())
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (data && data.latest_version) {
        _liveVersions[appId] = data.latest_version;
        callback(data.latest_version);
      }
    })
    .catch(function () {});
}

/* ===== USER STATS ===== */
var _userCounts = {};
var _userCountsLoaded = false;

function fetchUserStats(callback) {
  if (typeof GIST_SOURCES === "undefined") return;

  if (_userCountsLoaded) {
    if (callback) callback(_userCounts);
    return;
  }

  var promises = GIST_SOURCES.map(function (src) {
    var url = "https://api.github.com/gists/" + src.gistId;
    return fetch(url)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (gist) {
        if (!gist || !gist.files || !gist.files[src.file]) return { id: src.id, count: 0 };
        try {
          var data = JSON.parse(gist.files[src.file].content);
          return { id: src.id, count: Array.isArray(data) ? data.length : 0 };
        } catch (_) { return { id: src.id, count: 0 }; }
      })
      .catch(function () { return { id: src.id, count: 0 }; });
  });

  Promise.all(promises).then(function (results) {
    results.forEach(function (r) { _userCounts[r.id] = r.count; });
    _userCountsLoaded = true;
    if (callback) callback(_userCounts);
  });
}

/* Numbers shown on the site. fetchUserStats() above gives the real ones when you want to switch. */
var DISPLAY_USER_COUNT = {
  velora: "+100",
  esama: "+100"
};
var DISPLAY_TOTAL_USERS = "+100";
