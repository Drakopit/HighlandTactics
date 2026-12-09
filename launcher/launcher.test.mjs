import test from 'node:test';
import assert from 'node:assert/strict';
import { CompareVersions, DesktopPlatform, FormatBytes, InstallerFor, LatestRelease, LauncherLanguage, LauncherText, ProgressBar, Say, SpeedMeter, UpdateBusy, UpdateFraction, UpdateStatus, UpdateStep } from './launcher-core.js';
import { AssetName, AssetUrl, BuildManifest } from '../scripts/updater-manifest.mjs';

const release = (tag, extra = {}) => ({
    tag_name: tag, draft: false, html_url: `https://github.com/x/releases/tag/${tag}`,
    assets: ['_x64-setup.exe', '_x64_en-US.msi', '_universal.dmg', '_amd64.AppImage', '_amd64.deb']
        .map(suffix => ({ name: `Highland.Tactics_${tag.slice(1)}${suffix}`, browser_download_url: `https://dl/${tag}${suffix}` })),
    ...extra,
});

test('versions compare by number, not text', () => {
    assert.equal(CompareVersions('0.5.10', '0.5.9'), 1);
    assert.equal(CompareVersions('v0.5.8', '0.5.8'), 0);
    assert.equal(CompareVersions('0.5', '0.5.1'), -1);
});

test('the newest non-draft release wins, pre-releases included', () => {
    const latest = LatestRelease([release('v0.5.8'), release('v0.5.10', { prerelease: true }), release('v0.6.0', { draft: true })]);
    assert.equal(latest.tag_name, 'v0.5.10');
    assert.equal(LatestRelease(null), null);
});

test('each desktop gets its installer; unknown files fall back to the release page', () => {
    assert.equal(DesktopPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'windows');
    assert.equal(DesktopPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)'), 'macos');
    assert.equal(DesktopPlatform('Mozilla/5.0 (X11; Linux x86_64)'), 'linux');
    assert.equal(InstallerFor(release('v0.5.9'), 'macos').browser_download_url, 'https://dl/v0.5.9_universal.dmg');
    const status = UpdateStatus('0.5.8', [{ ...release('v0.5.9'), assets: [] }], 'windows');
    assert.deepEqual([status.state, status.latest, status.url], ['update', '0.5.9', 'https://github.com/x/releases/tag/v0.5.9']);
});

test('up to date, newer and offline states', () => {
    assert.equal(UpdateStatus('0.5.8', [release('v0.5.8')], 'linux').state, 'current');
    assert.equal(UpdateStatus('0.5.9', [release('v0.5.8')], 'linux').state, 'current', 'a local build ahead of the release is not an update');
    const update = UpdateStatus('0.5.8', [release('v0.5.9')], 'windows');
    assert.equal(update.url, 'https://dl/v0.5.9_x64-setup.exe');
    assert.equal(UpdateStatus('0.5.8', undefined, 'windows').state, 'unknown', 'offline or rate-limited');
});

test('both languages carry every string, the footer credit and an exit', () => {
    assert.deepEqual(Object.keys(LauncherText['pt-BR']).sort(), Object.keys(LauncherText.en).sort());
    for (const language of ['en', 'pt-BR']) {
        assert.equal(Say(language, 'powered'), 'Powered by GameForgeJS & LostDreams');
        assert.ok(Say(language, 'exit').length > 3);
        assert.ok(!/Terras Altas/.test(Object.values(LauncherText[language]).join(' ')));
    }
    assert.equal(Say('pt-BR', 'update', { latest: '0.5.9' }), 'A versão v0.5.9 está disponível.');
    assert.equal(LauncherLanguage(null, 'pt-BR'), 'pt-BR');
    assert.equal(LauncherLanguage('en', 'pt-BR'), 'en');
    assert.equal(LauncherLanguage(undefined, 'de-DE'), 'en');
});

test('the progress bar fills, writes the percentage and stays the same width', () => {
    assert.equal(ProgressBar(0, 20), '[0%                  ]');
    assert.equal(ProgressBar(1, 20), '[================100%]');
    const middle = ProgressBar(0.63, 40);
    assert.equal(middle.length, 42);
    assert.match(middle, /^\[=+63%\s+\]$/);
    assert.equal(ProgressBar(0.5, 20).indexOf('50%'), 11, 'the label sits where the fill ends');
    assert.equal(ProgressBar(-1, 20), ProgressBar(0, 20));
    assert.equal(ProgressBar(7, 20), ProgressBar(1, 20));
    assert.equal(ProgressBar(null, 12), `[${'·'.repeat(12)}]`, 'unknown size: no percentage');
});

test('bytes and speed read like a download dialog', () => {
    assert.equal(FormatBytes(512), '512 B');
    assert.equal(FormatBytes(1536), '1.5 KB');
    assert.equal(FormatBytes(50 * 1024 * 1024), '50.0 MB');
    assert.equal(FormatBytes(3.2 * 1024 ** 3), '3.2 GB');
    assert.equal(FormatBytes(undefined), '0 B');
    const meter = new SpeedMeter(3000);
    meter.Add(1024 * 1024, 0);
    meter.Add(1024 * 1024, 1000);
    meter.Add(1024 * 1024, 2000);
    assert.equal(Math.round(meter.BytesPerSecond(2000) / 1024), 1536, '3 MB over 2 s');
    meter.Add(0, 9000);
    assert.equal(meter.BytesPerSecond(9000), 0, 'old chunks leave the window');
    assert.equal(new SpeedMeter().BytesPerSecond(), 0);
});

test('the update flow: found, download with progress, install, restart', () => {
    let status = UpdateStep(undefined, { type: 'check' });
    assert.equal(status.state, 'checking');
    status = UpdateStep(status, { type: 'found', latest: '0.8.0', native: true });
    assert.deepEqual([status.state, status.latest, status.native], ['available', '0.8.0', true]);
    status = UpdateStep(status, { type: 'start', total: 1000 });
    assert.equal(status.state, 'downloading');
    assert.ok(UpdateBusy(status));
    status = UpdateStep(status, { type: 'progress', bytes: 250 });
    status = UpdateStep(status, { type: 'progress', bytes: 380 });
    assert.equal(UpdateFraction(status), 0.63);
    assert.equal(UpdateStep(status, { type: 'check' }), status, 'no new check while downloading');
    status = UpdateStep(status, { type: 'downloaded' });
    assert.deepEqual([status.state, UpdateFraction(status)], ['installing', 1]);
    status = UpdateStep(status, { type: 'installed' });
    assert.equal(status.state, 'restarting');
});

test('failures, offline and unknown sizes never block play', () => {
    let status = UpdateStep({ state: 'available', latest: '0.8.0', native: true }, { type: 'start', total: 0 });
    assert.equal(UpdateFraction(status), null, 'unknown size');
    status = UpdateStep(status, { type: 'fail', error: 'signature mismatch' });
    assert.deepEqual([status.state, status.error, UpdateBusy(status)], ['failed', 'signature mismatch', false]);
    assert.equal(UpdateStep(status, { type: 'start', total: 10 }).state, 'downloading', 'a retry starts again');
    assert.equal(UpdateStep({ state: 'checking' }, { type: 'offline' }).state, 'offline');
    assert.equal(UpdateBusy({ state: 'offline' }), false);
    assert.equal(UpdateStep({ state: 'current' }, { type: 'progress', bytes: 5 }).state, 'current', 'stray events change nothing');
    const browser = UpdateStep({ state: 'checking' }, { type: 'found', latest: '0.8.0', native: false, url: 'https://dl/x.exe' });
    assert.deepEqual([browser.native, browser.url], [false, 'https://dl/x.exe'], 'no updater: the installer download');
    assert.match(Say('pt-BR', 'progress', { done: '1.0 MB', total: '2.0 MB', speed: '512.0 KB' }), /1.0 MB de 2.0 MB/);
    assert.equal(Say('en', 'installButton', { latest: '0.8.0' }), 'UPDATE v0.8.0');
    assert.equal(Say('pt-BR', 'installButton', { latest: '0.8.0' }), 'ATUALIZAR v0.8.0');
});

test('latest.json points every desktop at its signed file', () => {
    const files = ['Highland Tactics_0.8.0_x64-setup.exe', 'Highland Tactics_0.8.0_x64-setup.exe.sig', 'Highland Tactics_0.8.0_amd64.AppImage',
        'Highland Tactics_0.8.0_amd64.AppImage.sig', 'Highland Tactics.app.tar.gz', 'Highland Tactics.app.tar.gz.sig', 'Highland Tactics_0.8.0_universal.dmg'];
    const signatures = { 'Highland Tactics_0.8.0_x64-setup.exe': 'sig-win\n', 'Highland Tactics_0.8.0_amd64.AppImage': 'sig-linux', 'Highland Tactics.app.tar.gz': 'sig-mac' };
    const manifest = BuildManifest({ version: '0.8.0', notes: 'n', pubDate: '2026-12-05T00:00:00Z', repository: 'Drakopit/HighlandTactics', tag: 'v0.8.0', files, signatures });
    assert.deepEqual(Object.keys(manifest.platforms).sort(), ['darwin-aarch64', 'darwin-x86_64', 'linux-x86_64', 'windows-x86_64']);
    assert.equal(manifest.platforms['windows-x86_64'].signature, 'sig-win');
    assert.equal(manifest.platforms['windows-x86_64'].url, 'https://github.com/Drakopit/HighlandTactics/releases/download/v0.8.0/Highland.Tactics_0.8.0_x64-setup.exe');
    assert.equal(manifest.platforms['darwin-aarch64'].url, manifest.platforms['darwin-x86_64'].url, 'one universal app for both Macs');
    assert.deepEqual([manifest.version, manifest.pub_date], ['0.8.0', '2026-12-05T00:00:00Z']);
    assert.equal(AssetName('A B_1.exe'), 'A.B_1.exe');
    assert.equal(AssetUrl('o/r', 'v1.0.0', 'x y.exe'), 'https://github.com/o/r/releases/download/v1.0.0/x.y.exe');
    assert.throws(() => BuildManifest({ version: '0.8.0', repository: 'o/r', tag: 'v0.8.0', files: files.filter(name => !name.includes('AppImage')), signatures }), /linux-x86_64/);
    assert.throws(() => BuildManifest({ version: '0.8.0', repository: 'o/r', tag: 'v0.8.0', files, signatures: { ...signatures, 'Highland Tactics.app.tar.gz': '' } }), /darwin/);
    assert.throws(() => BuildManifest({ version: 'next', repository: 'o/r', tag: 'x', files, signatures }), /Not a version/);
    // Automatic releases build no macOS: Windows and Linux only, and no darwin entry.
    const core = BuildManifest({ version: '0.8.0', repository: 'o/r', tag: 'v0.8.0', files: files.filter(name => !name.includes('.app.') && !name.endsWith('.dmg')), signatures });
    assert.deepEqual(Object.keys(core.platforms).sort(), ['linux-x86_64', 'windows-x86_64']);
    assert.throws(() => BuildManifest({ version: '0.8.0', repository: 'o/r', tag: 'v0.8.0', files: files.filter(name => !name.includes('x64-setup')), signatures }), /windows-x86_64/);
});
