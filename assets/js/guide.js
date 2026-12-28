/* User guides: each page gives its chapters, this draws them. */

function guideLanguage(chaptersByLang) {
  var forced = new URLSearchParams(window.location.search).get("lang");
  if (forced && chaptersByLang[forced]) setLang(forced);
  var lang = getLang();
  if (!chaptersByLang[lang]) {
    lang = "en";
    setLang(lang);
  }
  return lang;
}

function guideTabsHtml(opts, lang, guide) {
  var labels = opts.langLabels || { en: "English", fr: "Français" };
  return '<div class="tabs">' + opts.langs.map(function (code) {
    var current = code === lang ? ' class="active" aria-current="page"' : "";
    return '<a href="?lang=' + code + '"' + current + ">" + (labels[code] || code.toUpperCase()) + "</a>";
  }).join("") +
  '<button type="button" id="printBtn"><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i> ' + guide.download_pdf + "</button></div>";
}

function guideChapterHtml(chapter) {
  return '<section id="' + chapter.id + '"><h2>' + chapter.title + "</h2>" +
    chapter.sections.map(function (section) {
      return '<div class="guide-section"><h3>' + section.title + "</h3>" + section.html + "</div>";
    }).join("") + "</section>";
}

/**
 * Render a guide page.
 * @param {object} opts - { G, name, langs, langLabels }
 *   G: { en: { subtitle, download_pdf, chapters }, fr: {...}, ... }
 *   name: app name for the sign
 *   langs: language codes, e.g. ["en","fr"]
 *   langLabels: optional map { en:"English", fr:"Français", sw:"Kiswahili" }
 */
function guideRender(opts) {
  var lang = guideLanguage(opts.G);
  var guide = opts.G[lang];
  document.documentElement.lang = lang;
  applyCommonI18n();
  document.getElementById("backLabel").textContent = t("back_to").replace("{app}", opts.name);
  document.getElementById("shopStrip").innerHTML = shopStrip(opts.name, t("user_guide"), guide.subtitle);
  document.getElementById("guideToc").innerHTML = tocHtml(guide.chapters, true);
  document.getElementById("guideContent").innerHTML = guideTabsHtml(opts, lang, guide) + guide.chapters.map(guideChapterHtml).join("");
  document.getElementById("printBtn").addEventListener("click", function () { window.print(); });
}

function guideInit(opts) {
  document.addEventListener("DOMContentLoaded", function () {
    guideRender(opts);
    initToc();
  });
}
