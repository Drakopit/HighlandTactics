// The desktop launcher (src-tauri opens launcher/index.html first): play, check for updates,
// patch notes, language and a clean exit. Updates install in place (the signed Tauri updater:
// download with a live progress bar, install, relaunch). Works offline (it says the check failed
// and still plays), without the updater or when it fails (it offers the installer download
// instead), and with mouse, keyboard or gamepad.
import { DesktopPlatform, FormatBytes, LauncherLanguage, ProgressBar, Say, SpeedMeter, UpdateBusy, UpdateFraction, UpdateStatus, UpdateStep } from './launcher-core.js';

const ReleasesApi = 'https://api.github.com/repos/Drakopit/HighlandTactics/releases?per_page=5';
const SiteConfig = 'https://www.highlandtactics.com/config.js';
const SiteUrl = 'https://www.highlandtactics.com/';
const LanguageKey = 'highland-launcher-lang';
const tauri = globalThis.__TAURI__;
const $ = id => document.getElementById(id);

let language = LauncherLanguage(localStorage.getItem(LanguageKey), navigator.language);
const ReleasesPage = 'https://github.com/Drakopit/HighlandTactics/releases';
let current = null, status = { state: 'checking' }, site = null;
/** The native update object (tauri-plugin-updater) while one is offered, and the download speed. */
let nativeUpdate = null, speed = new SpeedMeter();
const Step = event => { status = UpdateStep(status, event); Render(); };

/** Opens a link in the system browser (the opener plugin when present), never inside the launcher. */
async function OpenExternal(url) {
    if (!url) return;
    try {
        if (tauri?.opener?.openUrl) return await tauri.opener.openUrl(url);
        if (tauri?.shell?.open) return await tauri.shell.open(url);
    }
    catch { /* fall through to the browser */ }
    window.open(url, '_blank', 'noopener');
}

/** Closes the launcher window (and the app with it); a browser tab just tries to close. */
async function Exit() {
    try {
        if (tauri?.window?.getCurrentWindow) return await tauri.window.getCurrentWindow().close();
    }
    catch { /* fall back */ }
    window.close();
}

async function ReadVersion() {
    try {
        const config = await (await fetch('../config/game.config.json', { cache: 'no-store' })).json();
        return config.release?.version ?? null;
    }
    catch { return null; }
}

/** The installer page or file for the browser fallback (asked from GitHub; the releases list if that fails). */
async function FallbackUrl() {
    try {
        const response = await fetch(ReleasesApi, { headers: { Accept: 'application/vnd.github+json' } });
        const found = UpdateStatus(current, response.ok ? await response.json() : null, DesktopPlatform(navigator.userAgent));
        return found.url ?? ReleasesPage;
    }
    catch { return ReleasesPage; }
}

async function CheckForUpdates() {
    if (UpdateBusy(status)) return;
    nativeUpdate = null;
    Step({ type: 'check' });
    // The signed updater (tauri-plugin-updater) installs in place; it reads updates/latest.json.
    if (tauri?.updater?.check) {
        try {
            const update = await tauri.updater.check({ timeout: 10000 });
            if (update) {
                nativeUpdate = update;
                return Step({ type: 'found', latest: update.version, native: true });
            }
            return Step({ type: 'none', latest: current });
        }
        catch { /* no manifest yet (unsigned releases) or offline: ask GitHub instead */ }
    }
    try {
        const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
        const response = await fetch(ReleasesApi, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } });
        clearTimeout(timer);
        const found = UpdateStatus(current, response.ok ? await response.json() : null, DesktopPlatform(navigator.userAgent));
        if (found.state === 'update') return Step({ type: 'found', latest: found.latest, native: false, url: found.url });
        if (found.state === 'current') return Step({ type: 'none', latest: found.latest });
        Step({ type: 'offline' });
    }
    catch { Step({ type: 'offline' }); }
}

/**
 * Update: download with progress, install and relaunch (native), or open the installer in the
 * browser (no updater, or after a failure). Play stays available unless an install is running.
 */
async function InstallUpdate() {
    if (UpdateBusy(status)) return;
    if (!nativeUpdate) return OpenExternal(status.url ?? await FallbackUrl());
    speed = new SpeedMeter();
    try {
        await nativeUpdate.download(event => {
            if (event.event === 'Started') Step({ type: 'start', total: event.data?.contentLength });
            else if (event.event === 'Progress') {
                speed.Add(event.data?.chunkLength ?? 0);
                Step({ type: 'progress', bytes: event.data?.chunkLength });
            }
        });
        if (status.state === 'available') Step({ type: 'start', total: null });
        Step({ type: 'downloaded' });
        await nativeUpdate.install();
        Step({ type: 'installed' });
        await tauri.process?.relaunch?.();
    }
    catch (error) {
        Step({ type: 'fail', error: error?.message ?? String(error) });
        status = { ...status, url: status.url ?? await FallbackUrl() };
        Render();
    }
}

/** Patch notes from the site's own data (both languages), loaded as a script; hidden offline. */
function LoadNotes() {
    const script = document.createElement('script');
    script.src = `${SiteConfig}?launcher=${Date.now()}`;
    script.onload = () => { site = globalThis.HighlandSite ?? null; Render(); };
    script.onerror = () => { site = null; Render(); };
    document.head.append(script);
}

function RenderNotes() {
    const box = $('notes');
    box.replaceChildren();
    const patches = site?.patches?.slice(0, 4);
    if (!patches?.length) {
        const p = document.createElement('p');
        p.className = 'fine';
        p.textContent = Say(language, 'notesOffline');
        return box.append(p);
    }
    for (const patch of patches) {
        const title = document.createElement('h3'), time = document.createElement('time'), list = document.createElement('ul');
        title.textContent = patch.version;
        time.textContent = patch.date;
        title.append(time);
        const lines = language === 'pt-BR' ? patch.pt?.lines ?? patch.lines : patch.lines;
        for (const line of lines ?? []) {
            const item = document.createElement('li');
            item.textContent = line;
            list.append(item);
        }
        box.append(title, list);
    }
}

function StatusLine() {
    const latest = status.latest ?? current;
    switch (status.state) {
        case 'checking': return Say(language, 'checking');
        case 'available': return Say(language, 'update', { latest });
        case 'current': return Say(language, 'current', { latest });
        case 'downloading': return Say(language, 'downloading', { latest });
        case 'installing': return Say(language, 'applying', { latest });
        case 'restarting': return Say(language, 'restarting');
        case 'failed': return Say(language, 'installFailed', { error: status.error });
        default: return Say(language, 'unknown');
    }
}

function RenderProgress() {
    const shown = UpdateBusy(status);
    $('progress').hidden = !shown;
    if (!shown) return;
    const fraction = status.state === 'downloading' ? UpdateFraction(status) : 1;
    $('bar').textContent = ProgressBar(fraction);
    $('bar').setAttribute('aria-valuenow', fraction === null ? '' : String(Math.round(fraction * 100)));
    const values = { done: FormatBytes(status.done), total: FormatBytes(status.total), speed: FormatBytes(speed.BytesPerSecond()) };
    $('progress-text').textContent = status.state !== 'downloading' ? ''
        : Say(language, status.total ? 'progress' : 'progressUnknown', values);
}

function Render() {
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-say]')) element.textContent = Say(language, element.dataset.say);
    $('version').textContent = current ? Say(language, 'version', { version: current }) : '';
    const busy = UpdateBusy(status);
    const update = $('update');
    update.hidden = !(status.state === 'available' || status.state === 'failed');
    update.disabled = busy;
    if (status.state === 'available') update.textContent = Say(language, nativeUpdate ? 'installButton' : 'updateButton', { latest: status.latest });
    if (status.state === 'failed') update.textContent = Say(language, 'download');
    const retry = $('retry');
    retry.hidden = !(status.state === 'failed' && nativeUpdate);
    retry.textContent = Say(language, 'retry');
    $('play').disabled = busy;
    if (busy) $('play').textContent = Say(language, 'waitUpdate');
    $('check').disabled = busy;
    $('status').textContent = StatusLine();
    RenderProgress();
    RenderNotes();
}

/** Arrows / D-pad move between the buttons, Enter / A presses, B goes to Exit. */
function Buttons() {
    return [...document.querySelectorAll('.actions button')].filter(button => !button.hidden);
}
function MoveFocus(step) {
    const buttons = Buttons(), index = buttons.indexOf(document.activeElement);
    buttons[(index + step + buttons.length) % buttons.length]?.focus();
}
document.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); MoveFocus(1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); MoveFocus(-1); }
});
let padPrevious = [];
function PollGamepad() {
    const pad = [...(navigator.getGamepads?.() ?? [])].find(Boolean);
    if (pad) {
        const pressed = pad.buttons.map(button => button.pressed || button.value > 0.5);
        const down = index => pressed[index] && !padPrevious[index];
        const axis = pad.axes?.[1] ?? 0, axisWas = padPrevious.axis ?? 0;
        if (down(13) || (axis > 0.6 && axisWas <= 0.6)) MoveFocus(1);
        if (down(12) || (axis < -0.6 && axisWas >= -0.6)) MoveFocus(-1);
        if (down(0)) (document.activeElement?.closest('.actions') ? document.activeElement : $('play')).click();
        if (down(1)) $('exit').focus();
        padPrevious = Object.assign(pressed, { axis });
    }
    requestAnimationFrame(PollGamepad);
}

$('play').addEventListener('click', () => { if (!UpdateBusy(status)) location.href = '../index.html'; });
$('update').addEventListener('click', () => (status.state === 'failed' ? OpenExternal(status.url ?? ReleasesPage) : InstallUpdate()));
$('retry').addEventListener('click', () => { status = { ...status, state: 'available', error: null }; InstallUpdate(); });
$('check').addEventListener('click', CheckForUpdates);
$('site').addEventListener('click', () => OpenExternal(SiteUrl));
$('exit').addEventListener('click', Exit);
$('language').addEventListener('click', () => {
    language = language === 'pt-BR' ? 'en' : 'pt-BR';
    localStorage.setItem(LanguageKey, language);
    Render();
});

current = await ReadVersion();
Render();
$('play').focus();
requestAnimationFrame(PollGamepad);
LoadNotes();
CheckForUpdates();
