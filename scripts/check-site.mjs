// Checks the product site before it ships: every local file the page references exists, the
// config loads and has what the page needs, and no link points at a placeholder.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const problems = [];
const html = readFileSync(path.join(site, 'index.html'), 'utf8');

for (const [, reference] of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
    if (/^(https?:|mailto:)/.test(reference)) continue;
    if (!existsSync(path.join(site, reference))) problems.push(`index.html references a missing file: ${reference}`);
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
    for (const region of config.regions ?? [])
        if (!region.name || !region.text || !region.pt?.text || !region.pt?.level) problems.push(`region ${region.id}: name, text and Portuguese level and text`);
    for (const kind of ['exe', 'AppImage', 'dmg', 'apk', 'ipa'])
        if (!config.downloads?.some(build => build.file.endsWith(`.${kind}`))) problems.push(`downloads: no .${kind} listed`);
}
if (!/Powered by <strong>GameForgeJS<\/strong> &amp; <strong>LostDreams<\/strong>/.test(html)) problems.push('footer: the "Powered by GameForgeJS & LostDreams" credit is missing');

// Languages: every key the page uses has English and Portuguese text, and both switch buttons exist.
const i18nContext = { window: {}, location: { search: '' }, navigator: { languages: ['en'] }, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {} }, URLSearchParams };
vm.runInNewContext(readFileSync(path.join(site, 'i18n.js'), 'utf8'), i18nContext);
const i18n = i18nContext.window.HighlandI18n;
const used = new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map(match => match[1]));
for (const [, pairs] of html.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of pairs.split(';')) used.add(pair.split(':')[1]);
used.add('meta.title');
for (const key of used) {
    if (i18n.T(key) === key) problems.push(`i18n: no English text for ${key}`);
    if (i18n.T(key, 'pt-BR') === i18n.T(key, 'en') && !['nav.classes', 'nav.downloads', 'downloads.title', 'newsletter.title'].includes(key)) problems.push(`i18n: no Portuguese text for ${key}`);
}
for (const locale of ['en', 'pt-BR']) if (!html.includes(`data-locale="${locale}"`)) problems.push(`i18n: no switch button for ${locale}`);
for (const calling of config?.classes ?? []) if (!calling.pt?.name || !calling.pt?.text) problems.push(`class ${calling.id}: Portuguese name and text (pt)`);

if (problems.length) {
    console.error(problems.map(problem => `✖ ${problem}`).join('\n'));
    process.exit(1);
}
console.log(`Site OK: ${config.classes.length} callings, ${config.downloads.length} downloads, ${config.news.length} news posts.`);
