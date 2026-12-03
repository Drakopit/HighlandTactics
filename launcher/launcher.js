// The desktop launcher (src-tauri opens launcher/index.html first): play, check for updates,
// patch notes, language and a clean exit. Works offline (it says the check failed and still
// plays), without the signed Tauri updater (it offers the installer download instead), and with
// mouse, keyboard or gamepad.
import { DesktopPlatform, LauncherLanguage, Say, UpdateStatus } from './launcher-core.js';

const ReleasesApi = 'https://api.github.com/repos/Drakopit/HighlandTactics/releases?per_page=5';
const SiteConfig = 'https://www.highlandtactics.com/config.js';
const SiteUrl = 'https://www.highlandtactics.com/';
const LanguageKey = 'highland-launcher-lang';
const tauri = globalThis.__TAURI__;
const $ = id => document.getElementById(id);

let language = LauncherLanguage(localStorage.getItem(LanguageKey), navigator.language);
let current = null, status = { state: 'checking' }, site = null;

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

async function CheckForUpdates() {
    status = { state: 'checking' };
    Render();
    // The signed updater (tauri-plugin-updater), once the release key is set up, installs in place.
    if (tauri?.updater?.check) {
        try {
            const update = await tauri.updater.check();
            status = update ? { state: 'update', current, latest: update.version, native: update } : { state: 'current', current, latest: current };
            return Render();
        }
        catch { /* not configured or offline: ask GitHub instead */ }
    }
    try {
        const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
        const response = await fetch(ReleasesApi, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } });
        clearTimeout(timer);
        status = UpdateStatus(current, response.ok ? await response.json() : null, DesktopPlatform(navigator.userAgent));
    }
    catch { status = { state: 'unknown', current }; }
    Render();
}

async function InstallUpdate() {
    if (status.native) {
        try {
            $('status').textContent = Say(language, 'installing');
            await status.native.downloadAndInstall();
            await tauri.process?.relaunch?.();
            return;
        }
        catch (error) {
            $('status').textContent = Say(language, 'installFailed', { error: error?.message ?? String(error) });
            // Every alpha build is a prerelease, which GitHub's releases/latest skips (a 404): open the newest one.
            return OpenExternal(status.url || 'https://github.com/Drakopit/HighlandTactics/releases');
        }
    }
    OpenExternal(status.url);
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

function Render() {
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-say]')) element.textContent = Say(language, element.dataset.say);
    $('version').textContent = current ? Say(language, 'version', { version: current }) : '';
    const update = $('update');
    update.hidden = status.state !== 'update';
    if (status.state === 'update') update.textContent = Say(language, status.native ? 'installButton' : 'updateButton', { latest: status.latest });
    $('status').textContent = status.state === 'checking' ? Say(language, 'checking')
        : status.state === 'update' ? Say(language, 'update', { latest: status.latest })
        : status.state === 'current' ? Say(language, 'current', { latest: status.latest ?? current })
        : Say(language, 'unknown');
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

$('play').addEventListener('click', () => { location.href = '../index.html'; });
$('update').addEventListener('click', InstallUpdate);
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
