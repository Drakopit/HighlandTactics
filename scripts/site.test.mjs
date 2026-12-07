// Tests for the site's data and rendering: release choice and download formats (AppImage beside
// .deb, a missing file, the unsigned .ipa, drafts), deep-link anchors, and that a game zone the
// site cannot place fails the check with a useful message.
//
//   node --test scripts/site.test.mjs      (HIGHLAND_GAME or ../HighlandTactics3D for the zone tests)
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { Build, LoadSite } from './build-site.mjs';
import { GameRoot, Project } from './game-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const asset = name => ({ name, browser_download_url: `https://github.com/Drakopit/HighlandTactics/releases/download/v9.9.9/${name}`, size: 42 * 1048576 });
const Release = (tag, names, extra = {}) => ({ tag_name: tag, draft: false, prerelease: true, published_at: '2026-12-06T12:00:00Z', html_url: `https://github.com/Drakopit/HighlandTactics/releases/tag/${tag}`, assets: names.map(asset), ...extra });
const AllFiles = ['Highland.Tactics_9.9.9_x64-setup.exe', 'Highland.Tactics_9.9.9_x64-setup.exe.sig', 'Highland.Tactics_9.9.9_x64_en-US.msi', 'Highland.Tactics_9.9.9_amd64.AppImage', 'Highland.Tactics_9.9.9_amd64.AppImage.sig', 'Highland.Tactics_9.9.9_amd64.deb', 'Highland.Tactics_9.9.9_universal.dmg', 'highland-tactics.apk', 'highland-tactics-unsigned.ipa', 'latest.json'];

const { render } = LoadSite({ release: null });

test('the newest published release wins; drafts and releases without files are skipped, prereleases count', () => {
    const list = [
        Release('v9.9.10', AllFiles, { draft: true, published_at: '2026-12-07T00:00:00Z' }),
        Release('v9.9.9b', [], { published_at: '2026-12-06T20:00:00Z' }),
        Release('v9.9.9', AllFiles, { prerelease: true }),
        Release('v9.9.8', AllFiles, { prerelease: false, published_at: '2026-12-05T00:00:00Z' }),
    ];
    assert.equal(render.PickRelease(list).tag_name, 'v9.9.9');
    assert.equal(render.PickRelease([Release('v1', AllFiles, { draft: true })]), null);
    assert.equal(render.PickRelease([]), null);
});

test('AppImage and .deb get their own links; signatures are never offered', () => {
    const release = Release('v9.9.9', AllFiles);
    const html = Build({ release })['downloads/index.html'];
    assert.match(html, /href="[^"]+_amd64\.AppImage" download>/);
    assert.match(html, /href="[^"]+_amd64\.deb" download>/);
    assert.match(html, /href="[^"]+_x64_en-US\.msi" download>/);
    assert.doesNotMatch(html, /\.sig"/);
    assert.match(html, /Release v9\.9\.9/);
    assert.match(html, /42 MB/);
});

test('a format missing from the release shows as unavailable, never as a dead button', () => {
    const release = Release('v9.9.9', AllFiles.filter(name => !name.endsWith('.deb')));
    const html = Build({ release })['downloads/index.html'];
    const linux = html.slice(html.indexOf('id="linux"'), html.indexOf('id="macos"'));
    assert.match(linux, /AppImage/);
    assert.match(linux, /<span class="format unavailable" aria-disabled="true"><span class="format-label">\.deb package<\/span><span class="format-meta">Not in this release<\/span>/);
    assert.doesNotMatch(linux, /href="[^"]+\.deb"/);
});

test('the unsigned .ipa is labelled a technical option', () => {
    const html = Build({ release: Release('v9.9.9', AllFiles) })['downloads/index.html'];
    const ios = html.slice(html.indexOf('id="ios"'));
    assert.match(ios, /Unsigned \.ipa/);
    assert.match(ios, /Technical option/);
    assert.match(ios, /must sign it yourself/);
});

test('without release data the page still offers the releases page and every format, honestly marked', () => {
    const html = Build({ release: null })['downloads/index.html'];
    assert.match(html, /The newest release could not be read here\./);
    assert.match(html, /href="https:\/\/github\.com\/Drakopit\/HighlandTactics\/releases"/);
    assert.equal((html.match(/Find it on the releases page/g) || []).length, 7);
});

test('the updater manifest path and old addresses stay as they were', () => {
    const outputs = Build({ release: null });
    assert.match(outputs['index.html'], /id="downloads"/);
    assert.match(outputs['robots.txt'], /Disallow: \/updates\/latest\.json/);
    assert.ok(!Object.keys(outputs).some(file => file.startsWith('updates/latest')), 'the generator never writes the updater manifest');
    const workflow = readFileSync(path.join(root, '.github/workflows/pages.yml'), 'utf8');
    assert.match(workflow, /--pattern latest\.json --dir site\/updates/);
});

test('an old patch note has its own anchor, and old versions start closed', () => {
    const html = Build({ release: null })['updates/index.html'];
    assert.match(html, /<details class="entry" id="v0\.7\.10">/);
    // The newest version (whatever it is) starts open; the rest stay closed.
    const { config } = LoadSite({ release: null });
    const newest = render.VersionId(config.patches[0].version), older = render.VersionId(config.patches[1].version);
    assert.ok(html.includes(`<details class="entry" id="${newest}" open>`), `${newest} starts open`);
    assert.ok(html.includes(`<details class="entry" id="${older}">`), `${older} starts closed`);
    assert.equal(render.VersionId('alpha 0.5'), 'v0.5');
});

test('every region, calling and dungeon has the anchor other pages link to', () => {
    const outputs = Build({ release: null });
    for (const id of ['hearthvale', 'mistfell', 'sunken-ruins', 'sunken-crypt', 'hollow-barracks']) assert.match(outputs['worlds/index.html'], new RegExp(`id="${id}"`));
    for (const id of ['vanguard', 'ranger', 'arcanist', 'cleric', 'mastery']) assert.match(outputs['classes/index.html'], new RegExp(`id="${id}"`));
    assert.match(outputs['guide/index.html'], /href="\.\.\/worlds\/#sunken-crypt"/);
});

test('the static HTML ships the main titles, summaries and paths', () => {
    const outputs = Build({ release: null });
    assert.match(outputs['index.html'], /<h1>Highland Tactics<\/h1>/);
    assert.match(outputs['index.html'], /Your journey starts in Hearthvale\./);
    assert.match(outputs['worlds/index.html'], /Mistfell Pass[\s\S]*Lv 1–3/);
    assert.match(outputs['classes/index.html'], /Shield Throw/);
    assert.match(outputs['guide/index.html'], /Word from the Road/);
    for (const [file, text] of Object.entries(outputs)) if (file.endsWith('.html')) assert.match(text, /<link rel="canonical" href="https:\/\/highlandtactics\.com\//);
});

// Zone classification against a copy of the game with one extra zone.
const game = GameRoot([]);
const withGame = existsSync(path.join(game, 'src', 'data', 'WorldMaps.js'));
function GameWith(zone) {
    const copy = mkdtempSync(path.join(os.tmpdir(), 'highland-game-'));
    cpSync(path.join(game, 'src'), path.join(copy, 'src'), { recursive: true });
    const file = path.join(copy, 'src', 'data', 'ZoneCatalog.js');
    writeFileSync(file, readFileSync(file, 'utf8').replace('export const ZoneCatalog = {', `export const ZoneCatalog = {\n    ${JSON.stringify(zone.id)}: ${JSON.stringify(zone)},`));
    return copy;
}

test('a zone the site cannot place (no map spot, not an interior or a dungeon hall) is reported', { skip: !withGame && 'no game checkout' }, async () => {
    const copy = GameWith({ id: 'mystery-cellar', name: 'Mystery Cellar', cols: 8, rows: 8, encounters: [], exits: [] });
    try { assert.deepEqual((await Project(copy)).unclassified, ['mystery-cellar']); }
    finally { rmSync(copy, { recursive: true, force: true }); }
});

test('a new region without editorial copy fails the site check with a useful message', { skip: !withGame && 'no game checkout' }, () => {
    const copy = GameWith({ id: 'ember-vale', name: 'Ember Vale', subtitle: 'A new road', cols: 8, rows: 8, encounters: [{ id: 'x', level: 40 }], exits: [], map: { x: 0.5, y: 0.5 } });
    try {
        const result = spawnSync(process.execPath, [path.join(root, 'scripts', 'check-site.mjs')], { env: { ...process.env, HIGHLAND_GAME: copy }, encoding: 'utf8' });
        assert.equal(result.status, 1);
        assert.match(result.stderr, /game-data\.js \([0-9a-f]+\) is not the game/);
        // Regenerated from that game, the check names the region that needs a story.
        const data = execFileSync(process.execPath, ['--input-type=module', '-e', `import { Project, Source } from ${JSON.stringify(path.join(root, 'scripts', 'game-data.mjs'))}; process.stdout.write(Source(await Project(${JSON.stringify(copy)})));`], { encoding: 'utf8' });
        assert.match(data, /"id": "ember-vale"/);
    }
    finally { rmSync(copy, { recursive: true, force: true }); }
});
