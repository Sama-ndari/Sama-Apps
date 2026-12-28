/* Privacy and terms pages. Text comes from LEGAL_FULL, or from the short form in APPS. */

function legalPick(texts, lang) {
  if (!texts) return "";
  return texts[lang] || texts.en || "";
}

/** Blank line = paragraph, "•" lines = list. Same rules as scripts/generate-static-legal.js. */
function legalFormatContent(text) {
  return text.split("\n\n").map(function (block) {
    var lines = block.split("\n").filter(function (line) { return line.trim() !== ""; });
    var isList = lines.length > 0 && lines.every(function (line) { return line.trim().indexOf("•") === 0; });
    if (!isList) return "<p>" + block.replace(/\n/g, "<br />") + "</p>";
    return legalListHtml(lines.map(function (line) { return line.replace(/^\s*•\s*/, ""); }));
  }).join("");
}

function legalListHtml(items) {
  return "<ul>" + items.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>";
}

function legalParagraph(key) {
  return "<p>" + t(key) + "</p>";
}

function legalContactHtml(legal) {
  var links = ['<a href="mailto:' + legal.email + '">' + legal.email + "</a>"];
  if (legal.instagram) links.push('<a href="' + legal.instagram + '" target="_blank" rel="noopener noreferrer">Instagram</a>');
  if (legal.facebook) links.push('<a href="' + legal.facebook + '" target="_blank" rel="noopener noreferrer">Facebook</a>');
  return legalListHtml(links);
}

function legalContactSection(legal) {
  return { title: t("legal_contact_title"), html: legalParagraph("legal_contact_desc") + legalContactHtml(legal) };
}

function legalExtraSections(extras, lang) {
  return (extras || []).map(function (extra) {
    return { title: extra["title_" + lang] || extra.title, html: "<p>" + (extra["desc_" + lang] || extra.desc) + "</p>" };
  });
}

/** Full text written for this app. */
function fullLegalSections(doc, legal, lang) {
  var sections = doc.sections.map(function (section) {
    return { title: legalPick(section.title, lang), html: legalFormatContent(legalPick(section.content, lang)) };
  });
  if (legal.instagram || legal.facebook) sections.push({ title: t("legal_contact_title"), html: legalContactHtml(legal) });
  return sections;
}

function thirdPartyHtml(services, lang) {
  return legalListHtml(services.map(function (service) {
    return "<b>" + service.name + "</b> : " + (service["purpose_" + lang] || service.purpose);
  }));
}

/** Short privacy text built from the facts listed in APPS. */
function shortPrivacySections(legal, lang) {
  var cloud = legal["dataCloud_" + lang] || legal.dataCloud || [];
  var sections = [{
    title: t("legal_data_local_title"),
    html: legalParagraph("legal_data_local_desc") + legalListHtml(legal["dataLocal_" + lang] || legal.dataLocal)
  }];
  if (cloud.length) sections.push({ title: t("legal_data_cloud_title"), html: legalParagraph("legal_data_cloud_desc") + legalListHtml(cloud) });
  if (legal.thirdParty && legal.thirdParty.length) {
    sections.push({ title: t("legal_third_party_title"), html: legalParagraph("legal_third_party_desc") + thirdPartyHtml(legal.thirdParty, lang) });
  }
  sections = sections.concat(legalExtraSections(legal.privacyExtra, lang));
  var promises = (legal.noAnalytics ? legalParagraph("legal_no_analytics") : "") + (legal.noAds ? legalParagraph("legal_no_ads") : "");
  return sections.concat([
    { title: t("legal_security_title"), html: legalParagraph("legal_security_desc") + promises },
    { title: t("legal_children_title"), html: legalParagraph("legal_children_desc") },
    { title: t("legal_changes_title"), html: legalParagraph("legal_changes_desc") },
    legalContactSection(legal)
  ]);
}

/** Short terms built from the shared texts. */
function shortTermsSections(legal, lang) {
  var names = ["license", "use", "data", "disclaimer", "termination", "changes", "law"];
  return names.map(function (name) {
    var text = t("legal_terms_" + name + "_desc").replace("{dev}", legal.developer).replace("{country}", legal.country);
    return { title: t("legal_terms_" + name + "_title"), html: "<p>" + text + "</p>" };
  }).concat(legalExtraSections(legal.termsExtra, lang), [legalContactSection(legal)]);
}

function legalDocument(app, page, lang) {
  var full = typeof LEGAL_FULL !== "undefined" && LEGAL_FULL[app.id] && LEGAL_FULL[app.id][page];
  if (full) return { intro: legalPick(full.intro, lang), sections: fullLegalSections(full, app.legal, lang) };
  var introKey = page === "privacy" ? "legal_intro_privacy" : "legal_terms_intro";
  return {
    intro: t(introKey).replace("{app}", app.name).replace("{dev}", app.legal.developer),
    sections: page === "privacy" ? shortPrivacySections(app.legal, lang) : shortTermsSections(app.legal, lang)
  };
}

function legalTabsHtml(app, page) {
  var tabs = [{ page: "privacy", label: t("privacy_policy") }, { page: "terms", label: t("terms_of_service") }];
  return '<div class="tabs">' + tabs.map(function (tab) {
    var current = tab.page === page ? ' class="active" aria-current="page"' : "";
    return '<a href="legal.html?id=' + app.id + "&page=" + tab.page + "&lang=" + getLang() + '"' + current + ">" + tab.label + "</a>";
  }).join("") + "</div>";
}

function legalBodyHtml(app, page) {
  var doc = legalDocument(app, page, getLang());
  var items = doc.sections.map(function (section, index) { return { id: "s" + (index + 1), title: section.title }; });
  return '<div class="container reading">' + tocHtml(items, true) +
    '<article class="prose prose--legal">' + legalTabsHtml(app, page) +
      '<p class="prose__date">' + t("legal_effective").replace("{date}", app.legal.effectiveDate) + "</p>" +
      "<p>" + doc.intro + "</p>" +
      doc.sections.map(function (section, index) {
        return '<section id="' + items[index].id + '"><h2>' + section.title + "</h2>" + section.html + "</section>";
      }).join("") +
    "</article></div>";
}

function legalLanguages() {
  var appId = new URLSearchParams(window.location.search).get("id");
  return appId === "esama" ? ["en", "fr", "sw"] : ["en", "fr"];
}

function initLegalLangToggle() {
  var button = document.getElementById("langToggle");
  button.textContent = getLang().toUpperCase();
  button.addEventListener("click", function () {
    var langs = legalLanguages();
    var next = langs[(langs.indexOf(getLang()) + 1) % langs.length];
    setLang(next);
    var params = new URLSearchParams(window.location.search);
    params.set("lang", next);
    window.location.search = params.toString();
  });
}

function renderLegalNotFound() {
  document.body.dataset.shop = "none";
  document.getElementById("backLabel").textContent = t("back");
  document.getElementById("legalContent").innerHTML = closedShop({
    sign: "404", title: t("app_not_found"), text: t("app_not_found_desc"),
    href: "index.html", action: t("back_to_store"), note: t("shutter_closed")
  });
}

/** Fills legal.html for the app and page named in the address. */
function renderLegalPage() {
  if (legalLanguages().indexOf(getLang()) < 0) setLang("en");
  document.documentElement.lang = getLang();
  initLegalLangToggle();
  applyCommonI18n();

  var params = new URLSearchParams(window.location.search);
  var page = params.get("page") === "terms" ? "terms" : "privacy";
  var app = APPS.find(function (candidate) { return candidate.id === params.get("id"); });
  if (!app || !app.legal) {
    renderLegalNotFound();
    return;
  }
  var title = t(page === "privacy" ? "privacy_policy" : "terms_of_service");
  document.title = title + " • " + app.name + " | Sama Apps";
  document.body.dataset.shop = app.id;
  document.getElementById("backLink").href = "app.html?id=" + app.id;
  document.getElementById("backLabel").textContent = t("back_to").replace("{app}", app.name);
  document.getElementById("shopStrip").innerHTML = shopStrip(app.name, title, t(page + "_hook"));
  document.getElementById("legalContent").innerHTML = legalBodyHtml(app, page);
  initToc();
}

document.addEventListener("DOMContentLoaded", renderLegalPage);
