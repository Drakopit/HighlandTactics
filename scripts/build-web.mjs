// Builds the portable web game into app/ (what the desktop and mobile apps load), then marks it a
// player build: `network.dev: false` (Online only, even on the apps' tauri.localhost /
// https://localhost origins) and `release.version` from package.json (the in-game footer shows it).
//
//   node scripts/build-web.mjs [--game <highland-tactics-3d folder>] [--tools <GameForgeJS.Tools>] [--out <folder>]
//
// The Site workflow builds into site/play (--out site/play): www.highlandtactics.com/play.
//
// Defaults are sibling checkouts (../GameForgeJS.Demos/examples/highland-tactics-3d and
// ../GameForgeJS.Tools); CI checks them out next to this repository.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const option = (name, fallback) => {
    const index = process.argv.indexOf(`--${name}`);
    return index > 0 ? path.resolve(process.argv[index + 1]) : fallback;
};
const game = option('game', path.resolve(root, '..', 'GameForgeJS.Demos', 'examples', 'highland-tactics-3d'));
const tools = option('tools', path.resolve(root, '..', 'GameForgeJS.Tools'));
const out = option('out', path.join(root, 'app'));

for (const [label, folder] of [['game', game], ['tools', tools]])
    if (!existsSync(folder)) throw new Error(`No ${label} folder at ${folder} (pass --${label}).`);

rmSync(out, { recursive: true, force: true });
execFileSync(process.execPath, [path.join(tools, 'index.cjs'), 'build', '--root', game, '--out', out], { stdio: 'inherit' });

const configPath = path.join(out, 'config', 'game.config.json');
const config = JSON.parse(readFileSync(configPath, 'utf8'));
config.network = { ...config.network, dev: false };
const { version } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
config.release = { ...config.release, version };
writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
if (!config.network.onlineUrl) throw new Error('The game config has no network.onlineUrl: a player build needs a server.');
// The desktop app opens the launcher first (src-tauri/tauri.conf.json → launcher/index.html); the
// site's /play and the mobile apps start the game directly, so only the app build carries it.
if (out === path.join(root, 'app'))
    cpSync(path.join(root, 'launcher'), path.join(out, 'launcher'), { recursive: true, filter: source => !source.endsWith('.test.mjs') });
console.log(`Player build v${version} ready in ${path.relative(root, out)} (server ${config.network.onlineUrl}).`);
