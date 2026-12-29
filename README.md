# Sama Apps

A simple static marketplace to discover and download Android apps built by independent developers.

**Live:** [https://apps.samandari.dev/](https://apps.samandari.dev/)

## Apps

| App | Category | Status |
|-----|----------|--------|
| **FabWash** • Carwash Management System | Business | Available |
| **E-Sama** • Boutique & POS Management | Business | Available |
| **Velora** • Productivity & Wellness | Productivity | Available |
| **NotifSpy** • Notification Tracker | Utility | In Development |

## Features

- Home page drawn as a street of shops, one painted front per app
- Search (accents ignored) and filter by category
- App pages with screenshots, videos, licenses and download links
- User guides and legal pages with a table of contents
- Day / night mode, the signs light up when night falls
- Shops open once per visit; all motion is off when the visitor asked for less
- English / French (E-Sama guide and legal pages also in Kiswahili)
- Fully responsive (mobile, tablet, desktop)

## Tech

Pure HTML, CSS, and vanilla JavaScript. No frameworks, no build step.

## Design

| File | Holds |
|------|-------|
| `assets/css/base.css` | Day and night colours, header, buttons, footer |
| `assets/css/shops.css` | Paint of each shop, sign, awning, phone door, shutter |
| `assets/css/home.css`, `detail.css`, `reading.css` | Home, app page, guide and legal pages |
| `assets/css/motion.css` | Shops opening, closed shutter, signs lighting up at night |
| `assets/js/shops.js` | HTML of the shop parts, shared by every page |
| `assets/js/apps.js` | Everything about each app: texts, screenshots, links |

To add an app: add its entry in `apps.js` (`hook`, `offer`, `door`, `doors`…), then its
colours in `shops.css` under `[data-shop="<id>"]`. An app without `door` shows a closed
shutter. Fonts: Bungee for signs, Figtree for everything else.

## Static legal pages

`apps/esama/privacy.html` and `apps/esama/terms.html` are generated, fully static
pages (Google's OAuth review reads them without running JavaScript). After editing
E-Sama's text in `assets/js/legal-full.js`, regenerate them:

```bash
node scripts/generate-static-legal.js esama
```

## Before each push

```bash
node scripts/version-assets.js
```

It adds a version number to the CSS and JS links. Without it, a visitor who came
recently can get the new page with the old files, and the page looks empty.

## Author

Built by [Samandari](https://www.samandari.dev/)
