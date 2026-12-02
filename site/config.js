/**
 * The site's links and copy that change between releases. Links left empty hide their button.
 * Every value here is public: no keys or tokens.
 */
window.HighlandSite = {
  links: {
    play: 'https://drakopit.github.io/gameforgejs/demos/highland-tactics-3d/',
    // Set when a donation page exists (GitHub Sponsors, Ko-fi, ...).
    donate: '',
    // Set when a newsletter list exists.
    newsletter: '',
    source: 'https://github.com/Drakopit/GameForgeJS.Demos/tree/master/examples/highland-tactics-3d',
    // Release downloads: `latest` resolves the newest tagged release.
    releases: 'https://github.com/Drakopit/HighlandTactics/releases/latest',
  },
  classes: [
    { id: 'vanguard', name: 'Vanguard', color: '#77c9cf', stats: { HP: 48, ATK: 14, MAG: 6, DEF: 5 },
      role: 'Front line', text: 'Holds the line with shield and steel. Shield Bash stuns, Ground Slam shakes the whole tile ring and Bulwark keeps allies standing.' },
    { id: 'ranger', name: 'Ranger', color: '#82b77c', stats: { HP: 40, ATK: 13, MAG: 8, DEF: 3 },
      role: 'Skirmisher', text: 'Fights from the high ground. Piercing arrows cut through a line, Venom Shot poisons and Volley rains on a whole pack.' },
    { id: 'arcanist', name: 'Arcanist', color: '#a993d4', stats: { HP: 36, ATK: 9, MAG: 16, DEF: 2 },
      role: 'Spellcaster', text: 'Fragile and devastating. Fireball burns, Frost Lance slows and Meteor ends battles that last too long.' },
    { id: 'cleric', name: 'Cleric', color: '#e5c987', stats: { HP: 42, ATK: 9, MAG: 13, DEF: 4 },
      role: 'Support', text: 'Keeps the party alive: Healing Light restores everyone nearby, Purify cleanses, Haste wins the race for the next turn.' },
  ],
  news: [
    { date: '2026-12-02', title: 'Three heroes per account', body: 'Character select is here: keep up to three heroes and switch between them from the game menu.' },
    { date: '2026-11-30', title: 'The Highland alpha is open', body: 'Highland Tactics is playable in the browser on a shared world. Register, choose a calling and meet other heroes in Hearthvale.' },
  ],
  patches: [
    { version: 'alpha 0.5', date: 'next', lines: ['Spell effects for every calling: projectiles, slash arcs, healing pillars, auras and area rings.', 'Heavy blows shake the battlefield; combat numbers pop and stack.'] },
    { version: 'alpha 0.4', date: '2026-12-02', lines: ['Title screen with news, character select (3 heroes per account), and a game menu with log out and change server.', 'Spent skill and attribute points are kept online.', 'Closing the game signs the hero out and leaves the party.'] },
  ],
  downloads: [
    { os: 'Windows', file: 'Highland Tactics_x64-setup.exe', note: 'Installer (64-bit)' },
    { os: 'Linux', file: 'highland-tactics_amd64.AppImage', note: 'AppImage, or .deb' },
    { os: 'macOS', file: 'Highland Tactics_universal.dmg', note: 'Apple silicon and Intel' },
    { os: 'Android', file: 'highland-tactics.apk', note: 'APK (sideload)' },
  ],
};
