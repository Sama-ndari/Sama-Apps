#!/usr/bin/env node
/**
 * Adds ?v=<content hash> to every local CSS and JS link of the HTML pages, so
 * browsers never mix a new page with old cached files. Run it before each push:
 *   node scripts/version-assets.js
 */
"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SKIPPED = new Set(["node_modules", "dist"]);
const LINK = /((?:href|src)=")((?:\.\.\/)*|\/)(assets\/(?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=\w+)?"/g;

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".") || SKIPPED.has(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

function fileHash(asset, page) {
  const file = path.join(ROOT, asset);
  if (!fs.existsSync(file)) throw new Error(path.relative(ROOT, page) + " links to a missing file: " + asset);
  return crypto.createHash("sha1").update(fs.readFileSync(file)).digest("hex").slice(0, 8);
}

let updated = 0;
for (const page of htmlFiles(ROOT)) {
  const before = fs.readFileSync(page, "utf8");
  const after = before.replace(LINK, (match, attr, prefix, asset) => attr + prefix + asset + "?v=" + fileHash(asset, page) + '"');
  if (after === before) continue;
  fs.writeFileSync(page, after);
  updated += 1;
}
process.stdout.write(updated + " page(s) updated\n");
