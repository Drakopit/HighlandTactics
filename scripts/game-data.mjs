// Projects the public facts the site shows (zones, dungeons, callings, skills, mastery, levels,
// milestones, quests) from a HighlandTactics3D checkout into site/game-data.js, so the pages never
// keep hand copies of numbers the game owns. Only public fields leave the game: names, level bands,
// skill costs and ranges, in English and Portuguese from the game's own locale dictionaries.
//
//   node scripts/game-data.mjs [--game <HighlandTactics3D checkout>] [--check]
//
// The game defaults to HIGHLAND_GAME, else ../HighlandTactics3D. Commit the output made from the
// game commit in game.lock.json (the released game); the Site workflow regenerates it from the
// game it builds into /play, so the pages always describe the game they serve. --check exits 1 when
// site/game-data.js differs from what the checkout gives (or names zones it cannot classify).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OutFile = path.join(root, 'site', 'game-data.js');

export function GameRoot(argv = process.argv) {
    const index = argv.indexOf('--game');
    if (index > 0) return path.resolve(argv[index + 1]);
    return process.env.HIGHLAND_GAME ? path.resolve(process.env.HIGHLAND_GAME) : path.resolve(root, '..', 'HighlandTactics3D');
}

/** The projection, as a plain object, from the game at `game`. Throws if a zone has no place. */
export async function Project(game) {
    const load = file => import(pathToFileURL(path.join(game, 'src', file)).href);
    const [worlds, dungeons, skills, campaign, quests, en, pt] = await Promise.all([
        load('data/WorldMaps.js'), load('data/Dungeons.js'), load('data/ClassSkills.js'), load('data/HighlandCampaign.js'), load('data/Quests.js'),
        load('i18n/locales/en.js'), load('i18n/locales/pt-BR.js'),
    ]);
    const EN = en.default, PT = pt.default;
    /** `{ en, pt }` for a locale key; Portuguese falls back to English, English to `fallback`. */
    const text = (key, fallback = '') => {
        const english = EN[key] ?? fallback;
        return { en: english, pt: PT[key] ?? english };
    };
    let ref = '';
    try { ref = execFileSync('git', ['-C', game, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); }
    catch { /* not a git checkout */ }

    const { Zones, Interiors, ZoneLevels } = worlds;
    const { Dungeons, RoomOfZone } = dungeons;
    const zones = [], interiors = [], unclassified = [];
    for (const zone of Object.values(Zones)) {
        if (Interiors[zone.id]) { interiors.push({ id: zone.id, town: Interiors[zone.id].town, name: text(`zone.${zone.id}`, zone.name) }); continue; }
        if (RoomOfZone(zone.id)) continue; // a dungeon hall: listed under its dungeon below
        if (!zone.map) { unclassified.push(zone.id); continue; }
        const levels = ZoneLevels(zone);
        zones.push({
            id: zone.id,
            name: text(`zone.${zone.id}`, zone.name),
            subtitle: text(`zone.${zone.id}.subtitle`, zone.subtitle ?? ''),
            levels: levels ? { min: levels.min, max: levels.max } : null,
            exits: [...(zone.exits ?? [])],
        });
    }
    // Progression order: the town first, then by the patrols' lowest level (ties keep the catalog's order).
    zones.sort((a, b) => (a.levels?.min ?? 0) - (b.levels?.min ?? 0));

    const item = name => text(`item.${name}`, name);
    const projectDungeon = dungeon => ({
        id: dungeon.id,
        zone: dungeon.zone,
        name: text(`dungeon.${dungeon.id}`, dungeon.id),
        minLevel: dungeon.minLevel,
        halls: dungeon.rooms.map(room => ({ id: room.zone, name: text(`zone.${room.zone}`, room.title), level: room.level, boss: Boolean(room.boss),
            firstClear: (room.firstClear ?? []).map(entry => item(entry.item)) })),
        depths: [
            { depth: 1, minLevel: dungeon.minLevel, levels: dungeon.rooms.map(room => room.level), name: null,
                firstClear: dungeon.rooms.flatMap(room => (room.firstClear ?? []).map(entry => item(entry.item))) },
            ...(dungeon.depths ?? []).map(depth => ({
                depth: depth.depth, minLevel: depth.minLevel, levels: dungeon.rooms.map(room => room.level + depth.levels),
                name: depth.name ? text(`dungeon.${dungeon.id}.depth${depth.depth}`, depth.name) : null,
                firstClear: (depth.firstClear ?? []).map(entry => item(entry.item)),
            })),
        ],
    });

    const { SkillTrees, AbilityProfiles, BasicAbilities } = skills;
    const callings = Object.entries(campaign.Archetypes).map(([id, calling]) => {
        const basic = AbilityProfiles[BasicAbilities[id]];
        return {
            id,
            name: text(`calling.${id}`, calling.name),
            color: calling.color,
            stats: { hp: calling.hp, attack: calling.attack, magic: calling.magic, defense: calling.defense },
            basic: { id: BasicAbilities[id], name: text(`skill.${BasicAbilities[id]}`, basic?.name ?? BasicAbilities[id]), range: basic?.range ?? 0, ap: basic?.ap ?? 0 },
            skills: (SkillTrees[id] ?? []).map(skill => {
                const profile = AbilityProfiles[skill.id] ?? {};
                return {
                    id: skill.id,
                    kind: skill.kind,
                    name: text(`skill.${skill.id}`, skill.name),
                    text: text(`skill.${skill.id}.description`, skill.description),
                    requires: [...(skill.requires ?? [])],
                    ...(skill.kind === 'active' ? {
                        ap: profile.ap ?? null,
                        range: profile.range ?? null,
                        minRange: profile.minRange ?? null,
                        cooldown: profile.cooldown ?? 0,
                        overCover: profile.requiresLos === false,
                    } : {}),
                };
            }),
        };
    });

    const milestones = Object.entries(campaign.LevelMilestones).map(([level, reward]) => ({
        level: Number(level), gold: reward.gold ?? 0, items: (reward.items ?? []).map(entry => ({ count: entry.count, name: item(entry.item) })),
    }));
    const questList = Object.entries(quests.Quests).map(([id, quest]) => ({
        id, chapter: quest.chapter, giver: quest.giver, zone: quest.zone ?? null, minLevel: quest.minLevel, requires: [...(quest.requires ?? [])],
        choice: Boolean(quest.choice), title: text(`quest.${id}.title`, id),
    }));
    const chapters = (quests.QuestChapters ?? [...new Set(questList.map(quest => quest.chapter))]).map(chapter => ({ chapter, name: text(`quest.chapter.${chapter}`, `Chapter ${chapter}`) }));

    return {
        ref,
        maxLevel: campaign.MaxLevel,
        attributePointsPerLevel: campaign.AttributePointsPerLevel,
        mastery: { maxRank: campaign.MaxSkillRank, levels: { ...campaign.MasteryLevels }, costs: { ...campaign.MasteryCosts } },
        milestones,
        callings,
        zones,
        interiors,
        dungeons: Object.values(Dungeons).map(projectDungeon),
        chapters,
        quests: questList,
        unclassified,
    };
}

export function Source(data) {
    return `// Generated by scripts/game-data.mjs from HighlandTactics3D ${data.ref || '(unknown commit)'}: do not edit.\n`
        + `// The game's public facts the pages show (zones, callings, skills, mastery, levels, quests).\n`
        + `window.HighlandGame = ${JSON.stringify(data, null, 1)};\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
    const game = GameRoot();
    if (!existsSync(path.join(game, 'src', 'data', 'WorldMaps.js'))) {
        console.error(`No HighlandTactics3D checkout at ${game} (pass --game or set HIGHLAND_GAME).`);
        process.exit(1);
    }
    const data = await Project(game);
    if (data.unclassified.length) {
        console.error(`✖ zones that are not a region, an interior or a dungeon hall: ${data.unclassified.join(', ')}`);
        process.exit(1);
    }
    const source = Source(data);
    if (process.argv.includes('--check')) {
        const current = existsSync(OutFile) ? readFileSync(OutFile, 'utf8') : '';
        if (current !== source) {
            const committed = current.match(/HighlandTactics3D ([0-9a-f]+)/)?.[1] ?? 'none';
            console.error(`✖ site/game-data.js (from ${committed}) differs from the game at ${data.ref || game}: run node scripts/game-data.mjs`);
            process.exit(1);
        }
        console.log(`game-data.js matches HighlandTactics3D ${data.ref}.`);
    }
    else {
        writeFileSync(OutFile, source);
        console.log(`site/game-data.js from HighlandTactics3D ${data.ref}: ${data.zones.length} regions, ${data.interiors.length} interiors, ${data.dungeons.length} dungeons, ${data.callings.length} callings.`);
    }
}
