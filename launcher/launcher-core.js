// Pure launcher logic (no DOM): version comparison, which release and file to offer, and the
// launcher's text in both languages. launcher.js wires it to the page; launcher.test.mjs checks it.

/** -1, 0 or 1 comparing two versions like "0.5.8" or "v0.5.10" (missing parts count as 0). */
export function CompareVersions(a, b) {
    const parts = value => String(value ?? '').replace(/^v/i, '').split(/[.-]/).map(part => Number.parseInt(part, 10) || 0);
    const left = parts(a), right = parts(b);
    for (let index = 0; index < Math.max(left.length, right.length, 3); index++) {
        const difference = (left[index] ?? 0) - (right[index] ?? 0);
        if (difference) return Math.sign(difference);
    }
    return 0;
}

/** The newest published release (pre-releases count: alpha builds are pre-releases), or null. */
export function LatestRelease(releases) {
    return (Array.isArray(releases) ? releases : [])
        .filter(release => release && !release.draft && release.tag_name)
        .sort((a, b) => CompareVersions(b.tag_name, a.tag_name))[0] ?? null;
}

/** "windows", "macos" or "linux" from a user agent (the desktop builds there are). */
export function DesktopPlatform(userAgent = '') {
    if (/Windows/i.test(userAgent)) return 'windows';
    if (/Mac OS X|Macintosh/i.test(userAgent)) return 'macos';
    return 'linux';
}

/** The end of each platform's installer name in a release (names carry the version). */
export const InstallerSuffix = Object.freeze({ windows: '_x64-setup.exe', macos: '_universal.dmg', linux: '_amd64.AppImage' });

/** The installer to download for `platform` from `release`, or null (then the release page). */
export function InstallerFor(release, platform) {
    const suffix = InstallerSuffix[platform];
    return release?.assets?.find(asset => suffix && asset.name?.endsWith(suffix)) ?? null;
}

/**
 * What the update check found: `{ state, current, latest, url }` with state `current`, `update`
 * (a newer release exists; `url` is its installer or page) or `unknown` (offline, rate-limited).
 */
export function UpdateStatus(current, releases, platform) {
    const latest = LatestRelease(releases);
    if (!latest) return { state: 'unknown', current, latest: null, url: null };
    const version = latest.tag_name.replace(/^v/i, '');
    if (!current || CompareVersions(version, current) <= 0) return { state: 'current', current, latest: version, url: null };
    return { state: 'update', current, latest: version, url: InstallerFor(latest, platform)?.browser_download_url ?? latest.html_url ?? null };
}

/** The language to start in: a saved choice, else Portuguese for pt-* browsers, else English. */
export function LauncherLanguage(saved, navigatorLanguage = '') {
    if (saved === 'en' || saved === 'pt-BR') return saved;
    return /^pt/i.test(navigatorLanguage) ? 'pt-BR' : 'en';
}

export const LauncherText = Object.freeze({
    en: Object.freeze({
        title: 'Launcher', play: 'PLAY', check: 'CHECK FOR UPDATES', site: 'WEBSITE', exit: 'EXIT LAUNCHER',
        language: 'PORTUGUÊS', version: 'Installed: v{version}', checking: 'Checking for updates…',
        current: 'You have the latest version (v{latest}).', update: 'Version v{latest} is available.',
        updateButton: 'DOWNLOAD v{latest}', installButton: 'UPDATE NOW', installing: 'Downloading the update…',
        installFailed: 'The automatic update failed ({error}). Download it instead.',
        unknown: 'Could not check for updates (offline?). You can still play.',
        notes: 'Patch notes', notesOffline: 'Patch notes load when you are online.',
        hint: 'Arrows or D-pad move · Enter or Ⓐ chooses', powered: 'Powered by GameForgeJS & LostDreams',
    }),
    'pt-BR': Object.freeze({
        title: 'Inicializador', play: 'JOGAR', check: 'VERIFICAR ATUALIZAÇÕES', site: 'SITE', exit: 'FECHAR INICIALIZADOR',
        language: 'ENGLISH', version: 'Instalada: v{version}', checking: 'Verificando atualizações…',
        current: 'Você tem a versão mais recente (v{latest}).', update: 'A versão v{latest} está disponível.',
        updateButton: 'BAIXAR v{latest}', installButton: 'ATUALIZAR AGORA', installing: 'Baixando a atualização…',
        installFailed: 'A atualização automática falhou ({error}). Baixe-a manualmente.',
        unknown: 'Não foi possível verificar atualizações (sem internet?). Você ainda pode jogar.',
        notes: 'Notas de atualização', notesOffline: 'As notas de atualização aparecem quando você estiver online.',
        hint: 'Setas ou direcional movem · Enter ou Ⓐ escolhem', powered: 'Powered by GameForgeJS & LostDreams',
    }),
});

/** A launcher string with `{name}` filled in. */
export function Say(language, key, values = {}) {
    const text = LauncherText[language]?.[key] ?? LauncherText.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}
