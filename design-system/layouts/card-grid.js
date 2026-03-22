SlideEngine.registerLayout('card-grid', function (content) {
  const { el, breadcrumb, slideNumber, footer } = SlideEngine.helpers;

  const slide = el('div', 'slide', {}, '');

  slide.appendChild(breadcrumb(content.breadcrumb));

  const title = el('div', 'slide-title', {}, content.title);
  slide.appendChild(title);

  const grid = el('div', 'card-grid', {}, '');

  const headerModifierMap = {
    primary: '',
    secondary: 'card-header--secondary',
    grey: 'card-header--grey',
  };

  (content.cards || []).forEach(function (card) {
    const cardClasses = [
      'card',
      'card--col-' + card.col,
      'card--row-' + card.row,
    ].join(' ');
    const cardEl = el('div', cardClasses, {}, '');

    const headerModifier = headerModifierMap[card.headerColor] || '';
    const headerClasses = ['card-header', headerModifier].filter(Boolean).join(' ');
    const headerEl = el('div', headerClasses, {}, '');

    const headerText = el('span', 'card-header-text', {}, card.headerText);
    headerEl.appendChild(headerText);
    cardEl.appendChild(headerEl);

    const bodyEl = el('div', 'card-body', {}, '');
    const ul = el('ul', '', {}, '');
    (card.body || []).forEach(function (item) {
      const li = el('li', '', {}, item);
      ul.appendChild(li);
    });
    bodyEl.appendChild(ul);
    cardEl.appendChild(bodyEl);

    grid.appendChild(cardEl);
  });

  slide.appendChild(grid);
  slide.appendChild(slideNumber(content.slideNumber));
  slide.appendChild(footer(content.confidential));

  return slide;
});
