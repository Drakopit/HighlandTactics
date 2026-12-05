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

/**
 * A text progress bar like `[==============63%                    ]`: `width` cells between the
 * brackets, filled with `=` up to `fraction`, the percentage written over the middle. An unknown
 * size (`fraction` null) shows a bar without a percentage.
 */
export function ProgressBar(fraction, width = 34) {
    const cells = Math.max(10, Math.floor(width));
    if (fraction === null || fraction === undefined || !Number.isFinite(fraction)) return `[${'·'.repeat(cells)}]`;
    const value = Math.min(1, Math.max(0, fraction));
    const label = `${Math.floor(value * 100)}%`;
    const filled = Math.round(value * cells);
    const bar = [...'='.repeat(filled).padEnd(cells, ' ')];
    const start = Math.min(Math.max(filled, 0), cells - label.length);
    for (let index = 0; index < label.length; index++) bar[start + index] = label[index];
    return `[${bar.join('')}]`;
}

/** `1536` → `1.5 KB`, `52428800` → `50.0 MB` (base 1024, one decimal past bytes). */
export function FormatBytes(bytes) {
    const value = Math.max(0, Number(bytes) || 0);
    if (value < 1024) return `${Math.round(value)} B`;
    const units = ['KB', 'MB', 'GB'];
    let amount = value / 1024, unit = 0;
    while (amount >= 1024 && unit < units.length - 1) { amount /= 1024; unit++; }
    return `${amount.toFixed(1)} ${units[unit]}`;
}

/**
 * Download speed over the last few seconds (a sliding window, so one slow chunk does not make the
 * number jump). `Add(bytes, now)` records a chunk; `BytesPerSecond(now)` reads the speed.
 */
export class SpeedMeter {
    constructor(windowMs = 3000) {
        this.windowMs = windowMs;
        /** @type {{ at: number, bytes: number }[]} */
        this.samples = [];
    }

    Add(bytes, now = Date.now()) {
        this.samples.push({ at: now, bytes: Math.max(0, Number(bytes) || 0) });
        while (this.samples.length > 1 && now - this.samples[0].at > this.windowMs) this.samples.shift();
    }

    BytesPerSecond(now = Date.now()) {
        const recent = this.samples.filter(sample => now - sample.at <= this.windowMs);
        if (!recent.length) return 0;
        const span = Math.max(250, now - recent[0].at);
        return recent.reduce((sum, sample) => sum + sample.bytes, 0) / (span / 1000);
    }
}

/**
 * The update flow as a state machine, so the screen always matches what is happening:
 * `idle → checking → current | available | offline`; `available → downloading → installing →
 * restarting`; any step can fail (`failed`, with the error and the fallback download URL).
 * Events: `check`, `found {latest, native, url}`, `none {latest}`, `offline`, `start {total}`,
 * `progress {bytes}`, `downloaded`, `installed`, `fail {error}`.
 * @returns {{ state: string, latest?: string|null, native?: boolean, url?: string|null, total?: number|null, done?: number, error?: string|null }}
 */
export function UpdateStep(status = { state: 'idle' }, event = {}) {
    switch (event.type) {
        case 'check':
            return status.state === 'downloading' || status.state === 'installing' || status.state === 'restarting' ? status : { state: 'checking' };
        case 'found':
            return { state: 'available', latest: event.latest ?? null, native: Boolean(event.native), url: event.url ?? null };
        case 'none':
            return { state: 'current', latest: event.latest ?? null };
        case 'offline':
            return { state: 'offline' };
        case 'start':
            if (status.state !== 'available' && status.state !== 'failed') return status;
            return { ...status, state: 'downloading', total: Number(event.total) > 0 ? Number(event.total) : null, done: 0, error: null };
        case 'progress':
            if (status.state !== 'downloading') return status;
            return { ...status, done: (status.done ?? 0) + Math.max(0, Number(event.bytes) || 0) };
        case 'downloaded':
            return status.state === 'downloading' ? { ...status, state: 'installing', done: status.total ?? status.done } : status;
        case 'installed':
            return status.state === 'installing' ? { ...status, state: 'restarting' } : status;
        case 'fail':
            return { ...status, state: 'failed', error: String(event.error ?? 'error') };
        default:
            return status;
    }
}

/** True while an update is being applied: Play waits only then. */
export const UpdateBusy = status => ['downloading', 'installing', 'restarting'].includes(status?.state);

/** The fraction downloaded, or null when the size is unknown. */
export const UpdateFraction = status => (status?.total ? Math.min(1, (status.done ?? 0) / status.total) : null);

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
        updateButton: 'DOWNLOAD v{latest}', installButton: 'UPDATE v{latest}', installing: 'Downloading the update…',
        installFailed: 'The automatic update failed ({error}). Download it instead.',
        downloading: 'Downloading v{latest}…', applying: 'Installing v{latest}…', restarting: 'Restarting Highland Tactics…',
        progress: '{done} of {total} · {speed}/s', progressUnknown: '{done} · {speed}/s',
        retry: 'TRY AGAIN', download: 'DOWNLOAD INSTEAD', waitUpdate: 'Updating…',
        unknown: 'Could not check for updates (offline?). You can still play.',
        notes: 'Patch notes', notesOffline: 'Patch notes load when you are online.',
        hint: 'Arrows or D-pad move · Enter or Ⓐ chooses', powered: 'Powered by GameForgeJS & LostDreams',
    }),
    'pt-BR': Object.freeze({
        title: 'Inicializador', play: 'JOGAR', check: 'VERIFICAR ATUALIZAÇÕES', site: 'SITE', exit: 'FECHAR INICIALIZADOR',
        language: 'ENGLISH', version: 'Instalada: v{version}', checking: 'Verificando atualizações…',
        current: 'Você tem a versão mais recente (v{latest}).', update: 'A versão v{latest} está disponível.',
        updateButton: 'BAIXAR v{latest}', installButton: 'ATUALIZAR v{latest}', installing: 'Baixando a atualização…',
        installFailed: 'A atualização automática falhou ({error}). Baixe-a manualmente.',
        downloading: 'Baixando a v{latest}…', applying: 'Instalando a v{latest}…', restarting: 'Reiniciando o Highland Tactics…',
        progress: '{done} de {total} · {speed}/s', progressUnknown: '{done} · {speed}/s',
        retry: 'TENTAR DE NOVO', download: 'BAIXAR MANUALMENTE', waitUpdate: 'Atualizando…',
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
