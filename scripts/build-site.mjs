// Writes the site's pages (site/**/index.html, sitemap.xml, robots.txt) from one shared shell
// (head, navigation, footer) and each page's body below, with the data-driven parts rendered by
// site/render.js from config.js, game-data.js, lore.js and guide.js, so every title, summary and
// main path is in the static HTML (English; site.js switches language in the browser).
//
//   node scripts/build-site.mjs           write the pages
//   node scripts/build-site.mjs --check   exit 1 if a committed page differs from what the data gives
//
// Deterministic: the same inputs give the same bytes. When site/release.json exists (the Site
// workflow writes it before this runs) the Downloads links point at that release's files in the
// static HTML too; the committed pages are built without it and check against that.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
export const Origin = 'https://highlandtactics.com';

/** Loads the site's browser scripts the way a page does, into one shared `window`. */
export function LoadSite({ release = undefined } = {}) {
    const context = { window: {}, location: { search: '' }, navigator: { languages: ['en'] }, localStorage: { getItem: () => null, setItem() {} }, URLSearchParams, Intl };
    context.globalThis = context;
    vm.createContext(context);
    for (const file of ['config.js', 'game-data.js', 'lore.js', 'guide.js', 'i18n.js', 'render.js'])
        vm.runInContext(readFileSync(path.join(site, file), 'utf8'), context, { filename: file });
    const { HighlandSite: config, HighlandGame: game, HighlandLore: lore, HighlandGuide: guide, HighlandI18n: i18n, HighlandRender: render } = context.window;
    const releaseFile = path.join(site, 'release.json');
    const found = release !== undefined ? release : existsSync(releaseFile) ? JSON.parse(readFileSync(releaseFile, 'utf8')) : null;
    return { config, game, lore, guide, i18n, render, release: found };
}

// Every page: its folder (served path), title key, description key, scripts it needs and body.
export const Pages = [
    { id: 'home', path: '', title: 'meta.title', description: 'meta.description', scripts: [] },
    { id: 'worlds', path: 'worlds/', title: 'worldspage.meta.title', description: 'worldspage.lead', scripts: ['game-data.js'] },
    { id: 'classes', path: 'classes/', title: 'classespage.meta.title', description: 'classespage.lead', scripts: ['game-data.js'] },
    { id: 'lore', path: 'lore/', title: 'lorepage.meta.title', description: 'lorepage.intro', scripts: ['lore.js'] },
    { id: 'guide', path: 'guide/', title: 'guidepage.meta.title', description: 'guidepage.lead', scripts: ['game-data.js', 'guide.js'] },
    { id: 'updates', path: 'updates/', title: 'updatespage.meta.title', description: 'updatespage.lead', scripts: [] },
    { id: 'downloads', path: 'downloads/', title: 'downloadspage.meta.title', description: 'downloadspage.lead', scripts: [] },
];
// The navigation, in order: [page id, label key]. Downloads is a page of its own (the home page
// keeps its #downloads summary for old links).
const Nav = [['worlds', 'nav.world'], ['classes', 'nav.classes'], ['lore', 'nav.lore'], ['guide', 'nav.guide'], ['updates', 'nav.updates'], ['downloads', 'nav.downloads']];

export function Build(options = {}) {
    const loaded = LoadSite(options);
    const { config, game, lore, guide, i18n, render, release } = loaded;
    const T = (key, values) => i18n.T(key, values, 'en');
    const e = render.Escape;
    const outputs = {};

    for (const page of Pages) {
        const rootPath = page.path ? '../' : '';
        const blocks = render.Blocks({ site: config, game, lore, guide, locale: 'en', T, root: rootPath, release, releaseState: release ? 'ready' : 'none' });
        /** A data-driven block: the element site.js refills, with the English HTML inside. */
        const R = (name, tag = 'div', attributes = '') => `<${tag} data-render="${name}"${attributes ? ` ${attributes}` : ''}>${Flatten(blocks[name]())}</${tag}>`;
        /** Static text with its language key. */
        const t = (key, tag = 'span', attributes = '') => `<${tag} data-i18n="${key}"${attributes ? ` ${attributes}` : ''}>${e(T(key))}</${tag}>`;
        const body = Bodies[page.id]({ R, t, T, e, config, game, root: rootPath, release });
        outputs[`${page.path}index.html`] = Shell({ page, body, T, e, rootPath, config, game });
    }
    // lastmod: the newest news or patch date, so the sitemap only changes when the content does.
    const lastmod = [...(config.news ?? []), ...(config.patches ?? [])].map(entry => entry.date).filter(Boolean).sort().at(-1);
    outputs['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${Pages.map(page => `  <url><loc>${Origin}/${page.path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}`
        + `<xhtml:link rel="alternate" hreflang="en" href="${Origin}/${page.path}?lang=en"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${Origin}/${page.path}?lang=pt-BR"/></url>`).join('\n')}\n</urlset>\n`;
    outputs['robots.txt'] = `User-agent: *\nAllow: /\nDisallow: /play/\nDisallow: /updates/latest.json\nDisallow: /release.json\nSitemap: ${Origin}/sitemap.xml\n`;
    return outputs;
}

const Flatten = value => (value && value.__html !== undefined ? value.__html : String(value ?? ''));

function Shell({ page, body, T, e, rootPath, config, game }) {
    const url = `${Origin}/${page.path}`;
    const navLinks = Nav.map(([id, key]) => {
        const target = Pages.find(entry => entry.id === id);
        return `<a href="${rootPath}${target.path}"${id === page.id ? ' aria-current="page"' : ''} data-i18n="${key}">${e(T(key))}</a>`;
    }).join('\n        ');
    const scripts = ['config.js', ...page.scripts, 'i18n.js', 'render.js', 'site.js'].map(file => `  <script src="${rootPath}${file}" defer></script>`).join('\n');
    return `<!doctype html>
<html lang="en" data-title="${page.title}" data-root="${rootPath}" data-page="${page.id}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(T(page.title))}</title>
  <meta name="description" data-i18n-attr="content:${page.description}" content="${e(T(page.description))}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${url}?lang=en">
  <link rel="alternate" hreflang="pt-BR" href="${url}?lang=pt-BR">
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Highland Tactics">
  <meta property="og:title" content="${e(T(page.title))}">
  <meta property="og:description" content="${e(T(page.description))}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${Origin}/assets/screenshot-battle.jpg">
  <meta property="og:image:width" content="1100">
  <meta property="og:image:height" content="800">
  <meta property="og:image:alt" content="${e(T('media.alt'))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0f1720">
  <link rel="icon" href="${rootPath}assets/icon-64.png" sizes="64x64" type="image/png">
  <link rel="icon" href="${rootPath}assets/icon-192.png" sizes="192x192" type="image/png">
  <link rel="apple-touch-icon" href="${rootPath}assets/apple-touch-icon.png">
  <link rel="stylesheet" href="${rootPath}styles.css">
${page.id === 'home' ? `  <link rel="preload" as="image" href="${rootPath}assets/screenshot-battle-1100.webp" imagesrcset="${rootPath}assets/screenshot-battle-640.webp 640w, ${rootPath}assets/screenshot-battle-1100.webp 1100w" imagesizes="(min-width: 960px) 50vw, 100vw" type="image/webp" fetchpriority="high">\n` : ''}${scripts}
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="skip">${e(T('skip'))}</a>
  <header class="topbar">
    <a class="brand" href="${rootPath || './'}" aria-label="${e(T('nav.home'))}" data-i18n-attr="aria-label:nav.home">
      <img src="${rootPath}assets/icon-64.png" alt="" width="32" height="32">
      <span>Highland <small>Tactics</small></span>
    </a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${e(T('nav.menu'))}" data-i18n-attr="aria-label:nav.menu" data-menu>
      <span class="bars" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="menu-label" data-i18n="nav.menu">${e(T('nav.menu'))}</span>
    </button>
    <nav id="site-nav" class="site-nav" aria-label="${e(T('nav.sections'))}" data-i18n-attr="aria-label:nav.sections">
        ${navLinks}
    </nav>
    <div class="locales" role="group" aria-label="${e(T('nav.language'))}" data-i18n-attr="aria-label:nav.language">
      <button type="button" data-locale="pt-BR" lang="pt-BR" aria-pressed="false">PT</button>
      <button type="button" data-locale="en" lang="en" aria-pressed="true">EN</button>
    </div>
    <a class="button primary small" href="${e(config.links.play)}" aria-label="${e(T('nav.play.label'))}" data-i18n-attr="aria-label:nav.play.label" data-i18n="nav.play">${e(T('nav.play'))}</a>
  </header>

  <main id="main" tabindex="-1">
${body}
  </main>

  <footer class="footer">
    <div class="wrap footer-grid">
      <p class="footer-brand"><strong>Highland Tactics</strong> <span data-i18n="footer.made">${e(T('footer.made'))}</span></p>
      <nav class="footer-links" aria-label="${e(T('nav.footer'))}" data-i18n-attr="aria-label:nav.footer">
        ${Nav.map(([id, key]) => `<a href="${rootPath}${Pages.find(entry => entry.id === id).path}" data-i18n="${key}">${e(T(key))}</a>`).join('\n        ')}
        <a href="${e(config.links.source)}" data-i18n="footer.source">${e(T('footer.source'))}</a>
        <a href="${e(config.links.issues)}" data-i18n="footer.issues">${e(T('footer.issues'))}</a>
      </nav>
      <p>Powered by <strong>GameForgeJS</strong> &amp; <strong>LostDreams</strong></p>
      <p class="fine">© 2026 Highland Tactics · <span data-game-ref title="HighlandTactics3D ${e(game.ref)}">game ${e(game.ref.slice(0, 7))}</span></p>
    </div>
  </footer>
</body>
</html>
`;
}

// Page bodies. `R(block)` is a data-driven block, `t(key)` a translated text node.
const Picture = (root, eager) => `<picture>
          <source type="image/webp" srcset="${root}assets/screenshot-battle-640.webp 640w, ${root}assets/screenshot-battle-1100.webp 1100w" sizes="(min-width: 960px) 50vw, 100vw">
          <img src="${root}assets/screenshot-battle-1100.jpg" srcset="${root}assets/screenshot-battle-640.jpg 640w, ${root}assets/screenshot-battle-1100.jpg 1100w" sizes="(min-width: 960px) 50vw, 100vw" width="1100" height="800" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="" data-i18n-attr="alt:media.alt">
        </picture>`;

const Bodies = {
    home: ({ R, t, T, e, config, root }) => `    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <h1>Highland Tactics</h1>
          ${t('hero.tagline', 'p', 'class="tagline"')}
          ${t('hero.text', 'p', 'class="lede"')}
          <div class="actions">
            <a class="button primary" href="${e(config.links.play)}" data-i18n="hero.play">${e(T('hero.play'))}</a>
            <a class="button" href="downloads/" data-i18n="hero.download">${e(T('hero.download'))}</a>
          </div>
          ${t('hero.status', 'p', 'class="status"')}
        </div>
        <figure class="shot hero-shot">
        ${Picture(root, true).replace('alt=""', `alt="${e(T('media.alt'))}"`)}
          ${t('media.caption', 'figcaption')}
        </figure>
      </div>
    </section>

    <section class="band" id="combat" aria-labelledby="combat-title">
      <div class="wrap">
        ${t('combat.title', 'h2', 'id="combat-title"')}
        ${t('combat.text', 'p', 'class="lead"')}
        <ol class="points">
          <li>${t('combat.point1.title', 'h3')}${t('combat.point1', 'p')}</li>
          <li>${t('combat.point2.title', 'h3')}${t('combat.point2', 'p')}</li>
          <li>${t('combat.point3.title', 'h3')}${t('combat.point3', 'p')}</li>
        </ol>
      </div>
    </section>

    <section class="band alt" id="explore" aria-labelledby="explore-title">
      <div class="wrap">
        ${t('explore.title', 'h2', 'id="explore-title"')}
        <div class="destinations">
          <article class="destination hearth">${t('explore.worlds.title', 'h3')}${t('explore.worlds', 'p')}<a class="more" href="worlds/" data-i18n="explore.worlds.link">${e(T('explore.worlds.link'))}</a></article>
          <article class="destination">${t('explore.classes.title', 'h3')}${t('explore.classes', 'p')}<a class="more" href="classes/" data-i18n="explore.classes.link">${e(T('explore.classes.link'))}</a></article>
          <article class="destination mist">${t('explore.guide.title', 'h3')}${t('explore.guide', 'p')}<a class="more" href="guide/" data-i18n="explore.guide.link">${e(T('explore.guide.link'))}</a></article>
        </div>
      </div>
    </section>

    <section class="band" id="news" aria-labelledby="news-title">
      <div class="wrap narrow">
        ${t('news.title', 'h2', 'id="news-title"')}
        ${R('home-news', 'article', 'class="post"')}
        <p><a class="more" href="updates/" data-i18n="more.updates">${e(T('more.updates'))}</a></p>
      </div>
    </section>

    <section class="band alt" id="downloads" aria-labelledby="downloads-title">
      <div class="wrap narrow">
        ${t('home.downloads.title', 'h2', 'id="downloads-title"')}
        ${R('release-line', 'p', 'class="release-line"')}
        ${t('home.downloads.text', 'p')}
        ${R('home-downloads', 'div')}
        <p><a class="more" href="downloads/" data-i18n="more.downloads">${e(T('more.downloads'))}</a></p>
      </div>
    </section>

    <section class="band" id="donate" data-needs="donate newsletter" hidden>
      <div class="wrap two">
        <div data-needs="donate">${t('donate.title', 'h2')}${t('donate.text', 'p')}<a class="button" data-link="donate" href="#" data-i18n="donate.button">${e(T('donate.button'))}</a></div>
        <div data-needs="newsletter">${t('newsletter.title', 'h2')}${t('newsletter.text', 'p')}<a class="button" data-link="newsletter" href="#" data-i18n="newsletter.button">${e(T('newsletter.button'))}</a></div>
      </div>
    </section>`,

    worlds: ({ R, t, T, e, config }) => `    <section class="page-head mist">
      <div class="wrap">
        ${t('worldspage.title', 'h1')}
        ${t('worldspage.lead', 'p', 'class="lead"')}
      </div>
    </section>

    <section class="band" aria-labelledby="route-title">
      <div class="wrap">
        ${t('route.title', 'h2', 'id="route-title"')}
        ${t('route.text', 'p', 'class="lead"')}
        ${R('route', 'div', 'class="route"')}
      </div>
    </section>

    <section class="band alt" aria-labelledby="index-title">
      <div class="wrap with-index">
        <nav class="index" aria-labelledby="index-title">
          ${t('worlds.index', 'h2', 'id="index-title" class="h4"')}
          ${R('zone-index', 'ol')}
        </nav>
        ${R('zones', 'div', 'class="zones"')}
      </div>
      <div class="wrap">
        <div class="actions">
          <a class="button primary" href="${e(config.links.play)}" data-i18n="hero.play">${e(T('hero.play'))}</a>
          <a class="button" href="../guide/" data-i18n="more.guide">${e(T('more.guide'))}</a>
          <a class="button" href="../lore/" data-i18n="more.lore">${e(T('more.lore'))}</a>
        </div>
      </div>
    </section>`,

    classes: ({ R, t, T, e, config, game }) => `    <section class="page-head">
      <div class="wrap">
        ${t('classespage.title', 'h1')}
        ${t('classespage.lead', 'p', 'class="lead"')}
        ${R('callings', 'div', 'class="callings"')}
      </div>
    </section>

    <section class="band alt" aria-labelledby="skills-title">
      <div class="wrap">
        ${t('classes.details.title', 'h2', 'id="skills-title"')}
        ${t('classes.details.text', 'p', 'class="lead"')}
        ${R('calling-details', 'div', 'class="sheets"')}
      </div>
    </section>

    <section class="band" id="mastery" aria-labelledby="mastery-title">
      <div class="wrap narrow">
        ${t('mastery.title', 'h2', 'id="mastery-title"')}
        ${R('mastery', 'div')}
        ${t('classes.next.title', 'h3')}
        ${t('classes.next.text', 'p')}
        <div class="actions">
          <a class="button primary" href="${e(config.links.play)}" data-i18n="hero.play">${e(T('hero.play'))}</a>
          <a class="button" href="../guide/" data-i18n="more.guide">${e(T('more.guide'))}</a>
        </div>
      </div>
    </section>`,

    guide: ({ R, t, T, e, config }) => `    <section class="page-head">
      <div class="wrap">
        ${t('guidepage.title', 'h1')}
        ${t('guidepage.lead', 'p', 'class="lead"')}
      </div>
    </section>

    <section class="band" id="start" aria-labelledby="start-title">
      <div class="wrap narrow">
        ${t('guide.expedition.title', 'h2', 'id="start-title"')}
        ${t('guide.expedition.text', 'p', 'class="lead"')}
        ${R('expedition', 'ol', 'class="steps"')}
        <div class="actions"><a class="button primary" href="${e(config.links.play)}" data-i18n="hero.play">${e(T('hero.play'))}</a></div>
      </div>
    </section>

    <section class="band alt" id="turn" aria-labelledby="turn-title">
      <div class="wrap two">
        <div>
          ${t('guide.turn.title', 'h2', 'id="turn-title"')}
          ${t('guide.turn.text', 'p', 'class="lead"')}
          ${R('turn', 'ol', 'class="steps"')}
        </div>
        <figure class="shot">
        ${Picture('../', false)}
          ${t('media.caption', 'figcaption')}
        </figure>
      </div>
    </section>

    <section class="band" id="reference" aria-labelledby="reference-title">
      <div class="wrap narrow">
        ${t('guide.reference.title', 'h2', 'id="reference-title"')}
        ${t('guide.reference.text', 'p', 'class="lead"')}
        <details class="section" id="controls"><summary>${t('guide.controls.title', 'span')}</summary>${t('guide.controls.text', 'p')}${R('controls', 'dl', 'class="defs"')}</details>
        <details class="section" id="conditions"><summary>${t('guide.conditions.title', 'span')}</summary>${t('guide.conditions.text', 'p')}${R('conditions', 'dl', 'class="defs"')}</details>
        <details class="section" id="progress"><summary>${t('guide.progress.title', 'span')}</summary>${R('progress', 'div')}<p><a class="more" href="../classes/#mastery" data-i18n="mastery.title">${e(T('mastery.title'))}</a></p></details>
        <details class="section" id="quests"><summary>${t('guide.quests.title', 'span')}</summary>${t('guide.quests.text', 'p')}${R('chapters', 'div', 'class="chapters"')}</details>
        <details class="section" id="crypt"><summary>${t('guide.crypt.title', 'span')}</summary>${t('guide.crypt.text', 'p')}${R('depths', 'div')}<p><a class="more" href="../worlds/#sunken-crypt" data-i18n="explore.worlds.link">${e(T('explore.worlds.link'))}</a></p></details>
      </div>
    </section>

    <section class="band alt" id="faq" aria-labelledby="faq-title">
      <div class="wrap narrow">
        ${t('guide.faq.title', 'h2', 'id="faq-title"')}
        ${R('faq', 'div', 'class="stack"')}
        <div class="actions">
          <a class="button primary" href="${e(config.links.play)}" data-i18n="hero.play">${e(T('hero.play'))}</a>
          <a class="button" href="../classes/" data-i18n="explore.classes.link">${e(T('explore.classes.link'))}</a>
          <a class="button" href="../downloads/" data-i18n="hero.download">${e(T('hero.download'))}</a>
        </div>
      </div>
    </section>`,

    lore: ({ R, t, T, e }) => `    <section class="page-head mist">
      <div class="wrap narrow">
        ${t('lore.title', 'h1')}
        ${t('lorepage.intro', 'p', 'class="lead"')}
        ${t('lore.legion', 'p')}
        ${t('lore.village', 'p')}
        <nav class="chips" aria-labelledby="lore-index">
          ${t('lore.index', 'h2', 'id="lore-index" class="h4"')}
          <a href="#eras" data-i18n="eras.title">${e(T('eras.title'))}</a>
          <a href="#legion" data-i18n="legion.title">${e(T('legion.title'))}</a>
          <a href="#principles" data-i18n="principles.title">${e(T('principles.title'))}</a>
          <a href="#covenant" data-i18n="covenant.title">${e(T('covenant.title'))}</a>
          <a href="#peoples" data-i18n="peoples.title">${e(T('peoples.title'))}</a>
          <a href="#characters" data-i18n="characters.title">${e(T('characters.title'))}</a>
          <a href="#questions" data-i18n="questions.title">${e(T('questions.title'))}</a>
        </nav>
      </div>
    </section>

    <section class="band" aria-labelledby="note-title">
      <div class="wrap narrow">
        <aside class="note">${t('lore.note.title', 'h2', 'id="note-title" class="h4"')}${t('lore.note', 'p')}</aside>
      </div>
    </section>

    <section class="band" id="eras" aria-labelledby="eras-title">
      <div class="wrap narrow">
        ${t('eras.title', 'h2', 'id="eras-title"')}
        ${t('eras.text', 'p', 'class="lead"')}
        ${R('eras', 'ol', 'class="steps"')}
      </div>
    </section>

    <section class="band alt" id="legion" aria-labelledby="legion-title">
      <div class="wrap narrow">
        ${t('legion.title', 'h2', 'id="legion-title"')}
        ${t('legion.p1', 'p')}
        ${t('legion.p2', 'p')}
        ${t('legion.p3', 'p')}
      </div>
    </section>

    <section class="band" id="principles" aria-labelledby="principles-title">
      <div class="wrap">
        ${t('principles.title', 'h2', 'id="principles-title"')}
        ${t('principles.text', 'p', 'class="lead"')}
        ${R('principles', 'div', 'class="cards"')}
      </div>
    </section>

    <section class="band alt" id="covenant" aria-labelledby="covenant-title">
      <div class="wrap">
        ${t('covenant.title', 'h2', 'id="covenant-title"')}
        ${t('covenant.text', 'p', 'class="lead"')}
        ${R('covenant', 'div', 'class="cards"')}
      </div>
    </section>

    <section class="band" id="peoples" aria-labelledby="peoples-title">
      <div class="wrap">
        ${t('peoples.title', 'h2', 'id="peoples-title"')}
        ${t('peoples.text', 'p', 'class="lead"')}
        ${R('peoples', 'div', 'class="cards"')}
        ${t('factions.text', 'p', 'class="lead"')}
        ${R('factions', 'div', 'class="stack"')}
      </div>
    </section>

    <section class="band alt" id="characters" aria-labelledby="characters-title">
      <div class="wrap">
        ${t('characters.title', 'h2', 'id="characters-title"')}
        ${t('characters.text', 'p', 'class="lead"')}
        ${R('characters', 'div', 'class="cards"')}
      </div>
    </section>

    <section class="band" id="questions" aria-labelledby="questions-title">
      <div class="wrap narrow">
        ${t('questions.title', 'h2', 'id="questions-title"')}
        ${t('questions.text', 'p', 'class="lead"')}
        ${R('questions', 'ul', 'class="questions"')}
        <div class="actions">
          <a class="button" href="../worlds/" data-i18n="explore.worlds.link">${e(T('explore.worlds.link'))}</a>
        </div>
      </div>
    </section>`,

    updates: ({ R, t, T, e }) => `    <section class="page-head">
      <div class="wrap narrow">
        ${t('updatespage.title', 'h1')}
        ${t('updatespage.lead', 'p', 'class="lead"')}
        ${R('latest-patch', 'article', 'class="latest"')}
      </div>
    </section>

    <section class="band alt" aria-label="${e(T('updates.tabs'))}" data-i18n-attr="aria-label:updates.tabs">
      <div class="wrap narrow">
        <div class="tablist" role="tablist" aria-label="${e(T('updates.tabs'))}" data-i18n-attr="aria-label:updates.tabs" hidden data-tabs>
          <button type="button" role="tab" id="tab-news" aria-controls="news" aria-selected="true" data-i18n="tab.news">${e(T('tab.news'))}</button>
          <button type="button" role="tab" id="tab-patches" aria-controls="patches" aria-selected="false" tabindex="-1" data-i18n="tab.patches">${e(T('tab.patches'))}</button>
        </div>
        <section id="news" class="tabpanel" aria-labelledby="news-heading">
          ${t('tab.news', 'h2', 'id="news-heading"')}
          ${R('news-list', 'div', 'class="stack"')}
        </section>
        <section id="patches" class="tabpanel" aria-labelledby="patches-heading">
          ${t('tab.patches', 'h2', 'id="patches-heading"')}
          ${R('patch-list', 'div', 'class="stack"')}
        </section>
        ${t('updates.archive', 'p', 'class="fine"')}
      </div>
    </section>`,

    downloads: ({ R, t, T, e, config }) => `    <section class="page-head">
      <div class="wrap">
        ${t('downloadspage.title', 'h1')}
        ${t('downloadspage.lead', 'p', 'class="lead"')}
        ${R('release-line', 'p', 'class="release-line"')}
        <aside class="note browser-note">
          ${t('downloads.browser.title', 'h2', 'class="h4"')}
          ${t('downloads.browser', 'p')}
          <a class="button primary" href="${e(config.links.play)}" data-i18n="hero.play">${e(T('hero.play'))}</a>
        </aside>
      </div>
    </section>

    <section class="band alt" aria-labelledby="formats-title">
      <div class="wrap">
        <h2 id="formats-title" class="visually-hidden" data-i18n="nav.downloads">${e(T('nav.downloads'))}</h2>
        ${R('downloads', 'div', 'class="platforms"')}
        ${t('downloads.fine', 'p', 'class="fine"')}
        <p><a class="more" href="${e(config.links.releases)}" data-i18n="downloads.all">${e(T('downloads.all'))}</a></p>
      </div>
    </section>`,
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
    const check = process.argv.includes('--check');
    // --check compares with pages built without a release.json, like the committed ones.
    const outputs = Build(check ? { release: null } : {});
    const stale = [];
    for (const [file, text] of Object.entries(outputs)) {
        const target = path.join(site, file);
        if (check) { if (!existsSync(target) || readFileSync(target, 'utf8') !== text) stale.push(file); continue; }
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, text);
    }
    if (check && stale.length) {
        console.error(`✖ out of date (run node scripts/build-site.mjs): ${stale.join(', ')}`);
        process.exit(1);
    }
    console.log(check ? `Pages up to date: ${Object.keys(outputs).length} files.` : `Wrote ${Object.keys(outputs).length} files into site/.`);
}
