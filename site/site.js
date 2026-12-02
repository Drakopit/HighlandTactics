// Fills the page from config.js in the visitor's language (i18n.js). Plain DOM, no dependencies;
// the page reads fine without it.
(function () {
  const site = window.HighlandSite;
  if (!site) return;
  const i18n = window.HighlandI18n;
  const pick = (entry, field) => (i18n ? i18n.Pick(entry, field) : entry[field]);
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

  function Render() {
    const classes = document.querySelector('[data-classes]');
    classes.replaceChildren();
    for (const calling of site.classes) {
      const stats = element('dl', { class: 'stats' });
      const labels = (i18n && i18n.locale === 'pt-BR' && site.statLabels && site.statLabels.pt) || {};
      for (const [name, value] of Object.entries(calling.stats)) stats.append(element('dt', {}, labels[name] || name), element('dd', {}, String(value)));
      classes.append(element('article', { class: 'calling', style: `--accent:${calling.color}` },
        element('div', { class: `emblem ${calling.id}`, 'aria-hidden': 'true' }),
        element('h3', {}, pick(calling, 'name')),
        element('p', { class: 'role' }, pick(calling, 'role')),
        element('p', {}, pick(calling, 'text')),
        stats));
    }

    const regions = document.querySelector('[data-regions]');
    if (regions) {
      regions.replaceChildren();
      for (const region of site.regions || [])
        regions.append(element('article', { class: `region ${region.id}` },
          element('h3', {}, pick(region, 'name')),
          element('p', { class: 'level' }, pick(region, 'level')),
          element('p', {}, pick(region, 'text'))));
    }

    const news = document.querySelector('[data-news]');
    news.replaceChildren();
    for (const item of site.news)
      news.append(element('article', { class: 'post' }, element('time', {}, item.date), element('h3', {}, pick(item, 'title')), element('p', {}, pick(item, 'body'))));
    const patches = document.querySelector('[data-patches]');
    patches.replaceChildren();
    for (const patch of site.patches) {
      const list = element('ul');
      for (const line of pick(patch, 'lines')) list.append(element('li', {}, line));
      patches.append(element('article', { class: 'post' }, element('time', {}, pick(patch, 'date')), element('h3', {}, patch.version), list));
    }

    const downloads = document.querySelector('[data-downloads]');
    downloads.replaceChildren();
    for (const build of site.downloads)
      downloads.append(element('a', { class: 'download', href: site.links.releases },
        element('strong', {}, build.os), element('span', {}, pick(build, 'note'))));
  }

  if (i18n) {
    i18n.OnChange(Render);
    i18n.Apply();
  }
  else Render();

  document.querySelector('[data-year]').textContent = String(new Date().getFullYear());
})();
