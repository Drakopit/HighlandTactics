// Checks the product site before it ships:
//   - the pages are what scripts/build-site.mjs makes from the data (no hand edits drift);
//   - every local file a page references exists; one navigation, the current page marked;
//   - config.js, lore.js and guide.js have what the pages need, in English and Portuguese;
//   - the editorial copy matches game-data.js: every region of the world map has its story, every
//     zone of the game is a region, an interior of a region or a hall of a region's dungeon (an
//     unknown zone is an error, never skipped), callings and skills line up, the first expedition
//     names the game's real first quest;
//   - with the game checked out (CI's Pages job, or HIGHLAND_GAME), game-data.js is what that
//     game gives: the site describes the game it serves;
//   - no link points at a placeholder or at the private game repository.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Build, LoadSite, Pages } from './build-site.mjs';
import { GameRoot, Project, Source } from './game-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const problems = [];
const problem = text => problems.push(text);

const { config, game, lore, guide, i18n } = LoadSite({ release: null });

// ── Pages: generated, linked, one navigation ─────────────────────────────────
// The Site workflow rebuilds the pages with release.json before it checks: compare like with like.
const built = Build(process.argv.includes('--with-release') ? {} : { release: null });
const pages = {};
for (const page of Pages) {
    const file = `${page.path}index.html`;
    pages[file] = existsSync(path.join(site, file)) ? readFileSync(path.join(site, file), 'utf8') : '';
    if (!pages[file]) { problem(`${file} is missing (run node scripts/build-site.mjs)`); continue; }
    if (pages[file] !== built[file]) problem(`${file} differs from what the data gives: run node scripts/build-site.mjs`);
}
for (const [file, text] of Object.entries(pages)) {
    if (!text) continue;
    for (const [, reference] of text.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
        if (/^(https?:|mailto:)/.test(reference)) continue;
        const target = path.join(site, path.dirname(file), reference.split(/[?#]/)[0]);
        if (!existsSync(target) && !existsSync(path.join(target, 'index.html'))) problem(`${file} references a missing file: ${reference}`);
    }
    for (const [, set] of text.matchAll(/srcset="([^"]+)"/g))
        for (const candidate of set.split(',').map(entry => entry.trim().split(/\s+/)[0]))
            if (!existsSync(path.join(site, path.dirname(file), candidate))) problem(`${file} srcset names a missing file: ${candidate}`);
    if (!/Powered by <strong>GameForgeJS<\/strong> &amp; <strong>LostDreams<\/strong>/.test(text)) problem(`${file}: the "Powered by GameForgeJS & LostDreams" credit is missing`);
    for (const locale of ['en', 'pt-BR']) if (!text.includes(`data-locale="${locale}"`)) problem(`${file}: no switch button for ${locale}`);
    if (!text.includes('class="skip-link" href="#main"')) problem(`${file}: no skip link`);
    if ((text.match(/<h1[\s>]/g) || []).length !== 1) problem(`${file}: exactly one h1`);
    if (/github\.com\/Drakopit\/HighlandTactics3D/i.test(text)) problem(`${file}: links to the private game repository (visitors get a 404)`);
    const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    for (const id of new Set(ids.filter((id, index) => ids.indexOf(id) !== index))) problem(`${file}: duplicate id "${id}"`);
}
const NavKeys = text => [...(text.match(/<nav id="site-nav"[\s\S]*?<\/nav>/)?.[0] ?? '').matchAll(/data-i18n="([^"]+)"/g)].map(match => match[1]).join(' ');
for (const page of Pages.slice(1)) {
    const text = pages[`${page.path}index.html`];
    if (!text) continue;
    if (NavKeys(text) !== NavKeys(pages['index.html'])) problem(`${page.path}: its navigation differs from the home page's`);
    if (!text.includes(`href="../${page.path}" aria-current="page"`)) problem(`${page.path}: its own link in the navigation is not marked aria-current`);
}
// Old addresses keep working: the home page's #downloads summary and every calling anchor.
if (!pages['index.html'].includes('id="downloads"')) problem('index.html: the #downloads anchor (old links) is gone');
for (const anchor of ['vanguard', 'ranger', 'arcanist', 'cleric']) if (!pages['classes/index.html'].includes(`id="${anchor}"`)) problem(`classes/: no #${anchor} anchor`);

// ── Links ───────────────────────────────────────────────────────────────────
for (const key of ['play', 'releases', 'source', 'issues']) if (!/^https:\/\//.test(config.links?.[key] ?? '')) problem(`links.${key} must be an https URL`);
for (const [key, value] of Object.entries(config.links ?? {})) {
    if (value && !/^https:\/\//.test(value)) problem(`links.${key} is not an https URL: ${value}`);
    if (/HighlandTactics3D/i.test(value)) problem(`links.${key} points at the private game repository: ${value}`);
}
if (!/^https:\/\/api\.github\.com\//.test(config.releasesApi ?? '')) problem('releasesApi: the GitHub releases API URL (Downloads fallback)');

// ── Game data: regions, interiors, dungeon halls ────────────────────────────
if (!game) problem('game-data.js does not set window.HighlandGame (run node scripts/game-data.mjs)');
else {
    if (game.unclassified?.length) problem(`game-data: zones that are not a region, an interior or a dungeon hall: ${game.unclassified.join(', ')}`);
    const regionIds = game.zones.map(zone => zone.id);
    for (const id of new Set(regionIds.filter((id, index) => regionIds.indexOf(id) !== index))) problem(`game-data: region ${id} listed twice`);
    const regions = new Set(regionIds);
    for (const interior of game.interiors) if (!regions.has(interior.town)) problem(`interior ${interior.id}: its town ${interior.town} is not a region`);
    const halls = new Set();
    for (const dungeon of game.dungeons) {
        if (!regions.has(dungeon.zone)) problem(`dungeon ${dungeon.id}: its zone ${dungeon.zone} is not a region`);
        if (!dungeon.halls.length) problem(`dungeon ${dungeon.id}: no halls`);
        for (const hall of dungeon.halls) {
            if (halls.has(hall.id) || regions.has(hall.id)) problem(`dungeon hall ${hall.id}: listed twice`);
            halls.add(hall.id);
            if (!hall.name.en || !hall.name.pt) problem(`dungeon hall ${hall.id}: name in English and Portuguese`);
        }
        if (dungeon.halls.filter(hall => hall.boss).length !== 1) problem(`dungeon ${dungeon.id}: expected one boss hall`);
    }
    for (const zone of game.zones) {
        if (!zone.name.en || !zone.name.pt) problem(`region ${zone.id}: name in English and Portuguese (game locale zone.${zone.id})`);
        if (!zone.subtitle.en || !zone.subtitle.pt) problem(`region ${zone.id}: summary in English and Portuguese (game locale zone.${zone.id}.subtitle)`);
        if (zone.levels && !(zone.levels.min >= 1 && zone.levels.max >= zone.levels.min && zone.levels.max <= game.maxLevel)) problem(`region ${zone.id}: level band ${zone.levels.min}–${zone.levels.max} is out of range`);
        for (const exit of zone.exits) if (!regions.has(exit) && !game.interiors.some(entry => entry.id === exit)) problem(`region ${zone.id}: road to unknown zone ${exit}`);
    }
    // Editorial copy covers exactly the game's regions.
    const editorial = new Map((config.regions ?? []).map(region => [region.id, region]));
    for (const zone of game.zones) {
        const region = editorial.get(zone.id);
        if (!region) { problem(`regions: the game's region ${zone.id} has no story in config.js (Worlds page)`); continue; }
        if (!region.story || !region.pt?.story) problem(`region ${zone.id}: story in English and Portuguese`);
        for (const field of ['dangers', 'people'])
            if ((region[field] ?? []).length && !(region.pt?.[field] ?? region[field]).length) problem(`region ${zone.id}: Portuguese ${field}`);
    }
    // A region whose game change has not merged yet names it in `awaits`: its copy may land first. The
    // Worlds page lists only the game's regions, so it stays hidden until game-data.js has it.
    for (const [id, region] of editorial) {
        const kind = halls.has(id) ? ' (it is a dungeon hall)' : game.interiors.some(entry => entry.id === id) ? ' (it is an interior)' : '';
        if (regions.has(id)) { if (region.awaits) console.warn(`⚠ regions: ${id} is in the game now: drop its "awaits" (${region.awaits}) from config.js`); continue; }
        if (!region.awaits || kind) { problem(`regions: ${id} in config.js is not a region of the game${kind}`); continue; }
        console.warn(`⚠ regions: ${id} awaits ${region.awaits}: not on the Worlds page until the game has it`);
        if (!region.story || !region.pt?.story) problem(`region ${id}: story in English and Portuguese`);
        for (const field of ['dangers', 'people'])
            if ((region[field] ?? []).length && !(region.pt?.[field] ?? region[field]).length) problem(`region ${id}: Portuguese ${field}`);
    }

    // Callings and skills.
    const callings = new Map(game.callings.map(calling => [calling.id, calling]));
    if (game.callings.length !== 4) problem(`game-data: expected the four callings, found ${game.callings.length}`);
    const skillCounts = new Set(game.callings.map(calling => calling.skills.length));
    if (skillCounts.size !== 1) problem(`game-data: callings have different numbers of skills (${[...skillCounts].join(', ')})`);
    for (const calling of game.callings) {
        const ids = new Set(calling.skills.map(skill => skill.id));
        if (ids.size !== calling.skills.length) problem(`calling ${calling.id}: duplicate skill ids`);
        for (const skill of calling.skills) {
            if (!['active', 'passive'].includes(skill.kind)) problem(`skill ${skill.id}: kind`);
            if (!skill.name.en || !skill.name.pt || !skill.text.en || !skill.text.pt) problem(`skill ${skill.id}: name and description in English and Portuguese`);
            if (skill.kind === 'active' && !(skill.ap > 0 && skill.range >= 0)) problem(`skill ${skill.id}: AP cost and range`);
            for (const required of skill.requires) if (!ids.has(required)) problem(`skill ${skill.id}: requires unknown skill ${required}`);
        }
        if (!calling.skills.some(skill => !skill.requires.length)) problem(`calling ${calling.id}: no first skill`);
    }
    if (config.classes?.length !== 4) problem('classes: expected the four callings in config.js');
    for (const entry of config.classes ?? []) {
        const calling = callings.get(entry.id);
        if (!calling) { problem(`class ${entry.id}: not a calling of the game`); continue; }
        if (!entry.role || !entry.text || !entry.pt?.role || !entry.pt?.text) problem(`class ${entry.id}: role and text in English and Portuguese`);
        if (!calling.skills.some(skill => skill.id === entry.signature)) problem(`class ${entry.id}: signature skill ${entry.signature} is not one of its skills`);
    }
    if (!(game.mastery?.maxRank >= 2) || Object.keys(game.mastery.levels).length !== game.mastery.maxRank - 1) problem('game-data: mastery ranks and their levels');
    if (!(game.maxLevel > 1)) problem('game-data: level cap');
    for (const milestone of game.milestones) if (milestone.level > game.maxLevel) problem(`milestone ${milestone.level}: above the level cap`);

    // The first expedition is the game's first quest, as the Guide tells it.
    const expedition = guide?.expedition;
    const quest = expedition && game.quests.find(entry => entry.id === expedition.quest);
    if (!quest) problem(`guide.expedition: quest ${expedition?.quest} is not in the game`);
    else {
        if (quest.giver !== expedition.giver) problem(`guide.expedition: ${quest.id} is given by ${quest.giver}, not ${expedition.giver}`);
        if (quest.zone !== expedition.zone) problem(`guide.expedition: ${quest.id} is in ${quest.zone}, not ${expedition.zone}`);
        if (quest.requires.length || quest.minLevel > 1) problem(`guide.expedition: ${quest.id} is not open to a new hero`);
        for (const [locale, field] of [['en', 'en'], ['pt-BR', 'pt']])
            if (!i18n.T('guide.expedition.text', locale).includes(quest.title[field])) problem(`i18n guide.expedition.text (${locale}) does not name the quest "${quest.title[field]}"`);
    }
    for (const giver of new Set(game.quests.map(entry => entry.giver))) if (!config.givers?.[giver]) problem(`givers: no name for quest giver ${giver}`);
}

// ── With the game checked out: game-data.js is that game's projection ───────
const gameRoot = GameRoot();
if (existsSync(path.join(gameRoot, 'src', 'data', 'WorldMaps.js'))) {
    const fresh = Source(await Project(gameRoot));
    const committed = readFileSync(path.join(site, 'game-data.js'), 'utf8');
    if (fresh !== committed) problem(`game-data.js (${committed.match(/HighlandTactics3D ([0-9a-f]+)/)?.[1]}) is not the game at ${gameRoot}: run node scripts/game-data.mjs`);
}

// ── Editorial lists in both languages ───────────────────────────────────────
const LoreLists = { eras: 5, principles: 3, covenant: 3, peoples: 6, factions: 5, characters: 0, questions: 0 };
for (const [list, count] of Object.entries(LoreLists)) {
    const entries = lore?.[list] ?? [];
    if (!entries.length || (count && entries.length !== count)) problem(`lore.${list}: expected ${count || 'some'} entries`);
    for (const [index, entry] of entries.entries()) if (!entry.text || !entry.pt?.text) problem(`lore.${list}[${index}]: English and Portuguese text`);
}
for (const character of lore?.characters ?? []) if (character.source && !['met', 'codex', 'rumour'].includes(character.source)) problem(`lore character ${character.name}: source must be met, codex or rumour`);
const GuideLists = { turn: ['name', 'text'], controls: ['name', 'text'], conditions: ['name', 'text'], faq: ['name', 'text'] };
for (const [list, fields] of Object.entries(GuideLists)) {
    const entries = guide?.[list] ?? [];
    if (!entries.length) problem(`guide.${list}: no entries`);
    for (const [index, entry] of entries.entries()) for (const field of fields) if (!entry[field] || !entry.pt?.[field]) problem(`guide.${list}[${index}]: ${field} in English and Portuguese`);
}
for (const [index, step] of (guide?.expedition?.steps ?? []).entries()) if (!step.name || !step.text || !step.pt?.name || !step.pt?.text) problem(`guide.expedition.steps[${index}]: name and text in English and Portuguese`);

// News and patch notes: ISO dates, newest first, one entry per version.
const ISO = /^\d{4}-\d{2}-\d{2}$/;
for (const [list, entries] of [['news', config.news], ['patches', config.patches]]) {
    for (const [index, entry] of (entries ?? []).entries()) {
        if (!ISO.test(entry.date)) problem(`${list}[${index}]: date must be YYYY-MM-DD (${entry.date})`);
        if (index && entry.date > entries[index - 1].date) problem(`${list}[${index}]: not newest first`);
    }
}
for (const news of config.news ?? []) if (!news.title || !news.body || !news.pt?.title || !news.pt?.body) problem(`news ${news.date}: title and body in English and Portuguese`);
const versions = (config.patches ?? []).map(patch => patch.version);
for (const version of new Set(versions.filter((version, index) => versions.indexOf(version) !== index))) problem(`patches: ${version} listed twice`);
for (const patch of config.patches ?? []) if (!patch.lines?.length || patch.lines.length !== patch.pt?.lines?.length) problem(`patch ${patch.version}: lines in English and Portuguese, the same count`);
const { version } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
// A release made by game-sync bumps the version before anyone writes its note: warn, never block the deploy.
if (config.patches?.[0] && !config.patches[0].version.endsWith(version)) console.warn(`⚠ patches: the newest note is ${config.patches[0].version}, but package.json is ${version} (add its note to config.js)`);

// Downloads: every platform and format the Downloads page promises.
for (const platform of ['windows', 'linux', 'macos', 'android', 'ios'])
    if (!config.downloads?.some(entry => entry.id === platform)) problem(`downloads: no ${platform}`);
for (const entry of config.downloads ?? []) for (const format of entry.formats ?? []) {
    if (!format.suffix || !format.label) problem(`downloads ${entry.id}: a format needs suffix and label`);
    if (format.note && !format.pt?.note) problem(`downloads ${entry.id} ${format.id}: Portuguese note`);
}
for (const suffix of ['.exe', '.msi', '.AppImage', '.deb', '.dmg', '.apk', '.ipa'])
    if (!config.downloads?.some(entry => entry.formats.some(format => format.suffix.endsWith(suffix)))) problem(`downloads: no ${suffix} format`);

// ── Languages: every key in use has English and Portuguese text ─────────────
const used = new Set();
for (const text of Object.values(pages)) {
    for (const [, key] of text.matchAll(/data-i18n="([^"]+)"/g)) used.add(key);
    for (const [, pairs] of text.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of pairs.split(';')) used.add(pair.split(':')[1]);
    for (const [, key] of text.matchAll(/data-title="([^"]+)"/g)) used.add(key);
}
for (const [, key] of readFileSync(path.join(site, 'render.js'), 'utf8').matchAll(/T\('([a-z][\w.-]+)'/g)) used.add(key);
for (const [, key] of readFileSync(path.join(site, 'site.js'), 'utf8').matchAll(/i18n\.T\('([a-z][\w.-]+)'/g)) used.add(key);
for (const source of ['met', 'codex', 'rumour']) used.add(`lore.source.${source}`);
for (const key of used) {
    if (i18n.T(key, 'en') === key) problem(`i18n: no English text for ${key}`);
    if (i18n.dictionaries['pt-BR'][key] === undefined) problem(`i18n: no Portuguese text for ${key}`);
}

// Canon: "Highlands" is a name and stays untranslated.
const copy = [...['i18n.js', 'config.js', 'lore.js', 'guide.js', 'game-data.js'].map(file => readFileSync(path.join(site, file), 'utf8')), ...Object.values(pages)].join('\n').toLowerCase();
if (copy.includes('terras altas')) problem('canon: "Highlands" is translated somewhere (keep the name)');

if (problems.length) {
    console.error(problems.map(entry => `✖ ${entry}`).join('\n'));
    process.exit(1);
}
console.log(`Site OK: ${Pages.length} pages, ${game.callings.length} callings × ${game.callings[0].skills.length} skills, ${game.zones.length} regions (+${game.interiors.length} interiors, ${game.dungeons.reduce((sum, dungeon) => sum + dungeon.halls.length, 0)} dungeon halls), ${config.news.length} news posts, ${config.patches.length} patch notes; game ${game.ref.slice(0, 7)}.`);
