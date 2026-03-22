SlideEngine.registerLayout('cover', function (content) {
  const { el, backgroundImage } = SlideEngine.helpers;

  const slide = el('div', 'slide', {});

  // Background image
  if (content.backgroundImage) {
    slide.appendChild(backgroundImage(content.backgroundImage));
  }

  // Geometric shapes
  slide.appendChild(el('div', 'cover-triangle', {}));
  slide.appendChild(el('div', 'cover-border', {}));
  slide.appendChild(el('div', 'cover-parallelogram-white', {}));
  slide.appendChild(el('div', 'cover-parallelogram-purple', {}));

  // Title
  const title = el('div', '', {
    position: 'absolute',
    left: '8.66%',
    top: '16.37%',
    width: '51.4%',
    fontSize: '44px',
    fontWeight: '400',
    color: 'white',
  }, content.title);
  slide.appendChild(title);

  // Subtitle
  const subtitle = el('div', '', {
    position: 'absolute',
    left: '8.66%',
    top: '39.17%',
    width: '41.34%',
    fontSize: '20px',
    fontWeight: '700',
    color: 'white',
  }, content.subtitle);
  slide.appendChild(subtitle);

  // "Prepared for" label
  if (content.preparedFor) {
    const label = el('div', '', {
      position: 'absolute',
      left: '8.66%',
      top: '70.76%',
      fontSize: '10px',
      color: 'white',
    }, content.preparedFor.label);
    slide.appendChild(label);

    // Client logo
    const clientLogo = el('img', '', {
      position: 'absolute',
      left: '8.66%',
      top: '75.46%',
      maxWidth: '13.55%',
      maxHeight: '10.31%',
    });
    clientLogo.src = content.preparedFor.logoSrc;
    slide.appendChild(clientLogo);
  }

  // Client logo 2
  if (content.clientLogo2) {
    const clientLogo2 = el('img', '', {
      position: 'absolute',
      left: '83.85%',
      top: '70.07%',
      maxWidth: '10.67%',
    });
    clientLogo2.src = content.clientLogo2.src;
    slide.appendChild(clientLogo2);
  }

  // Brand logo
  if (content.brandLogo) {
    const brandLogo = el('img', '', {
      position: 'absolute',
      left: '62.15%',
      top: '74.89%',
      width: '19.54%',
    });
    brandLogo.src = content.brandLogo.src;
    slide.appendChild(brandLogo);
  }

  return slide;
});
