#!/usr/bin/env node
/**
 * Writes apps/<id>/privacy.html and apps/<id>/terms.html as fully static pages
 * (text in the HTML, no redirect, no JavaScript, no access gate) from
 * LEGAL_FULL in assets/js/legal-full.js.
 *
 * Why: Google's OAuth branding check reads the raw privacy-policy URL without
 * running JavaScript, so the redirect stubs looked empty to it.
 *
 * Usage: node scripts/generate-static-legal.js [appId ...]   (default: esama)
 * Re-run after every change to legal-full.js for those apps.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE_URL = "https://apps.samandari.dev";
const LANG = "en";
const PAGES = {
  privacy: { title: "Privacy Policy", hook: "What the app keeps, where, and what you can delete.", other: "terms" },
  terms: { title: "Terms of Service", hook: "The rules for using the app.", other: "privacy" },
};
const LANGUAGE_NAMES = { en: "English", fr: "Français", sw: "Kiswahili" };

/** Loads APPS and LEGAL_FULL exactly as the browser sees them. */
function loadSiteData() {
  const context = {};
  vm.createContext(context);
  const read = (file) => fs.readFileSync(path.join(ROOT, "assets/js", file), "utf8");
  vm.runInContext(`${read("apps.js")}\n;this.APPS = APPS;`, context);
  vm.runInContext(`${read("legal-full.js")}\n;this.LEGAL_FULL = LEGAL_FULL;`, context);
  vm.runInContext(`${read("shops.js")}\n${read("reading.js")}`, context);
  return { apps: context.APPS, legalFull: context.LEGAL_FULL, shopStrip: context.shopStrip, tocHtml: context.tocHtml };
}

/** Escapes bare ampersands / angle brackets but keeps the curated <a> links. */
function escapeText(text) {
  return text
    .replace(/&(?![a-z#0-9]+;)/gi, "&amp;")
    .replace(/<(?!\/?a[\s>])/g, "&lt;");
}

/** Same block rules as assets/js/legal.js: blank line = paragraph, "•" lines = list. */
function formatContent(text) {
  return text.split("\n\n").map((block) => {
    const lines = block.split("\n").filter((line) => line.trim() !== "");
    const isList = lines.length > 0 && lines.every((line) => line.trim().startsWith("•"));
    if (!isList) return `<p>${escapeText(block).replace(/\n/g, "<br />")}</p>`;
    const items = lines.map((line) => `<li>${escapeText(line.replace(/^\s*•\s*/, ""))}</li>`);
    return `<ul>${items.join("")}</ul>`;
  }).join("\n");
}

function renderSections(doc) {
  return doc.sections.map((section, index) => [
    `<section id="s${index + 1}">`,
    `<h2>${escapeText(section.title[LANG] || section.title.en)}</h2>`,
    formatContent(section.content[LANG] || section.content.en),
    "</section>",
  ].join("\n")).join("\n");
}

function renderLanguageLinks(app, page, doc) {
  const langs = Object.keys(doc.intro).filter((lang) => lang !== LANG);
  if (langs.length === 0) return "";
  const links = langs.map((lang) =>
    `<a href="../../legal.html?id=${app.id}&amp;page=${page}&amp;lang=${lang}">${LANGUAGE_NAMES[lang] || lang}</a>`);
  return `<p>Also available in: ${links.join(" · ")}</p>`;
}

function renderHead(app, page) {
  const title = `${PAGES[page].title} • ${app.name}`;
  return [
    "<head>",
    '  <meta charset="utf-8" />',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    `  <title>${escapeText(title)}</title>`,
    `  <meta name="description" content="${escapeText(title)} — ${escapeText(app.tagline)}" />`,
    `  <link rel="canonical" href="${SITE_URL}/apps/${app.id}/${page}.html" />`,
    '  <link rel="icon" href="../../assets/apps/' + app.id + '/icon.webp" />',
    '  <link href="https://fonts.googleapis.com/css2?family=Bungee&amp;family=Figtree:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet" />',
    '  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />',
    '  <link rel="stylesheet" href="../../assets/css/base.css" />',
    '  <link rel="stylesheet" href="../../assets/css/shops.css" />',
    '  <link rel="stylesheet" href="../../assets/css/reading.css" />',
    "</head>",
  ].join("\n");
}

function renderHeader(app) {
  return `  <header class="header">
    <div class="container header__inner">
      <a href="../../app.html?id=${app.id}" class="header__back">
        <i class="bi bi-arrow-left" aria-hidden="true"></i> <span>Back to ${escapeText(app.name)}</span>
      </a>
      <nav class="header__nav">
        <a href="https://www.samandari.dev/" class="header__site" target="_blank" rel="noopener">samandari.dev</a>
      </nav>
    </div>
  </header>`;
}

function renderMain({ app, page, doc, site }) {
  const otherPage = PAGES[page].other;
  const tocItems = doc.sections.map((section, index) => ({
    id: `s${index + 1}`,
    title: escapeText(section.title[LANG] || section.title.en),
  }));
  return `  <main>
    ${site.shopStrip(escapeText(app.name), PAGES[page].title, PAGES[page].hook)}
    <div class="container reading">
      ${site.tocHtml(tocItems, false)}
      <article class="prose prose--legal">
      <div class="tabs">
        <a href="${page}.html" class="active" aria-current="page">${PAGES[page].title}</a>
        <a href="${otherPage}.html">${PAGES[otherPage].title}</a>
      </div>
      <p class="prose__date">Effective date: ${app.legal.effectiveDate}</p>
      <p>${escapeText(doc.intro[LANG] || doc.intro.en)}</p>
      ${renderLanguageLinks(app, page, doc)}
${renderSections(doc)}
      </article>
    </div>
  </main>`;
}

function renderPage(view) {
  const { app, page } = view;
  const generatedNote = "<!-- Generated by scripts/generate-static-legal.js from assets/js/legal-full.js — do not edit by hand. -->";
  return `<!DOCTYPE html>
${generatedNote}
<html lang="${LANG}" data-theme="light">
${renderHead(app, page)}
<body data-shop="${app.id}">
${renderHeader(app)}
${renderMain(view)}
  <footer class="footer">
    <div class="container footer__inner">
      <p>Made by <a href="https://www.samandari.dev/" target="_blank" rel="noopener">Samandari</a></p>
    </div>
  </footer>
</body>
</html>
`;
}

function main(appIds) {
  const site = loadSiteData();
  for (const appId of appIds) {
    const app = site.apps.find((candidate) => candidate.id === appId);
    if (!app || !site.legalFull[appId]) {
      throw new Error(`No APPS entry or LEGAL_FULL text for app id "${appId}"`);
    }
    for (const page of Object.keys(PAGES)) {
      const out = path.join(ROOT, "apps", appId, `${page}.html`);
      fs.writeFileSync(out, renderPage({ app, page, doc: site.legalFull[appId][page], site }));
      process.stdout.write(`wrote ${path.relative(ROOT, out)}\n`);
    }
  }
}

main(process.argv.length > 2 ? process.argv.slice(2) : ["esama"]);
