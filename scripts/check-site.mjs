// Checks the product site before it ships: every local file the pages reference exists, the
// config loads and has what the pages need, both languages are complete, and no link points at a
// placeholder.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const problems = [];

// The pages: the home page, and the Lore and Worlds pages one folder down.
const Pages = ['index.html', 'lore/index.html', 'worlds/index.html'];
const pages = Object.fromEntries(Pages.map(page => [page, existsSync(path.join(site, page)) ? readFileSync(path.join(site, page), 'utf8') : '']));

for (const [page, text] of Object.entries(pages)) {
    if (!text) { problems.push(`${page} is missing`); continue; }
    for (const [, reference] of text.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
        if (/^(https?:|mailto:)/.test(reference)) continue;
        if (!existsSync(path.join(site, path.dirname(page), reference.split('#')[0]))) problems.push(`${page} references a missing file: ${reference}`);
    }
    if (!/Powered by <strong>GameForgeJS<\/strong> &amp; <strong>LostDreams<\/strong>/.test(text)) problems.push(`${page}: the "Powered by GameForgeJS & LostDreams" credit is missing`);
    for (const locale of ['en', 'pt-BR']) if (!text.includes(`data-locale="${locale}"`)) problems.push(`${page}: no switch button for ${locale}`);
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
    for (const calling of config.classes ?? [])
        if (!calling.name || !calling.text || !/^#[0-9a-f]{6}$/i.test(calling.color)) problems.push(`class ${calling.id}: name, text and a #rrggbb colour`);
    if (!config.downloads?.length) problems.push('downloads: none listed');
    if (config.regions?.length !== 7) problems.push('regions: expected the seven zones');
    for (const region of config.regions ?? []) {
        if (!region.name || !region.text || !region.pt?.text || !region.pt?.level) problems.push(`region ${region.id}: name, text and Portuguese level and text`);
        if (!region.story || !region.pt?.story) problems.push(`region ${region.id}: story in English and Portuguese (Worlds page)`);
        for (const field of ['dangers', 'people'])
            if ((region[field] ?? []).length && !(region.pt?.[field] ?? region[field]).length) problems.push(`region ${region.id}: Portuguese ${field}`);
    }
    for (const kind of ['exe', 'AppImage', 'dmg', 'apk', 'ipa'])
        if (!config.downloads?.some(build => build.file.endsWith(`.${kind}`))) problems.push(`downloads: no .${kind} listed`);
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

// Languages: every key the pages use has English and Portuguese text.
const i18nContext = { window: {}, location: { search: '' }, navigator: { languages: ['en'] }, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {} }, URLSearchParams };
vm.runInNewContext(readFileSync(path.join(site, 'i18n.js'), 'utf8'), i18nContext);
const i18n = i18nContext.window.HighlandI18n;
// Keys site.js uses, and each page's title key.
const used = new Set(['meta.title', 'factions.goal', 'worlds.dangers', 'worlds.people']);
for (const text of Object.values(pages)) {
    for (const [, key] of text.matchAll(/data-i18n="([^"]+)"/g)) used.add(key);
    for (const [, pairs] of text.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of pairs.split(';')) used.add(pair.split(':')[1]);
    for (const [, key] of text.matchAll(/data-title="([^"]+)"/g)) used.add(key);
}
for (const key of used) {
    if (i18n.T(key) === key) problems.push(`i18n: no English text for ${key}`);
    if (i18n.T(key, 'pt-BR') === i18n.T(key, 'en') && !['nav.classes', 'nav.downloads', 'downloads.title', 'newsletter.title'].includes(key)) problems.push(`i18n: no Portuguese text for ${key}`);
}
for (const calling of config?.classes ?? []) if (!calling.pt?.name || !calling.pt?.text) problems.push(`class ${calling.id}: Portuguese name and text (pt)`);

// Canon: "Highlands" is a name and stays untranslated.
const copy = [...['i18n.js', 'config.js', 'lore.js'].map(file => readFileSync(path.join(site, file), 'utf8')), ...Object.values(pages)].join('\n').toLowerCase();
if (copy.includes('terras altas')) problems.push('canon: "Highlands" is translated somewhere (keep the name)');

if (problems.length) {
    console.error(problems.map(problem => `✖ ${problem}`).join('\n'));
    process.exit(1);
}
console.log(`Site OK: ${Pages.length} pages, ${config.classes.length} callings, ${config.regions.length} zones, ${config.downloads.length} downloads, ${config.news.length} news posts.`);
