# Session Handoff — Remarkable Slide System

**Date:** 2026-03-22
**Source file:** `/Users/KeirHumphries/Downloads/just-transformation-programme.pptx` (11.6MB, 48 slides)
**Template:** Remarkable XCP (agency pitch deck template)

---

## What was built

Two things were built in this session:

### 1. Design System Extraction

A complete design system was extracted from a 48-slide PowerPoint deck into reusable reference documents. This involved programmatic analysis of every slide's shapes, text, fonts, colours, positions, and images using `python-pptx`.

### 2. Componentised HTML Slide Renderer (PoC)

A working rendering engine that takes content defined as structured data and outputs correctly-styled HTML slides. Five real slides from the deck are rendered as a proof of concept.

---

## File Inventory

### Reference Documents

| File | Lines | Purpose |
|------|-------|---------|
| `design-system.md` | 917 | Full reference spec — colours, typography, spacing, grids, 8 layout templates, 10 components, asset inventory. Includes both inch measurements (from PPTX) and CSS percentages. |
| `design-system.css` | 868 | Ready-to-use CSS — all design tokens as custom properties, layout classes, component styles, utility classes. Consumed by the renderer as-is. |
| `README.md` | 230 | How to use the CSS — copy-paste HTML examples for every layout type and component. |

### Renderer

| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | 30 | Entry point. Loads CSS, engine, layouts, data. Contains `<div id="deck">`. |
| `engine.js` | 125 | Core: layout registry, scaffold helpers (breadcrumb, footer, separator, etc.), error-resilient bootstrap loop. |
| `slides-data.js` | ~200 | Content definitions for 5 PoC slides as `const SLIDES_DATA = [...]`. |
| `layouts/cover.js` | 65 | Cover slide renderer — background, geometric shapes, title, logos. |
| `layouts/dark-overlay-accent.js` | 108 | Dark gradient with accent-bar items. |
| `layouts/card-grid.js` | 52 | 3x2 card grid on white background. |
| `layouts/two-column.js` | 26 | Two-column with gradient watermark. |
| `layouts/thank-you.js` | 71 | Thank-you slide with photo background and office locations. |

### Assets (in `assets/`)

| File | Type | Purpose |
|------|------|---------|
| `bg-overlay-dark.png` | 1318x741 | Dark gradient for overlay slides |
| `bg-gradient-white.png` | 1920x1080 | Subtle watermark for "with BG" layouts |
| `bg-gradient-teal-pink.png` | 1920x1080 | Coloured background variant |
| `bg-cover-dark.jpeg` | 1453x2175 | Cover slide background |
| `bg-photo-warm.jpeg` | 2001x1126 | Thank-you slide background |
| `logo-remarkable-white.svg` | vector | Remarkable agency logo (white) |
| `client-logo.png` | 271x116 | Client logo for cover |
| `client-logo-2.jpeg` | 146x142 | Secondary client logo |
| `headshot-1.jpeg`, `headshot-2.jpeg` | portraits | Team/bio photos |
| `social-icon-1.png`, `social-icon-2.png` | 94x94 | Social media icons |
| + 6 more gradient/overlay variants | various | Background variants |
| `content-screenshots/` (12 files) | PNG | Content-specific slide images, not reusable |

---

## Architecture

```
slides-data.js  ──→  engine.js  ──→  DOM
                       ↑
              layouts/*.js (self-register)
                       ↑
              design-system.css (consumed as-is)
```

- **Content** is a JS array of slide objects. Each has `id`, `layout` (string), and `content` (layout-specific data).
- **Engine** holds the layout registry, scaffold helpers, and bootstrap loop. Layouts self-register via `SlideEngine.registerLayout(name, fn)`.
- **Adding a new layout** = create one file in `layouts/`, add one `<script>` tag to `index.html`. No other files change.
- **No build step, no framework, no npm.** Opens directly from `file://` or a simple HTTP server.

### Content Schema

Each layout type defines its own `content` shape:

- **cover**: `title`, `subtitle`, `backgroundImage`, `preparedFor`, `brandLogo`
- **dark-overlay-accent**: `headline`, `subStatement`, `accentItems[]`, `backgroundImage`
- **card-grid**: `cards[{ col, row, headerColor, headerText, body[] }]`
- **two-column**: `leftColumn` (HTML string), `rightColumn` (HTML string)
- **thank-you**: `title`, `backgroundImage`, `brandLogo`, `locations[]`

Common keys rendered by engine helpers: `breadcrumb`, `slideNumber`, `confidential`.

---

## Decisions Made

### Design System Extraction (Phase 1)

1. **Single markdown file** for the spec — optimised for pasting into LLM context.
2. **CSS-ready spec** with exact pixel/inch/percentage measurements.
3. **Images deduplicated** — 28 files, all unique. Renamed to semantic names.
4. **Circles use absolute px** (not percentages) — avoids 16:9 aspect ratio dependency.
5. **Gradient CSS fallbacks** for all background images.
6. **Spec review loop** caught and fixed: 2 percentage calculation errors, 1 position comment error, 5 ambiguities clarified, 4 missing components added.

### CSS Implementation (Phase 2)

7. **Added `design-system.css`** as a standalone CSS file alongside the markdown spec.
8. **Added `README.md`** with copy-paste HTML examples for every layout and component.

### Renderer PoC (Phase 3)

9. **Vanilla JS, no framework** — must work from filesystem, no build step.
10. **Global `SlideEngine` object** instead of ES modules — `import` doesn't work on `file://`.
11. **Data in `.js` not `.json`** — avoids `file://` CORS issues with `fetch()`.
12. **Rich text via `innerHTML`** for two-column layout — modelling every formatting combination as JSON adds complexity with no PoC benefit.
13. **Self-registering layouts** — each file calls `SlideEngine.registerLayout()` at load time.
14. **Error-resilient bootstrap** — if one layout throws, it renders an error slide and continues with the rest.
15. **Cards got `box-shadow`** — white cards on white slides were invisible without it.

---

## The 5 PoC Slides

| # | Layout | Key Elements | Status |
|---|--------|-------------|--------|
| 1 | `cover` | Dark photo bg, triangle clip-path, parallelograms, title, subtitle, logos | Renders correctly |
| 3 | `dark-overlay-accent` | Gradient bg + overlay, headline, sub-statement, 4 accent-bar items | Renders correctly |
| 4 | `card-grid` | 6 cards in 3x2 grid, teal/grey headers, bulleted content | Renders correctly |
| 13 | `two-column` | Gradient watermark, pink breadcrumb, 2 columns with step headings | Renders correctly |
| 37 | `thank-you` | Photo bg, white border frame, title box, 4 office locations | Renders correctly |

**Verified via:** DOM inspection (5 slides, all children present), accessibility tree snapshot (all text content correct), element inspection (positioning matches spec), no console errors.

---

## Known Issues & Polish Items

1. **Dark overlay slide**: At small render sizes, the headline (32px) and sub-statement overlap slightly. At full 1200px+ width they're fine.
2. **White slides**: Appear blank in low-quality JPEG screenshots but render correctly in-browser. The `box-shadow` on cards helps but very small text (9px) is hard to read at reduced sizes.
3. **Cover slide**: Subtitle text gets clipped by the triangle shape at the boundary — could use a wider z-index or narrower text width.
4. **No git repo** initialised.
5. **No CLAUDE.md** for the project.

---

## What a Next Session Should Know

- **To run the PoC**: `cd "/Users/KeirHumphries/Documents/Code/Powerpoint Extraction" && npx http-server -p 8080 -c-1` then open `http://localhost:8080`.
- **To add a new layout**: Create `layouts/new-name.js` with `SlideEngine.registerLayout('new-name', function(content) { ... })`, add a `<script>` tag in `index.html`, add slide data to `slides-data.js`.
- **The design system spec** (`design-system.md`) is the source of truth for all measurements. The CSS (`design-system.css`) is derived from it.
- **The original PPTX** is at `/Users/KeirHumphries/Downloads/just-transformation-programme.pptx`. The full extraction data (all 48 slides) is cached at a temp path in `.claude/projects/`.
- **The user's end goal** is a flexible, componentised system where content gets fed in and correctly-styled slides come out — supporting many different layout types over time. This PoC proves the architecture works.
