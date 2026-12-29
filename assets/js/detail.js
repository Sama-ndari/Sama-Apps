/* App page: the shop front, then what is inside. */

var _lightboxKeyHandler = null;
/* The front opens when the page arrives, not again when the language changes. */
var _isFrontOpen = false;

function findApp(appId) {
  return APPS.find(function (app) { return app.id === appId; }) || null;
}

/** Uses the app icon as the browser tab icon. */
function applyAppFavicon(app) {
  var stale = document.querySelectorAll(
    'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]'
  );
  for (var f = 0; f < stale.length; f++) {
    stale[f].parentNode.removeChild(stale[f]);
  }
  var fav = document.createElement("link");
  fav.rel = "icon";
  fav.type = "image/webp";
  fav.sizes = "any";
  fav.href = app.icon + (app.icon.indexOf("?") >= 0 ? "&" : "?") + "v=app";
  document.head.appendChild(fav);
  var apple = document.createElement("link");
  apple.rel = "apple-touch-icon";
  apple.href = app.icon;
  document.head.appendChild(apple);
}

function downloadButtonHtml(app) {
  if (app.status === "dev") {
    return '<span class="btn btn--off"><i class="bi bi-lock" aria-hidden="true"></i> ' + t("not_available") + "</span>";
  }
  // Unlisted apps are not downloadable (e.g. unpublished from Play Store).
  if (!app.downloadUrl || app.unlisted) return "";
  var kinds = {
    playstore: { icon: "bi-google-play", label: t("get_on_play"), blank: true },
    contact: { icon: "bi-envelope", label: t("contact_us"), blank: false }
  };
  var kind = kinds[app.downloadSource] || { icon: "bi-download", label: t("download_apk"), blank: true };
  var target = kind.blank ? ' target="_blank" rel="noopener noreferrer"' : "";
  return '<a class="btn btn--shop" href="' + app.downloadUrl + '"' + target + '><i class="bi ' + kind.icon + '" aria-hidden="true"></i> ' + kind.label + "</a>";
}

function renderShopHero(app) {
  var shareUrl = window.location.origin + window.location.pathname.replace("app.html", "") + "apps/" + app.id + "/";
  var inside = app.doors && app.doors.length
    ? app.doors.map(function (src) { return shopDoor(src); }).join("")
    : shopShutter(t("shutter_dev"));
  var hero = document.getElementById("appHero");
  hero.classList.toggle("is-opening", !_isFrontOpen);
  _isFrontOpen = true;
  hero.innerHTML =
    '<div class="container shop-hero__inner">' +
      '<div class="shop-hero__text">' +
        "<h1>" + shopSign(app.name, "large") + '<span class="shop-hero__hook">' + tApp(app, "hook") + "</span></h1>" +
        "<p>" + tApp(app, "shortDesc") + " " + tApp(app, "offer") + ".</p>" +
        '<div class="shop-hero__actions">' + downloadButtonHtml(app) +
          '<button class="btn btn--line" id="copyLinkBtn" type="button" data-url="' + shareUrl + '"><i class="bi bi-link-45deg" aria-hidden="true"></i> <span>' + t("copy_link") + "</span></button>" +
        "</div>" +
        heroSocialIcons(app.legal) +
      "</div>" +
      shopFront(inside) +
    "</div>";
}

function initCopyLink() {
  var copyBtn = document.getElementById("copyLinkBtn");
  if (!copyBtn) return;
  var label = copyBtn.querySelector("span");
  copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText(copyBtn.dataset.url).then(function () {
      label.textContent = t("copied");
      setTimeout(function () { label.textContent = t("copy_link"); }, 2000);
    }).catch(function () {
      // Clipboard refused (old browser or permission): let the user copy by hand.
      window.prompt(t("copy_link"), copyBtn.dataset.url);
    });
  });
}

/** Shows a section with this content, or hides it when there is none. */
function fillSection(id, html) {
  var section = document.getElementById(id);
  section.hidden = !html;
  section.innerHTML = html;
}

function renderGallery(app) {
  var shots = (app.screenshots || []).map(function (src, idx) {
    return '<button type="button" class="shot" data-index="' + idx + '"><img src="' + src + '" alt="' + app.name + " " + (idx + 1) + '" width="1080" height="2400" loading="lazy" /></button>';
  }).join("");
  fillSection("gallery", shots && '<div class="container"><h2>' + t("screenshots") + '</h2></div><div class="gallery__track" tabindex="0">' + shots + "</div>");
}

function renderAbout(app) {
  document.getElementById("about").innerHTML =
    "<h2>" + t("about") + "</h2>" +
    '<p class="about__text">' + tApp(app, "description") + "</p>" +
    '<ul class="features">' + tApp(app, "features").map(function (feature) {
      return "<li><strong>" + feature.title + "</strong><span>" + feature.text + "</span></li>";
    }).join("") + "</ul>";
}

function infoRowHtml(label, value, id) {
  return "<div><dt>" + label + "</dt><dd" + (id ? ' id="' + id + '"' : "") + ">" + value + "</dd></div>";
}

function appLinksHtml(app) {
  if (!app.legal) return "";
  var lang = getLang();
  var links = [
    { href: "legal.html?id=" + app.id + "&page=privacy&lang=" + lang, icon: "bi-shield-check", label: t("privacy_policy") },
    { href: "legal.html?id=" + app.id + "&page=terms&lang=" + lang, icon: "bi-file-earmark-text", label: t("terms_of_service") }
  ];
  if (app.hasGuide) links.unshift({ href: "apps/" + app.id + "/guide.html?lang=" + lang, icon: "bi-book", label: t("user_guide") });
  return '<nav class="info__links">' + links.map(function (link) {
    return '<a href="' + link.href + '"><i class="bi ' + link.icon + '" aria-hidden="true"></i><span>' + link.label + '</span><i class="bi bi-chevron-right" aria-hidden="true"></i></a>';
  }).join("") + "</nav>";
}

function renderInfo(app) {
  var trial = tApp(app, "trialBadge");
  var users = DISPLAY_USER_COUNT[app.id];
  document.getElementById("info").innerHTML =
    "<h2>" + t("information") + "</h2><dl>" +
      infoRowHtml(t("price"), priceLabel(app)) +
      (trial ? infoRowHtml(t("free_trial"), trial) : "") +
      infoRowHtml(t("languages"), app.languages.join(", ")) +
      infoRowHtml(t("version"), _liveVersions[app.id] || app.version, "infoVersion") +
      infoRowHtml(t("category"), categoryLabel(app.category)) +
      (users ? infoRowHtml(t("active_users"), users) : "") +
      infoRowHtml(t("developer"), app.developer) +
    "</dl>" + appLinksHtml(app);

  fetchLiveVersion(app.id, function (version) {
    var el = document.getElementById("infoVersion");
    if (el) el.textContent = version;
  });
}

function renderLicenses(app) {
  var tiers = (app.tiers || []).map(function (tier) {
    return "<li><strong>" + tier.name + "</strong><span>" + tApp(tier, "desc") + "</span></li>";
  }).join("");
  fillSection("licenses", tiers && '<div class="container"><h2>' + t("licenses") + "</h2><ul>" + tiers + "</ul></div>");
}

function videoHtml(video) {
  var title = tApp(video, "title") || t("video_demo");
  var player = video.url.indexOf("player.vimeo.com") !== -1
    ? '<iframe src="' + video.url + '?title=0&byline=0&portrait=0&playsinline=1" allow="autoplay; fullscreen; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="lazy" title="' + title + '"></iframe>'
    : '<video controls playsinline preload="metadata"' + (video.poster ? ' poster="' + video.poster + '"' : "") + ' title="' + title + '"><source src="' + video.url + '" type="video/mp4"></video>';
  return '<figure class="video' + (video.portrait ? " video--portrait" : "") + '"><div class="video__frame">' + player + "</div><figcaption>" + title + "</figcaption></figure>";
}

function renderVideos(app) {
  var videos = (app.videos || []).map(videoHtml).join("");
  fillSection("videos", videos && '<div class="container"><h2>' + t("video_demo") + '</h2><div class="videos__grid">' + videos + "</div></div>");
}

function renderNeighbours(app) {
  var others = APPS.filter(function (other) { return other.id !== app.id && !other.unlisted; });
  fillSection("neighbours", '<div class="container"><h2>' + t("neighbours") + '</h2><div class="neighbours__grid">' + others.map(function (other) {
    return '<a href="app.html?id=' + other.id + '" data-shop="' + other.id + '">' + shopSign(other.name, "small") + "<span>" + tApp(other, "hook") + "</span></a>";
  }).join("") + "</div></div>");
}

/** Fills app.html for the app named in the address, in the current language. */
function renderDetailPage() {
  applyCommonI18n();
  document.getElementById("backLabel").textContent = t("back");
  var app = findApp(new URLSearchParams(window.location.search).get("id"));
  if (!app) {
    document.body.dataset.shop = "none";
    document.getElementById("appDetail").innerHTML = closedShop({
      sign: "404", title: t("app_not_found"), text: t("app_not_found_desc"),
      href: "index.html", action: t("back_to_store"), note: t("shutter_closed")
    });
    return;
  }
  document.title = app.name + " • Sama Apps";
  document.body.dataset.shop = app.id;
  applyAppFavicon(app);
  renderShopHero(app);
  initCopyLink();
  renderGallery(app);
  renderAbout(app);
  renderInfo(app);
  renderLicenses(app);
  renderVideos(app);
  renderNeighbours(app);
  initLightbox(app);
}

var SOCIAL_MARKS = {
  email: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4caf50" d="M45 16.2l-5 2.75-5 4.75L35 40h7c1.7 0 3-1.3 3-3V16.2z"/><path fill="#1e88e5" d="M3 16.2l3.6 1.7L13 23.7V40H6c-1.7 0-3-1.3-3-3V16.2z"/><path fill="#e53935" d="M35 11.2 24 19.5 13 11.2 12 17l1 6.7L24 32l11-8.3 1-6.7z"/><path fill="#c62828" d="M3 12.3V16.2l10 7.5V11.2L9.9 8.9C9.1 8.3 8.2 8 7.3 8 4.9 8 3 9.9 3 12.3z"/><path fill="#fbc02d" d="M45 12.3V16.2l-10 7.5V11.2l3.1-2.3c.8-.6 1.7-.9 2.6-.9 2.4 0 4.3 1.9 4.3 4.3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="igMark" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#igMark)"/><rect x="4.2" y="4.2" width="15.6" height="15.6" rx="4.2" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="17.1" cy="6.9" r="1" fill="#fff"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.4 19.2v-5.5h1.9l.3-2.2h-2.2V10.2c0-.6.2-1 1.1-1h1.2V7.1c-.2 0-.9-.1-1.6-.1-1.6 0-2.7 1-2.7 2.8v1.7H9.4v2.2h2v5.5h2z"/></svg>'
};

function heroSocialIcons(legal) {
  if (!legal || (!legal.instagram && !legal.facebook)) return "";
  var html = '<div class="hero-social">';
  if (legal.email) html += socialMarkLink("mailto:" + legal.email, "Email", SOCIAL_MARKS.email, false);
  if (legal.instagram) html += socialMarkLink(legal.instagram, "Instagram", SOCIAL_MARKS.instagram, true);
  if (legal.facebook) html += socialMarkLink(legal.facebook, "Facebook", SOCIAL_MARKS.facebook, true);
  return html + "</div>";
}

function socialMarkLink(href, label, mark, external) {
  var extra = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  return '<a class="hero-social__btn" href="' + href + '"' + extra + ' aria-label="' + label + '" title="' + label + '">' + mark + "</a>";
}

function initLightbox(app) {
  if (!app.screenshots || app.screenshots.length === 0) return;

  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var currentIdx = 0;

  function openLb(i) {
    currentIdx = i;
    lbImg.src = app.screenshots[currentIdx];
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function navLb(dir) {
    currentIdx = (currentIdx + dir + app.screenshots.length) % app.screenshots.length;
    lbImg.src = app.screenshots[currentIdx];
  }

  document.querySelectorAll(".shot").forEach(function (el) {
    el.addEventListener("click", function () {
      openLb(parseInt(el.dataset.index, 10));
    });
  });

  wireLightboxButton("lightboxClose", t("close"), closeLb);
  wireLightboxButton("lightboxPrev", t("prev_shot"), function () { navLb(-1); });
  wireLightboxButton("lightboxNext", t("next_shot"), function () { navLb(1); });

  lightbox.onclick = function (e) {
    if (e.target === lightbox) closeLb();
  };

  if (_lightboxKeyHandler) document.removeEventListener("keydown", _lightboxKeyHandler);
  _lightboxKeyHandler = function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") navLb(-1);
    if (e.key === "ArrowRight") navLb(1);
  };
  document.addEventListener("keydown", _lightboxKeyHandler);
}

/** Labels a lightbox button; onclick, so a language change does not stack handlers. */
function wireLightboxButton(id, label, handler) {
  var button = document.getElementById(id);
  button.setAttribute("aria-label", label);
  button.onclick = handler;
}
