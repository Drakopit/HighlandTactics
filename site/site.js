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
      if (value == null) continue;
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
  // A block marked data-needs="donate newsletter" shows only if one of those links is set.
  for (const block of document.querySelectorAll('[data-needs]'))
    block.hidden = !block.dataset.needs.split(' ').some(name => site.links[name]);

  // The menu button on narrow screens opens and closes the page links.
  const menu = document.querySelector('[data-menu]');
  const nav = menu && document.getElementById(menu.getAttribute('aria-controls'));
  if (menu && nav) {
    const Open = open => {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    };
    menu.addEventListener('click', () => Open(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a')) Open(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') Open(false); });
  }

  /** Fills `list` with `entries` as `{ name, text }` cards (Guide page). */
  const cardList = (list, entries, className = 'card') => {
    for (const entry of entries) list.append(element('article', { class: className }, element('h3', {}, pick(entry, 'name')), element('p', {}, pick(entry, 'text'))));
  };
  /** A table: `head` labels, then one row of cells per entry. */
  const table = (list, head, rows) => {
    list.append(element('thead', {}, element('tr', {}, ...head.map(label => element('th', { scope: 'col' }, label)))));
    const body = element('tbody');
    for (const cells of rows) body.append(element('tr', {}, ...cells.map(cell => element('td', {}, cell))));
    list.append(body);
  };

  function Render() {
    // Calling cards: short on the home page; with the whole skill tree on the Classes page (data-classes="full").
    fill('classes', list => {
      const full = list.dataset.classes === 'full';
      for (const calling of site.classes) {
        const stats = element('dl', { class: 'stats' });
        const labels = (i18n && i18n.locale === 'pt-BR' && site.statLabels && site.statLabels.pt) || {};
        for (const [name, value] of Object.entries(calling.stats)) stats.append(element('dt', {}, labels[name] || name), element('dd', {}, String(value)));
        let skills = null;
        if (full && calling.skills) {
          skills = element('ol', { class: 'skills' });
          for (const skill of calling.skills)
            skills.append(element('li', { class: skill.kind },
              element('strong', {}, pick(skill, 'name')),
              element('span', { class: 'kind' }, t(skill.kind === 'passive' ? 'classes.passive' : 'classes.active')),
              element('p', {}, pick(skill, 'text'))));
        }
        list.append(element('article', { class: 'calling', id: full ? calling.id : null, style: `--accent:${calling.color}` },
          element('div', { class: `emblem ${calling.id}`, 'aria-hidden': 'true' }),
          element(full ? 'h2' : 'h3', {}, pick(calling, 'name')),
          element('p', { class: 'role' }, pick(calling, 'role')),
          element('p', {}, pick(calling, 'text')),
          stats,
          skills ? element('h3', { class: 'skills-title' }, t('classes.skills')) : null,
          skills));
      }
    });

    // Guide page.
    const guide = window.HighlandGuide;
    if (guide) {
      fill('guide-start', list => guide.start.forEach((step, index) => list.append(element('li', { class: 'era' },
        element('span', { class: 'era-number', 'aria-hidden': 'true' }, String(index + 1)),
        element('div', {}, element('h3', {}, pick(step, 'name')), element('p', {}, pick(step, 'text')))))));
      fill('guide-controls', list => cardList(list, guide.controls));
      fill('guide-conditions', list => {
        for (const condition of guide.conditions) list.append(element('div', {}, element('dt', {}, pick(condition, 'name')), element('dd', {}, pick(condition, 'text'))));
      });
      fill('guide-milestones', list => table(list, [t('guide.level'), t('guide.reward')], guide.milestones.map(entry => [String(entry.level), pick(entry, 'text')])));
      fill('guide-chapters', list => {
        for (const chapter of guide.chapters) {
          const quests = element('ul');
          for (const quest of pick(chapter, 'quests')) quests.append(element('li', {}, quest));
          list.append(element('article', { class: 'card' }, element('h3', {}, pick(chapter, 'name')), quests));
        }
      });
      fill('guide-depths', list => table(list, [t('guide.crypt.depth'), t('guide.crypt.opens'), t('guide.crypt.rooms'), t('guide.crypt.reward')],
        guide.depths.map(entry => [String(entry.depth), pick(entry, 'opens'), entry.rooms, pick(entry, 'reward')])));
      fill('guide-faq', list => {
        for (const question of guide.faq) list.append(element('details', {}, element('summary', {}, pick(question, 'name')), element('p', {}, pick(question, 'text'))));
      });
    }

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

    // News and patch notes: data-news="2" shows the newest two (home page); no number shows them all.
    fill('news', list => {
      for (const item of site.news.slice(0, Number(list.dataset.news) || undefined))
        list.append(element('article', { class: 'post' }, element('time', {}, item.date), element('h3', {}, pick(item, 'title')), element('p', {}, pick(item, 'body'))));
    });
    fill('patches', list => {
      for (const patch of site.patches.slice(0, Number(list.dataset.patches) || undefined)) {
        const lines = element('ul');
        for (const line of pick(patch, 'lines')) lines.append(element('li', {}, line));
        list.append(element('article', { class: 'post' }, element('time', {}, pick(patch, 'date')), element('h3', {}, patch.version), lines));
      }
    });
    // Each button goes straight to its file in the newest release once that is known, else to the releases page.
    fill('downloads', list => {
      for (const build of site.downloads) {
        const asset = release && release.assets.find(entry => entry.name.endsWith(build.file));
        list.append(element('a', { class: 'download', href: asset ? asset.browser_download_url : site.links.releases },
          element('strong', {}, build.os), element('span', {}, pick(build, 'note'))));
      }
    });
    const version = document.querySelector('[data-release]');
    if (version && release) {
      version.textContent = t('downloads.latest').replace('{version}', release.tag_name);
      version.hidden = false;
    }
  }

  // The newest published release (prereleases included), read once per visit from GitHub's public API.
  let release = null;
  const ReleaseCacheMs = 5 * 60 * 1000;
  async function LoadRelease() {
    const CacheKey = 'highland-site-release';
    try {
      // Kept for a few minutes only: a tab left open across a release must not keep the old links.
      const cached = JSON.parse(sessionStorage.getItem(CacheKey) || 'null');
      if (cached && cached.at && Date.now() - cached.at < ReleaseCacheMs) return cached.release;
    }
    catch (error) { /* storage blocked */ }
    // The Site workflow writes release.json at deploy time; GitHub's API (60 calls an hour per
    // visitor) is only the fallback, for a site served without it.
    let newest = null;
    try {
      const local = await fetch(`${root}release.json`, { cache: 'no-cache' });
      if (local.ok) newest = await local.json();
    }
    catch (error) { /* not deployed with one */ }
    if (!newest) {
      const response = await fetch(site.releasesApi, { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) return null;
      newest = (await response.json()).find(entry => !entry.draft && entry.assets && entry.assets.length);
    }
    if (!newest || !newest.assets) return null;
    const found = { tag_name: newest.tag_name, assets: newest.assets.map(entry => ({ name: entry.name, browser_download_url: entry.browser_download_url })) };
    try { sessionStorage.setItem(CacheKey, JSON.stringify({ at: Date.now(), release: found })); }
    catch (error) { /* storage blocked */ }
    return found;
  }
  if (site.releasesApi && document.querySelector('[data-downloads]'))
    LoadRelease().then(found => { release = found; if (release) Render(); }).catch(() => { /* offline: the releases page still works */ });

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
