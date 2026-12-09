// The Tauri updater manifest (`latest.json`) for a release: which file each desktop downloads and
// the signature that proves it came from us. The launcher reads it from
// https://www.highlandtactics.com/updates/latest.json (pages.yml copies it from the newest release,
// because GitHub's releases/latest skips prereleases, and every alpha build is one).
//
//   node scripts/updater-manifest.mjs <folder with the binaries and .sig files> <owner/repo> <tag> [notes]
//
// writes <folder>/latest.json. It fails when Windows' or Linux's updater file or signature is
// missing, or when a macOS file is there without its signature, so a release never ships a manifest
// that sends a platform nowhere. macOS is optional: automatic releases do not build it, and then the
// manifest has no darwin entry (a Mac launcher falls back to the download).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Updater files per platform key, by the end of their names. macOS updates from the universal
 * `.app.tar.gz` (both CPU types), Windows from the NSIS installer, Linux from the AppImage.
 */
export const UpdaterFiles = Object.freeze({
    'windows-x86_64': '_x64-setup.exe',
    'linux-x86_64': '_amd64.AppImage',
    'darwin-x86_64': '.app.tar.gz',
    'darwin-aarch64': '.app.tar.gz',
});

/** Platforms a release may leave out (built only on request): absent file, no entry. */
export const OptionalPlatforms = Object.freeze(['darwin-x86_64', 'darwin-aarch64']);

/** GitHub stores an uploaded file's spaces as dots ("Highland Tactics_…" → "Highland.Tactics_…"). */
export const AssetName = name => String(name).replace(/ /g, '.');

/** The download URL of a release asset. */
export const AssetUrl = (repository, tag, name) => `https://github.com/${repository}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(AssetName(name))}`;

/**
 * Builds the manifest.
 * @param {{ version: string, notes?: string, pubDate?: string, repository: string, tag: string,
 *   files: string[], signatures: Record<string, string> }} release
 *   `files`: every file name in the release; `signatures`: the text of `<file>.sig` by file name.
 * @returns {{ version: string, notes: string, pub_date: string, platforms: Record<string, { url: string, signature: string }> }}
 */
export function BuildManifest({ version, notes = '', pubDate = new Date().toISOString(), repository, tag, files, signatures }) {
    if (!/^\d+\.\d+\.\d+/.test(String(version ?? ''))) throw new Error(`Not a version: ${version}`);
    const platforms = {}, missing = [];
    for (const [platform, suffix] of Object.entries(UpdaterFiles)) {
        const file = files.find(name => name.endsWith(suffix) && !name.endsWith('.sig'));
        if (!file && OptionalPlatforms.includes(platform)) continue;
        const signature = file ? String(signatures[file] ?? '').trim() : '';
        if (!file || !signature) {
            missing.push(`${platform} (${file ? `${file}.sig` : `*${suffix}`})`);
            continue;
        }
        platforms[platform] = { url: AssetUrl(repository, tag, file), signature };
    }
    if (missing.length) throw new Error(`Updater files missing: ${missing.join(', ')}`);
    return { version: String(version).replace(/^v/i, ''), notes, pub_date: pubDate, platforms };
}

/** Reads a folder of release files and their `.sig` companions. */
export function ReadRelease(folder) {
    const files = readdirSync(folder);
    const signatures = Object.fromEntries(files.filter(name => name.endsWith('.sig'))
        .map(name => [name.slice(0, -4), readFileSync(path.join(folder, name), 'utf8')]));
    return { files, signatures };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [folder, repository, tag, notes = ''] = process.argv.slice(2);
    if (!folder || !repository || !tag) {
        console.error('usage: node scripts/updater-manifest.mjs <folder> <owner/repo> <tag> [notes]');
        process.exit(2);
    }
    const manifest = BuildManifest({ version: tag.replace(/^v/i, ''), notes, repository, tag, ...ReadRelease(folder) });
    writeFileSync(path.join(folder, 'latest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`latest.json: v${manifest.version} for ${Object.keys(manifest.platforms).join(', ')}`);
}
