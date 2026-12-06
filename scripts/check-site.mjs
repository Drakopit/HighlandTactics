// Checks the product site before it ships: every local file the pages reference exists, the
// config loads and has what the pages need, both languages are complete, and no link points at a
// placeholder.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const problems = [];

// The pages: the home page, and the others one folder down.
const Pages = ['index.html', 'guide/index.html', 'classes/index.html', 'worlds/index.html', 'lore/index.html', 'updates/index.html'];
const pages = Object.fromEntries(Pages.map(page => [page, existsSync(path.join(site, page)) ? readFileSync(path.join(site, page), 'utf8') : '']));

for (const [page, text] of Object.entries(pages)) {
    if (!text) { problems.push(`${page} is missing`); continue; }
    for (const [, reference] of text.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
        if (/^(https?:|mailto:)/.test(reference)) continue;
        if (!existsSync(path.join(site, path.dirname(page), reference.split('#')[0]))) problems.push(`${page} references a missing file: ${reference}`);
    }
    if (!/Powered by <strong>GameForgeJS<\/strong> &amp; <strong>LostDreams<\/strong>/.test(text)) problems.push(`${page}: the "Powered by GameForgeJS & LostDreams" credit is missing`);
    for (const locale of ['en', 'pt-BR']) if (!text.includes(`data-locale="${locale}"`)) problems.push(`${page}: no switch button for ${locale}`);
    if (!text.includes('data-menu')) problems.push(`${page}: no menu button (the links fold into it on phones)`);
}

// One navigation: every page links to the same pages, in the same order (checked by their text keys).
const NavKeys = page => [...(pages[page].match(/<nav id="site-nav"[\s\S]*?<\/nav>/)?.[0] ?? '').matchAll(/data-i18n="([^"]+)"/g)].map(match => match[1]).join(' ');
for (const page of Pages) if (pages[page] && NavKeys(page) !== NavKeys('index.html')) problems.push(`${page}: its navigation differs from the home page's (${NavKeys(page) || 'none'})`);
for (const page of Pages.slice(1)) {
    const folder = page.split('/')[0];
    if (pages[page] && !pages[page].includes(`href="../${folder}/" aria-current="page"`)) problems.push(`${page}: its own link in the navigation is not marked aria-current`);
}

const context = { window: {} };
vm.runInNewContext(readFileSync(path.join(site, 'config.js'), 'utf8'), context);
const config = context.window.HighlandSite;
if (!config) problems.push('config.js does not set window.HighlandSite');
else {
    for (const key of ['play', 'releases']) if (!/^https:\/\//.test(config.links?.[key] ?? '')) problems.push(`links.${key} must be an https URL`);
    for (const [key, value] of Object.entries(config.links ?? {}))
        if (value && !/^https:\/\//.test(value)) problems.push(`links.${key} is not an https URL: ${value}`);
    if (config.classes?.length !== 4) problems.push('classes: expected the four callings');
    if (!/^https:\/\/api\.github\.com\//.test(config.releasesApi ?? '')) problems.push('releasesApi: the GitHub releases API URL (Downloads buttons)');
    for (const calling of config.classes ?? []) {
        if (calling.skills?.length !== 7) problems.push(`class ${calling.id}: expected its seven skills (Classes page)`);
        for (const skill of calling.skills ?? [])
            if (!skill.name || !skill.text || !skill.pt?.name || !skill.pt?.text || !['active', 'passive'].includes(skill.kind)) problems.push(`class ${calling.id}: skill ${skill.name}: kind, and name and text in both languages`);
    }
    for (const calling of config.classes ?? [])
        if (!calling.name || !calling.text || !/^#[0-9a-f]{6}$/i.test(calling.color)) problems.push(`class ${calling.id}: name, text and a #rrggbb colour`);
    if (!config.downloads?.length) problems.push('downloads: none listed');
    if ((config.regions?.length ?? 0) < 7) problems.push('regions: expected every zone on the world map');
    for (const region of config.regions ?? []) {
        if (!region.name || !region.text || !region.pt?.text || !region.pt?.level) problems.push(`region ${region.id}: name, text and Portuguese level and text`);
        if (!region.story || !region.pt?.story) problems.push(`region ${region.id}: story in English and Portuguese (Worlds page)`);
        for (const field of ['dangers', 'people'])
            if ((region[field] ?? []).length && !(region.pt?.[field] ?? region[field]).length) problems.push(`region ${region.id}: Portuguese ${field}`);
    }
    for (const kind of ['exe', 'AppImage', 'dmg', 'apk', 'ipa'])
        if (!config.downloads?.some(build => build.file.endsWith(`.${kind}`))) problems.push(`downloads: no .${kind} listed`);
}

// Zones: with the game checked out next to this repository (CI's Pages job) or at HIGHLAND_GAME,
// the Worlds page lists exactly the world map's zones, each with its patrols' level band.
const gameRoot = process.env.HIGHLAND_GAME ?? path.resolve(site, '..', '..', 'HighlandTactics3D');
if (config && existsSync(path.join(gameRoot, 'src', 'data', 'WorldMaps.js'))) {
    const { Zones, Interiors, RoomOfZone } = await import(pathToFileURL(path.join(gameRoot, 'src', 'data', 'WorldMaps.js')).href);
    // Interiors and dungeon halls (a dungeon's rooms, behind its Keeper) are not regions of their own.
    const zones = Object.values(Zones).filter(zone => !Interiors[zone.id] && !RoomOfZone?.(zone.id));
    const regions = new Map((config.regions ?? []).map(region => [region.id, region]));
    for (const zone of zones) {
        const region = regions.get(zone.id);
        if (!region) { problems.push(`regions: the game's zone ${zone.id} is missing from the Worlds page`); continue; }
        const levels = (zone.encounters ?? []).map(entry => Number(entry.level)).filter(Number.isFinite);
        if (!levels.length) continue;
        const min = Math.min(...levels), max = Math.max(...levels), band = min === max ? `${min}` : `${min}–${max}`;
        if (!region.level.startsWith(`Lv ${band}`)) problems.push(`region ${zone.id}: level "${region.level}", but its patrols are Lv ${band}`);
        if (!region.pt.level.startsWith(`Nv ${band}`)) problems.push(`region ${zone.id}: Portuguese level "${region.pt.level}", but its patrols are Nv ${band}`);
    }
    for (const id of regions.keys()) if (!Zones[id]) problems.push(`region ${id}: no such zone in the game`);
}

// Lore page data: every entry in both languages.
const loreContext = { window: {} };
vm.runInNewContext(readFileSync(path.join(site, 'lore.js'), 'utf8'), loreContext);
const lore = loreContext.window.HighlandLore;
const LoreLists = { eras: 5, principles: 3, covenant: 3, peoples: 6, factions: 5, characters: 0, questions: 0 };
for (const [list, count] of Object.entries(LoreLists)) {
    const entries = lore?.[list] ?? [];
    if (!entries.length || (count && entries.length !== count)) problems.push(`lore.${list}: expected ${count || 'some'} entries`);
    for (const [index, entry] of entries.entries())
        if (!entry.text || !entry.pt?.text) problems.push(`lore.${list}[${index}]: English and Portuguese text`);
}

// Guide page data: every entry in both languages.
const guideContext = { window: {} };
vm.runInNewContext(readFileSync(path.join(site, 'guide.js'), 'utf8'), guideContext);
const guide = guideContext.window.HighlandGuide;
const GuideLists = { start: ['name', 'text'], controls: ['name', 'text'], conditions: ['name', 'text'], milestones: ['text'], chapters: ['name', 'quests'], depths: ['opens', 'reward'], faq: ['name', 'text'] };
for (const [list, fields] of Object.entries(GuideLists)) {
    const entries = guide?.[list] ?? [];
    if (!entries.length) problems.push(`guide.${list}: no entries`);
    for (const [index, entry] of entries.entries())
        for (const field of fields) if (!entry[field] || !entry.pt?.[field]) problems.push(`guide.${list}[${index}]: ${field} in English and Portuguese`);
}
for (const chapter of guide?.chapters ?? []) if (chapter.quests.length !== chapter.pt?.quests?.length) problems.push(`guide: ${chapter.name}: the Portuguese quest list does not match`);

// Languages: every key the pages use has English and Portuguese text.
const i18nContext = { window: {}, location: { search: '' }, navigator: { languages: ['en'] }, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {} }, URLSearchParams };
vm.runInNewContext(readFileSync(path.join(site, 'i18n.js'), 'utf8'), i18nContext);
const i18n = i18nContext.window.HighlandI18n;
// Keys site.js uses, and each page's title key.
const used = new Set(['meta.title', 'factions.goal', 'worlds.dangers', 'worlds.people', 'classes.skills', 'classes.active', 'classes.passive',
    'guide.level', 'guide.reward', 'guide.crypt.depth', 'guide.crypt.opens', 'guide.crypt.rooms', 'guide.crypt.reward', 'downloads.latest']);
for (const text of Object.values(pages)) {
    for (const [, key] of text.matchAll(/data-i18n="([^"]+)"/g)) used.add(key);
    for (const [, pairs] of text.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of pairs.split(';')) used.add(pair.split(':')[1]);
    for (const [, key] of text.matchAll(/data-title="([^"]+)"/g)) used.add(key);
}
for (const key of used) {
    if (i18n.T(key) === key) problems.push(`i18n: no English text for ${key}`);
    if (i18n.T(key, 'pt-BR') === i18n.T(key, 'en') && !['nav.classes', 'nav.downloads', 'nav.menu', 'downloads.title', 'newsletter.title', 'classespage.meta.title'].includes(key)) problems.push(`i18n: no Portuguese text for ${key}`);
}
for (const calling of config?.classes ?? []) if (!calling.pt?.name || !calling.pt?.text) problems.push(`class ${calling.id}: Portuguese name and text (pt)`);

// Canon: "Highlands" is a name and stays untranslated.
const copy = [...['i18n.js', 'config.js', 'lore.js', 'guide.js'].map(file => readFileSync(path.join(site, file), 'utf8')), ...Object.values(pages)].join('\n').toLowerCase();
if (copy.includes('terras altas')) problems.push('canon: "Highlands" is translated somewhere (keep the name)');

if (problems.length) {
    console.error(problems.map(problem => `✖ ${problem}`).join('\n'));
    process.exit(1);
}
console.log(`Site OK: ${Pages.length} pages, ${config.classes.length} callings, ${config.regions.length} zones, ${config.downloads.length} downloads, ${config.news.length} news posts.`);
