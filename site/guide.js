/**
 * The Guide page (guide/): how to play, progression, quests, the Sunken Crypt and the FAQ, in the
 * game's own words and numbers (HighlandTactics3D: the in-game guide text,
 * HighlandCampaign.js, Quests.js and Dungeons.js; docs/PROGRESSION.md). Public knowledge only.
 * A `pt` object on an entry holds its Brazilian Portuguese copy. "Highlands" stays untranslated.
 */
window.HighlandGuide = {
  // "Your first expedition": the game's first quest, Word from the Road (Quests.js roads-report:
  // given by Mara at level 1, win 2 battles in Mistfell, turn in to her). check-site confirms the
  // quest, its giver and its zone in game-data.js.
  expedition: {
    quest: 'roads-report', giver: 'weaponsmith', zone: 'mistfell', battles: 2,
    steps: [
      { name: 'Create a hero', text: 'Make an account (an optional email lets you recover it), choose one of the four callings and a name. An account keeps up to three heroes.',
        pt: { name: 'Crie um herói', text: 'Crie uma conta (um e-mail opcional permite recuperá-la), escolha uma das quatro vocações e um nome. Cada conta guarda até três heróis.' } },
      { name: 'Find Mara', text: 'Mara Hearthwell runs the forge in Hearthwell House, on the Hearthvale square. Walk in and talk to her (F): she asks you to find out what is wrong on the Mistfell road.',
        pt: { name: 'Encontre Mara', text: 'Mara Hearthwell cuida da forja na Casa Hearthwell, na praça de Hearthvale. Entre e fale com ela (F): ela pede que você descubra o que há de errado na estrada de Mistfell.' } },
      { name: 'Go to Mistfell', text: 'Leave town through the gate to the Mistfell Pass. Packs roam the map: walk into one to fight it on the spot.',
        pt: { name: 'Vá a Mistfell', text: 'Saia da vila pelo portão até o Passo de Mistfell. Bandos vagam pelo mapa: encoste num deles para lutar ali mesmo.' } },
      { name: 'Win your first fights', text: 'Deploy on a blue tile and start the battle. Win two battles in Mistfell; the quest journal (J) counts them.',
        pt: { name: 'Vença suas primeiras lutas', text: 'Posicione-se numa casa azul e comece a batalha. Vença duas batalhas em Mistfell; o diário de missões (J) as conta.' } },
      { name: 'Return to Hearthvale', text: 'Go back to Mara and tell her what you found. She pays the reward, and the next quests open: Edda in the training yard has a lesson for you.',
        pt: { name: 'Volte a Hearthvale', text: 'Volte até Mara e conte o que encontrou. Ela paga a recompensa, e as próximas missões se abrem: Edda, no pátio de treino, tem uma lição para você.' } },
    ],
  },
  // One turn, step by step (the Guide's "a turn" section).
  turn: [
    { name: 'Move', text: 'Movement points (MP) pay for each tile. Walk around the foe instead of straight at it.',
      pt: { name: 'Mova-se', text: 'Pontos de movimento (PM) pagam cada casa. Contorne o inimigo em vez de ir direto até ele.' } },
    { name: 'Strike from the flank', text: 'Hits from the side land more often and deal 15% more; from behind, 35% more. Each step of higher ground adds hit chance and damage. Spend action points (AP) on an attack or a skill.',
      pt: { name: 'Ataque pelo flanco', text: 'Golpes pela lateral acertam mais e causam 15% a mais; pelas costas, 35% a mais. Cada degrau de terreno mais alto soma chance de acerto e dano. Gaste pontos de ação (PA) num ataque ou numa habilidade.' } },
    { name: 'End the turn', text: 'Pass with Space (or Wait on the ring). Leave yourself facing the threat: a foe behind you hits harder.',
      pt: { name: 'Encerre o turno', text: 'Passe com Espaço (ou Esperar no anel). Termine virado para a ameaça: um inimigo às suas costas acerta mais forte.' } },
  ],
  // Controls, from the in-game guide (H).
  controls: [
    { name: 'Explore', text: 'Click or tap a tile to walk there (arrows / WASD also move). Q and E rotate the camera; the mouse wheel or a two-finger pinch zooms. Settings → Controls changes the keys.',
      pt: { name: 'Explorar', text: 'Clique ou toque numa casa para andar até ela (setas / WASD também movem). Q e E giram a câmera; a roda do mouse ou o gesto de pinça aproxima e afasta. Configurações → Controles troca as teclas.' } },
    { name: 'Panels', text: 'C character · K grimoire · I inventory · U equipment · M map · J codex and quest journal · G social · F talk to vendors and townsfolk · B settings · H guide · Esc game menu.',
      pt: { name: 'Painéis', text: 'C personagem · K grimório · I inventário · U equipamento · M mapa · J códex e diário de missões · G social · F falar com mercadores e moradores · B configurações · H guia · Esc menu do jogo.' } },
    { name: 'Battle', text: 'Deploy on a blue tile, then START BATTLE. Each turn, AP pays for attacks and skills and MP for movement. Basic abilities can be used as often as your AP allows; strong skills recharge over a few turns.',
      pt: { name: 'Batalha', text: 'Posicione-se numa casa azul e INICIE A BATALHA. A cada turno, PA pagam ataques e habilidades e PM pagam o movimento. Habilidades básicas podem ser usadas quantas vezes seus PA permitirem; as fortes recarregam em alguns turnos.' } },
    { name: 'Battle keys', text: '1 attack · 2–7 skills · 8–0 items · Space pass turn · V action ring · click tiles to move or aim. On phones, tap the ring: Move, Attack, Skill, Item, Wait.',
      pt: { name: 'Teclas de batalha', text: '1 ataque · 2–7 habilidades · 8–0 itens · Espaço passa o turno · V anel de ações · clique nas casas para mover ou mirar. No celular, toque no anel: Mover, Atacar, Habilidade, Item, Esperar.' } },
    { name: 'Tactics', text: 'Higher ground, facing and flanks matter. Hits from the side or back land more often; guard when you cannot act.',
      pt: { name: 'Tática', text: 'Terreno alto, direção e flancos importam. Golpes pelo lado ou pelas costas acertam mais; fique em guarda quando não puder agir.' } },
    { name: 'Chat and friends', text: 'Enter (or tap the bar) to type · Tab changes channel · /help lists the commands · /w name message whispers. Social (G) lists your party, guild and friends.',
      pt: { name: 'Chat e amigos', text: 'Enter (ou toque na barra) para digitar · Tab troca o canal · /help lista os comandos · /w nome mensagem sussurra. Social (G) lista seu grupo, guilda e amigos.' } },
  ],
  // Battle conditions.
  conditions: [
    { name: 'Stun', text: 'The unit loses its next turn.', pt: { name: 'Atordoado', text: 'A unidade perde o próximo turno.' } },
    { name: 'Burn', text: 'Fire damage at the start of each turn for a few turns.', pt: { name: 'Queimadura', text: 'Dano de fogo no início de cada turno, por alguns turnos.' } },
    { name: 'Poison', text: 'Damage at the start of each turn; Purify cures it.', pt: { name: 'Veneno', text: 'Dano no início de cada turno; Purificar cura.' } },
    { name: 'Slow', text: 'Fewer movement points.', pt: { name: 'Lentidão', text: 'Menos pontos de movimento.' } },
    { name: 'Exposed', text: 'Armour does not count for two turns.', pt: { name: 'Exposto', text: 'A armadura não conta por dois turnos.' } },
    { name: 'Shield', text: 'Absorbs damage before HP.', pt: { name: 'Escudo', text: 'Absorve dano antes dos PV.' } },
    { name: 'Haste', text: 'Acts sooner: half again as much initiative for two turns.', pt: { name: 'Pressa', text: 'Age antes: metade a mais de iniciativa por dois turnos.' } },
    { name: 'Guard', text: 'Halves the damage taken until the unit\'s next turn.', pt: { name: 'Guarda', text: 'Reduz pela metade o dano recebido até o próximo turno da unidade.' } },
  ],
  // Level milestones (HighlandCampaign.LevelMilestones): paid once, on reaching the level.
  // Levels, milestones, quests and the Echo depths come from game-data.js (the game's own numbers).
  faq: [
    { name: 'Is it really free?', text: 'Yes. Nothing in the game is for sale: no shop, no boosts, no ads.',
      pt: { name: 'É gratuito mesmo?', text: 'Sim. Nada no jogo está à venda: sem loja, sem vantagens pagas, sem anúncios.' } },
    { name: 'Do I need to download anything?', text: 'No. The browser version is always the newest and runs on desktop and phones. The apps run the same game in their own window and join the same world.',
      pt: { name: 'Preciso baixar algo?', text: 'Não. A versão do navegador é sempre a mais nova e roda no computador e no celular. Os aplicativos rodam o mesmo jogo em janela própria e entram no mesmo mundo.' } },
    { name: 'Can I play alone?', text: 'Yes. Every zone, quest and Crypt depth can be cleared solo, with your companion at your side. Parties make the deeper fights easier.',
      pt: { name: 'Posso jogar sozinho?', text: 'Sim. Toda zona, missão e profundeza da Cripta pode ser vencida sozinho, com seu companheiro ao lado. Grupos facilitam as lutas mais fundas.' } },
    { name: 'Where is my progress saved?', text: 'Online, on the server, for every hero of your account. Offline play in the browser saves on that device.',
      pt: { name: 'Onde meu progresso fica salvo?', text: 'Online, no servidor, para cada herói da sua conta. O jogo offline no navegador salva naquele aparelho.' } },
    { name: 'Which languages?', text: 'Portuguese (Brazil) and English, for the game and this site. Switch any time: Esc → Language in the game, PT / EN up here.',
      pt: { name: 'Quais idiomas?', text: 'Português (Brasil) e inglês, no jogo e neste site. Troque quando quiser: Esc → Idioma no jogo, PT / EN aqui em cima.' } },
    { name: 'Windows or macOS warns about the app', text: 'The alpha builds are not signed yet. On Windows choose More info → Run anyway; on macOS right-click the app and choose Open.',
      pt: { name: 'O Windows ou o macOS avisa sobre o aplicativo', text: 'As versões alfa ainda não são assinadas. No Windows, escolha Mais informações → Executar assim mesmo; no macOS, clique com o botão direito no aplicativo e escolha Abrir.' } },
    { name: 'I found a bug', text: 'Report it on the issues page (Report a problem, at the bottom of every page), with your device, the version and what you did.',
      pt: { name: 'Encontrei um bug', text: 'Relate na página de problemas (Relatar um problema, no rodapé de cada página), com seu aparelho, a versão e o que você fez.' } },
  ],
};
