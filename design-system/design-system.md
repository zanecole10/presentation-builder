# Remarkable Slide Design System

Extracted from `just-transformation-programme.pptx` (48 slides, Remarkable XCP template).
Use this document to reproduce the visual style in HTML slides.

**Extracted:** 2026-03-22 | **Source:** just-transformation-programme.pptx (11.6MB, 48 slides) | **Template:** Remarkable XCP

---

## 1. Canvas

- **Dimensions:** 13.33" x 7.50" (widescreen 16:9)
- **CSS:** `aspect-ratio: 16 / 9;` — scale content area to viewport
- **Coordinate system:** All positions below are given as both inches (from PPTX) and percentages of slide width/height for CSS

---

## 2. Colour Palette

### Brand Colours (Remarkable XCP Theme)

```css
:root {
  /* Primary */
  --color-primary:            #004960;  /* Deep teal. Card headers, accent bars */
  --color-secondary:          #0096B4;  /* Bright teal/cyan. Secondary headers, callout fills */

  /* Accents */
  --color-accent-pink:        #FF4D7F;  /* Hot pink. Section breadcrumb labels, category tags */
  --color-accent-orange:      #FF8500;  /* Orange. Timeline markers, accent highlights */
  --color-accent-purple:      #854393;  /* Purple. Cover parallelogram, pillar accents */
  --color-accent-green:       #A0CC00;  /* Lime green. Footer contact text, pillar accents */

  /* Text */
  --color-text-primary:       #000000;  /* Black. Default body text */
  --color-text-secondary:     #666666;  /* Grey. Muted text */
  --color-text-dark-navy:     #1A2744;  /* Dark navy. Alternative dark text */
  --color-white:              #FFFFFF;  /* White. Backgrounds, reversed text */

  /* Backgrounds */
  --color-bg-light:           #F5F7FA;  /* Very light grey. Subtle background tint */
  --color-bg-soft:            #EEF1F5;  /* Soft grey. Card backgrounds */
  --color-bg-warm-light:      #FDF0EB;  /* Warm light. Soft accent background */

  /* Status */
  --color-status-red:         #CC3333;  /* Red. "As-is" state headers */
  --color-status-red-text:    #883333;  /* Dark red. "As-is" body text */
  --color-status-green:       #2E7D45;  /* Green. "To-be" state headers */
  --color-status-green-dark:  #1A5C30;  /* Dark green. "To-be" emphasis */

  /* Functional accents */
  --color-blue-link:          #0070C0;  /* Blue. Links, blue accents */
  --color-purple-tech:        #5C4FBD;  /* Indigo. Technology pillar accent */
  --color-red-deep:           #C00000;  /* Deep red. Partners pillar accent */
}
```

### Pastel Background Fills (used in cards and sections)

```css
:root {
  --color-fill-teal-light:    #E6F4F4;
  --color-fill-blue-light:    #E8F4FC;
  --color-fill-green-light:   #EAF5EC;
  --color-fill-purple-light:  #EEEAFF;
  --color-fill-pink-light:    #F9EEF5;
  --color-fill-orange-light:  #FDF4E3;
  --color-fill-red-light:     #FFF0F0;
  --color-fill-indigo-light:  #EEF0FC;
  --color-fill-grey-border:   #D1D9E0;
  --color-fill-grey-bg:       #E7E9EA;
  --color-fill-red-soft:      #EEB8B8;
  --color-fill-green-soft:    #A8D4B4;
}
```

### Pillar-Specific Accent Colours

Each of the 8 transformation pillars has a distinct accent used in numbered circles and card headers:

| Pillar | # | Header Fill | Number Text |
|--------|---|-------------|-------------|
| Customer | 1 | `--color-primary` (#004960) | white (on dark fill) |
| Culture | 2 | `--color-primary` (#004960) | white (on dark fill) |
| Roles & Structure | 3 | `--color-primary` (#004960) | white (on dark fill) |
| Skills & People | 4 | `--color-primary` (#004960) | white (on dark fill) |
| Process | 5 | `--color-accent-orange` (#FF8500) | `#B5460F` |
| Data | 6 | `--color-primary` (#004960) | white (on dark fill) |
| Technology | 7 | `--color-purple-tech` (#5C4FBD) | `#5C4FBD` |
| Partners | 8 | `--color-red-deep` (#C00000) | `#C00000` |

---

## 3. Typography

### Font Family

```css
:root {
  --font-family: 'Arial', sans-serif;
}
```

Arial is used throughout — both major (`+mj-lt`) and minor font in the Remarkable XCP theme.

### Type Scale

```css
:root {
  --text-hero:          54px;   /* Hero titles ("Thank you" slide) — weight 700 */
  --text-title-xl:      46px;   /* Main deck title on overlay slides — weight 700 */
  --text-title-lg:      44px;   /* Cover slide title — weight 400 */
  --text-title:         36px;   /* Section divider titles — weight 400 */
  --text-headline:      32px;   /* Content slide main statement — weight 700 */
  --text-subtitle-lg:   26px;   /* Large subtitles — weight 700 */
  --text-subtitle:      24px;   /* Subtitle lines beneath titles — weight 700 */
  --text-subtitle-sm:   20px;   /* Cover subtitle, tag lines — weight 700 */
  --text-heading:       18px;   /* Section emphasis text — weight 700 */
  --text-subheading:    16px;   /* Secondary headings — weight 700 */
  --text-body-lg:       15px;   /* Larger body text — weight 400 */
  --text-body:          14px;   /* Default body text, timeline date labels — weight 400 (bold for dates) */
  --text-card-header:   12px;   /* Card header text, pillar names — weight 700 */
  --text-body-sm:       11px;   /* Two-column content body — weight 400 */
  --text-caption:       10.5px; /* Section breadcrumb/tag labels — weight 700 */
  --text-detail:        10px;   /* Small labels, footer "Prepared for" — weight 400 */
  --text-card-body:     9px;    /* Card bullet content, maturity model rows — weight 400 */
  --text-pillar-body:   8.5px;  /* Pillar card descriptions — weight 400 */
  --text-footer:        8px;    /* "Confidential" footer, date stamps — weight 400 */
  --text-micro:         7px;    /* Smallest annotations — weight 400 */
  --text-nano:          5.5px;  /* Tiny labels (rare) — weight 400 */
}
```

### Line Height

Not explicitly set in the PPTX (auto). For HTML use:
- Headings (`--text-hero` through `--text-headline`): `line-height: 1.2`
- Body text (`--text-body` and below): `line-height: 1.4`

### Alignment Rules

- Titles and body text: **left-aligned**
- Slide numbers: **right-aligned**
- "Confidential" footer: **right-aligned**
- Pillar number circles: **centre-aligned**
- Maturity model column headers: **centre-aligned**

---

## 4. Spacing & Layout Grid

### Slide Margins

```css
.slide {
  --margin-left:    8.66%;    /* 1.154" */
  --margin-top:     8.67%;    /* 0.65" — breadcrumb line */
  --title-top:      16.37%;   /* 1.227" — title starts */
  --margin-right:   8.7%;     /* content ends ~91.3% from left */
  --footer-top:     90.14%;   /* slide number */
  --confidential-top: 90.94%; /* "Confidential" text */
}
```

### Vertical Content Zones

Every content slide follows this vertical structure:

| Zone | CSS `top` | CSS `height` | Content |
|------|-----------|--------------|---------|
| Breadcrumb | `8.67%` | `4.27%` | Section label (coloured background) |
| Title | `16.37%` | `5–35%` varies | Slide title |
| Content | `~27%` | varies | Cards, body text, diagrams |
| Footer | `90.14%` | `5.32%` | Slide number (right-aligned) |
| Confidential | `90.94%` | `3.73%` | Date + "Confidential" (right-aligned) |

### Card Grid — 3-Column x 2-Row

Used in `1_White Sub Title` layout (19 slides). Cards are white rectangles with a coloured header bar.

```css
.card-grid {
  --card-width:       25.03%;   /* 3.337" */
  --card-height:      31.27%;   /* 2.345" */

  --col-1-left:       8.66%;    /* 1.154" */
  --col-2-left:       35.94%;   /* 4.792" */
  --col-3-left:       63.22%;   /* 8.430" */

  --row-1-top:        27.26%;   /* 2.045" */
  --row-2-top:        60.67%;   /* 4.551" */

  --col-gap:          2.26%;    /* ~0.301" */
  --row-gap:          2.14%;    /* ~0.161" */

  --header-bar-height: 4.0%;   /* 0.3" — coloured top bar */
  --body-padding-left: 0.97%;  /* 0.13" from card edge */
  --body-padding-top:  4.8%;   /* 0.36" from card top (below header) */
}
```

**Note:** The card grid right edge lands at `88.25%` (col-3-left + card-width), giving a wider right margin (~11.75%) than the two-column and single-column layouts (~8.7%). This is intentional in the original deck — the three cards are evenly spaced within a narrower content band.

**Card anatomy:**
1. White rectangle (`#FFFFFF` fill, no border, no box-shadow)
2. Coloured header bar across the top (height `4.0%` of slide height). Fill colour varies:
   - Dark fills (`--color-primary`, `--color-secondary`): header text is **white**
   - Light/grey fills (`--color-text-secondary` #666666): header text is **white**
3. Header text inside bar: `--text-card-header` (12px bold)
4. Body text below bar: `--text-card-body` (9px), bulleted list items

**Bullet point styling:**
- Marker: small filled disc (default `list-style-type: disc`)
- Marker colour: inherits text colour (typically `--color-text-primary`)
- Indent: ~0.2" (1.5%) from card body left edge
- Spacing between items: ~0.15" (line-height handles this at 1.4)
- No nested bullets observed in the deck

### Two-Column Layout

Used in `White 2 Col with BG` layout (17 slides). Background uses `bg-gradient-white.png` at 81% opacity.

```css
.two-col {
  --col-width:        39.57%;   /* 5.276" */
  --col-1-left:       8.66%;    /* 1.154" */
  --col-2-left:       51.77%;   /* 6.903" */
  --col-top:          29.0%;    /* 2.175" */
  --col-height:       56.79%;   /* 4.259" */
  --col-gap:          3.55%;    /* ~0.473" */
}
```

### Single-Column Layout

Used in `White 1 Col with BG` layout (3 slides). Typically contains tables.

```css
.one-col {
  --content-width:    82.77%;   /* 11.036" */
  --content-left:     8.58%;    /* 1.143" */
  --content-top:      26.67%;   /* 2.0" */
  --content-height:   51.11%;   /* 3.833" */
}
```

### Maturity Model Rows

Horizontal bar rows with pillar label, as-is description, arrow, to-be description (slide 6).

```css
.maturity-row {
  --row-width:        77.51%;   /* 10.333" */
  --row-height:       5.29%;    /* 0.397" */
  --row-left:         7.89%;    /* 1.052" */
  --row-gap:          1.69%;    /* ~0.127" vertical */

  --label-width:      21.26%;   /* 2.835" — pillar name */
  --asis-left:        21.05%;   /* 2.806" */
  --arrow-left:       49.3%;    /* 6.574" — direction indicator */
  --tobe-left:        51.25%;   /* 6.833" */
  --cell-width:       29.49%;   /* 3.932" — as-is and to-be cells */
}
```

**Row styling:**
- As-is column header: `--text-caption` (10.5px bold), colour `--color-status-red`
- To-be column header: `--text-caption` (10.5px bold), colour `--color-status-green`
- As-is body text: `--text-card-body` (9px), colour `--color-status-red-text` (#883333)
- To-be body text: `--text-card-body` (9px), colour `--color-status-green` (#2E7D45)
- Arrow indicator: small triangle shape between columns

---

## 5. Common Elements

### Breadcrumb / Section Label

Present on every content slide in the top-left. A coloured text label acting as a section tag.

```css
.breadcrumb {
  position: absolute;
  left: 8.66%;
  top: 8.67%;
  width: 80.22%;
  height: 4.27%;

  font-size: var(--text-caption);    /* 10.5px */
  font-weight: 700;
  color: var(--color-accent-pink);   /* default — varies per section */
  /* On "Image Overlay" slides, text colour is white */
}
```

**Breadcrumb colours by section:**
- Deep-dive slides: `--color-accent-pink` (#FF4D7F) text colour, with a matching `--color-accent-pink` solid fill on the shape behind the text (not a transparent bar — the shape has the same pink as the text, creating a coloured tag effect)
- Overlay slides (dark background): white text, no background fill (transparent)
- White content slides: `--color-accent-pink` text, no background fill (text only on white slide background)

### Slide Number

```css
.slide-number {
  position: absolute;
  right: 8.66%;      /* left: 68.84% */
  top: 90.14%;
  width: 22.5%;
  height: 5.32%;
  text-align: right;
}
```

### Confidential Footer

```css
.footer-confidential {
  position: absolute;
  left: 82.86%;
  top: 90.94%;
  width: 11.6%;
  height: 3.73%;

  font-family: var(--font-family);
  font-size: var(--text-footer);     /* 8px */
  text-align: right;
  color: var(--color-text-secondary);
}
```

Format: `"March 2026  ·  Confidential"` or just `"Confidential"`.

### Horizontal Separator Line

Thin horizontal lines used to separate title from content, or content from footer.

```css
.separator {
  position: absolute;
  left: 8.66%;
  height: 1px;
  background: var(--color-text-primary);
  /* width varies — typically 61–79% of slide */
}
```

Common positions:
- Below title: `top: ~37–41%`
- Above footer: `top: ~77.7%`

### Vertical Accent Bar

Small vertical rectangle used as a bullet indicator next to content items (slide 3 pattern).

```css
.accent-bar {
  width: 0.45%;       /* 0.06" */
  height: 9.6%;       /* 0.72" */
  background: var(--color-accent-pink);  /* default — matches section */
  position: absolute;
  left: 7.95%;        /* 1.06" — slightly left of content margin */
}
```

Each bar is paired with:
- Bold heading at `left: 9.53%`, `font-size: 14px bold`
- Body text below at `left: 9.53%`, `font-size: 10.5px`

### Numbered Circle (Pillar Indicator)

Used in pillar grid (slide 5). A small circle with a number inside.

```css
.pillar-number {
  /* Original PPTX: 0.28" wide x 0.24" tall — a slight oval, not a perfect circle.
     In CSS percentages these resolve differently due to 16:9 ratio.
     For a true circle in HTML, use equal absolute dimensions: */
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  font-size: var(--text-card-header);  /* 12px */
  font-weight: 700;
  text-align: center;
  /* Background and text colour varies per pillar — see Pillar Accent Colours */
}
```

### Timeline Milestone

Used on overlay slides (slide 2). A coloured circle with date label and description.

```css
.timeline-milestone {
  --dot-size: 34px;  /* 0.34" — use absolute for true circle */
}

.timeline-dot {
  width: var(--dot-size);
  height: var(--dot-size);
  border-radius: 50%;
  /* fill colour varies per milestone — uses accent colours */
  /* Note: percentage values (2.55% width, 4.53% height) resolve to
     the same absolute size ONLY when the container is 16:9.
     Using absolute px avoids this dependency. */
}

.timeline-date {
  font-size: var(--text-body);         /* 14px */
  font-weight: 700;
  color: var(--color-white);
}

.timeline-label {
  font-size: var(--text-caption);      /* 10.5px */
  font-weight: 700;
  color: var(--color-text-primary);
}

.timeline-sublabel {
  font-size: var(--text-caption);      /* 10.5px */
  font-style: italic;
  color: var(--color-text-primary);
}
```

Milestone spacing (horizontal, evenly distributed):
- Milestone 1: `left: 8.92%`
- Milestone 2: `left: 30.12%`
- Milestone 3: `left: 51.31%`
- Milestone 4: `left: 72.5%`

### Table

Used in single-column layout slides (pricing, costing). No explicit table styles in the PPTX theme — styles are applied inline per table.

```css
.slide-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-card-body);     /* 9px */
  font-family: var(--font-family);
}

.slide-table th {
  background: var(--color-primary);     /* #004960 */
  color: var(--color-white);
  font-size: var(--text-caption);       /* 10.5px */
  font-weight: 700;
  text-align: left;
  padding: 0.4em 0.6em;
  border: 1px solid var(--color-fill-grey-border);  /* #D1D9E0 */
}

.slide-table td {
  padding: 0.3em 0.6em;
  border: 1px solid var(--color-fill-grey-border);
  vertical-align: top;
}

.slide-table tr:nth-child(even) td {
  background: var(--color-bg-light);    /* #F5F7FA */
}

.slide-table tr:nth-child(odd) td {
  background: var(--color-white);
}
```

---

## 6. Z-Index Stacking Order

All slide content is absolutely positioned. Render in this order (lowest to highest):

| Layer | z-index | Content |
|-------|---------|---------|
| Background image | 0 | `bg-cover-dark.jpeg`, `bg-photo-warm.jpeg`, etc. |
| Background gradient/watermark | 1 | `.slide-overlay`, `.slide-watermark` |
| Geometric shapes | 2 | Cover triangle, parallelograms, border frame |
| Content shapes | 3 | Cards, maturity rows, accent bars |
| Text content | 4 | All text boxes, titles, body text |
| Foreground elements | 5 | Breadcrumb label, slide number, footer |

---

## 7. Layout Templates

### 6.1 Cover Slide (`White Sub Title`)

Used: slide 1 only. Dark background with geometric shapes.

**Structure:**
1. Full-slide dark background image (`bg-cover-dark.jpeg`)
2. Large dark triangle freeform — covers ~75% of slide from left
3. White border frame freeform — creates a thin white inset border (appears as a white outline ~0.2" from edges)
4. Title text: `--text-title-lg` (44px), positioned at `left: 8.66%, top: 16.37%`
5. Subtitle text: `--text-subtitle-sm` (20px bold), positioned at `left: 8.66%, top: 39.17%`
6. "Prepared for" label + client logo: bottom-left at `left: 8.66%, top: 70.76%`
7. Purple parallelogram shape: bottom-right at `left: 53.94%, top: 69.99%`, fill `--color-accent-purple` at 73% opacity
8. White parallelogram shape: bottom-left at `left: 1.19%, top: 69.82%`
9. Remarkable logo group: bottom-right area
10. Social icons: far bottom-right (outside visible area in most renders)

**Cover freeform geometry (CSS clip-path approximations):**

Triangle (dark overlay):
```css
.cover-triangle {
  clip-path: polygon(0% 100%, 70.7% 0%, 100% 0%, 100% 100%);
  /* Actually: polygon(0 100%, 70.7% 0, 100% 0.02%, 100% 100%) */
  background: #000000;
}
```

White border frame:
```css
.cover-border {
  position: absolute;
  inset: 2.64% 0% 0% 0%;
  border: 2px solid white;
  /* Complex freeform that creates an inset white rectangle border */
}
```

Bottom parallelograms:
```css
.cover-parallelogram-white {
  clip-path: polygon(33.3% 0%, 100% 0%, 100% 100%, 0% 100%);
  background: white;
  left: 1.19%; top: 69.82%;
  width: 31.62%; height: 18.51%;
}

.cover-parallelogram-purple {
  clip-path: polygon(24.5% 0%, 100% 1.06%, 100% 100%, 0% 100%);
  background: var(--color-accent-purple);
  opacity: 0.73;
  left: 53.94%; top: 69.99%;
  width: 29.97%; height: 18.51%;
}
```

### 6.2 Image Overlay Title Only

Used: slides 2, 10, 22, 38. Full-bleed gradient background with white/light text.

**Background:** Slide master uses a blip fill image (`bg-overlay-dark.png` — dark teal/navy gradient). The gradient runs from deep teal top-left to dark bottom-right.

**Structure:**
1. Full-bleed dark gradient background
2. Breadcrumb: `top: 8.67%`, `left: 8.92%`
3. Main title: `--text-title-xl` (46px bold), `top: 11.7%`, `left: 8.92%`, `width: 87.45%`
4. Subtitle: `--text-subtitle` (24px bold), `top: 30.06%`
5. Separator line: `top: ~40.94%`, width `72.91%`
6. Body text: `--text-body` (14px), `top: 43.53%`, width `74.21%`
7. Timeline milestones: `top: 63%` — horizontal row of coloured dots with labels
8. Bottom separator: `top: 77.7%`
9. Footer: slide number + confidential

**Text colours on this layout:** All text uses white or light theme-inherited colours against the dark background.

### 6.3 Image Overlay Blank

Used: slides 3, 36. Same dark gradient background, but with free-form content layout (no placeholder constraints).

**Structure:**
1. Full-bleed dark gradient background
2. Breadcrumb: `top: 8.67%`, `left: 8.66%`
3. Headline statement: `--text-headline` (32px bold), `top: 15.14%`
4. Supporting statement: bold, `top: 29.07%`
5. Separator line: `top: 37.85%`
6. Content items with vertical accent bars (see Vertical Accent Bar element):
   - Each item: accent bar + bold heading (14px) + body text (10.5px)
   - Items stacked vertically with ~11% spacing between groups
   - First item starts at `top: ~40.28%`

### 6.4 White Sub Title / 1_White Sub Title (Content Workhorse)

Used: 19 slides. White background with structured content below the title.

**Background:** White (inherits from slide master — `scheme:bg1`).

**Structure:**
1. Breadcrumb: pink label, `top: 8.67%`, `left: 8.66%`
2. Title placeholder: `top: 16.37%`, `left: 8.66%`, `width: 78.84%`
   - Title text uses the placeholder default style (inherits from master)
3. Content area starts at `~27%` from top
4. Footer elements

**Content patterns used within this layout:**
- **Card grid** (3x2 or 4x2) — see Section 4
- **Pillar grid** (4x2 numbered cards) — slide 5
- **Maturity model rows** — slide 6
- **Numbered list with descriptions** — various
- **Freeform diagram/flowchart** content

The `Rectangle 42` shape at `left: 7.12%, top: 83.28%` (white, 21.74% x 10.4%) acts as a footer accent block on some slides.

### 6.5 White 2 Col with BG

Used: 17 slides. White background with subtle gradient pattern, two content columns.

**Background:** Uses `bg-gradient-white.png` (teal-to-pink diagonal gradient) as a blip fill at **81% opacity** (`alphaModFix amt="81000"`). This creates a very subtle watermark effect behind white content.

**Structure:**
1. Breadcrumb: `top: 8.67%`, `left: 8.66%`
2. Title: `top: 16.34%`, `left: 8.66%`, `width: 82.69%`, `height: 5.01%`
   - Shorter title area than the Sub Title layout
3. Two content columns:
   - Left: `left: 8.66%, top: 29%, width: 39.57%, height: 56.79%`
   - Right: `left: 51.77%, top: 29%, width: 39.57%, height: 56.79%`
4. Footer elements

**Column content:** Typically contains `--text-body-sm` (11px) body text with bold section headers within.

### 6.6 White 1 Col with BG

Used: 3 slides. Similar to 2-col but single wide content area. Used for tables and pricing.

**Background:** Same gradient pattern as 2-col layout.

**Structure:**
1. Breadcrumb
2. Title: same position as 2-col
3. Single content area: `left: 8.58%, top: 26.67%, width: 82.77%, height: 51.11%`
4. Footer elements

### 6.7 Pick a BG Colour Title Only

Used: slide 35 only. Solid coloured background (pink `--color-accent-pink` from master, but overridden per slide).

**Background:** Slide master uses `scheme:accent3` as a solid fill. On slide 35, the actual background is `bg-gradient-teal-pink.png` (teal-to-pink gradient).

**Structure:**
- Free-form layout with scattered text boxes and a circular diagram
- Title at `left: 8.66%, top: 14.21%`, `width: 29.16%`
- Content boxes positioned around a central group element
- Text boxes use `--text-body-sm` (11px) with colours matching either white or `--color-secondary`

### 6.8 Image BG Master (No Overlay) Blank

Used: slide 37 only ("Thank you" slide). Full-bleed photo background without gradient overlay.

**Background:** `bg-photo-warm.jpeg` — warm architectural/interior photograph.

**Structure:**
1. White border frame freeform (same as cover slide — full-slide white inset border)
2. Title box: `left: 7.29%, top: 16.4%`, white rectangle background
   - Text: `--text-hero` (54px bold), white colour
3. Footer contact info bar: `left: 8.71%, top: 70.11%`, white rectangle
   - Office locations in `--text-detail` (10px bold), colour `--color-accent-green`
   - Remarkable logo group in bottom-left of footer bar
4. Confidential footer: white text

---

## 8. Background Images & Assets

### Template Backgrounds

| Asset | File | Dimensions | Usage |
|-------|------|-----------|-------|
| Dark gradient overlay | `bg-overlay-dark.png` | 1318x741 | Slide master 2/3 — Image Overlay layouts |
| Gradient (transparent) | `bg-gradient-overlay-transparent.png` | 1998x1124 | Transparent gradient overlay variant |
| White gradient | `bg-gradient-white.png` | 1920x1080 | White 2-Col / 1-Col with BG layout backgrounds (81% opacity) |
| White gradient (transparent) | `bg-gradient-white-transparent.png` | 960x540 | Transparent variant of white gradient |
| Gradient alt | `bg-gradient-overlay-alt.png` | 1998x1124 | Alternative transparent gradient |
| Teal-pink gradient | `bg-gradient-teal-pink.png` | 1920x1080 | "Pick a BG Colour" layout background |
| Cover dark photo | `bg-cover-dark.jpeg` | 1453x2175 | Cover slide (slide 1) background |
| Cover photo | `bg-cover-photo.png` | 1318x741 | Alternative cover background |
| Warm photo | `bg-photo-warm.jpeg` | 2001x1126 | "Thank you" slide background |

### Brand Assets

| Asset | File | Dimensions | Usage |
|-------|------|-----------|-------|
| Remarkable logo (white SVG) | `logo-remarkable-white.svg` | vector | Logo on dark backgrounds, footer |
| Social icon 1 | `social-icon-1.png` | 94x94 | Social media link icon |
| Social icon 2 | `social-icon-2.png` | 94x94 | Social media link icon |

### Client Assets (per-deck, not part of template)

| Asset | File | Dimensions | Usage |
|-------|------|-----------|-------|
| Client logo | `client-logo.png` | 271x116 | Cover slide "Prepared for" |
| Client logo alt | `client-logo-2.jpeg` | 146x142 | Cover slide secondary logo |
| Headshot 1 | `headshot-1.jpeg` | 556x596 | Team/bio slides |
| Headshot 2 | `headshot-2.jpeg` | 278x596 | Team/bio slides |

### Content Screenshots

Screenshots and diagrams from specific slides are stored in `assets/content-screenshots/`. These are content-specific, not part of the reusable template.

---

## 9. CSS Reset & Base Styles

```css
/* Base slide container */
.slide {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  font-family: var(--font-family);
  font-size: var(--text-body);
  color: var(--color-text-primary);
  background: var(--color-white);
}

/* All positioned elements use absolute positioning within the slide */
.slide > * {
  position: absolute;
  box-sizing: border-box;
}

/* Background image (for overlay/photo layouts) */
.slide-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Gradient overlay on dark slides */
.slide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0, 73, 96, 0.9) 0%, rgba(26, 39, 68, 0.95) 100%);
}

/* White gradient watermark (for "with BG" layouts) */
.slide-watermark {
  position: absolute;
  inset: 0;
  opacity: 0.81;
  background-image: url('assets/bg-gradient-white.png');
  background-size: cover;
  /* CSS fallback if image unavailable: */
  background: linear-gradient(135deg, rgba(214, 233, 239, 0.81) 0%, rgba(255, 224, 237, 0.81) 50%, rgba(255, 255, 255, 0.81) 100%);
}

/* Teal-pink gradient (for "Pick a BG Colour" layouts) */
.slide-bg-teal-pink {
  position: absolute;
  inset: 0;
  background-image: url('assets/bg-gradient-teal-pink.png');
  background-size: cover;
  /* CSS fallback if image unavailable: */
  background: linear-gradient(135deg, #004960 0%, #FF4D7F 100%);
}
```

---

## 10. Component Quick Reference

### Card

```html
<div class="card" style="left: {col-left}; top: {row-top}; width: 25.03%; height: 31.27%;">
  <div class="card-header" style="background: var(--color-primary);">
    <span class="card-header-text">Card Title</span>
  </div>
  <div class="card-body">
    <ul>
      <li>Bullet point content</li>
    </ul>
  </div>
</div>
```

```css
.card {
  position: absolute;
  background: var(--color-white);
}

.card-header {
  height: 4%;           /* of slide height, or 12.8% of card height */
  display: flex;
  align-items: center;
  padding-left: 0.97%;
}

.card-header-text {
  font-size: var(--text-card-header);
  font-weight: 700;
  color: var(--color-white);
}

.card-body {
  padding: 1% 0.97%;
  font-size: var(--text-card-body);
  color: var(--color-text-primary);
  line-height: 1.4;
}
```

### Accent Bar Item

```html
<div class="accent-item" style="top: {position};">
  <div class="accent-bar"></div>
  <h3 class="accent-heading">Heading text</h3>
  <p class="accent-body">Description text</p>
</div>
```

```css
.accent-item {
  position: absolute;
  left: 7.95%;
}

.accent-bar {
  position: absolute;
  left: 0;
  width: 0.45%;
  height: 9.6%;
  background: var(--color-accent-pink);
}

.accent-heading {
  position: absolute;
  left: 1.58%;    /* 9.53% - 7.95% */
  font-size: 14px;
  font-weight: 700;
}

.accent-body {
  position: absolute;
  left: 1.58%;
  top: 3.47%;     /* below heading */
  font-size: 10.5px;
  width: 59.89%;
}
```

### Maturity Row

```html
<div class="maturity-row" style="top: {row-top};">
  <span class="maturity-label">Pillar Name</span>
  <div class="maturity-asis">As-is description</div>
  <div class="maturity-arrow">▶</div>
  <div class="maturity-tobe">To-be description</div>
</div>
```

```css
.maturity-row {
  position: absolute;
  left: 7.89%;
  width: 77.51%;
  height: 5.79%;
}

.maturity-label {
  position: absolute;
  left: 0;
  width: 21.26%;
  font-size: var(--text-card-header);
  font-weight: 700;
}

.maturity-asis {
  position: absolute;
  left: 21.05%;
  width: 29.49%;
  font-size: var(--text-card-body);
  color: var(--color-status-red-text);
}

.maturity-tobe {
  position: absolute;
  left: 51.25%;
  width: 29.49%;
  font-size: var(--text-card-body);
  color: var(--color-status-green);
}
```

### Timeline

```html
<div class="timeline" style="top: 63%;">
  <div class="milestone" style="left: 8.92%;">
    <div class="milestone-dot" style="background: var(--color-secondary);"></div>
    <span class="milestone-date">Aug 2026</span>
    <span class="milestone-label">Rebrand deadline</span>
    <span class="milestone-sublabel">Steps 1 & 2</span>
  </div>
  <!-- repeat for each milestone at left: 30.12%, 51.31%, 72.5% -->
</div>
```

---

## 11. Layout Variant Usage Summary

| Layout | Slides | Background | Content Pattern |
|--------|--------|------------|-----------------|
| Cover (`White Sub Title`) | 1 | Dark photo + geometric shapes | Title, subtitle, logos, parallelograms |
| Image Overlay Title Only | 2, 10, 22, 38 | Dark gradient | Title + subtitle + body + timeline/content |
| Image Overlay Blank | 3, 36 | Dark gradient | Headline + accent bar items |
| 1_White Sub Title | 4-9, 11-12, 23-32, 34 | White | Card grids, pillar grids, maturity rows, freeform |
| White 2 Col with BG | 13-19, 39-48 | White + gradient watermark | Two content columns |
| White 1 Col with BG | 20-21, 33 | White + gradient watermark | Single wide content area (tables) |
| Pick a BG Colour | 35 | Teal-pink gradient | Free-form scattered content |
| Image BG (No Overlay) | 37 | Warm photo | "Thank you" + contact info |
