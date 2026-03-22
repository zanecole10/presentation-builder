# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A componentised HTML slide rendering system for Remarkable agency. Content is defined as structured data (JS objects), and a vanilla JS engine renders it as correctly-styled HTML slides using the Remarkable XCP design system.

## Running the Project

```bash
npx http-server -p 8080 -c-1
# Open http://localhost:8080
```

No build step, no npm install, no framework. Opens directly from a simple HTTP server. Does not work from `file://` due to image loading — use a server.

## Architecture

```
slides-data.js  →  engine.js  →  DOM
                      ↑
             layouts/*.js (self-register)
                      ↑
             design-system.css (consumed as-is)
```

- **`engine.js`** — Layout registry (`SlideEngine.registerLayout`), scaffold helpers (breadcrumb, footer, separator, etc.), error-resilient bootstrap loop
- **`layouts/*.js`** — Each file self-registers one layout renderer. Receives a `content` object, returns a `<div class="slide">` DOM element
- **`slides-data.js`** — `const SLIDES_DATA = [...]` array of slide objects, each with `id`, `layout`, and `content`
- **`design-system.css`** — All design tokens, layout classes, components, utilities. Generated HTML must target these classes exactly

## Adding a New Layout

1. Create `layouts/new-name.js`:
```js
SlideEngine.registerLayout('new-name', function(content) {
  const { el, breadcrumb, slideNumber, footer } = SlideEngine.helpers;
  const slide = el('div', 'slide', {});
  // build DOM using content object and CSS classes from design-system.css
  return slide;
});
```
2. Add `<script src="layouts/new-name.js"></script>` to `index.html` (before `slides-data.js`)
3. Add slide data referencing `"layout": "new-name"` to `slides-data.js`

No other files need to change.

## Key Files

| File | Role |
|------|------|
| `design-system.md` | Source of truth for all measurements, positions, and visual rules |
| `design-system.css` | CSS implementation — do not modify without updating the `.md` spec |
| `engine.js` | Core engine — layout registry and shared helpers |
| `slides-data.js` | Content data for rendered slides |
| `README.md` | HTML examples for every layout type and component |

## Design System

- **Font:** Arial only
- **Primary colour:** `#004960` (deep teal)
- **Slide aspect ratio:** 16:9
- **Positioning:** All elements use percentage-based absolute positioning within a `.slide` container
- **Circles:** Use absolute `px` values (not percentages) to avoid 16:9 distortion
- **Background images** have CSS gradient fallbacks

### Colour Tokens (key ones)

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#004960` | Card headers, primary accents |
| `--color-secondary` | `#0096B4` | Secondary headers |
| `--color-accent-pink` | `#FF4D7F` | Breadcrumb labels |
| `--color-accent-orange` | `#FF8500` | Timeline markers |
| `--color-accent-purple` | `#854393` | Cover shapes |
| `--color-accent-green` | `#A0CC00` | Footer text |

### Layout Types Currently Implemented

| Layout name | CSS pattern | Used for |
|-------------|------------|----------|
| `cover` | Geometric shapes + dark photo | Title slides |
| `dark-overlay-accent` | Dark gradient + accent bars | Statement slides |
| `card-grid` | 3x2 white cards | Assessment/overview slides |
| `two-column` | Two equal columns + watermark | Detail/step slides |
| `thank-you` | Photo background + contact bar | Closing slides |

## Content Schema Convention

Each layout defines its own `content` shape. Common scaffold keys used by engine helpers:
- `breadcrumb` (string) — section label
- `slideNumber` (string) — slide number
- `confidential` (string) — footer text

Layout-specific keys are documented in `README.md` with HTML examples.

## Extracted From

Source: `just-transformation-programme.pptx` (48 slides, Remarkable XCP template). Extracted 2026-03-22 using `python-pptx`. The full extraction data and decisions are in `SESSION-HANDOFF.md`.
