// Enhances the static pages (scripts/build-site.mjs writes them in English): switches language by
// re-rendering the data-driven blocks with render.js, loads the newest release for the Downloads
// links, runs the menu, the Updates tabs and opens the section a link points at. Plain DOM, no
// dependencies; without it every page still reads, links and navigates.
(function () {
  const site = window.HighlandSite;
  const i18n = window.HighlandI18n;
  const render = window.HighlandRender;
  if (!site || !i18n || !render) return;
  const root = document.documentElement.dataset.root || '';

  // ── Links and optional blocks ─────────────────────────────────────────────────
  for (const link of document.querySelectorAll('[data-link]')) {
    const href = site.links[link.dataset.link];
    if (href) link.href = href;
    else link.hidden = true;
  }
  // A block marked data-needs="donate newsletter" shows only if one of those links is set.
  for (const block of document.querySelectorAll('[data-needs]'))
    block.hidden = !block.dataset.needs.split(' ').some(name => site.links[name]);

  // ── Menu (narrow screens): Esc closes it and gives focus back to the button ──
  const menu = document.querySelector('[data-menu]');
  const nav = menu && document.getElementById(menu.getAttribute('aria-controls'));
  if (menu && nav) {
    const Open = (open, restoreFocus) => {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
      if (!open && restoreFocus) menu.focus();
    };
    menu.addEventListener('click', () => Open(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a')) Open(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') Open(false, true);
    });
    // Closing when focus leaves the open menu keeps hidden links out of the tab order.
    nav.addEventListener('focusout', event => {
      if (menu.getAttribute('aria-expanded') === 'true' && event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget !== menu) Open(false);
    });
  }

  // ── Data-driven blocks ────────────────────────────────────────────────────────
  let release = null;
  let releaseState = document.querySelector('[data-render="downloads"], [data-render="release-line"]') ? 'loading' : 'none';
  function Render(names) {
    const blocks = render.Blocks({
      site, game: window.HighlandGame, lore: window.HighlandLore, guide: window.HighlandGuide,
      locale: i18n.locale, T: (key, values) => i18n.T(key, values), root, release, releaseState,
    });
    for (const node of document.querySelectorAll('[data-render]')) {
      const name = node.dataset.render;
      if ((names && !names.includes(name)) || !blocks[name]) continue;
      // Keep what the visitor opened or closed across a language switch.
      const open = [...node.querySelectorAll('details[id]')].map(detail => [detail.id, detail.open]);
      node.innerHTML = render.ToHtml(blocks[name]());
      for (const [id, state] of open) { const detail = document.getElementById(id); if (detail) detail.open = state; }
    }
    MarkSuggested();
  }

  // The visitor's platform, to mark (never to choose for them) the matching downloads.
  function MarkSuggested() {
    const agent = navigator.userAgent || '';
    const platform = /Android/i.test(agent) ? 'android' : /iPhone|iPad|iPod/i.test(agent) ? 'ios' : /Mac/i.test(agent) ? 'macos' : /Win/i.test(agent) ? 'windows' : /Linux/i.test(agent) ? 'linux' : '';
    const section = platform && document.querySelector(`.platform#${platform}`);
    if (!section || section.querySelector('.suggested')) return;
    section.classList.add('is-suggested');
    const badge = document.createElement('span');
    badge.className = 'tag suggested';
    badge.textContent = i18n.T('downloads.suggested');
    section.querySelector('h3').append(' ', badge);
  }

  // ── Newest release (Downloads) ────────────────────────────────────────────────
  // The Site workflow writes release.json at deploy time; GitHub's API (60 calls an hour per
  // visitor) is only the fallback, for a site served without it.
  async function LoadRelease() {
    try {
      const local = await fetch(`${root}release.json`, { cache: 'no-cache' });
      if (local.ok) {
        const found = await local.json();
        if (found) return found;
      }
    }
    catch (error) { /* not deployed with one */ }
    const response = await fetch(site.releasesApi, { headers: { Accept: 'application/vnd.github+json' } });
    if (!response.ok) return null;
    return render.PickRelease(await response.json());
  }
  if (releaseState === 'loading') {
    LoadRelease()
      .then(found => { release = found && found.assets ? found : null; })
      .catch(() => { release = null; })
      .then(() => { releaseState = release ? 'ready' : 'none'; Render(['downloads', 'release-line']); });
  }

  // ── Updates tabs (WAI-ARIA tabs pattern; the URL hash keeps the choice) ──────
  const tablist = document.querySelector('[data-tabs]');
  const tabs = tablist ? [...tablist.querySelectorAll('[role="tab"]')] : [];
  function Select(tab, focus) {
    for (const other of tabs) {
      const selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      other.tabIndex = selected ? 0 : -1;
      document.getElementById(other.getAttribute('aria-controls')).hidden = !selected;
    }
    if (focus) tab.focus();
  }
  if (tablist) {
    tablist.hidden = false;
    for (const panel of document.querySelectorAll('.tabpanel')) {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('tabindex', '0');
      panel.setAttribute('aria-labelledby', `tab-${panel.id}`);
      panel.querySelector('h2').classList.add('visually-hidden');
    }
    tablist.addEventListener('click', event => {
      const tab = event.target.closest('[role="tab"]');
      if (!tab) return;
      Select(tab);
      history.pushState(null, '', `#${tab.getAttribute('aria-controls')}`);
    });
    tablist.addEventListener('keydown', event => {
      const index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const tab = tabs[(next + tabs.length) % tabs.length];
      Select(tab, true);
      history.replaceState(null, '', `#${tab.getAttribute('aria-controls')}`);
    });
  }

  // ── Deep links: open the tab, the <details> and every parent the target sits in ─
  function Reveal(scroll) {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (tablist) {
      const panel = target && (target.classList.contains('tabpanel') ? target : target.closest('.tabpanel'));
      Select(tabs.find(entry => entry.getAttribute('aria-controls') === (panel ? panel.id : 'news')) || tabs[0]);
    }
    if (!target) return;
    for (let node = target; node; node = node.parentElement) if (node.tagName === 'DETAILS') node.open = true;
    if (scroll) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  window.addEventListener('hashchange', () => Reveal(true));
  window.addEventListener('popstate', () => Reveal(false));

  // ── Language ──────────────────────────────────────────────────────────────────
  i18n.OnChange(() => Render());
  if (i18n.locale !== 'en') i18n.Apply(); // the HTML ships in English
  else MarkSuggested();
  Reveal(true);
})();
