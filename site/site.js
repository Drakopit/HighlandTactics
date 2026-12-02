// Fills the pages from config.js and lore.js in the visitor's language (i18n.js). Plain DOM, no
// dependencies; each page reads fine without it, and each part fills only if the page has it.
(function () {
  const site = window.HighlandSite;
  if (!site) return;
  const lore = window.HighlandLore;
  const i18n = window.HighlandI18n;
  const pick = (entry, field) => (i18n ? i18n.Pick(entry, field) : entry[field]);
  const t = key => (i18n ? i18n.T(key) : key);
  // Links between pages: the home page is one folder up from lore/ and worlds/.
  const root = document.documentElement.dataset.root || '';
  const element = (tag, attributes = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (key === 'style') node.style.cssText = value;
      else node.setAttribute(key, value);
    }
    for (const child of children) if (child != null) node.append(child);
    return node;
  };
  /** Refills the element marked `data-<name>` with `build(list)`, if the page has one. */
  const fill = (name, build) => {
    const list = document.querySelector(`[data-${name}]`);
    if (!list) return;
    list.replaceChildren();
    build(list);
  };

  for (const link of document.querySelectorAll('[data-link]')) {
    const href = site.links[link.dataset.link];
    if (href) link.href = href;
    else link.hidden = true;
  }

  function Render() {
    fill('classes', list => {
      for (const calling of site.classes) {
        const stats = element('dl', { class: 'stats' });
        const labels = (i18n && i18n.locale === 'pt-BR' && site.statLabels && site.statLabels.pt) || {};
        for (const [name, value] of Object.entries(calling.stats)) stats.append(element('dt', {}, labels[name] || name), element('dd', {}, String(value)));
        list.append(element('article', { class: 'calling', style: `--accent:${calling.color}` },
          element('div', { class: `emblem ${calling.id}`, 'aria-hidden': 'true' }),
          element('h3', {}, pick(calling, 'name')),
          element('p', { class: 'role' }, pick(calling, 'role')),
          element('p', {}, pick(calling, 'text')),
          stats));
      }
    });

    fill('regions', list => {
      for (const region of site.regions || [])
        list.append(element('article', { class: `region ${region.id}` },
          element('h3', {}, element('a', { href: `${root}worlds/#${region.id}` }, pick(region, 'name'))),
          element('p', { class: 'level' }, pick(region, 'level')),
          element('p', {}, pick(region, 'text'))));
    });

    // Worlds page: a jump list, then one section per zone.
    fill('zone-jump', list => {
      for (const region of site.regions || []) list.append(element('a', { href: `#${region.id}` }, pick(region, 'name')));
    });
    fill('zones', list => {
      for (const region of site.regions || []) {
        const facts = element('div', { class: 'zone-facts' });
        for (const [field, label] of [['dangers', 'worlds.dangers'], ['people', 'worlds.people']]) {
          const values = pick(region, field) || [];
          if (!values.length) continue;
          const items = element('ul');
          for (const value of values) items.append(element('li', {}, value));
          facts.append(element('div', {}, element('h3', {}, t(label)), items));
        }
        list.append(element('article', { class: `zone region ${region.id}`, id: region.id },
          element('p', { class: 'level' }, pick(region, 'level')),
          element('h2', {}, pick(region, 'name')),
          element('p', { class: 'subtitle' }, pick(region, 'text')),
          element('p', {}, pick(region, 'story')),
          facts));
      }
    });

    // Lore page.
    if (lore) {
      fill('eras', list => lore.eras.forEach((era, index) => list.append(element('li', { class: 'era' },
        element('span', { class: 'era-number', 'aria-hidden': 'true' }, String(index + 1)),
        element('div', {}, element('h3', {}, pick(era, 'name')), element('p', {}, pick(era, 'text')))))));
      const cards = (name, entries, className, extra) => fill(name, list => {
        for (const entry of entries)
          list.append(element('article', { class: `${className}${entry.id ? ` ${entry.id}` : ''}` },
            element('h3', {}, pick(entry, 'name')), extra ? extra(entry) : null, element('p', {}, pick(entry, 'text'))));
      });
      cards('principles', lore.principles, 'card principle');
      cards('covenant', lore.covenant, 'card principle');
      cards('peoples', lore.peoples, 'card');
      cards('factions', lore.factions, 'card faction-card', entry => element('p', { class: 'level' }, `${t('factions.goal')}: ${pick(entry, 'goal')}`));
      cards('characters', lore.characters, 'card', entry => element('p', { class: 'level' }, pick(entry, 'place')));
      fill('questions', list => { for (const question of lore.questions) list.append(element('li', {}, pick(question, 'text'))); });
    }

    fill('news', list => {
      for (const item of site.news)
        list.append(element('article', { class: 'post' }, element('time', {}, item.date), element('h3', {}, pick(item, 'title')), element('p', {}, pick(item, 'body'))));
    });
    fill('patches', list => {
      for (const patch of site.patches) {
        const lines = element('ul');
        for (const line of pick(patch, 'lines')) lines.append(element('li', {}, line));
        list.append(element('article', { class: 'post' }, element('time', {}, pick(patch, 'date')), element('h3', {}, patch.version), lines));
      }
    });
    fill('downloads', list => {
      for (const build of site.downloads)
        list.append(element('a', { class: 'download', href: site.links.releases },
          element('strong', {}, build.os), element('span', {}, pick(build, 'note'))));
    });
  }

  if (i18n) {
    i18n.OnChange(Render);
    i18n.Apply();
  }
  else Render();

  // A link such as worlds/#ashen-ridge points at a section this script just built.
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.scrollIntoView();

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
