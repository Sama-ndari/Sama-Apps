/* Home page: one painted shop per app. */

function homeShopHtml(app) {
  var inside = app.door ? shopDoor(app.door) : shopShutter(t("shutter_soon"));
  return (
    '<a class="shop" href="app.html?id=' + app.id + '" data-shop="' + app.id + '">' +
      '<span class="shop__facade">' +
        '<h2 class="shop__name">' + shopSign(app.name) + "</h2>" +
        shopFront(inside) +
      "</span>" +
      '<span class="shop__step">' +
        "<strong>" + tApp(app, "hook") + "</strong>" +
        '<span class="shop__desc">' + tApp(app, "shortDesc") + "</span>" +
        '<span class="shop__offer">' + tApp(app, "offer") + "</span>" +
        '<span class="btn btn--small">' + t("see_app") + "</span>" +
      "</span>" +
    "</a>"
  );
}

function homeFactsHtml() {
  var facts = [
    { icon: "bi-wifi-off", title: t("fact_offline_title"), text: t("fact_offline_text") },
    { icon: "bi-shield-check", title: t("fact_ads_title"), text: t("fact_ads_text") },
    { icon: "bi-people", title: t("fact_users_title").replace("{count}", DISPLAY_TOTAL_USERS), text: t("fact_users_text") }
  ];
  return facts.map(function (fact) {
    return (
      '<div class="fact"><i class="bi ' + fact.icon + '" aria-hidden="true"></i>' +
      "<h2>" + fact.title + "</h2><p>" + fact.text + "</p></div>"
    );
  }).join("");
}

/* Kept outside renderHomePage, so changing language keeps the current search. */
var _activeCategory = "all";

/** Lower case, without accents: "depenses" finds "Dépenses". */
function searchable(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function matchesSearch(app, query) {
  var words = [app.name, categoryLabel(app.category)].concat(["tagline", "hook", "shortDesc", "description"].map(function (field) {
    return tApp(app, field);
  }), tApp(app, "features").map(function (feature) { return feature.title + " " + feature.text; }));
  return searchable(words.join(" ")).indexOf(query) !== -1;
}

function renderStreet() {
  var query = searchable(document.getElementById("searchInput").value.trim());
  var shops = APPS.filter(function (app) {
    var inCategory = _activeCategory === "all" || app.category === _activeCategory;
    return !app.unlisted && inCategory && (!query || matchesSearch(app, query));
  });
  // Empty lots keep the pavement running to the end of the street.
  var lots = shops.length ? "<span class=\"lot\"></span>".repeat((4 - shops.length % 4) % 4) : "";
  document.getElementById("street").innerHTML = shops.map(homeShopHtml).join("") + lots;
  var empty = document.getElementById("emptyState");
  empty.textContent = shops.length ? "" : t("no_apps");
  empty.hidden = shops.length > 0;
}

function renderFilters() {
  var categories = ["all"];
  APPS.forEach(function (app) {
    if (!app.unlisted && categories.indexOf(app.category) === -1) categories.push(app.category);
  });
  var filters = document.getElementById("filters");
  filters.setAttribute("aria-label", t("filter_label"));
  filters.innerHTML = categories.map(function (category) {
    var label = category === "all" ? t("all") : categoryLabel(category);
    return '<button type="button" data-category="' + category + '" aria-pressed="' + (category === _activeCategory) + '">' + label + "</button>";
  }).join("");
}

function initFinder() {
  var search = document.getElementById("searchInput");
  search.placeholder = t("search_placeholder");
  search.setAttribute("aria-label", t("search_placeholder"));
  search.oninput = renderStreet;
  document.getElementById("filters").onclick = function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    _activeCategory = button.dataset.category;
    this.querySelectorAll("button").forEach(function (other) {
      other.setAttribute("aria-pressed", String(other === button));
    });
    renderStreet();
  };
}

/** Once per visit, each shop opens when it is seen. A new search or language finds them open. */
function openStreetOnce() {
  try {
    if (sessionStorage.getItem("sama-street-open")) return;
    sessionStorage.setItem("sama-street-open", "1");
  } catch (_error) {
    return; // Storage blocked: show the street open rather than replay it on every page.
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      entry.target.parentNode.classList.replace("is-closed", "is-opening");
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".shop__facade").forEach(function (facade) {
    facade.parentNode.classList.add("is-closed");
    observer.observe(facade);
  });
}

/** Fills index.html in the current language. */
function renderHomePage() {
  applyCommonI18n();
  document.getElementById("homeTitle").textContent = t("home_title");
  document.getElementById("homeSubtitle").textContent = t("home_subtitle");
  document.getElementById("facts").innerHTML = homeFactsHtml();
  renderFilters();
  initFinder();
  renderStreet();
  openStreetOnce();
}
