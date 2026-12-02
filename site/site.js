// Fills the page from config.js. Plain DOM, no dependencies; the page reads fine without it.
(function () {
  const site = window.HighlandSite;
  if (!site) return;
  const element = (tag, attributes = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (key === 'style') node.style.cssText = value;
      else node.setAttribute(key, value);
    }
    for (const child of children) node.append(child);
    return node;
  };

  for (const link of document.querySelectorAll('[data-link]')) {
    const href = site.links[link.dataset.link];
    if (href) link.href = href;
    else link.hidden = true;
  }

  const classes = document.querySelector('[data-classes]');
  for (const calling of site.classes) {
    const stats = element('dl', { class: 'stats' });
    for (const [name, value] of Object.entries(calling.stats)) stats.append(element('dt', {}, name), element('dd', {}, String(value)));
    classes.append(element('article', { class: 'calling', style: `--accent:${calling.color}` },
      element('div', { class: `emblem ${calling.id}`, 'aria-hidden': 'true' }),
      element('h3', {}, calling.name),
      element('p', { class: 'role' }, calling.role),
      element('p', {}, calling.text),
      stats));
  }

  const news = document.querySelector('[data-news]');
  for (const item of site.news)
    news.append(element('article', { class: 'post' }, element('time', {}, item.date), element('h3', {}, item.title), element('p', {}, item.body)));
  const patches = document.querySelector('[data-patches]');
  for (const patch of site.patches) {
    const list = element('ul');
    for (const line of patch.lines) list.append(element('li', {}, line));
    patches.append(element('article', { class: 'post' }, element('time', {}, patch.date), element('h3', {}, patch.version), list));
  }

  const downloads = document.querySelector('[data-downloads]');
  for (const build of site.downloads)
    downloads.append(element('a', { class: 'download', href: site.links.releases },
      element('strong', {}, build.os), element('span', {}, build.note)));

  document.querySelector('[data-year]').textContent = String(new Date().getFullYear());
})();
