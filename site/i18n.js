/**
 * The site's languages. Static text carries `data-i18n="key"` (text) or
 * `data-i18n-attr="attribute:key;attribute:key"` (attributes); config.js, lore.js and guide.js
 * entries may carry a `pt` object, and game-data.js names carry `{ en, pt }`. The choice comes from
 * `?lang=`, then the visitor's earlier pick, then the browser's languages, else English; the
 * PT / EN switch in the top bar changes it at once. The HTML ships in English (the generator's
 * output), so a page reads fine before this runs and without JavaScript.
 *
 * `T(key, values)` fills `{name}` placeholders from `values`. "Highlands" is a name: never
 * translate it. Adding a language: add its dictionary (missing keys fall back to English) and a button.
 */
window.HighlandI18n = (function () {
  const StorageKey = 'highland-site-locale';
  const dictionaries = {
    en: {
      // Shared
      'skip': 'Skip to content',
      'nav.home': 'Highland Tactics home', 'nav.menu': 'Menu', 'nav.language': 'Language', 'nav.sections': 'Sections', 'nav.footer': 'All pages',
      'nav.world': 'Worlds', 'nav.classes': 'Callings', 'nav.lore': 'Lore', 'nav.guide': 'Guide', 'nav.updates': 'Updates', 'nav.downloads': 'Downloads',
      'nav.play': 'Play', 'nav.play.label': 'Play Highland Tactics in your browser',
      'footer.source': 'Site repository', 'footer.issues': 'Report a problem', 'footer.made': 'A free turn-based tactics MMO in the shared Highlands.',
      'levels.safe': 'Safe town', 'levels.one': 'Lv {level}', 'levels.range': 'Lv {min}–{max}', 'list.or': ' or ',
      'spoiler.boss': 'Reveal the boss and its reward', 'spoiler.rewards': 'Reveal the first-clear rewards',
      'meta.title': 'Highland Tactics: turn-based tactics in a shared world',
      'meta.description': 'Highland Tactics is a free turn-based tactics MMO. Choose a calling, set out from Hearthvale and fight grid battles with other heroes, in your browser or on desktop and mobile.',

      // Home
      'hero.tagline': 'The Highlands remember.',
      'hero.text': 'Choose your calling and fight turn by turn in a shared world. Your journey starts in Hearthvale.',
      'hero.status': 'Open alpha · free · no purchases · same world on the web, desktop and mobile',
      'hero.play': 'Play in the browser', 'hero.download': 'Download the app',
      'combat.title': 'Every battle is a decision',
      'combat.text': 'Battles happen on the spot, on a grid where height and facing matter. Each turn you spend movement and action points, and where you stand counts as much as what you cast.',
      'combat.point1.title': 'Choose your approach', 'combat.point1': 'Walk around the pack instead of into it. A hit from the side deals 15% more; from behind, 35% more.',
      'combat.point2.title': 'Take the high ground', 'combat.point2': 'Every step of height adds hit chance and damage, and some skills arc over cover.',
      'combat.point3.title': 'Fight together', 'combat.point3': 'Party members can join each other\'s battles anywhere in the Highlands.',
      'media.alt': 'An Arcanist aims Arcane Burst at a Causeway Stalker on the stone terraces of the Shattered Causeway arena, ringed by a lake under a grey sky, with the heart, AP and MP gems and the skill bar along the bottom',
      'media.caption': 'Mid-battle on the Shattered Causeway: orange tiles show what Arcane Burst can reach, the card on the right reads the foe, and the heart with its AP and MP gems shows what this turn has left.',
      'explore.title': 'Where to next',
      'explore.worlds.title': 'Explore the Highlands', 'explore.worlds': 'From the market town of Hearthvale to the drowned Duskmire Reach: every region, its people and its dangers.', 'explore.worlds.link': 'See the worlds',
      'explore.classes.title': 'Choose your calling', 'explore.classes': 'Vanguard, Ranger, Arcanist or Cleric. See what each brings to a party and every skill it learns.', 'explore.classes.link': 'Compare the callings',
      'explore.guide.title': 'Learn to play', 'explore.guide': 'Your first expedition step by step, one turn explained, the controls and how far a hero can grow.', 'explore.guide.link': 'Read the guide',
      'news.title': 'Latest news', 'more.updates': 'All news and patch notes',
      'home.downloads.title': 'Downloads', 'home.downloads.text': 'The browser version is always the newest. The apps run the same game in their own window and connect to the same world.',
      'more.downloads': 'All downloads and formats',
      'donate.title': 'Support the Highlands', 'donate.text': 'Highland Tactics is free and made by a small team. Donations keep the servers running and the next zone coming. Nothing in the game is for sale.', 'donate.button': 'Donate',
      'newsletter.title': 'Newsletter', 'newsletter.text': 'Patch notes and events, about once a month.', 'newsletter.button': 'Subscribe',

      // Worlds
      'worldspage.meta.title': 'Worlds · Highland Tactics',
      'worldspage.title': 'The worlds of the Highlands',
      'worldspage.lead': 'Every region of the world map, in the order the roads open: who lives there, what hunts there and what lies below.',
      'route.title': 'Where every hero starts',
      'route.text': 'You set out from Hearthvale, the last market town before the passes. The first road leads into the fog of Mistfell Pass, where the Ash Legion\'s scouts keep watch.',
      'worlds.route.start': 'Start', 'worlds.route.next': 'First road',
      'worlds.index': 'All regions',
      'worlds.position.town': 'Where the journey begins',
      'worlds.position.step': 'Stop {step} of {total}',
      'worlds.position.from': 'Stop {step} of {total} · reached from {from}',
      'worlds.people': 'People', 'worlds.dangers': 'Dangers', 'worlds.dungeons': 'Dungeons',
      'worlds.dungeon.summary': '{halls} halls, from level {level}.',
      'worlds.dungeon.depths': '{depths} Echo depths replay them stronger, up to level {max}.',
      'worlds.dungeon.boss': 'The last hall, {hall}, holds the boss (level {level}).',
      'worlds.dungeon.reward': 'Its first defeat pays: {items}.',
      'more.lore': 'Read the lore', 'more.guide': 'Learn the basics in the guide',

      // Callings
      'classespage.meta.title': 'Callings · Highland Tactics',
      'classespage.title': 'The four callings',
      'classespage.lead': 'Every hero follows one calling. There is no wrong choice: a party is strongest when it mixes them, and any calling can clear the Highlands alone.',
      'classes.signature': 'Signature skill:', 'classes.see': 'See the {name} skills',
      'classes.details.title': 'Skills by calling',
      'classes.details.text': 'Open a calling to see every skill: what it does, what it costs, its range and what you must learn first.',
      'classes.skillsOf': '{name} skills', 'classes.active': 'Active', 'classes.passive': 'Passive',
      'classes.basic': 'Basic attack: {name}, range {range}, {ap} AP, as often as your AP allows.',
      'classes.cost': '{ap} AP', 'classes.self': 'on yourself', 'classes.range': 'range {range}', 'classes.rangeMin': 'range {min}–{max}',
      'classes.cooldown': 'recharges in {turns} turns', 'classes.overCover': 'arcs over cover',
      'classes.requires': 'after {skills}', 'classes.first': 'first skill',
      'stats.hp': 'HP', 'stats.attack': 'Attack', 'stats.magic': 'Magic', 'stats.defense': 'Defense',
      'mastery.title': 'Skill mastery (every calling)',
      'mastery.text': 'Once a skill is learned, skill points raise its rank, up to rank {max}. Rank 2 opens at level {level}. Ranks 2 to 5 each add 15% power to an active skill (more healing and shielding too); ranks 6 to 10, which open from level 45 to 175, add 6% more each. A passive adds its bonus again at every rank. Heroes grow to level {cap}.',
      'mastery.caption': 'What each rank asks', 'mastery.rank': 'Rank {rank}',
      'mastery.col.rank': 'Rank', 'mastery.col.level': 'From level', 'mastery.col.points': 'Skill points',
      'classes.next.title': 'Ready to choose?',
      'classes.next.text': 'You pick your calling when you create a hero. An account keeps up to three, so you can try more than one.',

      // Guide
      'guidepage.meta.title': 'Guide · Highland Tactics',
      'guidepage.title': 'How to play',
      'guidepage.lead': 'Your first expedition, one turn explained, then everything else for when you need it. The game has the same guide in its menu (H).',
      'guide.expedition.title': 'Your first expedition',
      'guide.expedition.text': 'The game\'s first quest, Word from the Road, takes you from the town to your first fights and back.',
      'guide.turn.title': 'One turn, three decisions',
      'guide.turn.text': 'Every battle is a row of turns like this one.',
      'guide.reference.title': 'Reference',
      'guide.reference.text': 'Open what you need; several can stay open side by side.',
      'guide.controls.title': 'Controls and shortcuts', 'guide.controls.text': 'Keyboard and mouse on a computer; touch, pinch and the action ring on phones and tablets.',
      'guide.conditions.title': 'Battle conditions', 'guide.conditions.text': 'Skills leave marks on the units they hit. The icons over a unit show which.',
      'guide.progress.title': 'Levels and milestones',
      'guide.progress.text': 'Heroes grow to level {cap}. Every level gives a skill point and {points} attribute points. Reaching these levels pays a reward once; from level 40 on, each also grants a passive bonus your hero keeps for good (+25 max HP on odd tens, +1 ATK, MAG and DEF on even tens, more every 50 levels):',
      'guide.milestones': 'Milestone rewards', 'guide.level': 'Level', 'guide.reward': 'Reward', 'guide.gold': '{gold} gold',
      'guide.quests.title': 'Quests by chapter',
      'guide.quests.text': 'The people of Hearthvale and the dungeon keepers ask for help. Speak to them (F): whoever has work for you talks first. The Codex (J) opens on your quest journal.',
      'guide.quest.meta': '· {giver} · from level {level}',
      'guide.crypt.title': 'Dungeons and Echo depths',
      'guide.crypt.text': 'A dungeon is a row of halls behind its keeper\'s gate, ending with a boss whose first defeat pays its own item. Deeper depths replay the halls stronger, as the Echo remembers them.',
      'guide.crypt.caption': '{name}: when each depth opens and the level of its halls',
      'guide.crypt.depth': 'Depth', 'guide.crypt.opens': 'Opens', 'guide.crypt.rooms': 'Hall levels',
      'guide.crypt.after': 'Level {level}, depth {depth} cleared',
      'guide.crypt.depthReward': 'Depth {depth}: {items}',
      'guide.faq.title': 'Questions',

      // Lore
      'lorepage.meta.title': 'Lore · Highland Tactics',
      'lore.title': 'The Highlands remember',
      'lorepage.intro': 'Stones, trees and still water here keep what happened in them. Scholars call it the Echo: a road that feels walked before, a song in an empty hall, a field that smells of smoke a hundred years after the fire.',
      'lore.legion': 'Long ago the Ash Legion broke against the walls of the Highland Citadel and scattered into the mist. Now its patrols return from the Ashen Ridge, and no one in Hearthvale can say for certain who leads them, or why.',
      'lore.village': 'You are not a chosen hero. You are one of many who set out from Hearthvale, and the Highlands will remember what you all leave behind.',
      'lore.index': 'On this page',
      'lore.note.title': 'Chronicle, testimony and rumour',
      'lore.note': 'This page tells the Highlands as their people do. The chronicles of Hearthvale are the official story; travellers\' testimony often disagrees; rumours are marked as such. None of them is the whole truth.',
      'eras.title': 'The five eras', 'eras.text': 'As the chronicles of Hearthvale tell it.',
      'legion.title': 'The Ash Legion',
      'legion.p1': 'Long ago the Legion broke against the walls of the Highland Citadel and scattered into the mist. Now its patrols return from the Ashen Ridge.',
      'legion.p2': 'Who leads them, and why they came back, no one in Hearthvale can say for certain. Travellers\' tales disagree, and the old accounts of the defeat are incomplete.',
      'legion.p3': 'What accounts survive are short and oddly alike, as if copied from one another. The chronicles, the old soldiers say, were written by the side that survived.',
      'principles.title': 'Root, Echo and Ash', 'principles.text': 'Scholars name three forces in the Highlands. None of them is good or evil.',
      'covenant.title': 'The Covenant of Three', 'covenant.text': 'The faith of most of the Highlands honours three aspects, and clerics heal in its name. Everyone reads it their own way: the Crown says it blesses rightful rule, the Verdant Circle sees the cycles of nature in it, and some scholars claim its true meaning was forgotten long ago.',
      'peoples.title': 'Peoples and factions', 'peoples.text': 'Six peoples share the Highlands. None of them is evil by birth.',
      'factions.text': 'No faction rules a whole region, and none is simply right.', 'factions.goal': 'Wants to',
      'characters.title': 'Characters', 'characters.text': 'Some you meet in the game; others you only know from the Codex, or from rumour.',
      'lore.source.met': 'Met in the game', 'lore.source.codex': 'Known from the Codex', 'lore.source.rumour': 'Rumour',
      'questions.title': 'Open questions', 'questions.text': 'What no one in Hearthvale can answer yet.',

      // Updates
      'updatespage.meta.title': 'Updates · Highland Tactics',
      'updatespage.title': 'News and patch notes',
      'updatespage.lead': 'What changed in the Highlands, newest first. Every game update reaches the browser at once and ships new Windows and Linux apps; the macOS, Android and iOS apps follow in occasional full releases.',
      'updates.latest': 'Latest: {version}', 'updates.allNotes': 'Read every note of this version',
      'updates.tabs': 'News or patch notes', 'tab.news': 'News', 'tab.patches': 'Patch notes',
      'updates.archive': 'Older entries stay closed: open any of them, or link straight to a version (for example updates/#v0.7.10).',

      // Downloads
      'downloadspage.meta.title': 'Downloads · Highland Tactics',
      'downloadspage.title': 'Download Highland Tactics',
      'downloadspage.lead': 'The same game and the same world as the browser version, in its own window. Windows and Linux files come from the newest release; macOS, Android and iOS are built less often, so theirs come from the newest release that has them.',
      'downloads.browser.title': 'No download needed', 'downloads.browser': 'The browser version is always the newest and runs on computers, phones and tablets.',
      'downloads.version': 'Release {version}', 'downloads.prerelease': 'alpha (prerelease)', 'downloads.notes': 'release page',
      'downloads.loading': 'Checking the newest release…', 'downloads.unknown': 'The newest release could not be read here.', 'downloads.releases': 'Open the releases page',
      'downloads.technical': 'Technical option', 'downloads.checking': 'Checking…', 'downloads.missing': 'Not in this release', 'downloads.seeReleases': 'Find it on the releases page',
      'downloads.suggested': 'Suggested for this device',
      'downloads.fine': 'Alpha builds are not signed yet: Windows SmartScreen may ask you to choose More info → Run anyway, and macOS may need right-click → Open the first time. Nothing downloads until you choose a file.',
      'downloads.all': 'Every release, with older versions',
    },
    'pt-BR': {
      'skip': 'Pular para o conteúdo',
      'nav.home': 'Início do Highland Tactics', 'nav.menu': 'Menu', 'nav.language': 'Idioma', 'nav.sections': 'Seções', 'nav.footer': 'Todas as páginas',
      'nav.world': 'Mundos', 'nav.classes': 'Vocações', 'nav.lore': 'História', 'nav.guide': 'Guia', 'nav.updates': 'Novidades', 'nav.downloads': 'Downloads',
      'nav.play': 'Jogar', 'nav.play.label': 'Jogar Highland Tactics no navegador',
      'footer.source': 'Repositório do site', 'footer.issues': 'Relatar um problema', 'footer.made': 'Um MMO tático por turnos gratuito nas Highlands compartilhadas.',
      'levels.safe': 'Vila segura', 'levels.one': 'Nv {level}', 'levels.range': 'Nv {min}–{max}', 'list.or': ' ou ',
      'spoiler.boss': 'Revelar o chefe e a recompensa', 'spoiler.rewards': 'Revelar as recompensas da primeira vitória',
      'meta.title': 'Highland Tactics: tática por turnos em um mundo compartilhado',
      'meta.description': 'Highland Tactics é um MMO tático por turnos gratuito. Escolha uma vocação, parta de Hearthvale e lute em batalhas de grade com outros heróis, no navegador, no computador ou no celular.',

      'hero.tagline': 'As Highlands se lembram.',
      'hero.text': 'Escolha sua vocação e lute por turnos em um mundo compartilhado. Sua jornada começa em Hearthvale.',
      'hero.status': 'Alfa aberto · gratuito · sem compras · o mesmo mundo na web, no computador e no celular',
      'hero.play': 'Jogar no navegador', 'hero.download': 'Baixar o aplicativo',
      'combat.title': 'Cada batalha é uma decisão',
      'combat.text': 'As batalhas acontecem ali mesmo, numa grade onde altura e direção importam. A cada turno você gasta pontos de movimento e de ação, e onde você está conta tanto quanto o que você lança.',
      'combat.point1.title': 'Escolha a aproximação', 'combat.point1': 'Contorne o bando em vez de avançar de frente. Um golpe pela lateral causa 15% a mais; pelas costas, 35% a mais.',
      'combat.point2.title': 'Tome o terreno alto', 'combat.point2': 'Cada degrau de altura soma chance de acerto e dano, e algumas habilidades passam por cima de obstáculos.',
      'combat.point3.title': 'Lute em grupo', 'combat.point3': 'Membros do grupo podem entrar nas batalhas uns dos outros em qualquer lugar das Highlands.',
      'media.alt': 'Uma Arcanista mira a Explosão Arcana num Espreitador da Calçada nos terraços de pedra da arena da Calçada Partida, cercada por um lago sob um céu cinzento, com o coração, as gemas de PA e PM e a barra de habilidades embaixo',
      'media.caption': 'No meio da batalha na Calçada Partida: as casas laranja mostram o alcance da Explosão Arcana, o cartão à direita descreve o inimigo, e o coração com as gemas de PA e PM mostra o que resta neste turno.',
      'explore.title': 'Para onde ir agora',
      'explore.worlds.title': 'Explore as Highlands', 'explore.worlds': 'Da vila mercante de Hearthvale ao afogado Charco do Crepúsculo: cada região, seu povo e seus perigos.', 'explore.worlds.link': 'Ver os mundos',
      'explore.classes.title': 'Escolha sua vocação', 'explore.classes': 'Vanguarda, Patrulheiro, Arcanista ou Clérigo. Veja o que cada uma traz ao grupo e todas as habilidades que aprende.', 'explore.classes.link': 'Comparar as vocações',
      'explore.guide.title': 'Aprenda a jogar', 'explore.guide': 'Sua primeira expedição passo a passo, um turno explicado, os controles e até onde um herói pode crescer.', 'explore.guide.link': 'Ler o guia',
      'news.title': 'Última notícia', 'more.updates': 'Todas as notícias e notas de versão',
      'home.downloads.title': 'Downloads', 'home.downloads.text': 'A versão do navegador é sempre a mais nova. Os aplicativos rodam o mesmo jogo em janela própria e se conectam ao mesmo mundo.',
      'more.downloads': 'Todos os downloads e formatos',
      'donate.title': 'Apoie as Highlands', 'donate.text': 'Highland Tactics é gratuito e feito por uma equipe pequena. As doações mantêm os servidores no ar e a próxima zona a caminho. Nada no jogo está à venda.', 'donate.button': 'Doar',
      'newsletter.title': 'Boletim', 'newsletter.text': 'Atualizações e eventos, cerca de uma vez por mês.', 'newsletter.button': 'Inscrever-se',

      'worldspage.meta.title': 'Mundos · Highland Tactics',
      'worldspage.title': 'Os mundos das Highlands',
      'worldspage.lead': 'Cada região do mapa-múndi, na ordem em que as estradas se abrem: quem vive lá, o que caça lá e o que existe embaixo.',
      'route.title': 'Onde todo herói começa',
      'route.text': 'Você parte de Hearthvale, a última vila mercante antes dos passos. A primeira estrada leva à névoa do Passo de Mistfell, onde os batedores da Legião de Cinzas vigiam.',
      'worlds.route.start': 'Partida', 'worlds.route.next': 'Primeira estrada',
      'worlds.index': 'Todas as regiões',
      'worlds.position.town': 'Onde a jornada começa',
      'worlds.position.step': 'Parada {step} de {total}',
      'worlds.position.from': 'Parada {step} de {total} · chega-se por {from}',
      'worlds.people': 'Pessoas', 'worlds.dangers': 'Perigos', 'worlds.dungeons': 'Masmorras',
      'worlds.dungeon.summary': '{halls} salões, a partir do nível {level}.',
      'worlds.dungeon.depths': '{depths} profundezas do Eco os repetem mais fortes, até o nível {max}.',
      'worlds.dungeon.boss': 'O último salão, {hall}, guarda o chefe (nível {level}).',
      'worlds.dungeon.reward': 'A primeira derrota dele paga: {items}.',
      'more.lore': 'Ler a história', 'more.guide': 'Aprender o básico no guia',

      'classespage.meta.title': 'Vocações · Highland Tactics',
      'classespage.title': 'As quatro vocações',
      'classespage.lead': 'Todo herói segue uma vocação. Não existe escolha errada: um grupo é mais forte quando as mistura, e qualquer vocação consegue atravessar as Highlands sozinha.',
      'classes.signature': 'Habilidade marcante:', 'classes.see': 'Ver as habilidades de {name}',
      'classes.details.title': 'Habilidades por vocação',
      'classes.details.text': 'Abra uma vocação para ver todas as habilidades: o que cada uma faz, quanto custa, seu alcance e o que é preciso aprender antes.',
      'classes.skillsOf': 'Habilidades de {name}', 'classes.active': 'Ativa', 'classes.passive': 'Passiva',
      'classes.basic': 'Ataque básico: {name}, alcance {range}, {ap} PA, quantas vezes seus PA permitirem.',
      'classes.cost': '{ap} PA', 'classes.self': 'em você', 'classes.range': 'alcance {range}', 'classes.rangeMin': 'alcance {min}–{max}',
      'classes.cooldown': 'recarrega em {turns} turnos', 'classes.overCover': 'passa por cima de obstáculos',
      'classes.requires': 'depois de {skills}', 'classes.first': 'primeira habilidade',
      'stats.hp': 'PV', 'stats.attack': 'Ataque', 'stats.magic': 'Magia', 'stats.defense': 'Defesa',
      'mastery.title': 'Maestria de habilidades (todas as vocações)',
      'mastery.text': 'Depois de aprender uma habilidade, pontos de habilidade elevam seu grau, até o grau {max}. O grau 2 abre no nível {level}. Os graus 2 a 5 somam 15% de poder cada a uma habilidade ativa (mais cura e escudo também); os graus 6 a 10, que abrem do nível 45 ao 175, somam mais 6% cada. Uma passiva repete seu bônus a cada grau. Os heróis crescem até o nível {cap}.',
      'mastery.caption': 'O que cada grau exige', 'mastery.rank': 'Grau {rank}',
      'mastery.col.rank': 'Grau', 'mastery.col.level': 'A partir do nível', 'mastery.col.points': 'Pontos de habilidade',
      'classes.next.title': 'Pronto para escolher?',
      'classes.next.text': 'Você escolhe a vocação ao criar um herói. Cada conta guarda até três, então dá para experimentar mais de uma.',

      'guidepage.meta.title': 'Guia · Highland Tactics',
      'guidepage.title': 'Como jogar',
      'guidepage.lead': 'Sua primeira expedição, um turno explicado e, depois, todo o resto para quando você precisar. O jogo tem o mesmo guia no menu (H).',
      'guide.expedition.title': 'Sua primeira expedição',
      'guide.expedition.text': 'A primeira missão do jogo, Notícias da Estrada, leva você da vila às primeiras lutas e de volta.',
      'guide.turn.title': 'Um turno, três decisões',
      'guide.turn.text': 'Toda batalha é uma sequência de turnos como este.',
      'guide.reference.title': 'Referência',
      'guide.reference.text': 'Abra o que precisar; várias seções podem ficar abertas lado a lado.',
      'guide.controls.title': 'Controles e atalhos', 'guide.controls.text': 'Teclado e mouse no computador; toque, pinça e o anel de ações em celulares e tablets.',
      'guide.conditions.title': 'Condições de batalha', 'guide.conditions.text': 'Habilidades deixam marcas nas unidades que atingem. Os ícones sobre a unidade mostram quais.',
      'guide.progress.title': 'Níveis e marcos',
      'guide.progress.text': 'Os heróis crescem até o nível {cap}. Cada nível dá um ponto de habilidade e {points} pontos de atributo. Alcançar estes níveis paga uma recompensa uma vez; a partir do nível 40, cada um também concede um bônus passivo que seu herói mantém para sempre (+25 de PV máximo nas dezenas ímpares, +1 de ATQ, MAG e DEF nas pares, mais a cada 50 níveis):',
      'guide.milestones': 'Recompensas de marco', 'guide.level': 'Nível', 'guide.reward': 'Recompensa', 'guide.gold': '{gold} de ouro',
      'guide.quests.title': 'Missões por capítulo',
      'guide.quests.text': 'O povo de Hearthvale e os guardiões das masmorras pedem ajuda. Fale com eles (F): quem tem trabalho para você fala primeiro. O Códice (J) abre no seu diário de missões.',
      'guide.quest.meta': '· {giver} · a partir do nível {level}',
      'guide.crypt.title': 'Masmorras e profundezas do Eco',
      'guide.crypt.text': 'Uma masmorra é uma sequência de salões atrás do portão do seu guardião, terminando num chefe cuja primeira derrota paga um item próprio. As profundezas mais fundas repetem os salões mais fortes, como o Eco se lembra deles.',
      'guide.crypt.caption': '{name}: quando cada profundeza abre e o nível dos seus salões',
      'guide.crypt.depth': 'Profundeza', 'guide.crypt.opens': 'Abre', 'guide.crypt.rooms': 'Níveis dos salões',
      'guide.crypt.after': 'Nível {level}, profundeza {depth} concluída',
      'guide.crypt.depthReward': 'Profundeza {depth}: {items}',
      'guide.faq.title': 'Perguntas',

      'lorepage.meta.title': 'História · Highland Tactics',
      'lore.title': 'As Highlands se lembram',
      'lorepage.intro': 'Pedras, árvores e águas paradas guardam aqui o que aconteceu nelas. Os estudiosos chamam isso de Eco: uma estrada que parece já ter sido percorrida, uma canção num salão vazio, um campo que cheira a fumaça cem anos depois do incêndio.',
      'lore.legion': 'Há muito tempo a Legião de Cinzas se partiu contra as muralhas da Cidadela das Highlands e se dispersou na névoa. Agora suas patrulhas voltam da Cordilheira Cinzenta, e ninguém em Hearthvale sabe dizer ao certo quem as lidera, nem por quê.',
      'lore.village': 'Você não é um herói escolhido. É um entre muitos que partem de Hearthvale, e as Highlands vão se lembrar do que todos vocês deixarem para trás.',
      'lore.index': 'Nesta página',
      'lore.note.title': 'Crônica, testemunho e boato',
      'lore.note': 'Esta página conta as Highlands como seu povo conta. As crônicas de Hearthvale são a história oficial; o testemunho dos viajantes muitas vezes discorda; boatos vêm marcados como tal. Nenhum deles é a verdade inteira.',
      'eras.title': 'As cinco eras', 'eras.text': 'Como contam as crônicas de Hearthvale.',
      'legion.title': 'A Legião de Cinzas',
      'legion.p1': 'Há muito tempo a Legião se partiu contra as muralhas da Cidadela das Highlands e se dispersou na névoa. Agora suas patrulhas voltam da Cordilheira Cinzenta.',
      'legion.p2': 'Quem as lidera, e por que voltaram, ninguém em Hearthvale sabe dizer ao certo. Os relatos dos viajantes divergem, e as antigas crônicas da derrota estão incompletas.',
      'legion.p3': 'Os relatos que restam são curtos e estranhamente parecidos, como se copiados uns dos outros. As crônicas, dizem os velhos soldados, foram escritas por quem sobreviveu.',
      'principles.title': 'Raiz, Eco e Cinzas', 'principles.text': 'Os estudiosos nomeiam três forças nas Highlands. Nenhuma delas é boa ou má.',
      'covenant.title': 'O Pacto dos Três', 'covenant.text': 'A fé da maior parte das Highlands honra três aspectos, e os clérigos curam em seu nome. Cada um a lê à sua maneira: a Coroa diz que ela abençoa o governo legítimo, o Círculo Verdejante vê nela os ciclos da natureza, e alguns estudiosos afirmam que seu verdadeiro sentido foi esquecido há muito tempo.',
      'peoples.title': 'Povos e facções', 'peoples.text': 'Seis povos dividem as Highlands. Nenhum deles nasce mau.',
      'factions.text': 'Nenhuma facção governa uma região inteira, e nenhuma está simplesmente certa.', 'factions.goal': 'Quer',
      'characters.title': 'Personagens', 'characters.text': 'Alguns você encontra no jogo; outros você só conhece pelo Códice, ou por boatos.',
      'lore.source.met': 'Encontrado no jogo', 'lore.source.codex': 'Conhecido pelo Códice', 'lore.source.rumour': 'Boato',
      'questions.title': 'Perguntas em aberto', 'questions.text': 'O que ninguém em Hearthvale sabe responder ainda.',

      'updatespage.meta.title': 'Novidades · Highland Tactics',
      'updatespage.title': 'Notícias e notas de versão',
      'updatespage.lead': 'O que mudou nas Highlands, do mais novo ao mais antigo. Toda atualização do jogo chega na hora ao navegador e traz novos aplicativos para Windows e Linux; os de macOS, Android e iOS vêm em lançamentos completos ocasionais.',
      'updates.latest': 'Mais recente: {version}', 'updates.allNotes': 'Ler todas as notas desta versão',
      'updates.tabs': 'Notícias ou notas de versão', 'tab.news': 'Notícias', 'tab.patches': 'Notas de versão',
      'updates.archive': 'As entradas antigas ficam fechadas: abra qualquer uma, ou use um link direto para uma versão (por exemplo updates/#v0.7.10).',

      'downloadspage.meta.title': 'Downloads · Highland Tactics',
      'downloadspage.title': 'Baixe o Highland Tactics',
      'downloadspage.lead': 'O mesmo jogo e o mesmo mundo da versão do navegador, em janela própria. Os arquivos de Windows e Linux vêm da versão mais nova; macOS, Android e iOS são gerados com menos frequência, então os deles vêm da versão mais nova que os tem.',
      'downloads.browser.title': 'Sem precisar baixar', 'downloads.browser': 'A versão do navegador é sempre a mais nova e roda em computadores, celulares e tablets.',
      'downloads.version': 'Versão {version}', 'downloads.prerelease': 'alfa (pré-lançamento)', 'downloads.notes': 'página da versão',
      'downloads.loading': 'Verificando a versão mais nova…', 'downloads.unknown': 'Não foi possível ler a versão mais nova aqui.', 'downloads.releases': 'Abrir a página de versões',
      'downloads.technical': 'Opção técnica', 'downloads.checking': 'Verificando…', 'downloads.missing': 'Não incluído nesta versão', 'downloads.seeReleases': 'Procure na página de versões',
      'downloads.suggested': 'Sugerido para este aparelho',
      'downloads.fine': 'As versões alfa ainda não são assinadas: o Windows SmartScreen pode pedir Mais informações → Executar assim mesmo, e o macOS pode exigir clique direito → Abrir na primeira vez. Nada é baixado até você escolher um arquivo.',
      'downloads.all': 'Todas as versões, incluindo as antigas',
    },
  };
  const listeners = [];
  const locales = Object.keys(dictionaries);

  /** The best supported locale for a list of language tags (exact match, then same language). */
  function Match(tags) {
    for (const tag of tags) {
      if (!tag) continue;
      const lower = String(tag).toLowerCase();
      const exact = locales.find(id => id.toLowerCase() === lower);
      if (exact) return exact;
      const same = locales.find(id => id.toLowerCase().split('-')[0] === lower.split('-')[0]);
      if (same) return same;
    }
    return 'en';
  }

  function Detect() {
    const asked = new URLSearchParams(location.search).get('lang');
    if (asked) return Match([asked]);
    try {
      const stored = localStorage.getItem(StorageKey);
      if (stored && dictionaries[stored]) return stored;
    }
    catch (error) { /* storage blocked */ }
    return Match(navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);
  }

  let current = Detect();

  /**
   * The text for `key` in `locale` (the current language by default), else English, else the key,
   * with `{name}` placeholders filled from `values`. `T(key, 'pt-BR')` also works.
   */
  function T(key, values, locale = current) {
    if (typeof values === 'string') { locale = values; values = null; }
    let text = (dictionaries[locale] || dictionaries.en)[key];
    if (text === undefined) text = dictionaries.en[key] !== undefined ? dictionaries.en[key] : key;
    return values ? text.replace(/\{(\w+)\}/g, (match, name) => (values[name] !== undefined ? String(values[name]) : match)) : text;
  }

  /** An entry's text in the current language: `entry.pt[field]` for Portuguese, else `entry[field]`. */
  function Pick(entry, field) {
    const local = current === 'pt-BR' && entry.pt ? entry.pt[field] : undefined;
    return local !== undefined ? local : entry[field];
  }

  function Apply() {
    document.documentElement.lang = current;
    document.title = T(document.documentElement.dataset.title || 'meta.title');
    for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = T(node.dataset.i18n);
    for (const node of document.querySelectorAll('[data-i18n-attr]'))
      for (const pair of node.dataset.i18nAttr.split(';')) {
        const [attribute, key] = pair.split(':');
        node.setAttribute(attribute, T(key));
      }
    for (const button of document.querySelectorAll('[data-locale]')) button.setAttribute('aria-pressed', String(button.dataset.locale === current));
    for (const listener of listeners) listener(current);
  }

  function Set(id) {
    if (!dictionaries[id] || id === current) return;
    current = id;
    try { localStorage.setItem(StorageKey, id); }
    catch (error) { /* private mode: lasts for this page */ }
    Apply();
  }

  if (typeof document !== 'undefined' && document.addEventListener)
    document.addEventListener('click', event => {
      const button = event.target.closest && event.target.closest('[data-locale]');
      if (button) Set(button.dataset.locale);
    });

  return { T, Pick, Apply, Set, Match, dictionaries, OnChange: listener => listeners.push(listener), get locale() { return current; } };
})();
