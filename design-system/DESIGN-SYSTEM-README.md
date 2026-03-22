# Remarkable Slide Design System

CSS implementation of the Remarkable XCP presentation template, extracted from a 48-slide PowerPoint deck. Use this to build HTML slides that match the agency's visual identity.

## Files

| File | Purpose |
|------|---------|
| `design-system.css` | All variables, layout classes, components, and utilities |
| `design-system.md` | Full reference spec with measurements, rationale, and layout descriptions |
| `assets/` | Background images, logos, and brand assets extracted from the PPTX |
| `SESSION-HANDOFF.md` | Decisions log from the extraction session |

## Quick Start

```html
<link rel="stylesheet" href="design-system.css">

<div class="slide">
  <div class="breadcrumb">Section Name</div>
  <h1 class="slide-title" style="top: 16.37%;">Slide Title</h1>

  <!-- your content here -->

  <div class="slide-number">1</div>
  <div class="footer-confidential">March 2026 &middot; Confidential</div>
</div>
```

Every slide is a `<div class="slide">` — a 16:9 container with `position: relative`. All child elements are absolutely positioned using percentage-based coordinates.

## Layout Types

### White content slide (most common — 19 slides)

```html
<div class="slide">
  <div class="breadcrumb">Section Label</div>
  <h1 class="slide-title" style="top: 16.37%;">Title</h1>

  <div class="card-grid">
    <div class="card card--col-1 card--row-1">
      <div class="card-header">
        <span class="card-header-text">Card Title</span>
      </div>
      <div class="card-body">
        <ul>
          <li>Point one</li>
          <li>Point two</li>
        </ul>
      </div>
    </div>
    <!-- more cards: card--col-2, card--col-3, card--row-2 -->
  </div>

  <div class="slide-number">4</div>
  <div class="footer-confidential">Confidential</div>
</div>
```

Card header colour variants: `.card-header--secondary`, `.card-header--grey`, `.card-header--teal` (default).

### Two-column slide (17 slides)

```html
<div class="slide">
  <div class="slide-watermark"></div>
  <div class="breadcrumb">Section Label</div>
  <h2 class="two-col__title">Title</h2>

  <div class="two-col">
    <div class="two-col__col two-col__col--left">
      Left column content...
    </div>
    <div class="two-col__col two-col__col--right">
      Right column content...
    </div>
  </div>

  <div class="slide-number">13</div>
  <div class="footer-confidential">Confidential</div>
</div>
```

### Dark overlay slide (6 slides)

```html
<div class="slide">
  <img class="slide-bg" src="assets/bg-overlay-dark.png" alt="">
  <div class="slide-overlay"></div>

  <div class="breadcrumb breadcrumb--dark">Section</div>
  <h1 class="slide-title slide-title--overlay" style="top: 11.7%;">Title</h1>
  <p class="slide-subtitle color-white" style="top: 30.06%;">Subtitle</p>
  <hr class="separator separator--mid" style="top: 40.94%;">
  <p class="slide-body color-white" style="top: 43.53%; width: 74.21%;">Body text</p>

  <div class="slide-number color-white">2</div>
  <div class="footer-confidential color-white">March 2026 &middot; Confidential</div>
</div>
```

### Single-column slide (3 slides — tables)

```html
<div class="slide">
  <div class="slide-watermark"></div>
  <div class="breadcrumb">Section</div>
  <h2 class="two-col__title">Costing Estimate</h2>

  <div class="one-col">
    <table class="slide-table">
      <thead>
        <tr><th>Item</th><th>Cost</th></tr>
      </thead>
      <tbody>
        <tr><td>Line item</td><td>Value</td></tr>
      </tbody>
    </table>
  </div>

  <div class="slide-number">20</div>
</div>
```

## Components

### Accent bar items (dark slides)

```html
<div class="accent-item" style="top: 40.28%;">
  <div class="accent-bar"></div>
  <h3 class="accent-heading">Bold heading</h3>
  <p class="accent-body">Description text below the heading.</p>
</div>
```

### Maturity model rows

```html
<div class="maturity-header--asis" style="left: 21.05%; top: 23%;">As-is today</div>
<div class="maturity-header--tobe" style="left: 51.25%; top: 23%;">To-be target</div>

<div class="maturity-row" style="top: 28%;">
  <span class="maturity-label">Customer</span>
  <div class="maturity-asis">Fragmented journey data...</div>
  <div class="maturity-arrow">&#9654;</div>
  <div class="maturity-tobe">360-degree customer view...</div>
</div>
<!-- repeat with increments of ~7% top for each row -->
```

### Timeline milestones

```html
<div class="timeline" style="top: 63%;">
  <div class="milestone milestone--1">
    <div class="milestone-dot"></div>
    <span class="milestone-date">Aug 2026</span>
    <span class="milestone-label">Rebrand deadline</span>
    <span class="milestone-sublabel">Steps 1 &amp; 2</span>
  </div>
  <div class="milestone milestone--2">
    <div class="milestone-dot milestone-dot--orange"></div>
    <span class="milestone-date">Dec 2026</span>
    <span class="milestone-label">Full CMS13 migration</span>
    <span class="milestone-sublabel">Step 3</span>
  </div>
  <!-- milestone--3, milestone--4 -->
</div>
```

### Pillar numbered cards

```html
<div class="pillar-card pillar-card--col-1 pillar-card--row-1">
  <div class="pillar-header">
    <div class="pillar-number">1</div>
    <span class="pillar-header-text">Customer</span>
  </div>
  <div class="pillar-body">
    Description text...
  </div>
</div>
```

Pillar number variants: `.pillar-number--process`, `.pillar-number--technology`, `.pillar-number--partners`.

## Utility Classes

**Text sizes:** `.text-hero`, `.text-title-xl`, `.text-title`, `.text-headline`, `.text-subtitle`, `.text-body`, `.text-card-header`, `.text-caption`, `.text-footer` (and more — see CSS)

**Colours:** `.color-primary`, `.color-white`, `.color-pink`, `.color-red`, `.color-green-status` etc.

**Backgrounds:** `.bg-primary`, `.bg-secondary`, `.bg-pink`, `.bg-light`, `.bg-fill-teal`, `.bg-fill-purple` etc.

**Weight/style:** `.font-bold`, `.font-normal`, `.font-italic`

**Alignment:** `.text-left`, `.text-right`, `.text-center`

**Line height:** `.leading-tight` (1.2), `.leading-normal` (1.4)

## Z-Index Layers

| z-index | Layer |
|---------|-------|
| 0 | Background images |
| 1 | Gradient overlays, watermarks |
| 2 | Geometric shapes (cover triangle, parallelograms) |
| 3 | Content containers (cards, columns, maturity rows) |
| 4 | Text content, separators, accent items |
| 5 | Breadcrumb, slide number, footer |

## Assets

Background images and logos are in `assets/`. Key files:

- `bg-overlay-dark.png` — dark gradient for overlay slides
- `bg-gradient-white.png` — subtle watermark for "with BG" layouts
- `bg-gradient-teal-pink.png` — coloured background variant
- `bg-cover-dark.jpeg` — cover slide background
- `bg-photo-warm.jpeg` — "Thank you" slide background
- `logo-remarkable-white.svg` — agency logo (white, for dark backgrounds)

CSS includes gradient fallbacks for all background images, so layouts render without the image files (just less precisely).

## Colour Palette at a Glance

| Swatch | Hex | Name |
|--------|-----|------|
| Primary | `#004960` | Deep teal |
| Secondary | `#0096B4` | Bright cyan |
| Pink | `#FF4D7F` | Hot pink |
| Orange | `#FF8500` | Orange |
| Purple | `#854393` | Purple |
| Green | `#A0CC00` | Lime green |
| Text | `#000000` | Black |
| Muted | `#666666` | Grey |
| Navy | `#1A2744` | Dark navy |
