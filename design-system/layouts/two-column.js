SlideEngine.registerLayout('two-column', function (content) {
  const slide = SlideEngine.helpers.el('div', 'slide', {}, '');

  slide.appendChild(SlideEngine.helpers.watermark());
  slide.appendChild(SlideEngine.helpers.breadcrumb(content.breadcrumb, content.breadcrumbVariant));

  const title = SlideEngine.helpers.el('h2', 'two-col__title', {}, content.title);
  slide.appendChild(title);

  const container = SlideEngine.helpers.el('div', 'two-col', {}, '');

  const leftCol = SlideEngine.helpers.el('div', 'two-col__col two-col__col--left', {}, '');
  leftCol.innerHTML = content.leftColumn;

  const rightCol = SlideEngine.helpers.el('div', 'two-col__col two-col__col--right', {}, '');
  rightCol.innerHTML = content.rightColumn;

  container.appendChild(leftCol);
  container.appendChild(rightCol);
  slide.appendChild(container);

  slide.appendChild(SlideEngine.helpers.slideNumber(content.slideNumber));
  slide.appendChild(SlideEngine.helpers.footer(content.confidential));

  return slide;
});
