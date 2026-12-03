import test from 'node:test';
import assert from 'node:assert/strict';
import { CompareVersions, DesktopPlatform, InstallerFor, LatestRelease, LauncherLanguage, LauncherText, Say, UpdateStatus } from './launcher-core.js';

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
