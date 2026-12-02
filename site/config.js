/**
 * The site's links and copy that change between releases. Links left empty hide their button.
 * Every value here is public: no keys or tokens. A `pt` object on an entry holds its Brazilian
 * Portuguese copy (same field names); anything it leaves out shows in English.
 */
window.HighlandSite = {
  links: {
    // The game, built into site/play by the Site workflow (the player entry point).
    play: 'https://www.highlandtactics.com/play/',
    // Set when a donation page exists (GitHub Sponsors, Ko-fi, ...): see Highland.Server docs/PLAYBOOK.md.
    donate: '',
    // Set when a newsletter list exists.
    newsletter: '',
    source: 'https://github.com/Drakopit/GameForgeJS.Demos/tree/master/examples/highland-tactics-3d',
    // Release downloads: `latest` resolves the newest tagged release.
    releases: 'https://github.com/Drakopit/HighlandTactics/releases',
  },
  statLabels: { pt: { HP: 'PV', ATK: 'ATQ', MAG: 'MAG', DEF: 'DEF' } },
  classes: [
    { id: 'vanguard', name: 'Vanguard', color: '#77c9cf', stats: { HP: 48, ATK: 14, MAG: 6, DEF: 5 },
      role: 'Front line', text: 'Holds the line with shield and steel. Shield Bash stuns, Ground Slam shakes the whole tile ring and Bulwark keeps allies standing.',
      pt: { name: 'Vanguarda', role: 'Linha de frente', text: 'Segura a linha com escudo e aço. Golpe de Escudo atordoa, Tremor sacode todas as casas ao redor e Baluarte mantém os aliados de pé.' } },
    { id: 'ranger', name: 'Ranger', color: '#82b77c', stats: { HP: 40, ATK: 13, MAG: 8, DEF: 3 },
      role: 'Skirmisher', text: 'Fights from the high ground. Piercing arrows cut through a line, Venom Shot poisons and Volley rains on a whole pack.',
      pt: { name: 'Patrulheiro', role: 'Escaramuçador', text: 'Luta do terreno alto. Flechas perfurantes cortam uma linha, Tiro Venenoso envenena e Saraivada chove sobre um bando inteiro.' } },
    { id: 'arcanist', name: 'Arcanist', color: '#a993d4', stats: { HP: 36, ATK: 9, MAG: 16, DEF: 2 },
      role: 'Spellcaster', text: 'Fragile and devastating. Fireball burns, Frost Lance slows and Meteor ends battles that last too long.',
      pt: { name: 'Arcanista', role: 'Conjurador', text: 'Frágil e devastador. Bola de Fogo queima, Lança de Gelo causa lentidão e Meteoro encerra batalhas que duram demais.' } },
    { id: 'cleric', name: 'Cleric', color: '#e5c987', stats: { HP: 42, ATK: 9, MAG: 13, DEF: 4 },
      role: 'Support', text: 'Keeps the party alive: Healing Light restores everyone nearby, Purify cleanses, Haste wins the race for the next turn.',
      pt: { name: 'Clérigo', role: 'Suporte', text: 'Mantém o grupo vivo: Luz Curativa cura todos por perto, Purificar limpa efeitos e Pressa vence a corrida pelo próximo turno.' } },
  ],
  news: [
    { date: '2026-12-02', title: 'Three heroes per account', body: 'Character select is here: keep up to three heroes and switch between them from the game menu.',
      pt: { title: 'Três heróis por conta', body: 'A seleção de personagem chegou: guarde até três heróis e troque entre eles pelo menu do jogo.' } },
    { date: '2026-11-30', title: 'The Highland alpha is open', body: 'Highland Tactics is playable in the browser on a shared world. Register, choose a calling and meet other heroes in Hearthvale.',
      pt: { title: 'O alfa de Highland está aberto', body: 'Highland Tactics pode ser jogado no navegador num mundo compartilhado. Crie uma conta, escolha uma vocação e encontre outros heróis em Hearthvale.' } },
  ],
  patches: [
    { version: 'alpha 0.6', date: 'next',
      lines: ['Play in Portuguese or English: switch any time from the game menu.', 'New character sheet with attributes, derived stats and resistances.', 'Basic abilities can be cast as often as your AP allows.'],
      pt: { date: 'em breve', lines: ['Jogue em português ou inglês: troque quando quiser pelo menu do jogo.', 'Nova ficha de personagem com atributos, estatísticas derivadas e resistências.', 'Habilidades básicas podem ser usadas quantas vezes seus PA permitirem.'] } },
    { version: 'alpha 0.5', date: '2026-12-02', lines: ['Spell effects for every calling: projectiles, slash arcs, healing pillars, auras and area rings.', 'Heavy blows shake the battlefield; combat numbers pop and stack.'],
      pt: { lines: ['Efeitos de magia para todas as vocações: projéteis, arcos de corte, pilares de cura, auras e anéis de área.', 'Golpes pesados sacodem o campo de batalha; números de combate saltam e se empilham.'] } },
    { version: 'alpha 0.4', date: '2026-12-02', lines: ['Title screen with news, character select (3 heroes per account), and a game menu with log out and change server.', 'Spent skill and attribute points are kept online.', 'Closing the game signs the hero out and leaves the party.'],
      pt: { lines: ['Tela de título com notícias, seleção de personagem (3 heróis por conta) e menu do jogo com sair e trocar servidor.', 'Pontos de habilidade e de atributo gastos ficam salvos online.', 'Fechar o jogo desconecta o herói e o tira do grupo.'] } },
  ],
  downloads: [
    { os: 'Windows', file: 'Highland Tactics_x64-setup.exe', note: 'Installer (64-bit)', pt: { note: 'Instalador (64 bits)' } },
    { os: 'Linux', file: 'highland-tactics_amd64.AppImage', note: 'AppImage, or .deb', pt: { note: 'AppImage ou .deb' } },
    { os: 'macOS', file: 'Highland Tactics_universal.dmg', note: 'Apple silicon and Intel', pt: { note: 'Apple silicon e Intel' } },
    { os: 'Android', file: 'highland-tactics.apk', note: 'APK (sideload)', pt: { note: 'APK (instalação manual)' } },
  ],
};
