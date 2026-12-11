// The publish gate (scripts/game-gate.mjs): game-sync publishes the game commit the live server was
// deployed with, newer commits only when the server image would not change, and by hand only past
// the deployed commit.
//
//   node --test scripts/game-gate.test.mjs
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { CompareFileLimit, Decide, ReadServerLock, ServerPaths, TouchesServer, WriteServerLock } from './game-gate.mjs';

const sha = name => name.padEnd(40, '0').replace(/[^0-9a-f]/g, 'f').slice(0, 40);
// A linear master: A <- B <- C <- D, plus X on a side branch.
const [A, B, C, D, X] = ['a1', 'b2', 'c3', 'd4', 'e5'].map(sha);
const ENGINE = sha('0e1'), ENGINE2 = sha('0e2');
const History = [A, B, C, D];
// Files each commit changes.
const Changes = { [B]: ['assets/models/hero.glb', 'docs/notes.md'], [C]: ['src/net/Protocol.js'], [D]: ['index.html'] };

/** A fake GitHub compare over History, recording its calls. */
function Compare(changes = Changes) {
    const calls = [];
    const compare = async (base, head) => {
        calls.push([base, head]);
        const b = History.indexOf(base), h = History.indexOf(head);
        if (b < 0 || h < 0) return { status: 'diverged', files: [] };
        if (b === h) return { status: 'identical', files: [] };
        if (h < b) return { status: 'behind', files: [] };
        const files = History.slice(b + 1, h + 1).flatMap(commit => (changes[commit] ?? []).map(filename => ({ filename })));
        return { status: 'ahead', files };
    };
    compare.calls = calls;
    return compare;
}

const Lock = (game, engine = ENGINE) => ({ game, engine });
const decide = (input) => Decide({ compare: Compare(), heads: { game: D, engine: ENGINE }, ...input });

test('the server paths are what deploy.sh archives from HighlandTactics3D', () => {
    assert.deepEqual(ServerPaths, ['src/', 'scenes/', 'config/resources.json']);
    for (const file of ['src/net/Protocol.js', 'scenes/glassmere.json', 'config/resources.json']) assert.equal(TouchesServer(file), true, file);
    for (const file of ['assets/hero.glb', 'index.html', 'docs/src/x.md', 'config/graphics.json', 'data/snapshot.json', 'srcmap/x', 'test/src.test.js']) assert.equal(TouchesServer(file), false, file);
    assert.equal(TouchesServer({ filename: 'assets/moved.js', previous_filename: 'src/moved.js' }), true, 'a file moved out of src counts');
});

test('a merge that needs the server is held: the deployed commit stays published', async () => {
    // Deployed A, master D: C changes the protocol.
    const result = await decide({ lock: Lock(A), server: { game: A } });
    assert.equal(result.game, A);
    assert.equal(result.changed, false);
    assert.equal(result.held, true);
    assert.deepEqual(result.blockers, ['src/net/Protocol.js']);
});

test('a recorded deploy publishes exactly the deployed commit', async () => {
    const result = await decide({ lock: Lock(A), server: { game: C }, heads: { game: C, engine: ENGINE } });
    assert.equal(result.game, C);
    assert.equal(result.changed, true);
    // D only touches index.html after C, so it goes out too.
    const withD = await decide({ lock: Lock(A), server: { game: C }, heads: { game: D, engine: ENGINE } });
    assert.equal(withD.game, D, 'client-only commits after the deployed one are published');
});

test('client-only commits after the deployed one publish on the schedule', async () => {
    const result = await decide({ lock: Lock(A), server: { game: A }, heads: { game: B, engine: ENGINE } });
    assert.equal(result.game, B);
    assert.equal(result.changed, true);
    assert.equal(result.held, false);
    assert.match(result.reason, /changes nothing the server is built from/);
});

test('nothing new: no release, and no release when master is the deployed commit', async () => {
    assert.equal((await decide({ lock: Lock(D), server: { game: D } })).changed, false);
    const same = await decide({ lock: Lock(C), server: { game: C }, heads: { game: C, engine: ENGINE } });
    assert.deepEqual([same.game, same.changed, same.held], [C, false, false]);
});

test('the engine keeps following master, and releases with the gated game', async () => {
    const result = await decide({ lock: Lock(A), server: { game: A }, heads: { game: D, engine: ENGINE2 } });
    assert.deepEqual([result.game, result.engine, result.changed, result.held], [A, ENGINE2, true, true]);
});

test('force releases again with the gated game', async () => {
    const result = await decide({ lock: Lock(A), server: { game: A }, force: true });
    assert.deepEqual([result.game, result.changed], [A, true]);
});

test('/play never moves back from a published commit that contains the deployed one', async () => {
    // B was published by hand or as client-only; the server is still at A.
    const result = await decide({ lock: Lock(B), server: { game: A } });
    assert.equal(result.game, B);
    assert.equal(result.changed, false);
    assert.equal(result.held, true, 'C still waits for a deploy');
    // A published commit that does not contain the deployed one is replaced by it.
    const older = await decide({ lock: Lock(A), server: { game: C }, heads: { game: C, engine: ENGINE } });
    assert.equal(older.game, C);
    const unrelated = await decide({ lock: Lock(X), server: { game: A }, heads: { game: A, engine: ENGINE } });
    assert.deepEqual([unrelated.game, unrelated.changed], [A, true]);
});

test('recording a deploy starts again from it, so a rollback rolls /play back', async () => {
    // /play at C (contains A); the server is rolled back to A and the rollback recorded.
    const rollback = await decide({ lock: Lock(C), server: { game: A }, recorded: true });
    assert.deepEqual([rollback.game, rollback.changed, rollback.held], [A, true, true], 'C waits for its deploy again');
    // The same lock on a plain scheduled run keeps C.
    assert.equal((await decide({ lock: Lock(C), server: { game: A }, heads: { game: C, engine: ENGINE } })).game, C);
});

test('publish_game publishes a commit past the deploy by hand', async () => {
    const result = await decide({ lock: Lock(A), server: { game: A }, publish: D });
    assert.deepEqual([result.game, result.changed], [D, true]);
    assert.match(result.reason, /by hand/);
    assert.equal((await decide({ lock: Lock(A), server: { game: C }, publish: C })).game, C, 'the deployed commit itself is allowed');
});

test('publish_game refuses a commit without the deployed one in it', async () => {
    await assert.rejects(decide({ lock: Lock(C), server: { game: C }, publish: B }), /does not contain the deployed game commit/);
    await assert.rejects(decide({ lock: Lock(C), server: { game: C }, publish: X }), /deploy the server first/);
    await assert.rejects(decide({ lock: Lock(C), server: null, publish: D }), /needs server\.lock\.json/);
});

test('a master that left the deployed commit behind, or too many files to check, is held', async () => {
    const diverged = await Decide({ compare: Compare(), lock: Lock(A), server: { game: A }, heads: { game: X, engine: ENGINE } });
    assert.deepEqual([diverged.game, diverged.held], [A, true]);
    assert.match(diverged.blockers[0], /diverged/);
    const many = Array.from({ length: CompareFileLimit }, (_, index) => `assets/${index}.png`);
    const cut = await Decide({ compare: Compare({ [B]: many }), lock: Lock(A), server: { game: A }, heads: { game: B, engine: ENGINE } });
    assert.deepEqual([cut.game, cut.held], [A, true]);
    assert.match(cut.blockers[0], /too many files/);
});

test('without server.lock.json the gate is off and master is published, as before', async () => {
    const result = await decide({ lock: Lock(A), server: null });
    assert.deepEqual([result.game, result.changed, result.gated], [D, true, false]);
});

test('server.lock.json is written and read with full SHAs only', () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), 'gate-'));
    try {
        const file = path.join(dir, 'server.lock.json');
        assert.equal(ReadServerLock(file), null);
        WriteServerLock(C, D, file);
        assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), { game: C, server: D });
        assert.deepEqual(ReadServerLock(file), { game: C, server: D });
        WriteServerLock(A, '', file);
        assert.deepEqual(ReadServerLock(file), { game: A });
        assert.throws(() => WriteServerLock('929449b', null, file), /full commit SHA/);
        assert.throws(() => WriteServerLock(A, 'b45de74', file), /full commit SHA/);
        writeFileSync(file, '{"game":"929449b"}');
        assert.throws(() => ReadServerLock(file), /full HighlandTactics3D commit/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the committed server.lock.json names a full game commit', () => {
    const lock = ReadServerLock();
    assert.ok(lock, 'server.lock.json exists');
    assert.match(lock.game, /^[0-9a-f]{40}$/);
});
