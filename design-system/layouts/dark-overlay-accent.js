SlideEngine.registerLayout('dark-overlay-accent', function (content) {
  const { el, backgroundImage, overlay, breadcrumb, slideNumber, footer, separator } = SlideEngine.helpers;

  const slide = el('div', 'slide', {});

  // Background image
  if (content.backgroundImage) {
    slide.appendChild(backgroundImage(content.backgroundImage));
  }

  // Dark gradient overlay
  slide.appendChild(overlay());

  // Breadcrumb
  if (content.breadcrumb) {
    const bc = breadcrumb(content.breadcrumb, 'dark');
    bc.style.position = 'absolute';
    bc.style.top = '8.67%';
    bc.style.left = '8.66%';
    slide.appendChild(bc);
  }

  // Headline
  if (content.headline) {
    const headline = el('div', 'slide-headline', {
      position: 'absolute',
      top: '15.14%',
      left: '8.66%',
      width: '87.72%',
      color: '#FFFFFF',
    }, content.headline);
    slide.appendChild(headline);
  }

  // Sub-statement
  if (content.subStatement) {
    const sub = el('div', '', {
      position: 'absolute',
      top: '29.07%',
      left: '8.66%',
      width: '87.72%',
      fontSize: '16px',
      fontWeight: '700',
      color: '#FFFFFF',
      zIndex: '4',
    }, content.subStatement);
    slide.appendChild(sub);
  }

  // Separator
  const sep = separator('short', 37.85);
  slide.appendChild(sep);

  // Accent items
  const itemTops = ['40.28%', '51.28%', '62.28%', '73.28%'];
  (content.accentItems || []).forEach(function (item, i) {
    const container = el('div', 'accent-item', {
      position: 'absolute',
      top: itemTops[i] || itemTops[itemTops.length - 1],
      left: '7.95%',
      width: '84%',
      zIndex: '4',
    });

    const bar = el('div', '', {
      position: 'absolute',
      left: '0',
      top: '0',
      width: '4px',
      height: '100%',
      background: '#FF4D7F',
    });
    container.appendChild(bar);

    const heading = el('div', '', {
      marginLeft: '1.58%',
      fontSize: '14px',
      fontWeight: '700',
      color: '#FFFFFF',
      lineHeight: '1.2',
    }, item.heading);
    container.appendChild(heading);

    const body = el('div', '', {
      marginLeft: '1.58%',
      marginTop: '0.3em',
      fontSize: '10.5px',
      color: '#FFFFFF',
      width: '59.89%',
      lineHeight: '1.4',
    }, item.body);

    container.appendChild(body);
    slide.appendChild(container);
  });

  // Slide number
  if (content.slideNumber) {
    slide.appendChild(slideNumber(content.slideNumber));
  }

  // Confidential footer
  if (content.confidential) {
    slide.appendChild(footer(content.confidential, 'dark'));
  }

  return slide;
});
