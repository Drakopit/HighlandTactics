// The publish gate of game-sync.yml: which HighlandTactics3D commit the release and /play may use.
//
// The online game only works when the client and the live server agree (zones, rules the server
// enforces, the protocol). So the game commit that game-sync publishes follows the server, not
// HighlandTactics3D master:
//
//   1. server.lock.json holds the HighlandTactics3D commit the last production deploy built into the
//      server image. The deploy records it (Highland.Server docs/DEPLOY-RUNBOOK.md runs game-sync
//      with `deployed_game`); it needs no access to the cloud project, and works while the server is
//      asleep.
//   2. By default the release uses that deployed commit.
//   3. A newer master commit is published on its own only when nothing the server image is built
//      from changed since then (ServerPaths: the files deploy.sh archives from HighlandTactics3D),
//      so the server cannot tell the difference.
//   4. A client-only change that does touch those paths is published by hand: game-sync with
//      `publish_game`. That commit must contain the deployed one.
//   5. /play does not move backwards on the schedule: a commit already published (by 3 or 4) that
//      contains the deployed one stays until something newer is allowed. A run that records a deploy
//      (`recorded`) starts again from the deployed commit, so recording a rollback also rolls /play back.
//
// The engine (GameForgeJS src) is not gated: it keeps following GameForgeJS master, as before.
// Without server.lock.json the gate is off and master is published, as before (with a warning).
//
//   node scripts/game-gate.mjs                 decide (env: HEAD_GAME, HEAD_ENGINE, FORCE, PUBLISH_GAME,
//                                              RECORDED, GH_TOKEN); prints the decision and appends it to GITHUB_OUTPUT
//   node scripts/game-gate.mjs record GAME [SERVER]   write server.lock.json (full commit SHAs)
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GameRepo = 'Drakopit/HighlandTactics3D';
const Sha = /^[0-9a-f]{40}$/;

/** What Highland.Server's infra/gcp/deploy.sh puts in the image from HighlandTactics3D (`git archive … src scenes config/resources.json`). Keep in step with it. */
export const ServerPaths = ['src/', 'scenes/', 'config/resources.json'];

/** True when the server image would change with this file (a path, or a GitHub compare `files` entry, renames checked on both sides). */
export function TouchesServer(file) {
    const names = typeof file === 'string' ? [file] : [file.filename, file.previous_filename].filter(Boolean);
    return names.some(name => ServerPaths.some(prefix => (prefix.endsWith('/') ? name.startsWith(prefix) : name === prefix)));
}

/** GitHub's compare lists at most 300 files: a list that long may be cut, so it proves nothing. */
export const CompareFileLimit = 300;

/**
 * The decision. `compare(base, head)` resolves to GitHub's compare of the game repository:
 * `{ status: 'ahead' | 'behind' | 'identical' | 'diverged', files: [{ filename, previous_filename? }] }`.
 *
 * @param {{ lock: { game: string, engine: string }, server: { game: string } | null, heads: { game: string, engine: string },
 *           force?: boolean, publish?: string | null, recorded?: boolean, compare: (base: string, head: string) => Promise<{ status: string, files?: object[] }> }} input
 * @returns {Promise<{ game: string, engine: string, changed: boolean, held: boolean, gated: boolean, reason: string, blockers: string[] }>}
 */
export async function Decide({ lock, server, heads, force = false, publish = null, recorded = false, compare }) {
    const engine = heads.engine;
    const finish = (game, reason, extra = {}) => ({
        game, engine, reason, held: false, gated: true, blockers: [],
        changed: Boolean(force) || game !== lock.game || engine !== lock.engine,
        ...extra,
    });

    if (!server?.game) {
        if (publish) throw new Error('publish_game needs server.lock.json (the deployed game commit) to check against.');
        return finish(heads.game, 'no server.lock.json: the gate is off, master is published', { gated: false });
    }
    const deployed = server.game;

    // 4. By hand: a client-only update past the deploy.
    if (publish) {
        const { status } = await compare(deployed, publish);
        if (status !== 'ahead' && status !== 'identical') {
            throw new Error(`publish_game ${publish.slice(0, 7)} does not contain the deployed game commit ${deployed.slice(0, 7)} (${status}): deploy the server first.`);
        }
        return finish(publish, `published by hand (contains the deployed ${deployed.slice(0, 7)})`);
    }

    // 2 and 5: the deployed commit, or what is already published when that contains it.
    let base = deployed;
    let reason = `the deployed game commit ${deployed.slice(0, 7)}`;
    if (!recorded && lock.game && lock.game !== deployed && (await compare(deployed, lock.game)).status === 'ahead') {
        base = lock.game;
        reason = `already published ${lock.game.slice(0, 7)} (contains the deployed ${deployed.slice(0, 7)})`;
    }
    if (heads.game === base) return finish(base, reason);

    // 3. Newer master commits that leave the server image as it is.
    const ahead = await compare(base, heads.game);
    const files = ahead.files ?? [];
    if (ahead.status === 'ahead' && files.length < CompareFileLimit) {
        const blockers = files.filter(TouchesServer).map(file => file.filename);
        if (blockers.length === 0) return finish(heads.game, `master ${heads.game.slice(0, 7)} changes nothing the server is built from since ${base.slice(0, 7)}`);
        return finish(base, reason, { held: true, blockers });
    }
    return finish(base, reason, { held: true, blockers: [`master is ${ahead.status} of ${base.slice(0, 7)}${files.length >= CompareFileLimit ? ' (too many files to check)' : ''}`] });
}

/** server.lock.json, or null when there is none (the gate is off). */
export function ReadServerLock(file = path.join(root, 'server.lock.json')) {
    if (!existsSync(file)) return null;
    const lock = JSON.parse(readFileSync(file, 'utf8'));
    if (!Sha.test(lock.game ?? '')) throw new Error(`${path.basename(file)}: "game" must be a full HighlandTactics3D commit SHA.`);
    return lock;
}

/** Writes server.lock.json for a deploy: the game commit in the server image, and the server commit. */
export function WriteServerLock(game, server = null, file = path.join(root, 'server.lock.json')) {
    if (!Sha.test(game ?? '')) throw new Error(`Not a full commit SHA: ${game}`);
    if (server != null && server !== '' && !Sha.test(server)) throw new Error(`Not a full commit SHA: ${server}`);
    const lock = { game, ...(server ? { server } : {}) };
    writeFileSync(file, JSON.stringify(lock, null, 2) + '\n');
    return lock;
}

function GitHubCompare(base, head) {
    const text = execFileSync('gh', ['api', `repos/${GameRepo}/compare/${base}...${head}`, '--jq', '{status: .status, files: [.files[]? | {filename, previous_filename}]}'], { encoding: 'utf8' });
    return JSON.parse(text);
}

async function Main(args) {
    if (args[0] === 'record') {
        const lock = WriteServerLock(args[1], args[2] ?? null);
        console.log(`server.lock.json: game ${lock.game}${lock.server ? `, server ${lock.server}` : ''}`);
        return;
    }
    const lockFile = JSON.parse(readFileSync(path.join(root, 'game.lock.json'), 'utf8'));
    const lock = { game: lockFile.game ?? lockFile.demos, engine: lockFile.engine };
    const { HEAD_GAME, HEAD_ENGINE, FORCE, PUBLISH_GAME, RECORDED } = process.env;
    if (!Sha.test(HEAD_GAME ?? '') || !Sha.test(HEAD_ENGINE ?? '')) throw new Error('HEAD_GAME and HEAD_ENGINE must be full commit SHAs.');
    if (PUBLISH_GAME && !Sha.test(PUBLISH_GAME)) throw new Error('PUBLISH_GAME must be a full commit SHA.');
    const server = ReadServerLock();
    const decision = await Decide({
        lock, server, heads: { game: HEAD_GAME, engine: HEAD_ENGINE },
        force: FORCE === 'true', publish: PUBLISH_GAME || null, recorded: RECORDED === 'true', compare: async (base, head) => GitHubCompare(base, head),
    });
    if (!decision.gated) console.log('::warning::server.lock.json is missing: publishing HighlandTactics3D master without checking the server.');
    console.log(`game ${lock.game} -> ${decision.game} (${decision.reason}); engine ${lock.engine} -> ${decision.engine}; release: ${decision.changed}`);
    if (decision.held) console.log(`::notice::HighlandTactics3D master ${HEAD_GAME.slice(0, 7)} waits for a server deploy: ${decision.blockers.slice(0, 5).join(', ')}${decision.blockers.length > 5 ? ` and ${decision.blockers.length - 5} more` : ''}`);
    if (process.env.GITHUB_OUTPUT) {
        const lines = {
            game: decision.game, engine: decision.engine, changed: decision.changed, held: decision.held, gated: decision.gated,
            reason: decision.reason, deployed: server?.game ?? '', blockers: decision.blockers.length,
        };
        appendFileSync(process.env.GITHUB_OUTPUT, Object.entries(lines).map(([key, value]) => `${key}=${value}\n`).join(''));
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    Main(process.argv.slice(2)).catch(error => { console.error(`::error::${error.message}`); process.exit(1); });
}
