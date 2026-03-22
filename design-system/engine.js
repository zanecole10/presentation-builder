/**
 * SlideEngine — layout registry, scaffold helpers, and bootstrap.
 *
 * Usage:
 *   1. Load this script first.
 *   2. Load layout files (each calls SlideEngine.registerLayout).
 *   3. Load slides-data.js (defines SLIDES_DATA array).
 *   4. On DOMContentLoaded the engine renders all slides into #deck.
 */

const SlideEngine = {

  /* ---- Registry ---- */

  _layouts: {},

  registerLayout(name, renderFn) {
    this._layouts[name] = renderFn;
  },

  render(slideData) {
    const renderer = this._layouts[slideData.layout];
    if (!renderer) {
      console.error(`SlideEngine: unknown layout "${slideData.layout}"`);
      const el = document.createElement('div');
      el.className = 'slide';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.style.background = '#fee';
      el.textContent = `Unknown layout: ${slideData.layout}`;
      return el;
    }
    const el = renderer(slideData.content);
    if (slideData.id) el.id = slideData.id;
    return el;
  },

  /* ---- Scaffold Helpers ---- */

  helpers: {

    /** Create a positioned div with given classes and inline styles. */
    el(tag, classNames, styles, textContent) {
      const node = document.createElement(tag);
      if (classNames) node.className = classNames;
      if (styles) Object.assign(node.style, styles);
      if (textContent) node.textContent = textContent;
      return node;
    },

    /** Breadcrumb / section label. variant: null | 'filled' | 'dark' */
    breadcrumb(text, variant) {
      let cls = 'breadcrumb';
      if (variant === 'filled') cls += ' breadcrumb--filled';
      if (variant === 'dark')   cls += ' breadcrumb--dark';
      return SlideEngine.helpers.el('div', cls, null, text);
    },

    /** Slide number (bottom-right). */
    slideNumber(num) {
      return SlideEngine.helpers.el('div', 'slide-number', null, String(num));
    },

    /** Confidential footer (bottom-right). Optional variant for white text. */
    footer(text, variant) {
      let cls = 'footer-confidential';
      if (variant === 'dark') cls += ' color-white';
      return SlideEngine.helpers.el('div', cls, null, text || 'Confidential');
    },

    /** Horizontal separator line. widthClass: 'wide'|'mid'|'short'. */
    separator(widthClass, topPercent) {
      const cls = `separator separator--${widthClass || 'mid'}`;
      return SlideEngine.helpers.el('hr', cls, { top: topPercent + '%' });
    },

    /** Background image (full-bleed). */
    backgroundImage(src) {
      const img = document.createElement('img');
      img.className = 'slide-bg';
      img.src = src;
      img.alt = '';
      return img;
    },

    /** Dark gradient overlay. */
    overlay() {
      return SlideEngine.helpers.el('div', 'slide-overlay');
    },

    /** White gradient watermark. */
    watermark() {
      return SlideEngine.helpers.el('div', 'slide-watermark');
    }
  },

  /* ---- Bootstrap ---- */

  boot() {
    const container = document.getElementById('deck');
    if (!container) {
      console.error('SlideEngine: #deck container not found');
      return;
    }
    if (typeof SLIDES_DATA === 'undefined') {
      console.error('SlideEngine: SLIDES_DATA not defined');
      return;
    }
    SLIDES_DATA.forEach(slideData => {
      try {
        container.appendChild(SlideEngine.render(slideData));
      } catch (err) {
        console.error(`SlideEngine: error rendering slide "${slideData.id}" (${slideData.layout}):`, err);
        const errSlide = document.createElement('div');
        errSlide.className = 'slide';
        errSlide.style.display = 'flex';
        errSlide.style.alignItems = 'center';
        errSlide.style.justifyContent = 'center';
        errSlide.style.background = '#fee';
        errSlide.style.color = '#c00';
        errSlide.textContent = `Error rendering "${slideData.layout}": ${err.message}`;
        container.appendChild(errSlide);
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => SlideEngine.boot());
