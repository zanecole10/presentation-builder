SlideEngine.registerLayout('thank-you', function (content) {
  const { el, backgroundImage, slideNumber, footer } = SlideEngine.helpers;

  const slide = el('div', 'slide', {});

  // Background image
  if (content.backgroundImage) {
    slide.appendChild(backgroundImage(content.backgroundImage));
  }

  // White inset border frame
  slide.appendChild(el('div', 'cover-border', {}));

  // Title box (white background accent)
  const titleBox = el('div', 'thankyou-title-box', {});
  const titleText = el('div', '', {
    fontSize: '54px',
    fontWeight: '700',
    color: '#004960',
    lineHeight: '1.1',
  }, content.title);
  titleBox.appendChild(titleText);
  slide.appendChild(titleBox);

  // Footer bar with locations
  const footerBar = el('div', 'thankyou-footer-bar', {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  });

  // Brand logo (left side of footer bar)
  if (content.brandLogo) {
    const brandLogo = el('img', '', {
      height: '40px',
      flexShrink: '0',
      marginRight: '8px',
    });
    brandLogo.src = content.brandLogo.src;
    footerBar.appendChild(brandLogo);
  }

  // Location entries
  if (content.locations && content.locations.length) {
    content.locations.forEach(function (loc) {
      const locationDiv = el('div', '', {
        flex: '1',
        minWidth: '0',
      });
      const cityEl = el('div', 'thankyou-location', {}, loc.city);
      const detailEl = el('div', 'thankyou-location-detail', {}, loc.detail);
      locationDiv.appendChild(cityEl);
      locationDiv.appendChild(detailEl);
      footerBar.appendChild(locationDiv);
    });
  }

  slide.appendChild(footerBar);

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
