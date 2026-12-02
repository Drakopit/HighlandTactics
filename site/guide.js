/**
 * The Guide page (guide/): how to play, progression, quests, the Sunken Crypt and the FAQ, in the
 * game's own words and numbers (GameForgeJS.Demos highland-tactics-3d: the in-game guide text,
 * HighlandCampaign.js, Quests.js and Dungeons.js; docs/PROGRESSION.md). Public knowledge only.
 * A `pt` object on an entry holds its Brazilian Portuguese copy. "Highlands" stays untranslated.
 */
window.HighlandGuide = {
  // First steps, in order.
  start: [
    { name: 'Make a hero', text: 'Register, then choose one of the four callings and a name. An account keeps up to three heroes.',
      pt: { name: 'Crie um herói', text: 'Crie uma conta e escolha uma das quatro vocações e um nome. Cada conta guarda até três heróis.' } },
    { name: 'Look around Hearthvale', text: 'Mara, Bran, Edda and Sella keep shop on the square. Speak to them (F): those with work for you talk first, and the rest of the time they trade.',
      pt: { name: 'Conheça Hearthvale', text: 'Mara, Bran, Edda e Sella têm suas lojas na praça. Fale com eles (F): quem tiver trabalho para você fala primeiro; no resto do tempo, eles negociam.' } },
    { name: 'Take the road to Mistfell', text: 'Walk through the gate to the Mistfell Pass. Packs roam the map: touch one to fight it on the spot.',
      pt: { name: 'Pegue a estrada para Mistfell', text: 'Atravesse o portão até o Passo de Mistfell. Bandos vagam pelo mapa: encoste num deles para lutar ali mesmo.' } },
    { name: 'Grow', text: 'Each level gives a skill point (K) and attribute points (C). Break a zone\'s patrols to open the road to the next one.',
      pt: { name: 'Cresça', text: 'Cada nível dá um ponto de habilidade (K) e pontos de atributo (C). Quebre as patrulhas de uma zona para abrir a estrada para a próxima.' } },
    { name: 'Travel together', text: 'Click another hero to invite them to your party. Party members can join each other\'s battles.',
      pt: { name: 'Viaje em grupo', text: 'Clique em outro herói para convidá-lo ao grupo. Membros do grupo podem entrar nas batalhas uns dos outros.' } },
  ],
  // Controls, from the in-game guide (H).
  controls: [
    { name: 'Explore', text: 'Click or tap a tile to walk there (arrows / WASD also move). Q and O rotate the camera; the mouse wheel or a two-finger pinch zooms.',
      pt: { name: 'Explorar', text: 'Clique ou toque numa casa para andar até ela (setas / WASD também movem). Q e O giram a câmera; a roda do mouse ou o gesto de pinça aproxima e afasta.' } },
    { name: 'Panels', text: 'C character · K grimoire · I inventory · E equipment · M map · J codex and quest journal · G social · F talk to a vendor · B settings · H guide · Esc game menu.',
      pt: { name: 'Painéis', text: 'C personagem · K grimório · I inventário · E equipamento · M mapa · J códex e diário de missões · G social · F falar com mercador · B configurações · H guia · Esc menu do jogo.' } },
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
  milestones: [
    { level: 10, text: '150 gold, 3 Ether', pt: { text: '150 de ouro, 3 Éter' } },
    { level: 15, text: '300 gold, Wayfarer Charm', pt: { text: '300 de ouro, Amuleto do Andarilho' } },
    { level: 20, text: '500 gold, Tactician Signet', pt: { text: '500 de ouro, Sinete do Estrategista' } },
    { level: 25, text: '800 gold, 5 Potions, 5 Ether', pt: { text: '800 de ouro, 5 Poções, 5 Éter' } },
    { level: 30, text: '1,500 gold, Echo Diadem', pt: { text: '1.500 de ouro, Diadema do Eco' } },
  ],
  // Quests (Quests.js): chapter titles and quest names, in the order they open.
  chapters: [
    { name: 'Chapter 1 · A Stranger in Hearthvale', quests: ['Word from the Road', 'A Lesson from the Yard', 'The Mistfell Patrol'],
      pt: { name: 'Capítulo 1 · Um Estranho em Hearthvale', quests: ['Notícias da Estrada', 'Uma Lição do Pátio', 'A Patrulha de Mistfell'] } },
    { name: 'Chapter 2 · Whispers in the Woods', quests: ['Hounds in the Meadow', 'Ash on the Ridge', 'The Drifting Lights'],
      pt: { name: 'Capítulo 2 · Sussurros no Bosque', quests: ['Cães no Prado', 'Cinzas na Cordilheira', 'As Luzes Errantes'] } },
    { name: 'Chapter 3 · The Buried Kingdom', quests: ['The Ruins Stair', 'The Drowned Warden'],
      pt: { name: 'Capítulo 3 · O Reino Soterrado', quests: ['A Escada das Ruínas', 'O Guardião Afogado'] } },
    { name: 'Chapter 4 · The Mist Remembers', quests: ['A Veteran of the Roads', 'The Echo Depths', 'Deeper Still', 'The River Floor'],
      pt: { name: 'Capítulo 4 · A Névoa se Lembra', quests: ['Veterana das Estradas', 'As Profundezas do Eco', 'Ainda Mais Fundo', 'O Leito do Rio'] } },
    { name: 'Chapter 5 · The Broken Citadel', quests: ['At the Citadel Gate'],
      pt: { name: 'Capítulo 5 · A Cidadela Partida', quests: ['No Portão da Cidadela'] } },
  ],
  // The Sunken Crypt's depths (Dungeons.js).
  depths: [
    { depth: 1, opens: 'Level 5', rooms: '6 · 7 · 8 · 10', reward: 'Tempest Mantle', pt: { opens: 'Nível 5', reward: 'Manto da Tempestade' } },
    { depth: 2, opens: 'Level 11, depth 1 cleared', rooms: '12 · 13 · 14 · 16', reward: 'Echo Blade', pt: { opens: 'Nível 11, profundeza 1 concluída', reward: 'Lâmina do Eco' } },
    { depth: 3, opens: 'Level 17, depth 2 cleared', rooms: '18 · 19 · 20 · 22', reward: 'Warden Plate', pt: { opens: 'Nível 17, profundeza 2 concluída', reward: 'Couraça do Guardião' } },
    { depth: 4, opens: 'Level 23, depth 3 cleared', rooms: '24 · 25 · 26 · 28', reward: 'Drowned Seal', pt: { opens: 'Nível 23, profundeza 3 concluída', reward: 'Selo Afogado' } },
  ],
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
    { name: 'I found a bug', text: 'Report it on the game\'s source page (Source, at the bottom of every page), with your device and what you did.',
      pt: { name: 'Encontrei um bug', text: 'Relate na página do código-fonte do jogo (Código-fonte, no rodapé de cada página), com seu aparelho e o que você fez.' } },
  ],
};
