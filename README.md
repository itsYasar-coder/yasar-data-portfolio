# Yasar Memon — Data Analytics Portfolio

A fast, single-page portfolio built for **Data Analyst / BI Analyst internships and entry-level roles**.
No frameworks, no build step, no dependencies — just HTML, CSS and vanilla JavaScript.

**Live sections:** Hero · About · Skills · Projects (filterable + case studies) · Process · Journey · Contact · Resume

---

## Features

- **Dark / light theme** — follows the system preference on first visit, remembers your choice, updates the browser theme colour.
- **Case-study modals** — every project opens an in-page, keyboard-accessible `<dialog>` with problem / approach / result, instead of a dead link.
- **Filterable projects** — All / BI dashboards / SQL / Python / Data apps.
- **Animated analytics** — KPI dashboard, count-up stats, skill bars, scroll reveals, progress bar, subtle 3D tilt on the hero card.
- **Print-ready resume** — `resume.html` is an A4 one-page resume with a “Print / Save as PDF” button.
- **Working contact flow** — copy-email button and a form that composes a `mailto:` message (no fake backend, no “message sent” lie).
- **Accessible by default** — skip link, semantic landmarks, visible focus states, `aria-pressed` filters, native dialog focus handling, and full `prefers-reduced-motion` support.
- **SEO ready** — descriptive title, meta description, Open Graph tags and `Person` JSON-LD.
- **Mobile menu** — animated hamburger with escape / outside-click / link-click closing.

---

## Run locally

```bash
cd yasar-data-portfolio
python3 -m http.server 8000
```

Open <http://localhost:8000>.

> Opening `index.html` directly from the file system also works, but a local server is closer to production and makes the resume print flow behave normally.

---

## File structure

```text
yasar-data-portfolio/
├── index.html                 # All page content lives here
├── resume.html                # A4 resume / print-to-PDF page
├── assets/
│   ├── css/
│   │   ├── style.css          # Site styles + theme tokens
│   │   └── resume.css         # Resume screen + print styles
│   ├── js/
│   │   └── main.js            # Theme, nav, filters, modal, counters, form
│   ├── img/
│   │   └── shopsmart-dashboard.png
│   └── favicon.svg
└── README.md
```

---

## What to edit

### 1. Identity & contact

Search and replace these values across `index.html` and `resume.html`:

| Value | Current |
|---|---|
| Email | `memanyasar1@gmail.com` |
| GitHub | `https://github.com/itsYasar-coder` |
| LinkedIn | `https://www.linkedin.com/in/yasar-memon-10829137a/` |
| Location | Palanpur, Gujarat, India |

The email also appears in `assets/js/main.js` (the form builds a `mailto:` link) and in the JSON-LD block in `index.html`.

### 2. Skill levels

The percentages are **honest self-assessments**, not certificates. Change the labels in the About/Skills section and both the number and `style="--lvl:85%"` in each row. Keep them defensible — an interviewer may ask.

### 3. Projects

- Cards: the `#projectsGrid` section in `index.html`.
- Case studies: the `<template id="tpl-...">` blocks at the bottom of `index.html`.
- Filtering uses the `data-tags` attribute on each card (`bi`, `sql`, `python`, `web`).
- The ShopSmart screenshot lives at `assets/img/shopsmart-dashboard.png`.

If you add or remove a project, update the “Five end-to-end projects” line in the Projects intro and the resume entry.

### 4. Resume

`resume.html` is built from the same facts as the site. To produce a PDF:

1. Open `resume.html`.
2. Click **Print / Save as PDF**.
3. Choose A4, margins “Default”, and enable background graphics.

If you prefer to use a designed PDF, drop it in `assets/` and point the hero and nav resume buttons at it.

### 5. Colours & type

All theme values are CSS custom properties at the top of `assets/css/style.css`:

```css
--accent: #2fe3a4;   /* mint  */
--accent-2: #4cc9f0; /* cyan  */
--accent-3: #a78bfa; /* violet */
```

The fonts are Sora (display), Inter (body) and JetBrains Mono (labels) via Google Fonts. Replace the `<link>` in `index.html` if you want different type.

### 6. Before you deploy

- Replace the relative `og:image` with an **absolute URL** once you have a domain.
- Add a canonical link and a `sitemap.xml` if you own a domain.
- Re-check every metric in the project cards against the actual project.
- Update `Updated December 2026` on the resume when you change it.

---

## Deploy

### GitHub Pages

```bash
git init
git add .
git commit -m "Data analytics portfolio"
git branch -M main
git remote add origin https://github.com/itsYasar-coder/<repo>.git
git push -u origin main
```

Then **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.

All paths are relative, so it also works from a project subpath like `username.github.io/repo/`.

### Netlify

Drag the folder onto <https://app.netlify.com/drop>. No build command, no publish directory changes needed.

### Vercel

```bash
npx vercel
```

Choose “Other” as the framework preset and `.` as the root.

---

## Honest notes (read before sharing)

- **No fake experience.** There is no employment history, no testimonials and no certificates section, because none were provided. The timeline describes learning and projects only.
- **Metrics are sourced from the projects**, but verify them yourself before an interview:
  - ShopSmart — 9 routes (8 workspace pages + 404), MySQL read-only API.
  - Sales pipeline — ~8,000 rows, 400+ duplicates, 2 days → 2 hours.
  - Clinic toolkit — 1,064 NPI records, 0–100 scoring.
- **Trading Desk is a research tool, not investment advice.** The wording on the site says this explicitly; keep it that way.
- **The resume is generated content.** Read it once end-to-end and adjust wording to your own voice.
- **No photo** is used. If you add one, also add a real `alt` description — do not use a silhouette placeholder.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). The project modal uses `<dialog>` and `showModal()`; on browsers without it the button will not open a modal. Everything else degrades gracefully: without JavaScript, all content is visible and anchor navigation still works.

---

© 2026 Yasar Memon. Content is personal; the code is free to reuse and adapt.
