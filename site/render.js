/**
 * The pages' data-driven parts, as HTML strings, from one place: scripts/build-site.mjs runs these
 * in Node to write the static English HTML every page ships with, and site.js runs the same
 * functions in the browser when the visitor switches language or the release loads. Plain
 * functions, no DOM: each block is `name(context)` → HTML.
 *
 * context: { site, game, lore, guide, locale, T(key, values), root, release, releaseState }
 *   site (config.js) editorial copy · game (game-data.js) the game's facts · release: the newest
 *   published release ({ tag_name, published_at, html_url, assets: [{ name, browser_download_url, size }] })
 *   or null; releaseState 'loading' | 'ready' | 'none'.
 */
(function (scope) {
  const Escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const html = (strings, ...values) => ({ __html: strings.reduce((out, part, index) => out + part + (index < values.length ? Flatten(values[index]) : ''), '') });
  const Flatten = value => Array.isArray(value) ? value.map(Flatten).join('') : value && value.__html !== undefined ? value.__html : Escape(value);
  /** Marks a string as already-safe HTML. */
  const raw = value => (value && value.__html !== undefined ? value : { __html: value });
  const join = list => raw(list.map(Flatten).join(''));

  /** A section id that is a valid, stable anchor for a version ("alpha 0.7.11" → "v0.7.11"). */
  const VersionId = version => `v${String(version).replace(/^[^0-9]*/, '')}`;

  /** The newest release worth linking: published (not a draft), with files. Prereleases count. */
  function PickRelease(list) {
    return (list || []).filter(entry => entry && !entry.draft && entry.assets && entry.assets.length)
      .sort((a, b) => String(b.published_at || '').localeCompare(String(a.published_at || '')))[0] || null;
  }
  /** The release file for a download format: the asset whose name ends with its suffix (never a .sig). */
  function MatchAsset(release, format) {
    if (!release || !release.assets) return null;
    return release.assets.find(asset => asset.name.endsWith(format.suffix) && !asset.name.endsWith('.sig')) || null;
  }

  function Blocks(context) {
    const { site, game, lore, guide, T, root = '' } = context;
    const pt = context.locale === 'pt-BR';
    const L = value => value == null ? '' : typeof value === 'string' ? value : pt ? (value.pt ?? value.en) : value.en;
    const P = (entry, field) => (pt && entry.pt && entry.pt[field] !== undefined ? entry.pt[field] : entry[field]);
    const Level = levels => !levels ? T('levels.safe') : levels.min === levels.max ? T('levels.one', { level: levels.min }) : T('levels.range', { min: levels.min, max: levels.max });
    const DateText = iso => {
      const [year, month, day] = String(iso).split('-').map(Number);
      if (!year || !month || !day) return iso;
      try { return new Intl.DateTimeFormat(pt ? 'pt-BR' : 'en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(year, month - 1, day)); }
      catch (error) { return iso; }
    };
    const Size = bytes => {
      if (!bytes) return '';
      const mb = bytes / 1048576;
      return `${new Intl.NumberFormat(pt ? 'pt-BR' : 'en', { maximumFractionDigits: mb < 10 ? 1 : 0 }).format(mb)} MB`;
    };
    const Region = id => game.zones.find(zone => zone.id === id);
    const Calling = id => game.callings.find(calling => calling.id === id);
    const Skill = (calling, id) => calling.skills.find(skill => skill.id === id);
    const Editorial = id => (site.regions || []).find(region => region.id === id) || {};
    const ItemList = items => items.map(entry => `${entry.count > 1 ? `${entry.count} × ` : ''}${L(entry.name)}`).join(', ');

    /** Where a region sits in the adventure: its step on the road and the zones that lead to it. */
    const Position = zone => {
      const index = game.zones.indexOf(zone);
      const from = game.zones.filter(other => other.exits.includes(zone.id) && other.id !== zone.id).map(other => L(other.name));
      if (!zone.levels) return T('worlds.position.town');
      return T(from.length ? 'worlds.position.from' : 'worlds.position.step', { step: index, total: game.zones.length - 1, from: from.join(T('list.or')) });
    };

    const List = (title, values) => values && values.length ? html`<details class="facet"><summary>${title} <span class="count">${values.length}</span></summary><ul>${values.map(value => html`<li>${value}</li>`)}</ul></details>` : '';

    const DungeonFacet = zone => {
      const dungeons = game.dungeons.filter(dungeon => dungeon.zone === zone.id);
      if (!dungeons.length) return '';
      return html`<details class="facet" id="${dungeons[0].id}"><summary>${T('worlds.dungeons')} <span class="count">${dungeons.length}</span></summary>${dungeons.map(dungeon => {
        const boss = dungeon.halls.find(hall => hall.boss);
        const depths = dungeon.depths.length;
        return html`<div class="dungeon"><h3 class="h4">${L(dungeon.name)}</h3>
          <p>${T('worlds.dungeon.summary', { halls: dungeon.halls.length, level: dungeon.minLevel })}${depths > 1 ? ` ${T('worlds.dungeon.depths', { depths, max: Math.max(...dungeon.depths[depths - 1].levels) })}` : ''}</p>
          <ol class="halls">${dungeon.halls.filter(hall => !hall.boss).map(hall => html`<li>${L(hall.name)} <span class="tag">${T('levels.one', { level: hall.level })}</span></li>`)}</ol>
          ${boss ? html`<details class="spoiler"><summary>${T('spoiler.boss')}</summary><p>${T('worlds.dungeon.boss', { hall: L(boss.name), level: boss.level })}${boss.firstClear.length ? ` ${T('worlds.dungeon.reward', { items: boss.firstClear.map(L).join(', ') })}` : ''}</p></details>` : ''}
        </div>`;
      })}</details>`;
    };

    const blocks = {
      // ── Worlds ────────────────────────────────────────────────────────────────
      route() {
        return join(['hearthvale', 'mistfell'].map(Region).filter(Boolean).map((zone, index) => html`
          <a class="route-stop" href="#${zone.id}">
            <span class="route-step">${index ? T('worlds.route.next') : T('worlds.route.start')}</span>
            <strong>${L(zone.name)}</strong>
            <span class="tag">${Level(zone.levels)}</span>
            <span class="route-text">${L(zone.subtitle)}</span>
          </a>`));
      },
      'zone-index'() {
        return join(game.zones.map(zone => html`<li><a href="#${zone.id}"><span>${L(zone.name)}</span> <span class="tag">${Level(zone.levels)}</span></a></li>`));
      },
      zones() {
        return join(game.zones.map(zone => {
          const entry = Editorial(zone.id);
          return html`<article class="zone" id="${zone.id}">
            <header>
              <p class="eyebrow">${Position(zone)}</p>
              <h2>${L(zone.name)}</h2>
              <p class="tag-row"><span class="tag">${Level(zone.levels)}</span></p>
              <p class="summary">${L(zone.subtitle)}</p>
            </header>
            ${entry.story ? html`<p class="story">${P(entry, 'story')}</p>` : ''}
            <div class="facets">
              ${raw(List(T('worlds.people'), P(entry, 'people') || []))}
              ${raw(List(T('worlds.dangers'), P(entry, 'dangers') || []))}
              ${raw(DungeonFacet(zone))}
            </div>
          </article>`;
        }));
      },

      // ── Classes ───────────────────────────────────────────────────────────────
      callings() {
        return join(site.classes.map(entry => {
          const calling = Calling(entry.id);
          const signature = Skill(calling, entry.signature);
          return html`<article class="calling-card" style="--accent:${calling.color}">
            <span class="emblem ${calling.id}" aria-hidden="true"></span>
            <h2 class="h3">${L(calling.name)}</h2>
            <p class="role">${P(entry, 'role')}</p>
            <p>${P(entry, 'text')}</p>
            ${signature ? html`<p class="signature"><span class="label">${T('classes.signature')}</span> <strong>${L(signature.name)}</strong>: ${L(signature.text)}</p>` : ''}
            <a class="more" href="#${calling.id}">${T('classes.see', { name: L(calling.name) })}</a>
          </article>`;
        }));
      },
      'calling-details'() {
        return join(site.classes.map(entry => {
          const calling = Calling(entry.id);
          const names = Object.fromEntries(calling.skills.map(skill => [skill.id, L(skill.name)]));
          const stats = [['hp', T('stats.hp')], ['attack', T('stats.attack')], ['magic', T('stats.magic')], ['defense', T('stats.defense')]];
          return html`<details class="calling-sheet" id="${calling.id}" style="--accent:${calling.color}">
            <summary><span class="emblem small ${calling.id}" aria-hidden="true"></span> <span class="sheet-title">${T('classes.skillsOf', { name: L(calling.name) })}</span> <span class="count">${calling.skills.length}</span></summary>
            <dl class="stats">${stats.map(([key, label]) => html`<div><dt>${label}</dt><dd>${calling.stats[key]}</dd></div>`)}</dl>
            <p class="fine">${T('classes.basic', { name: L(calling.basic.name), range: calling.basic.range, ap: calling.basic.ap })}</p>
            <ol class="skills">${calling.skills.map(skill => html`<li class="${skill.kind}">
              <p class="skill-head"><strong>${L(skill.name)}</strong> <span class="tag ${skill.kind}">${T(skill.kind === 'passive' ? 'classes.passive' : 'classes.active')}</span></p>
              <p>${L(skill.text)}</p>
              <p class="skill-facts">${raw([
                skill.kind === 'active' ? Escape(T('classes.cost', { ap: skill.ap })) : '',
                skill.kind === 'active' ? Escape(skill.range === 0 ? T('classes.self') : skill.minRange ? T('classes.rangeMin', { min: skill.minRange, max: skill.range }) : T('classes.range', { range: skill.range })) : '',
                skill.kind === 'active' && skill.cooldown ? Escape(T('classes.cooldown', { turns: skill.cooldown })) : '',
                skill.overCover ? Escape(T('classes.overCover')) : '',
                Escape(skill.requires.length ? T('classes.requires', { skills: skill.requires.map(id => names[id] || id).join(', ') }) : T('classes.first')),
              ].filter(Boolean).join(' · '))}</p>
            </li>`)}</ol>
          </details>`;
        }));
      },
      mastery() {
        const { maxRank, levels, costs } = game.mastery;
        const rows = Object.keys(levels).map(rank => html`<tr><th scope="row">${T('mastery.rank', { rank })}</th><td>${T('levels.one', { level: levels[rank] })}</td><td>${costs[rank]}</td></tr>`);
        return html`<p>${T('mastery.text', { max: maxRank, level: levels[2], cap: game.maxLevel })}</p>
          <div class="table-scroll" tabindex="0" role="region" aria-label="${T('mastery.caption')}"><table class="table"><caption>${T('mastery.caption')}</caption>
          <thead><tr><th scope="col">${T('mastery.col.rank')}</th><th scope="col">${T('mastery.col.level')}</th><th scope="col">${T('mastery.col.points')}</th></tr></thead>
          <tbody>${rows}</tbody></table></div>`;
      },

      // ── Guide ─────────────────────────────────────────────────────────────────
      expedition() {
        return join(guide.expedition.steps.map((step, index) => html`<li><span class="step-number" aria-hidden="true">${index + 1}</span><div><h3>${P(step, 'name')}</h3><p>${P(step, 'text')}</p></div></li>`));
      },
      turn() {
        return join(guide.turn.map((step, index) => html`<li><span class="step-number" aria-hidden="true">${index + 1}</span><div><h3>${P(step, 'name')}</h3><p>${P(step, 'text')}</p></div></li>`));
      },
      controls() {
        return join(guide.controls.map(entry => html`<div><dt>${P(entry, 'name')}</dt><dd>${P(entry, 'text')}</dd></div>`));
      },
      conditions() {
        return join(guide.conditions.map(entry => html`<div><dt>${P(entry, 'name')}</dt><dd>${P(entry, 'text')}</dd></div>`));
      },
      progress() {
        return html`<p>${T('guide.progress.text', { cap: game.maxLevel, points: game.attributePointsPerLevel })}</p>
          <div class="table-scroll" tabindex="0" role="region" aria-label="${T('guide.milestones')}"><table class="table"><caption>${T('guide.milestones')}</caption>
          <thead><tr><th scope="col">${T('guide.level')}</th><th scope="col">${T('guide.reward')}</th></tr></thead>
          <tbody>${game.milestones.map(entry => html`<tr><th scope="row">${entry.level}</th><td>${T('guide.gold', { gold: new Intl.NumberFormat(pt ? 'pt-BR' : 'en').format(entry.gold) })}${entry.items.length ? `, ${ItemList(entry.items)}` : ''}</td></tr>`)}</tbody></table></div>`;
      },
      chapters() {
        const givers = Object.assign({}, site.givers, pt ? site.giversPt : {});
        return join(game.chapters.map(chapter => {
          const quests = game.quests.filter(quest => quest.chapter === chapter.chapter && !quest.choice);
          return html`<div class="chapter"><h3 class="h4">${L(chapter.name)}</h3><ul>${quests.map(quest => html`<li><strong>${L(quest.title)}</strong> <span class="fine">${T('guide.quest.meta', { giver: givers[quest.giver] || quest.giver, level: quest.minLevel })}</span></li>`)}</ul></div>`;
        }));
      },
      depths() {
        return join(game.dungeons.map(dungeon => html`<div class="dungeon">
          <h3 class="h4">${L(dungeon.name)} <span class="tag">${L((Region(dungeon.zone) || {}).name)}</span></h3>
          <div class="table-scroll" tabindex="0" role="region" aria-label="${T('guide.crypt.caption', { name: L(dungeon.name) })}"><table class="table">
            <caption>${T('guide.crypt.caption', { name: L(dungeon.name) })}</caption>
            <thead><tr><th scope="col">${T('guide.crypt.depth')}</th><th scope="col">${T('guide.crypt.opens')}</th><th scope="col">${T('guide.crypt.rooms')}</th></tr></thead>
            <tbody>${dungeon.depths.map(depth => html`<tr><th scope="row">${depth.depth}${depth.name ? html` · ${L(depth.name)}` : ''}</th><td>${depth.depth === 1 ? T('levels.one', { level: depth.minLevel }) : T('guide.crypt.after', { level: depth.minLevel, depth: depth.depth - 1 })}</td><td>${depth.levels.join(' · ')}</td></tr>`)}</tbody>
          </table></div>
          <details class="spoiler"><summary>${T('spoiler.rewards')}</summary><ul>${dungeon.depths.filter(depth => depth.firstClear.length).map(depth => html`<li>${T('guide.crypt.depthReward', { depth: depth.depth, items: depth.firstClear.map(L).join(', ') })}</li>`)}</ul></details>
        </div>`));
      },
      faq() {
        return join(guide.faq.map(entry => html`<details class="facet"><summary>${P(entry, 'name')}</summary><p>${P(entry, 'text')}</p></details>`));
      },

      // ── Lore ──────────────────────────────────────────────────────────────────
      eras() {
        return join(lore.eras.map((era, index) => html`<li><span class="step-number" aria-hidden="true">${index + 1}</span><div><h3>${P(era, 'name')}</h3><p>${P(era, 'text')}</p></div></li>`));
      },
      principles() { return join(lore.principles.map(entry => html`<article class="card principle ${entry.id || ''}"><h3>${P(entry, 'name')}</h3><p>${P(entry, 'text')}</p></article>`)); },
      covenant() { return join(lore.covenant.map(entry => html`<article class="card"><h3>${P(entry, 'name')}</h3><p>${P(entry, 'text')}</p></article>`)); },
      peoples() { return join(lore.peoples.map(entry => html`<article class="card"><h3>${P(entry, 'name')}</h3><p>${P(entry, 'text')}</p></article>`)); },
      factions() {
        return join(lore.factions.map(entry => html`<details class="facet faction"><summary>${P(entry, 'name')} <span class="fine">· ${T('factions.goal')}: ${P(entry, 'goal')}</span></summary><p>${P(entry, 'text')}</p></details>`));
      },
      characters() {
        return join(lore.characters.map(entry => html`<article class="card character">
          <h3>${P(entry, 'name')}</h3>
          <p class="tag-row"><span class="tag">${P(entry, 'place')}</span>${entry.source ? html` <span class="tag source-${entry.source}">${T(`lore.source.${entry.source}`)}</span>` : ''}</p>
          <p>${P(entry, 'text')}</p></article>`));
      },
      questions() { return join(lore.questions.map(entry => html`<li>${P(entry, 'text')}</li>`)); },

      // ── Updates ───────────────────────────────────────────────────────────────
      'latest-patch'() {
        const patch = site.patches[0];
        const lines = P(patch, 'lines') || [];
        return html`<p class="eyebrow"><time datetime="${patch.date}">${DateText(patch.date)}</time></p>
          <h2>${T('updates.latest', { version: patch.version })}</h2>
          <ul class="highlights">${lines.slice(0, 3).map(line => html`<li>${line}</li>`)}</ul>
          ${lines.length > 3 ? html`<p><a class="more" href="#${VersionId(patch.version)}">${T('updates.allNotes')}</a></p>` : ''}`;
      },
      'news-list'() {
        // The newest post leads, the rest are archived (closed until asked for).
        return join(site.news.map((item, index) => html`<details class="entry" id="news-${item.date}-${index}"${index === 0 ? raw(' open') : ''}>
          <summary><time datetime="${item.date}">${DateText(item.date)}</time> <span class="entry-title">${P(item, 'title')}</span></summary>
          <p>${P(item, 'body')}</p></details>`));
      },
      'patch-list'() {
        return join(site.patches.map((patch, index) => html`<details class="entry" id="${VersionId(patch.version)}"${index === 0 ? raw(' open') : ''}>
          <summary><span class="entry-title">${patch.version}</span> <time datetime="${patch.date}">${DateText(patch.date)}</time></summary>
          <ul>${(P(patch, 'lines') || []).map(line => html`<li>${line}</li>`)}</ul></details>`));
      },
      'home-news'() {
        const item = site.news[0];
        return html`<p class="eyebrow"><time datetime="${item.date}">${DateText(item.date)}</time></p><h3>${P(item, 'title')}</h3><p>${P(item, 'body')}</p>`;
      },

      // ── Downloads ─────────────────────────────────────────────────────────────
      'release-line'() {
        const release = context.release;
        if (context.releaseState === 'loading') return html`<span class="status-loading">${T('downloads.loading')}</span>`;
        if (!release) return html`${T('downloads.unknown')} <a href="${site.links.releases}">${T('downloads.releases')}</a>`;
        return html`${T('downloads.version', { version: release.tag_name })}${release.published_at ? html` · <time datetime="${release.published_at.slice(0, 10)}">${DateText(release.published_at.slice(0, 10))}</time>` : ''}${release.prerelease ? html` · ${T('downloads.prerelease')}` : ''} · <a href="${release.html_url || site.links.releases}">${T('downloads.notes')}</a>`;
      },
      downloads() {
        const release = context.release;
        return join(site.downloads.map(platform => html`<section class="platform" id="${platform.id}" aria-labelledby="${platform.id}-title">
          <h3 id="${platform.id}-title">${platform.os}</h3>
          <ul class="formats">${platform.formats.map(format => {
            const asset = MatchAsset(release, format);
            const label = P(format, 'label');
            if (asset) return html`<li><a class="format" href="${asset.browser_download_url}" download><span class="format-label">${label}</span><span class="format-meta">${[P(format, 'note'), Size(asset.size)].filter(Boolean).join(' · ')}</span></a>${format.technical ? html`<span class="tag warn">${T('downloads.technical')}</span>` : ''}</li>`;
            const state = context.releaseState === 'loading' ? T('downloads.checking') : release ? T('downloads.missing') : T('downloads.seeReleases');
            return html`<li><span class="format unavailable" aria-disabled="true"><span class="format-label">${label}</span><span class="format-meta">${state}</span></span></li>`;
          })}</ul>
        </section>`));
      },
      'home-downloads'() {
        return html`<ul class="platform-links">${site.downloads.map(platform => html`<li><a href="${root}downloads/#${platform.id}">${platform.os}</a></li>`)}</ul>`;
      },
    };
    return blocks;
  }

  /** A block's HTML as a string. */
  const ToHtml = value => (value && value.__html !== undefined ? value.__html : String(value ?? ''));
  const api = { Blocks, Escape, PickRelease, MatchAsset, VersionId, ToHtml };
  scope.HighlandRender = api;
})(typeof window !== 'undefined' ? window : globalThis);
