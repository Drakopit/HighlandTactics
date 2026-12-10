/**
 * The site's editorial copy and links: what the game does not know. Numbers and names the game owns
 * (zones, level bands, callings, skills, mastery, milestones, quests) come from game-data.js,
 * generated from the released game by scripts/game-data.mjs; check-site compares the two.
 * Every value here is public: no keys or tokens. A `pt` object holds an entry's Brazilian
 * Portuguese copy (same field names); anything it leaves out shows in English. "Highlands" is a
 * name and stays untranslated.
 */
window.HighlandSite = {
  // Links left empty hide their button. `source` is the public repository of the site and the
  // apps (the game's code is private); `issues` is where visitors report problems.
  links: {
    "play": "https://www.highlandtactics.com/play/",
    "donate": "",
    "newsletter": "",
    "source": "https://github.com/Drakopit/HighlandTactics",
    "issues": "https://github.com/Drakopit/HighlandTactics/issues",
    "releases": "https://github.com/Drakopit/HighlandTactics/releases"
  },
  // Fallback when the deployed site has no release.json: the newest releases, prereleases
  // included (alpha builds are prereleases, which GitHub's releases/latest skips).
  releasesApi: "https://api.github.com/repos/Drakopit/HighlandTactics/releases?per_page=5",
  // The four callings: what each does for a party and one skill (an id in game-data.js) that shows it.
  classes: [
    {
      "id": "vanguard",
      "role": "Defends and opens space",
      "signature": "ground-slam",
      "text": "Holds the line with shield and steel. Shield Bash stuns, Ground Slam shakes the whole tile ring and Bulwark keeps allies standing.",
      "pt": {
        "role": "Defende e abre espaço",
        "text": "Segura a linha com escudo e aço. Golpe de Escudo atordoa, Tremor sacode todas as casas ao redor e Baluarte mantém os aliados de pé."
      }
    },
    {
      "id": "ranger",
      "role": "Fights from range and repositions",
      "signature": "volley",
      "text": "Fights from the high ground. Piercing arrows cut through a line, Venom Shot poisons and Volley rains on a whole pack.",
      "pt": {
        "role": "Joga à distância e se reposiciona",
        "text": "Luta do terreno alto. Flechas perfurantes cortam uma linha, Tiro Venenoso envenena e Saraivada chove sobre um bando inteiro."
      }
    },
    {
      "id": "arcanist",
      "role": "Controls the ground and groups",
      "signature": "frost-nova",
      "text": "Fragile and devastating. Fireball burns, Frost Lance slows and Meteor ends battles that last too long.",
      "pt": {
        "role": "Controla o terreno e os grupos",
        "text": "Frágil e devastador. Bola de Fogo queima, Lança de Gelo causa lentidão e Meteoro encerra batalhas que duram demais."
      }
    },
    {
      "id": "cleric",
      "role": "Keeps the party standing",
      "signature": "healing-light",
      "text": "Keeps the party alive: Healing Light restores everyone nearby, Purify cleanses, Haste wins the race for the next turn.",
      "pt": {
        "role": "Sustenta o grupo",
        "text": "Mantém o grupo vivo: Luz Curativa cura todos por perto, Purificar limpa efeitos e Pressa vence a corrida pelo próximo turno."
      }
    }
  ],
  // Each region of the world map (ids from game-data.js): its story and who and what you meet, as
  // the in-game Codex tells them. Names, summaries and level bands come from the game.
  regions: [
    {
      "id": "hearthvale",
      "story": "Mara Hearthwell's forge, Bran's armoury and Edda's training yard line the square, and the bank keeps what you cannot carry. The town is older than it looks: its cellars go deeper than any cellar needs to, and nobody remembers who dug them.",
      "people": [
        "Mara Hearthwell",
        "Bran the Armorer",
        "Edda the Trainer",
        "Professor Brindle"
      ],
      "dangers": [],
      "pt": {
        "story": "A forja de Mara Hearthwell, a armaria de Bran e o pátio de treino de Edda cercam a praça, e o banco guarda o que você não pode carregar. A vila é mais velha do que parece: seus porões descem mais fundo do que qualquer porão precisaria, e ninguém lembra quem os cavou.",
        "people": [
          "Mara Hearthwell",
          "Bran, o Armeiro",
          "Edda, a Treinadora",
          "Professor Brindle"
        ]
      }
    },
    {
      "id": "mistfell",
      "story": "The first road out of Hearthvale. The fog is so thick with the Echo that travellers swear the road is different at dusk than at dawn, and some say it shows them things: a banner that is not there, a column of soldiers marching without a sound.",
      "people": [],
      "dangers": [
        "Fog Strays",
        "Shadow Hounds",
        "Mossback Patrol"
      ],
      "pt": {
        "story": "A primeira estrada saindo de Hearthvale. A névoa é tão densa de Eco que os viajantes juram que a estrada é diferente ao anoitecer e ao amanhecer, e alguns dizem que ela lhes mostra coisas: um estandarte que não está lá, uma coluna de soldados marchando sem fazer som.",
        "dangers": [
          "Errantes da Névoa",
          "Cães das Sombras",
          "Patrulha Musgosa"
        ]
      }
    },
    {
      "id": "sunlit-meadow",
      "story": "Farms and orchards on the edge of the safe lands. The farmers say some beasts here move in strange, repeated patterns, as if acting out an old battle no one else can see.",
      "people": [],
      "dangers": [
        "Wild Hounds",
        "Field Raiders"
      ],
      "pt": {
        "story": "Fazendas e pomares na borda das terras seguras. Os lavradores dizem que algumas feras aqui se movem em padrões estranhos e repetidos, como se encenassem uma batalha antiga que ninguém mais vê.",
        "dangers": [
          "Cães Selvagens",
          "Saqueadores do Campo"
        ]
      }
    },
    {
      "id": "ashen-ridge",
      "story": "The Legion's camps here are not ruins: fires are banked, watches change on time, and sentries salute when no one is there. The Ashbound keep their own camps below, and rumour speaks of a man who calls himself Captain Vael.",
      "people": [
        "The Ashbound",
        "Captain Vael (rumour)"
      ],
      "dangers": [
        "Ember Circle",
        "Ashen Vanguard"
      ],
      "pt": {
        "story": "Os acampamentos da Legião aqui não são ruínas: as fogueiras são cobertas, as vigílias trocam na hora certa, e sentinelas batem continência quando não há ninguém. Os Vinculados às Cinzas mantêm seus próprios acampamentos abaixo, e os boatos falam de um homem que se diz Capitão Vael.",
        "people": [
          "Os Vinculados às Cinzas",
          "Capitão Vael (boato)"
        ],
        "dangers": [
          "Círculo de Brasas",
          "Vanguarda Cinzenta"
        ]
      }
    },
    {
      "id": "whispering-woods",
      "story": "The trees are older than the kingdoms. The Verdant Circle reads the drifting lights like stars, and the scholar Elowen fills notebook after notebook here. Put your hand on the bark at night and, some say, you hear marching.",
      "people": [
        "Elowen",
        "The Verdant Circle"
      ],
      "dangers": [
        "Will-o'-Wisps",
        "Thornwood Stalkers"
      ],
      "pt": {
        "story": "As árvores são mais velhas que os reinos. O Círculo Verdejante lê as luzes errantes como estrelas, e a estudiosa Elowen enche caderno após caderno aqui. Ponha a mão na casca à noite e, dizem alguns, você ouve uma marcha.",
        "people": [
          "Elowen",
          "O Círculo Verdejante"
        ],
        "dangers": [
          "Fogos-Fátuos",
          "Espreitadores de Thornwood"
        ]
      }
    },
    {
      "id": "sunken-ruins",
      "story": "The water did not rise by accident, scholars think: whole streets were sunk at once, as if someone wanted them out of sight. Ysolde, the Crypt Keeper, guards the stair to the Sunken Crypt, where the Drowned Warden waits. The Hollow Choir comes here on purpose.",
      "people": [
        "Ysolde, the Crypt Keeper",
        "The Hollow Choir",
        "The Pale Witness"
      ],
      "dangers": [
        "Crypt Stalkers",
        "Catacomb Warden",
        "The Drowned Warden (Sunken Crypt)"
      ],
      "pt": {
        "story": "A água não subiu por acaso, pensam os estudiosos: ruas inteiras afundaram de uma vez, como se alguém as quisesse longe dos olhos. Ysolde, a Guardiã da Cripta, vigia a escada da Cripta Submersa, onde espera o Guardião Afogado. O Coro Oco vem aqui de propósito.",
        "people": [
          "Ysolde, a Guardiã da Cripta",
          "O Coro Oco",
          "A Testemunha Pálida"
        ],
        "dangers": [
          "Espreitadores da Cripta",
          "Guardião das Catacumbas",
          "O Guardião Afogado (Cripta Submersa)"
        ]
      }
    },
    {
      "id": "highland-citadel",
      "story": "The fortress is far larger than any garrison needed, and its foundations run down into the rock further than anyone has followed them. On the inner wall, below the soot, an old oath is cut into the stone. Most of it is gone.",
      "people": [],
      "dangers": [
        "Citadel Wardens",
        "Pyre Conclave",
        "Arena Champion"
      ],
      "pt": {
        "story": "A fortaleza é muito maior do que qualquer guarnição precisaria, e suas fundações descem pela rocha mais longe do que alguém já as seguiu. Na muralha interna, sob a fuligem, há um antigo juramento talhado na pedra. Quase tudo se perdeu.",
        "dangers": [
          "Guardiões da Cidadela",
          "Conclave da Pira",
          "Campeão da Arena"
        ]
      }
    },
    {
      "id": "frostfang-pass",
      "story": "Where the Ashen Ridge climbs north, the road turns to ice. The Ash Outriders keep a camp under the north wall and change sentries at dawn and at dusk, though no one has ever seen who relieves them.",
      "people": [],
      "dangers": [
        "Frost Hounds",
        "Rime Adepts",
        "Ash Outriders",
        "Glacier Brutes",
        "The Frostfang Matriarch"
      ],
      "pt": {
        "story": "Onde a Cordilheira Cinzenta sobe para o norte, a estrada vira gelo. Os Batedores de Cinzas mantêm um acampamento sob a muralha norte e trocam as sentinelas ao amanhecer e ao anoitecer, mas ninguém nunca viu quem as rende.",
        "dangers": [
          "Cães Gélidos",
          "Adeptos da Geada",
          "Batedores de Cinzas",
          "Brutos Glaciais",
          "A Matriarca Presa-de-Gelo"
        ]
      }
    },
    {
      "id": "shattered-causeway",
      "story": "A stone road that once crossed the lake beyond the Citadel, broken now in a dozen places. Old ferrymen swear the road was whole in their grandparents' day; the chronicles say it fell long before. Both cannot be right.",
      "people": [],
      "dangers": [
        "Causeway Stalkers",
        "Echo Shades",
        "Ash Arbalests",
        "Stone Colossi",
        "The Causeway Titan"
      ],
      "pt": {
        "story": "Uma estrada de pedra que atravessava o lago além da Cidadela, hoje partida em uma dúzia de lugares. Barqueiros velhos juram que a estrada estava inteira no tempo dos avós; as crônicas dizem que ela caiu muito antes. As duas coisas não podem ser verdade.",
        "dangers": [
          "Espreitadores da Calçada",
          "Sombras do Eco",
          "Balestreiros de Cinzas",
          "Colossos de Pedra",
          "O Titã da Calçada"
        ]
      }
    },
    {
      "id": "duskmire-reach",
      "story": "West of Hearthvale, reeds grow through rusted shields. Its hosts hunt anyone far below them who strays close. Hearthvale's elders tell their grandchildren the war here ended long ago; the dead in the mire never heard.",
      "people": [],
      "dangers": [
        "The Drowned Warhost",
        "Mire Colossi",
        "Duskmire Wraiths"
      ],
      "pt": {
        "story": "A oeste de Hearthvale, juncos crescem entre escudos enferrujados. Suas hostes caçam quem, muito abaixo delas, chegar perto. Os anciãos de Hearthvale contam aos netos que a guerra aqui acabou há muito tempo; os mortos do charco nunca souberam.",
        "dangers": [
          "A Hoste Afogada",
          "Colossos do Charco",
          "Espectros do Crepúsculo"
        ]
      }
    },
    {
      "id": "howling-steppe",
      "story": "North of Mistfell the wind never drops, and the old barrows stand in rows. The Wildborn hunters who camped on the low ground by the road left their tents when the packs came down from the north; the tents are still there, and so are the packs.",
      "people": [],
      "dangers": [
        "Rimeborn Packs",
        "Frostbow Outriders",
        "A Glacier Colossus",
        "Frostfang Alphas",
        "The Rime Warden"
      ],
      "pt": {
        "story": "Ao norte de Mistfell o vento nunca para, e os velhos túmulos se erguem em fileiras. Os caçadores Selvagens que acampavam na baixada junto à estrada deixaram as tendas quando as matilhas desceram do norte; as tendas continuam lá, e as matilhas também.",
        "dangers": [
          "Matilhas Nascidas da Geada",
          "Batedores do Arco Gélido",
          "Um Colosso Glacial",
          "Alfas Presa-de-Gelo",
          "O Guardião da Geada"
        ]
      }
    },
    {
      "id": "glassmere",
      "awaits": "HighlandTactics3D #84",
      "story": "North of the Whispering Woods the fens lie glass-still, so still that the water mirrors the sky, and the roofs of a drowned town show under it. Nobody in the Woods remembers who lived there before the water rose; the reed flats by the Woods path are quiet, but the old square and the sunken dais are not.",
      "people": [],
      "dangers": [
        "Glacier Stalkers",
        "Frostbound Brutes",
        "A Glacier Colossus",
        "Mirefang Packs",
        "A Drowned Oracle",
        "The Abyssal Warden"
      ],
      "pt": {
        "story": "Ao norte do Bosque Sussurrante ficam os pântanos espelhados, tão parados que a água espelha o céu, e os telhados de uma cidade afogada aparecem por baixo dela. Ninguém no Bosque se lembra de quem morava ali antes de a água subir; a várzea de juncos junto à trilha do Bosque é tranquila, mas a velha praça e o estrado submerso não são.",
        "dangers": [
          "Espreitadores Glaciais",
          "Brutos Enregelados",
          "Um Colosso Glacial",
          "Matilhas Presa-do-Charco",
          "Um Oráculo Afogado",
          "O Guardião Abissal"
        ]
      }
    },
    {
      "id": "deep-stair",
      "awaits": "HighlandTactics3D #85",
      "story": "East of Duskmire Reach a stair the Stonekin cut into the rock goes down in long flights, past carved pillars and empty galleries. The Stonekin who built it say it was never finished, and none of them will say where it goes; the galleries on either side did not stay empty.",
      "people": [],
      "dangers": [
        "Mirefang Packs",
        "Mirewall Sentries",
        "A Duskstone Colossus",
        "Duskblade Stalkers",
        "A Mire Alpha",
        "The Mire Titan"
      ],
      "pt": {
        "story": "A leste do Charco do Crepúsculo, uma escadaria que os Pedrenses abriram na rocha desce em longos lances, por pilares entalhados e galerias vazias. Os Pedrenses que a construíram dizem que ela nunca foi terminada, e nenhum deles diz aonde ela leva; as galerias dos dois lados não ficaram vazias.",
        "dangers": [
          "Matilhas Presa-do-Charco",
          "Sentinelas da Muralha do Charco",
          "Um Colosso de Pedra-Crepúsculo",
          "Espreitadores Lâmina-do-Crepúsculo",
          "Um Alfa do Charco",
          "O Titã do Charco"
        ]
      }
    },
    {
      "id": "ashen-wastes",
      "awaits": "HighlandTactics3D #86",
      "story": "At the foot of the Deep Stair a plain of basalt and drifting ash runs out under a low red sky. Old fires still smoulder under the crust and the cinder cones never quite go out; the road from the Stair is the only quiet ground, and the basalt terraces to the north and south belong to what hunts there.",
      "people": [],
      "dangers": [
        "Cinderfang Packs",
        "Ashen Praetorians",
        "An Echo Hierophant",
        "Echo Juggernauts",
        "An Ashmaw Alpha",
        "The Ashen Tyrant"
      ],
      "pt": {
        "story": "Ao pé da Escadaria Profunda, uma planície de basalto e cinza à deriva se estende sob um céu baixo e avermelhado. Fogos antigos ainda ardem sob a crosta e os cones de brasa nunca se apagam de todo; a estrada que desce da Escadaria é o único chão tranquilo, e os terraços de basalto ao norte e ao sul pertencem ao que caça ali.",
        "dangers": [
          "Matilhas Presa-de-Brasa",
          "Pretorianos Cinzentos",
          "Um Hierofante do Eco",
          "Avassaladores do Eco",
          "Um Alfa Bocarra-de-Cinza",
          "O Tirano Cinzento"
        ]
      }
    }
  ],
  // Who gives quests (the game's vendor ids), for the Guide.
  givers: {
    "weaponsmith": "Mara Hearthwell",
    "armorer": "Bran the Armorer",
    "alchemist": "Sella",
    "trainer": "Edda the Trainer",
    "crypt-keeper": "Ysolde, the Crypt Keeper",
    "barracks-keeper": "Wren"
  },
  giversPt: {
    "armorer": "Bran, o Armeiro",
    "trainer": "Edda, a Treinadora",
    "crypt-keeper": "Ysolde, a Guardiã da Cripta"
  },
  // Newest first. Dates are ISO (YYYY-MM-DD); the pages format them per language.
  news: [
    {
      "date": "2026-12-09",
      "title": "The road to level 200",
      "body": "The climb past level 30 now pays all the way up. Every tenth level to 200 brings gold, potions and a passive bonus your hero keeps for good. Skills rank up to 10, each calling has a second and a third passive at levels 60 and 140, and Hearthvale's shops sell four new potions and five gear tiers as you reach their level.",
      "pt": {
        "title": "O caminho até o nível 200",
        "body": "A subida além do nível 30 agora recompensa até o fim. A cada dez níveis até o 200 vêm ouro, poções e um bônus passivo que seu herói mantém para sempre. As habilidades sobem até o grau 10, cada vocação ganha uma segunda e uma terceira passiva nos níveis 60 e 140, e as lojas de Hearthvale vendem quatro novas poções e cinco níveis de equipamento conforme você alcança o nível deles."
      }
    },
    {
      "date": "2026-12-09",
      "title": "A new look for battle",
      "body": "Every arena now has its own sky, clouds, distant hills and light, sits on a cliff shelf instead of a floating slab, and shows the horizon in the far corners. Torches and braziers burn in the crypts and the Hollow Barracks, and Duskmire is easier to read. The battle screen wears the new Highland interface: a heart with AP and MP gems, calling portraits and a tidier menu bar.",
      "pt": {
        "title": "Um novo visual para a batalha",
        "body": "Cada arena agora tem seu próprio céu, nuvens, colinas ao longe e luz, fica sobre uma plataforma de rochedo em vez de uma laje flutuante e mostra o horizonte nos cantos do fundo. Tochas e braseiros queimam nas criptas e no Quartel Oco, e Duskmire ficou mais fácil de ler. A tela de batalha veste a nova interface de Highland: um coração com gemas de PA e PM, retratos das vocações e uma barra de menu mais organizada."
      }
    },
    {
      "date": "2026-12-09",
      "title": "Smarter foes and townsfolk who talk",
      "body": "Ordinary foes now focus their attacks, step out of cover for a clear shot, take the high ground and fall back to their allies when badly hurt. The bosses of the Sunken Crypt and the Hollow Barracks plan their turns, and the Frostfang Pass fights are fairer. In Hearthvale, walk up to a vendor or a townsperson and press F to talk.",
      "pt": {
        "title": "Inimigos mais espertos e moradores que conversam",
        "body": "Os inimigos comuns agora concentram os ataques, saem da cobertura para ter um tiro limpo, buscam o terreno alto e recuam para perto dos aliados quando estão muito feridos. Os chefes da Cripta Submersa e do Quartel Oco planejam seus turnos, e as lutas do Passo Presa-de-Gelo ficaram mais justas. Em Hearthvale, chegue perto de um mercador ou morador e aperte F para conversar."
      }
    },
    {
      "date": "2026-12-09",
      "title": "A new rhythm for the apps",
      "body": "Every game update still reaches the browser right away and now ships new Windows and Linux apps. The macOS, Android and iOS apps are rebuilt in occasional full releases instead of with every update; until the next one, the Downloads page offers their newest build. This replaces the December 2 promise that every update ships all the apps.",
      "pt": {
        "title": "Um novo ritmo para os aplicativos",
        "body": "Toda atualização do jogo continua chegando na hora ao navegador e agora traz novos aplicativos para Windows e Linux. Os aplicativos para macOS, Android e iOS são refeitos em lançamentos completos ocasionais, em vez de a cada atualização; até o próximo, a página de Downloads oferece a versão mais recente deles. Isto substitui a promessa de 2 de dezembro de que toda atualização traz todos os aplicativos."
      }
    },
    {
      "date": "2026-12-07",
      "title": "A clearer way in",
      "body": "The sign-in screen now has separate Sign in and Create account tabs, tells you what it is doing while it connects, and explains in your language why a sign-in failed. It works better with password managers and screen readers, keeps the field you are typing in above a phone's keyboard, and has its own language button.",
      "pt": {
        "title": "Uma entrada mais clara",
        "body": "A tela de entrada agora tem abas separadas Entrar e Criar conta, mostra o que está fazendo enquanto conecta e explica no seu idioma por que a entrada falhou. Ela funciona melhor com gerenciadores de senha e leitores de tela, mantém o campo em que você digita acima do teclado do celular e tem seu próprio botão de idioma."
      }
    },
    {
      "date": "2026-12-07",
      "title": "Smoother on any device, and a bank you can type into",
      "body": "Settings → Graphics now has presets from Very low to High and a Test performance button that picks the best one for your device; if the first minutes run badly, the game lowers the graphics once by itself. At Orrin's vault you can now type exactly how much gold to move, and take part of a stack instead of all of it.",
      "pt": {
        "title": "Mais fluido em qualquer aparelho, e um banco em que dá para digitar",
        "body": "Configurações → Gráficos agora tem predefinições de Muito baixa a Alta e um botão Testar desempenho que escolhe a melhor para o seu aparelho; se os primeiros minutos ficarem pesados, o jogo reduz os gráficos uma vez sozinho. No cofre de Orrin você agora digita exatamente quanto ouro mover, e pode levar parte de uma pilha em vez dela toda."
      }
    },
    {
      "date": "2026-12-06",
      "title": "Crafting, gathering and the Market Board",
      "body": "The Highlands get a working economy. Gather herbs, ash and crystals in the field, craft potions, weapons and armour at the Hearthvale shops, and trade with other heroes on Wren's Market Board in the Strongroom. Your battle bar is now yours to arrange.",
      "pt": {
        "title": "Ofícios, coleta e o Quadro do Mercado",
        "body": "As Highlands ganham uma economia de verdade. Colete ervas, cinzas e cristais no campo, crie poções, armas e armaduras nas lojas de Hearthvale e negocie com outros heróis no Quadro do Mercado de Wren, na Casa-Forte. A sua barra de batalha agora você organiza do seu jeito."
      }
    },
    {
      "date": "2026-12-06",
      "title": "Attributes, Lock and Dodge",
      "body": "Heroes now grow through five attributes, Vitality, Strength, Intelligence, Dexterity and Luck, and a new character sheet shows exactly what each point does. Lock and Dodge make positioning matter: slipping away from an adjacent enemy can cost movement or pin you in place. Existing heroes get all their points back to spend again, and the fields past level 30 now hold far tougher foes with bigger rewards.",
      "pt": {
        "title": "Atributos, Bloqueio e Esquiva",
        "body": "Os heróis agora evoluem por cinco atributos, Vitalidade, Força, Inteligência, Destreza e Sorte, e uma nova ficha de personagem mostra exatamente o que cada ponto faz. Bloqueio e Esquiva tornam o posicionamento importante: escapar de um inimigo adjacente pode custar movimento ou prender você no lugar. Heróis existentes recebem todos os pontos de volta para redistribuir, e os campos acima do nível 30 agora têm inimigos bem mais resistentes, com recompensas maiores."
      }
    },
    {
      "date": "2026-12-04",
      "title": "Frostfang Pass and the Shattered Causeway",
      "body": "Two new zones open past the Citadel: Frostfang Pass for levels 18 to 24 and the Shattered Causeway for levels 24 to 30, each with new foes, a boss and loot. Elite foes now plan their turns. Skills climb to rank 5, every calling learns two new skills, and your party can call you into its battles from anywhere in the Highlands.",
      "pt": {
        "title": "Passo Presa-de-Gelo e a Calçada Partida",
        "body": "Duas novas zonas se abrem além da Cidadela: o Passo Presa-de-Gelo, para os níveis 18 a 24, e a Calçada Partida, para os níveis 24 a 30, cada uma com novos inimigos, um chefe e saque. Inimigos de elite agora planejam seus turnos. As habilidades sobem até o nível 5, cada vocação aprende duas novas habilidades e seu grupo pode chamar você para as batalhas dele de qualquer lugar das Highlands."
      }
    },
    {
      "date": "2026-12-03",
      "title": "Hearthvale opens its doors",
      "body": "Hearthvale has its first interiors. Step through the forge door into Hearthwell House, where Mara and Bran now trade, or through the vault door into the Strongroom to visit Orrin the Banker.",
      "pt": {
        "title": "Hearthvale abre suas portas",
        "body": "Hearthvale ganhou seus primeiros interiores. Entre pela porta da forja na Casa Hearthwell, onde Mara e Bran agora negociam, ou pela porta do cofre na Casa-Forte para visitar Orrin, o Banqueiro."
      }
    },
    {
      "date": "2026-12-03",
      "title": "The Hollow Barracks and hero colours",
      "body": "Wren the Borderwarden opens the Hollow Barracks on the Ashen Ridge: four rooms for levels 4 to 7, a quartermaster at the end and two new quests. New heroes choose their skin, hair, armour and accent colours, and the desktop app opens with a launcher.",
      "pt": {
        "title": "O Quartel Oco e as cores do herói",
        "body": "Wren, a Guardiã da Fronteira, abre o Quartel Oco na Cordilheira Cinzenta: quatro salas para os níveis 4 a 7, um intendente no fim e duas novas missões. Novos heróis escolhem as cores de pele, cabelo, armadura e detalhes, e o aplicativo para computador abre com um lançador."
      }
    },
    {
      "date": "2026-12-03",
      "title": "The Drowned Archive and the Mistfell ore",
      "body": "The second depth of the Sunken Crypt now floods: read three lecterns before the water covers them. In Mistfell, a patrol carries echo-touched ore, and Mara can forge it into the Mistfell Edge or buy it from you. A quest tracker and markers over quest givers show where to go next.",
      "pt": {
        "title": "O Arquivo Afogado e o minério de Mistfell",
        "body": "A segunda profundeza da Cripta Submersa agora inunda: leia três atris antes que a água os cubra. Em Mistfell, uma patrulha carrega minério tocado pelo Eco, e Mara pode forjá-lo na Gume de Mistfell ou comprá-lo de você. Um rastreador de missões e marcadores sobre quem dá missões mostram aonde ir."
      }
    },
    {
      "date": "2026-12-02",
      "title": "Quests, levels to 30 and the Echo depths",
      "body": "Hearthvale's people now ask for help: thirteen quests across five chapters, tracked in the Codex journal. Heroes climb to level 30, raise their skills to rank 3, and Ysolde opens three deeper Echo depths in the Sunken Crypt, each with its own boss and reward.",
      "pt": {
        "title": "Missões, níveis até 30 e as profundezas do Eco",
        "body": "O povo de Hearthvale agora pede ajuda: treze missões em cinco capítulos, acompanhadas no diário do Códice. Os heróis sobem até o nível 30, elevam suas habilidades ao grau 3, e Ysolde abre três profundezas do Eco na Cripta Submersa, cada uma com seu chefe e sua recompensa."
      }
    },
    {
      "date": "2026-12-02",
      "title": "Every update ships the apps",
      "body": "Each game update now publishes a release with the Windows, Linux, macOS, Android and iOS builds, so the apps never lag behind the browser.",
      "pt": {
        "title": "Toda atualização traz os aplicativos",
        "body": "Cada atualização do jogo agora publica um release com as versões para Windows, Linux, macOS, Android e iOS, para que os aplicativos nunca fiquem atrás do navegador."
      }
    },
    {
      "date": "2026-12-02",
      "title": "Three heroes per account",
      "body": "Character select is here: keep up to three heroes and switch between them from the game menu.",
      "pt": {
        "title": "Três heróis por conta",
        "body": "A seleção de personagem chegou: guarde até três heróis e troque entre eles pelo menu do jogo."
      }
    },
    {
      "date": "2026-11-30",
      "title": "The Highland alpha is open",
      "body": "Highland Tactics is playable in the browser on a shared world. Register, choose a calling and meet other heroes in Hearthvale.",
      "pt": {
        "title": "O alfa de Highland está aberto",
        "body": "Highland Tactics pode ser jogado no navegador num mundo compartilhado. Crie uma conta, escolha uma vocação e encontre outros heróis em Hearthvale."
      }
    }
  ],
  // Newest first; each version gets its own anchor on the Updates page (updates/#v0.7.11).
  patches: [
    {
      "version": "alpha 0.7.21",
      "date": "2026-12-10",
      "lines": [
        "A new zone, the Howling Steppe (levels 31 to 64), lies north of Mistfell: take the north road out of Mistfell Pass. Six DANGEROUS camps hold its barrows, from Rimeborn strays at level 31 to the Rime Warden at 64. They hunt heroes far below them but keep to their posts, and the low ground by the road stays quiet.",
        "Online play holds on through short drops: the game keeps the connection alive, retries when the network returns and takes your hero back, mid-battle included, without restarting the fight. Opening the game in another window now ends the older one quietly.",
        "Patrols no longer start a fight from a tile you have already left, and a refused battle lets you go at once.",
        "Skills: Haste grows with its rank (up to 4 turns at +4 AP), class wards grow with Strength or Intelligence, and a projectile's damage now lands when it arrives. These apply offline now and online with the next server update."
      ],
      "pt": {
        "lines": [
          "Uma nova zona, a Estepe Uivante (níveis 31 a 64), fica ao norte de Mistfell: pegue a estrada norte do Passo de Mistfell. Seis acampamentos PERIGOSOS guardam seus túmulos, dos errantes Nascidos da Geada no nível 31 ao Guardião da Geada no 64. Eles caçam heróis muito abaixo deles, mas ficam nos seus postos, e a baixada junto à estrada continua tranquila.",
          "O jogo online aguenta quedas curtas: mantém a conexão viva, tenta de novo quando a rede volta e devolve seu herói, inclusive no meio da batalha, sem reiniciar a luta. Abrir o jogo em outra janela agora encerra a anterior sem alarde.",
          "As patrulhas não começam mais uma luta a partir de um tile que você já deixou, e uma batalha recusada libera você na hora.",
          "Habilidades: Pressa cresce com o grau (até 4 turnos com +4 PA), as barreiras das vocações crescem com Força ou Inteligência, e o dano de um projétil agora acontece quando ele chega. Isso vale offline agora e online na próxima atualização do servidor."
        ]
      }
    },
    {
      "version": "alpha 0.7.20",
      "date": "2026-12-10",
      "lines": [
        "Thirteen high-level side patrols, levels 34 to 200, camp in Frostfang Pass (34 to 58), the Shattered Causeway (66 to 110) and Duskmire Reach (120 to 200). The map labels them DANGEROUS and the threat card shows DEADLY: they hunt heroes far below them, but each keeps to its post. Their boss camps are party fights, and every first clear gives a piece of tier gear or tier potions.",
        "The Sunken Crypt now goes down to depth 11. Depths 5 to 11 open from level 35 and replay its halls at levels 36 to 200 with that tier's foes, at most three to a hall; the halls drop tier potions and each depth's boss gives tier gear on its first clear.",
        "Foes by level tier: past level 30, 36 variants of the old foes fill the mid (31 to 80), advanced (81 to 140) and endgame (141 to 200) tiers, told apart by a frost blue, mire green, ember or echo violet tint and often a bigger size. The Codex has a bestiary entry for each tier, and a party's extra foes come from the patrol's tier. Up to level 30 nothing changes.",
        "Winning alone against a patrol far below your level pays less XP and gold: past a gap of 5 levels (a tenth of the patrol's level for high patrols), each further level takes 6% off, down to 20%, and the battle log says so. Item drops never depend on your level. In Duskmire Reach's arena, the Ash Scouts now fight as flankers with Quick Shot.",
        "This release ships the browser, Windows and Linux versions; macOS, Android and iOS stay on 0.7.19 for now."
      ],
      "pt": {
        "lines": [
          "Treze patrulhas secundárias de nível alto, dos níveis 34 a 200, acampam no Passo Presa-de-Gelo (34 a 58), na Calçada Partida (66 a 110) e no Charco do Crepúsculo (120 a 200). O mapa as marca como PERIGOSA e o cartão de ameaça mostra MORTAL: elas caçam heróis muito abaixo delas, mas cada uma fica no seu posto. Os acampamentos de chefe são lutas para grupos, e cada primeira vitória dá uma peça de equipamento da faixa ou poções da faixa.",
          "A Cripta Submersa agora desce até a profundeza 11. As profundezas 5 a 11 se abrem a partir do nível 35 e repetem os salões nos níveis 36 a 200 com os inimigos daquela faixa, no máximo três por salão; os salões deixam cair poções da faixa e o chefe de cada profundeza dá equipamento da faixa na primeira vitória.",
          "Inimigos por faixa de nível: acima do nível 30, 36 variantes dos inimigos antigos preenchem as faixas intermediária (31 a 80), avançada (81 a 140) e final (141 a 200), reconhecíveis por um tom azul-gelo, verde do charco, brasa ou violeta do Eco e muitas vezes por um tamanho maior. O Códice tem uma entrada de bestiário para cada faixa, e os inimigos extras de um grupo vêm da faixa da patrulha. Até o nível 30 nada muda.",
          "Vencer sozinho uma patrulha muito abaixo do seu nível rende menos XP e ouro: passada uma diferença de 5 níveis (um décimo do nível da patrulha nas patrulhas altas), cada nível a mais tira 6%, até o mínimo de 20%, e o registro de batalha avisa. Os itens que caem nunca dependem do seu nível. Na arena do Charco do Crepúsculo, os Batedores de Cinzas agora lutam como flanqueadores com Tiro Rápido.",
          "Esta atualização traz as versões para navegador, Windows e Linux; macOS, Android e iOS ficam na 0.7.19 por enquanto."
        ]
      }
    },
    {
      "version": "alpha 0.7.19",
      "date": "2026-12-09",
      "lines": [
        "The game's data now matches the live server after its December 9 update: the new potions, gear and skills, the shop stock and the skill scaling are the same online and offline.",
        "Releases: automatic updates now build the browser, Windows and Linux versions. macOS, Android and iOS are built in occasional full releases; until then, the Downloads page offers their newest earlier build."
      ],
      "pt": {
        "lines": [
          "Os dados do jogo agora batem com o servidor depois da atualização de 9 de dezembro: as novas poções, equipamentos e habilidades, o estoque das lojas e o escalonamento das habilidades são os mesmos online e offline.",
          "Lançamentos: as atualizações automáticas agora geram as versões para navegador, Windows e Linux. macOS, Android e iOS saem em lançamentos completos ocasionais; até lá, a página de Downloads oferece a versão anterior mais recente deles."
        ]
      }
    },
    {
      "version": "alpha 0.7.18",
      "date": "2026-12-09",
      "lines": [
        "Milestones every 10 levels up to 200: gold, potions of your level and a passive your hero keeps for good (+25 max HP on odd tens, +1 ATK, MAG and DEF on even tens, more every 50 levels). Heroes already past level 40 receive the milestones they passed once, when they load.",
        "Mastery ranks 6 to 10: they open at levels 45, 70, 100, 130 and 175 and each adds 6% more power (plus healing and shielding). The Grimoire shows Rank n/10, with stars past rank 5.",
        "A second and third passive for every calling, at levels 60 and 140: Unbroken Line and Citadel Heart (Vanguard), Trail Sense and Hawk's Patience (Ranger), Ley Attunement and Echo Memory (Arcanist), Hearth Vigil and Lantern Warden (Cleric). Every tree now has 16 skills.",
        "New tiers past level 30, sold in Hearthvale's shops from their level: Greater, Grand, Highland Elixir and Heartwood Draught potions (levels 40, 80, 130 and 180) and Frostwatch, Lakestone, Duskmire, Echoforged and Mistsworn gear (levels 50, 75, 100, 150 and 200).",
        "Hollow Barracks halls: flickering wall torches light the dim rooms. Duskmire Reach has more contrast, exploring and in battle."
      ],
      "pt": {
        "lines": [
          "Marcos a cada 10 níveis até o 200: ouro, poções do seu nível e uma passiva que seu herói mantém para sempre (+25 de PV máximo nas dezenas ímpares, +1 de ATQ, MAG e DEF nas pares, mais a cada 50 níveis). Heróis que já passaram do nível 40 recebem uma vez os marcos que passaram, ao carregar.",
          "Graus de maestria 6 a 10: abrem nos níveis 45, 70, 100, 130 e 175 e cada um soma 6% a mais de poder (e também cura e escudo). O Grimório mostra Grau n/10, com estrelas acima do grau 5.",
          "Uma segunda e uma terceira passiva para cada vocação, nos níveis 60 e 140: Unbroken Line e Citadel Heart (Vanguarda), Trail Sense e Hawk's Patience (Patrulheiro), Ley Attunement e Echo Memory (Arcanista), Hearth Vigil e Lantern Warden (Clérigo). Cada árvore agora tem 16 habilidades.",
          "Novos níveis além do 30, vendidos nas lojas de Hearthvale a partir do nível deles: Poção Superior, Poção Suprema, Elixir das Highlands e Tônico de Cerne (níveis 40, 80, 130 e 180) e os equipamentos da Vigília Gélida, de Pedra-do-Lago, do Charco, Forjados no Eco e Jurados à Névoa (níveis 50, 75, 100, 150 e 200).",
          "Salas do Quartel Oco: tochas de parede tremeluzentes iluminam os cômodos escuros. Duskmire Reach tem mais contraste, explorando e em batalha."
        ]
      }
    },
    {
      "version": "alpha 0.7.17",
      "date": "2026-12-09",
      "lines": [
        "Talk to Hearthvale's vendors and townsfolk: walk up and press F for a conversation.",
        "Foes without a battle plan of their own play smarter: they focus fire, step out of cover for a clear shot, use cover and high ground, fall back to their allies when badly hurt, and use their support skills.",
        "Dungeon bosses plan their turns: the Drowned Warden shields himself and sends a tidal surge; the Hollow Quartermaster hastes his troops. Frostfang Pass's elite and boss fights have a fairer foe mix, and the Frostfang Matriarch hits a little softer.",
        "Lunge and Shield Throw now grow with Strength and Point Blank with Dexterity, like the rest of their calling's skills. Offline battles no longer repeat the same misses every fight.",
        "Arenas: every arena and zone has its own sky, clouds, distant hills, fog and colour grade; arenas sit on a cliff shelf with rim stones, lakes and torches or braziers, and the battle view now shows the horizon and the sky in its far corners."
      ],
      "pt": {
        "lines": [
          "Converse com os mercadores e moradores de Hearthvale: chegue perto e aperte F.",
          "Inimigos sem um plano de batalha próprio jogam melhor: concentram o fogo, saem da cobertura para um tiro limpo, usam cobertura e terreno alto, recuam para perto dos aliados quando muito feridos e usam suas habilidades de apoio.",
          "Os chefes das masmorras planejam seus turnos: o Guardião Afogado se protege com escudo e lança uma onda; o Intendente Oco acelera suas tropas. As lutas de elite e de chefe do Passo Presa-de-Gelo têm uma mistura de inimigos mais justa, e a Matriarca Presa-de-Gelo bate um pouco mais fraco.",
          "Investida e Arremesso de Escudo agora crescem com Força, e Tiro à Queima-Roupa com Destreza, como as outras habilidades da vocação. Batalhas offline não repetem mais os mesmos erros em toda luta.",
          "Arenas: cada arena e zona tem seu próprio céu, nuvens, colinas ao longe, névoa e tonalidade; as arenas ficam sobre uma plataforma de rochedo com pedras na borda, lagos e tochas ou braseiros, e a vista de batalha agora mostra o horizonte e o céu nos cantos do fundo."
        ]
      }
    },
    {
      "version": "alpha 0.7.16",
      "date": "2026-12-08",
      "lines": [
        "A tidier interface: a menu bar of seven buttons with grouped pages, a quieter dock with hints, and button names you can see on touch screens. The heart sits between the AP and MP gems in exploration and battle.",
        "Calling portraits in the hero frame and the initiative strip, with a Portrait setting in Settings → Display (female, male or the classic vector bust).",
        "Hearthvale: afternoon sun, soft clouds and distant highland hills, a teal-green brook and waterfall, and its own sounds.",
        "Aiming: tiles that cover hides are shaded while you aim, so you see where to step for a clear shot, and a failed aim says why (no line of sight, too close, too high, off the line, not enough AP).",
        "Party battles: a marker on the floor shows the flag tile where the party's battle is. Twenty new skills, five per calling, unlock from level 40 to level 200."
      ],
      "pt": {
        "lines": [
          "Uma interface mais organizada: uma barra de menu com sete botões e páginas agrupadas, uma base mais discreta com dicas e nomes de botões visíveis em telas de toque. O coração fica entre as gemas de PA e PM, explorando e em batalha.",
          "Retratos das vocações no quadro do herói e na faixa de iniciativa, com a opção Retrato em Configurações → Tela (feminino, masculino ou o busto vetorial clássico).",
          "Hearthvale: sol de tarde, nuvens suaves e colinas ao longe, um riacho e uma cachoeira verde-azulados e sons próprios.",
          "Mira: as casas escondidas pela cobertura ficam sombreadas enquanto você mira, para você ver aonde ir para um tiro limpo, e uma mira que falha diz por quê (sem linha de visão, perto demais, alto demais, fora da linha, PA insuficientes).",
          "Batalhas em grupo: um marcador no chão mostra a casa da bandeira onde está a batalha do grupo. Vinte novas habilidades, cinco por vocação, se abrem do nível 40 ao 200."
        ]
      }
    },
    {
      "version": "alpha 0.7.15",
      "date": "2026-12-08",
      "lines": [
        "A themed Highland interface: the hero frame with a round portrait, a round minimap with zoom, ornate zone and quest plates, the battle hotbar, and a heart for HP with AP and MP gems beside it.",
        "Battle: an initiative strip across the top, a new End Turn button, and team-coloured health bars over every unit. New icons for the four basic attacks.",
        "Hearthvale from the forge to the bridge: a brook and waterfall, a water wheel and mill, the forge's fire and sparks, market stalls, lanterns, banners and flowers, with trees and flags in the wind.",
        "Townsfolk now fill Hearthvale's streets, and name plates show who is a vendor or has a quest for you."
      ],
      "pt": {
        "lines": [
          "Uma interface temática de Highland: o quadro do herói com retrato redondo, um minimapa redondo com zoom, placas ornamentadas de zona e de missões, a barra de batalha e um coração para os PV com as gemas de PA e PM ao lado.",
          "Batalha: uma faixa de iniciativa no alto, um novo botão Encerrar turno e barras de vida na cor de cada time sobre as unidades. Novos ícones para os quatro ataques básicos.",
          "Hearthvale da forja até a ponte: um riacho e uma cachoeira, uma roda-d'água e um moinho, o fogo e as faíscas da forja, barracas de mercado, lanternas, estandartes e flores, com árvores e bandeiras ao vento.",
          "Moradores agora enchem as ruas de Hearthvale, e as placas de nome mostram quem é mercador ou tem uma missão para você."
        ]
      }
    },
    {
      "version": "alpha 0.7.14",
      "date": "2026-12-07",
      "lines": [
        "Sign-in screen: separate Sign in and Create account tabs. Create account asks for a new password and an optional email, used only to reset a forgotten password; switching tabs keeps your username.",
        "Clear progress and errors, in English and Portuguese: connecting, signing in, reconnecting, and why a sign-in failed (server unreachable, no answer, wrong username or password, name taken, too many attempts).",
        "Better for keyboards, password managers and screen readers: labelled fields with the right autofill, Enter moves to the next field and submits from the last, Tab cycles through the form, and status messages are read aloud.",
        "Phones: the field you type in stays above the on-screen keyboard, and the panel fits a phone held sideways. A language button is now on the sign-in screen.",
        "Server: a bank stack can never go past 999, however the slot is chosen."
      ],
      "pt": {
        "lines": [
          "Tela de entrada: abas separadas Entrar e Criar conta. Criar conta pede uma senha nova e um e-mail opcional, usado só para redefinir uma senha esquecida; trocar de aba mantém seu nome de usuário.",
          "Progresso e erros claros, em português e inglês: conectando, entrando, reconectando, e por que a entrada falhou (servidor inacessível, sem resposta, usuário ou senha errados, nome em uso, tentativas demais).",
          "Melhor para teclado, gerenciadores de senha e leitores de tela: campos com rótulo e o preenchimento automático certo, Enter passa para o próximo campo e envia no último, Tab percorre o formulário e as mensagens de estado são lidas em voz alta.",
          "Celulares: o campo em que você digita fica acima do teclado da tela, e o painel cabe no celular deitado. Agora há um botão de idioma na tela de entrada.",
          "Servidor: uma pilha do banco nunca passa de 999, seja qual for a casa escolhida."
        ]
      }
    },
    {
      "version": "alpha 0.7.13",
      "date": "2026-12-07",
      "lines": [
        "Graphics presets: Settings → Graphics has a Preset row (Very low, Low, Medium, High) that sets quality, effects and render scale together; changing one of them by hand shows Custom. Very weak devices start on Very low.",
        "Test performance: in Settings → Graphics, measures how smoothly the game runs for a few seconds and applies the best preset that stays smooth.",
        "On your first session, if the graphics the game picked for your device run badly, it lowers them once and tells you; you can change them back in Settings.",
        "Bank: type the exact gold amount to deposit or withdraw, with +10, +100, +1000, all in and all out as shortcuts. Choose an item in your bag or vault to move only part of the stack; tap it again to move it all.",
        "Fix: a typed box from the Market no longer keeps catching taps after you change zone."
      ],
      "pt": {
        "lines": [
          "Predefinições gráficas: Configurações → Gráficos tem uma linha de Predefinição (Muito baixa, Baixa, Média, Alta) que ajusta qualidade, efeitos e escala de renderização juntos; mudar um deles à mão mostra Personalizada. Aparelhos muito fracos começam em Muito baixa.",
          "Testar desempenho: em Configurações → Gráficos, mede por alguns segundos quão fluido o jogo está e aplica a melhor predefinição que continua fluida.",
          "Na sua primeira sessão, se os gráficos escolhidos para o seu aparelho ficarem pesados, o jogo os reduz uma vez e avisa; você pode voltar atrás em Configurações.",
          "Banco: digite a quantia exata de ouro para depositar ou sacar, com +10, +100, +1000, tudo para dentro e tudo para fora como atalhos. Escolha um item da mochila ou do cofre para mover só parte da pilha; toque de novo para mover tudo.",
          "Correção: uma caixa de digitação do Mercado não continua mais captando toques depois de você mudar de zona."
        ]
      }
    },
    {
      "version": "alpha 0.7.12",
      "date": "2026-12-06",
      "lines": [
        "Crafting: Alchemy at the alchemist's shop, Smithing with Mara and Leatherwork with Bran turn materials and gold into items. Each craft gives profession XP; the Craft sheet shows recipes by tier and what you carry against what you need.",
        "Gathering: herb patches, ash veins, rime crystals and causeway rubble stand in six field zones. Stand beside one to gather its material and earn Gathering XP; it regrows for you after a while.",
        "Market Board: in the Strongroom, Wren the Broker takes listings from online heroes. Browse by category and price, buy, cancel, collect sales from the mailbox, and type the exact asking price.",
        "Battle bar: arrange your skills and battle consumables in the Grimoire (slots 2 to 0). The layout is saved with the hero.",
        "Fixes: maps added with the editor load correctly, and portals into them no longer stop the game."
      ],
      "pt": {
        "lines": [
          "Ofícios: Alquimia na loja de alquimia, Forja com Mara e Couraria com Bran transformam materiais e ouro em itens. Cada criação dá XP de ofício; a ficha de Criação mostra as receitas por nível e o que você carrega diante do que precisa.",
          "Coleta: canteiros de ervas, veios de cinza, cristais de geada e entulho da calçada aparecem em seis zonas de campo. Fique ao lado de um para coletar o material e ganhar XP de Coleta; ele volta a crescer para você depois de um tempo.",
          "Quadro do Mercado: na Casa-Forte, com Wren, heróis online anunciam itens. Navegue por categoria e preço, compre, cancele, receba as vendas pelo correio e digite o preço exato.",
          "Barra de batalha: organize habilidades e consumíveis de batalha no Grimório (casas 2 a 0). A disposição fica salva com o herói.",
          "Correções: mapas criados no editor carregam corretamente, e os portais para eles não travam mais o jogo."
        ]
      }
    },
    {
      "version": "alpha 0.7.11",
      "date": "2026-12-06",
      "lines": [
        "Dungeon halls: past the Keeper's gate, every room of a dungeon is its own hall. Defeat a hall's guardians to open its warp to the next one; a win brings you back to the hall instead of straight into the next fight.",
        "Parties go in together: a party member who enters joins the party's run where it stands, everyone in a hall sees each other, and they can join its battles.",
        "The world map zooms (mouse wheel, + and −), pans by dragging and opens fullscreen.",
        "Smoother on modest devices: weaker machines start on low or medium graphics, music takes far less memory, and the servers can use more CPU when busy."
      ],
      "pt": {
        "lines": [
          "Salões das masmorras: depois do portão do Guardião, cada sala de uma masmorra é um salão próprio. Derrote os guardiões de um salão para abrir o portal para o próximo; uma vitória traz você de volta ao salão em vez de jogá-lo direto na próxima luta.",
          "Grupos entram juntos: um membro do grupo que entra se junta à incursão do grupo onde ela estiver, todos no salão se veem e podem entrar nas batalhas dele.",
          "O mapa-múndi aproxima e afasta (roda do mouse, + e −), move ao arrastar e abre em tela cheia.",
          "Mais leve em aparelhos modestos: máquinas mais fracas começam com gráficos baixos ou médios, a música ocupa bem menos memória e os servidores podem usar mais CPU quando cheios."
        ]
      }
    },
    {
      "version": "alpha 0.7.10",
      "date": "2026-12-06",
      "lines": [
        "Five attributes shape every hero: Vitality, Strength, Intelligence, Dexterity and Luck, each feeding clear derived stats grouped as Combat, Movement and Loot.",
        "Lock and Dodge: leaving an adjacent enemy can cost movement points or hold you in place, and the board shows the cost of every step before you move.",
        "Existing heroes keep their level, get every attribute and skill point back to spend again, and find their worn gear in the inventory.",
        "Foes past level 30 grow much tougher by role (a level 100 field mob has about 2,000 HP, bosses far more), and their experience, gold and loot stacks grow with them."
      ],
      "pt": {
        "lines": [
          "Cinco atributos moldam cada herói: Vitalidade, Força, Inteligência, Destreza e Sorte, cada um alimentando atributos derivados claros, agrupados em Combate, Movimentação e Saque.",
          "Bloqueio e Esquiva: sair de perto de um inimigo adjacente pode custar pontos de movimento ou prender você no lugar, e o tabuleiro mostra o custo de cada passo antes de você andar.",
          "Heróis existentes mantêm o nível, recebem de volta todos os pontos de atributo e de habilidade para redistribuir e encontram o equipamento que vestiam no inventário.",
          "Inimigos acima do nível 30 ficam muito mais resistentes conforme o papel (um monstro de campo de nível 100 tem cerca de 2.000 PV, chefes bem mais), e a experiência, o ouro e as pilhas de saque crescem junto."
        ]
      }
    },
    {
      "version": "alpha 0.7.9",
      "date": "2026-12-06",
      "lines": [
        "Battles never soft-lock: if the server loses or never starts a battle, you can leave it and keep playing.",
        "Heroes now climb to level 200 (was 30).",
        "The battle camera frames the whole arena, including the 17 x 17 field of Duskmire Reach."
      ],
      "pt": {
        "lines": [
          "As batalhas nunca travam: se o servidor perder ou não iniciar uma batalha, você pode sair dela e continuar jogando.",
          "Os heróis agora sobem até o nível 200 (antes 30).",
          "A câmera de batalha enquadra a arena inteira, inclusive o campo 17 x 17 de Duskmire Reach."
        ]
      }
    },
    {
      "version": "alpha 0.7.8",
      "date": "2026-12-06",
      "lines": [
        "Weak patrols let strong heroes pass, and high-level foes act first in battle.",
        "Every zone name shows its area levels.",
        "The buildings of Hearthvale are at hero scale, with doors a hero fits through.",
        "The intro reads slower and larger, and the HUD is sharp on high-resolution screens."
      ],
      "pt": {
        "lines": [
          "Patrulhas fracas deixam heróis fortes passar, e inimigos de nível alto agem primeiro na batalha.",
          "Cada nome de zona mostra os níveis da área.",
          "As construções de Hearthvale estão na escala do herói, com portas por onde um herói passa.",
          "A introdução é mais lenta e maior, e a interface fica nítida em telas de alta resolução."
        ]
      }
    },
    {
      "version": "alpha 0.7.7",
      "date": "2026-12-06",
      "lines": [
        "Duskmire Reach opens west of Hearthvale: a level 100 field with a 17 x 17 arena.",
        "Hearthvale is a tidier town, and patrol camps fly a banner.",
        "Weather forecasts, level-based aggro, click a patrol to engage it, and coloured chat channels."
      ],
      "pt": {
        "lines": [
          "Duskmire Reach se abre a oeste de Hearthvale: um campo de nível 100 com uma arena 17 x 17.",
          "Hearthvale ficou mais organizada, e os acampamentos de patrulha têm um estandarte.",
          "Previsão do tempo, agressividade por nível, clique numa patrulha para enfrentá-la e canais de conversa coloridos."
        ]
      }
    },
    {
      "version": "alpha 0.7.6",
      "date": "2026-12-06",
      "lines": [
        "Field exits are glowing ground warps; doors stay stone gates.",
        "Each merchant has their own stock, and some items need a minimum hero level."
      ],
      "pt": {
        "lines": [
          "As saídas de campo são portais de chão brilhantes; as portas continuam portões de pedra.",
          "Cada comerciante tem seu próprio estoque, e alguns itens exigem um nível mínimo de herói."
        ]
      }
    },
    {
      "version": "alpha 0.7.5",
      "date": "2026-12-05",
      "lines": [
        "The game now builds from its own home, so updates reach the apps and the browser together as before."
      ],
      "pt": {
        "lines": [
          "O jogo agora é montado a partir do seu próprio repositório, e as atualizações continuam chegando juntas aos aplicativos e ao navegador."
        ]
      }
    },
    {
      "version": "alpha 0.7.4",
      "date": "2026-12-05",
      "lines": [
        "Maps can now block the tiles around a building or prop, not just the one it stands on, ready for the larger structures in upcoming maps.",
        "A new ground warp, a glowing circle of rings and rising motes, is ready for upcoming routes between maps."
      ],
      "pt": {
        "lines": [
          "Os mapas agora podem bloquear as casas ao redor de uma construção ou objeto, não só aquela onde ele está, prontos para as estruturas maiores dos próximos mapas.",
          "Um novo portal de chão, um círculo brilhante de anéis e partículas subindo, está pronto para as próximas rotas entre mapas."
        ]
      }
    },
    {
      "version": "alpha 0.7.2",
      "date": "2026-12-05",
      "lines": [
        "The desktop launcher updates itself: click Update and watch the progress bar (percentage, size and speed) while it downloads, installs and restarts. Offline or if an update fails, you can still play or download the installer."
      ],
      "pt": {
        "lines": [
          "O inicializador para computador se atualiza sozinho: clique em Atualizar e acompanhe a barra de progresso (porcentagem, tamanho e velocidade) enquanto ele baixa, instala e reinicia. Sem internet ou se a atualização falhar, você ainda pode jogar ou baixar o instalador."
        ]
      }
    },
    {
      "version": "alpha 0.7.1",
      "date": "2026-12-04",
      "lines": [
        "Doors and roads now land you on a clean tile right beside the way back, facing into the map; no more arriving on an odd spot (Hearthvale, Ashen Ridge and Mistfell roads fixed).",
        "Answering a party battle call or being moved by staff lands you on the nearest free tile, never inside a building or on a door.",
        "Party, guild and trade messages now read in Portuguese too.",
        "The merchant’s item card compares the item with what you wear instead of calling it equipped."
      ],
      "pt": {
        "lines": [
          "Portas e estradas agora deixam você numa casa livre logo ao lado do caminho de volta, virado para o mapa; nada de chegar num ponto estranho (estradas de Hearthvale, Cordilheira Cinzenta e Mistfell corrigidas).",
          "Atender a um chamado de batalha do grupo ou ser levado pela equipe deixa você na casa livre mais próxima, nunca dentro de um prédio ou sobre uma porta.",
          "Mensagens de grupo, guilda e troca agora também aparecem em português.",
          "A carta de item do mercador compara o item com o que você usa, em vez de dizer que ele está equipado."
        ]
      }
    },
    {
      "version": "alpha 0.7.0",
      "date": "2026-12-04",
      "lines": [
        "Party battle call: when a party member starts a fight, you see ⚔ by their name and a chat line wherever you are; click ⚔ to travel there and join, even after the battle has begun.",
        "Turns last 30 seconds. Haste now gives +2 AP on each hasted turn instead of changing the turn order.",
        "Skills rise to rank 5, and each calling learns two new skills: Shield Wall, Shield Throw, Point Blank, Barbed Arrow, Arcane Rift, Frost Nova, Renewal and Judgment.",
        "Levelling is slower and smoother past the early levels.",
        "Item cards, the bag and the merchant show stat gains in green and losses in red against what you wear, and equipped items can no longer be sold.",
        "Q and E rotate the camera again; equipment moves to U. Long lists have scrollbars, and an arrow at your feet points to your quest.",
        "Two new zones: Frostfang Pass (levels 18–24) and the Shattered Causeway (levels 24–30), with new foes and bosses. Elites and bosses now plan their turns.",
        "Hearthvale’s buildings have one door each, and hero creation has a new look.",
        "Accounts can link an email for password recovery."
      ],
      "pt": {
        "lines": [
          "Chamado de batalha do grupo: quando alguém do grupo começa uma luta, você vê ⚔ ao lado do nome e uma linha no chat onde quer que esteja; clique em ⚔ para viajar até lá e entrar, mesmo depois que a batalha começou.",
          "Os turnos duram 30 segundos. Pressa agora dá +2 PA em cada turno acelerado, em vez de mudar a ordem dos turnos.",
          "As habilidades sobem até o nível 5, e cada vocação aprende duas novas: Muralha de Escudo, Arremesso de Escudo, Tiro à Queima-Roupa, Flecha Farpada, Fenda Arcana, Nova Gélida, Renovação e Julgamento.",
          "Subir de nível ficou mais lento e mais suave depois dos primeiros níveis.",
          "Cartas de item, a bolsa e o mercador mostram ganhos de atributo em verde e perdas em vermelho em relação ao que você usa, e itens equipados não podem mais ser vendidos.",
          "Q e E voltam a girar a câmera; o equipamento passou para U. Listas longas têm barras de rolagem, e uma seta aos seus pés aponta para a missão.",
          "Duas novas zonas: Passo Presa-de-Gelo (níveis 18–24) e Calçada Partida (níveis 24–30), com novos inimigos e chefes. Elites e chefes agora planejam seus turnos.",
          "Os prédios de Hearthvale têm uma porta cada, e a criação de herói ganhou um novo visual.",
          "As contas podem vincular um e-mail para recuperar a senha."
        ]
      }
    },
    {
      "version": "alpha 0.6.1",
      "date": "2026-12-03",
      "lines": [
        "Heroes and monsters no longer vanish while they walk, in the world or in battle.",
        "Your hero no longer attacks on its own when its turn comes after a foe’s.",
        "Hero creation: your hero stands centred in the preview at every screen size, and the turn hint is easy to read."
      ],
      "pt": {
        "lines": [
          "Heróis e monstros não somem mais enquanto andam, no mundo ou na batalha.",
          "Seu herói não ataca mais sozinho quando o turno dele vem depois do de um inimigo.",
          "Criação de herói: seu herói fica centralizado na prévia em qualquer tamanho de tela, e a dica de girar ficou fácil de ler."
        ]
      }
    },
    {
      "version": "alpha 0.6.0",
      "date": "2026-12-03",
      "lines": [
        "Party battles in sync: every player sees the same turn, with the same moves, spells, hits and numbers.",
        "Ready check: Ready / Not Ready and a countdown where Pass Turn sits; the battle starts when everyone is ready or the time runs out.",
        "Placement cells by role, height and cover, and swap places with a party member before you are ready.",
        "Your action bar shows only your hero; a teammate’s turn shows a banner and a read-only bar.",
        "Each hero earns their own XP and rolls their own loot, and only shared quests count in a battle you joined.",
        "Patrols scale with your party’s size and level, and other heroes walk the world step by step.",
        "Hero creation shows your hero live as you choose calling and colours, plus a new upbringing choice and an opening cutscene.",
        "Vault, trade and server messages now read in Portuguese too."
      ],
      "pt": {
        "lines": [
          "Batalhas em grupo sincronizadas: todos veem o mesmo turno, com os mesmos movimentos, magias, golpes e números.",
          "Confirmação de prontidão: Pronto / Não pronto e uma contagem regressiva no lugar de Passar turno; a batalha começa quando todos estão prontos ou o tempo acaba.",
          "Casas de posicionamento por papel, altura e cobertura, e troque de lugar com alguém do grupo antes de ficar pronto.",
          "Sua barra de ações mostra só o seu herói; no turno de um aliado aparece um aviso e uma barra só de leitura.",
          "Cada herói ganha a própria experiência e sorteia o próprio saque, e só missões compartilhadas contam numa batalha em que você entrou.",
          "Patrulhas se ajustam ao tamanho e ao nível do grupo, e os outros heróis andam pelo mundo passo a passo.",
          "A criação de herói mostra seu herói ao vivo enquanto você escolhe vocação e cores, com uma nova escolha de origem e uma cena de abertura.",
          "Mensagens do cofre, das trocas e do servidor agora também aparecem em português."
        ]
      }
    },
    {
      "version": "alpha 0.5.10",
      "date": "2026-12-03",
      "lines": [
        "Hearthwell House: Mara the weaponsmith and Bran the armourer now trade inside, through the forge and armoury doors.",
        "The Strongroom: Orrin the Banker keeps your vault behind the strongroom door.",
        "The chat bar shows the hero you are playing, not the account name.",
        "New stock: the Sentry Sabre and the Mustering Coat."
      ],
      "pt": {
        "lines": [
          "Casa Hearthwell: Mara Hearthwell e Bran, o Armeiro, agora negociam lá dentro, pelas portas da forja e do arsenal.",
          "A Casa-Forte: Orrin, o Banqueiro, guarda seu cofre atrás da porta da casa-forte.",
          "A barra de chat mostra o herói que você está jogando, não o nome da conta.",
          "Novos itens à venda: o Sabre da Sentinela e o Casaco de Revista."
        ]
      }
    },
    {
      "version": "alpha 0.5.9",
      "date": "2026-12-03",
      "lines": [
        "The Hollow Barracks: a level 4–7 dungeon on the Ashen Ridge with three new foes, a boss, five items and two quests.",
        "Hero colours: pick skin, hair, armour and accent at creation; other players see them too.",
        "Battle effects: status icons under health bars, a ground marker for area spells, hit flashes, shield and haste glows. Effects can be set to Off.",
        "Never stuck in fullscreen: an exit bar, Esc or F11, and a menu entry.",
        "Desktop: a launcher with Play, update check, patch notes and Exit, plus Quit Game in the menu."
      ],
      "pt": {
        "lines": [
          "O Quartel Oco: uma masmorra de nível 4–7 na Cordilheira Cinzenta com três novos inimigos, um chefe, cinco itens e duas missões.",
          "Cores do herói: escolha pele, cabelo, armadura e detalhes na criação; os outros jogadores também as veem.",
          "Efeitos de batalha: ícones de estado sob as barras de vida, marcador no chão para magias em área, clarões de impacto, brilhos de escudo e de pressa. Os efeitos podem ser desligados.",
          "Nunca preso em tela cheia: uma barra de saída, Esc ou F11 e uma opção no menu.",
          "Computador: um lançador com Jogar, busca de atualizações, notas da versão e Sair, além de Sair do jogo no menu."
        ]
      }
    },
    {
      "version": "alpha 0.5.8",
      "date": "2026-12-03",
      "lines": [
        "Quest tracker, \"!\" and \"?\" over quest givers, and the next objective pinned on the world map.",
        "Attack previews show flank, back and high ground; on uneven ground (and on touch) the first confirm previews and the second attacks.",
        "Patrols show their risk (low to deadly) from their numbers and roles, not just their level.",
        "Edda’s training teaches flanking and high ground.",
        "Sunlit Meadow is a hound pack now: no longer the opening’s wall.",
        "The Drowned Archive: Sunken Crypt depth 2 floods every 2 rounds; read 3 lecterns to win.",
        "Echo-touched ore in Mistfell: forge the Mistfell Edge with Mara, or sell it.",
        "Phones, tablets and gamepads: the right mode on first launch, touch and pad hints, Cancel while aiming, and the bottom bar on the View button.",
        "The game shows the same version as the site and the apps."
      ],
      "pt": {
        "lines": [
          "Rastreador de missões, \"!\" e \"?\" sobre quem dá missões, e o próximo objetivo marcado no mapa-múndi.",
          "A prévia do ataque mostra flanco, costas e terreno alto; em terreno irregular (e no toque) a primeira confirmação mostra a prévia e a segunda ataca.",
          "Patrulhas mostram o risco (baixo a mortal) pelo número e pelo papel dos inimigos, não só pelo nível.",
          "O treino de Edda ensina flanco e terreno alto.",
          "O Prado Ensolarado agora é uma matilha: deixou de ser a muralha do começo.",
          "O Arquivo Afogado: a profundeza 2 da Cripta Submersa inunda a cada 2 rodadas; leia 3 atris para vencer.",
          "Minério tocado pelo Eco em Mistfell: forje a Gume de Mistfell com Mara, ou venda-o.",
          "Celulares, tablets e controles: o modo certo na primeira vez, dicas de toque e de controle, Cancelar ao mirar e a barra inferior no botão View.",
          "O jogo mostra a mesma versão do site e dos aplicativos."
        ]
      }
    },
    {
      "version": "alpha 0.5.4",
      "date": "2026-12-02",
      "lines": [
        "Quests: 13 quests in five chapters from the people of Hearthvale and the Crypt Keeper, with a journal in the Codex [J].",
        "Levels to 30 on a steeper curve, with milestone rewards at 10, 15, 20, 25 and 30.",
        "Skill mastery: spend points on learned skills to reach rank 2 (level 12) and rank 3 (level 20).",
        "The Sunken Crypt gains Echo depths 2–4 (levels 11, 17 and 23) with new epic gear.",
        "Enemies past level 10 hit harder and wear more armour."
      ],
      "pt": {
        "lines": [
          "Missões: 13 missões em cinco capítulos com o povo de Hearthvale e a Guardiã da Cripta, com diário no Códice [J].",
          "Níveis até 30 numa curva mais íngreme, com recompensas nos níveis 10, 15, 20, 25 e 30.",
          "Maestria: gaste pontos em habilidades aprendidas para chegar ao grau 2 (nível 12) e ao grau 3 (nível 20).",
          "A Cripta Submersa ganha as profundezas do Eco 2–4 (níveis 11, 17 e 23) com novos equipamentos épicos.",
          "Inimigos acima do nível 10 batem mais forte e usam mais armadura."
        ]
      }
    },
    {
      "version": "alpha 0.5.3",
      "date": "2026-12-02",
      "lines": [
        "The in-game Codex: lore, worlds, bestiary and the people you meet.",
        "Saves with cleared Crypt rooms load again.",
        "Play in Portuguese or English, with a character sheet of attributes, derived stats and resistances.",
        "Every game update now publishes the apps automatically."
      ],
      "pt": {
        "lines": [
          "O Códice no jogo: história, mundos, bestiário e as pessoas que você conhece.",
          "Saves com salas da Cripta concluídas voltam a carregar.",
          "Jogue em português ou inglês, com ficha de personagem com atributos, estatísticas derivadas e resistências.",
          "Toda atualização do jogo agora publica os aplicativos automaticamente."
        ]
      }
    },
    {
      "version": "alpha 0.5.2",
      "date": "2026-12-02",
      "lines": [
        "World text follows the Highland canon: the Ash Legion, its returning patrols and the seven zones.",
        "Zone names, road locks and portals in Portuguese too; each calling shows its role.",
        "The inventory opens again on phones.",
        "Every release ships Windows, Linux, macOS, Android and iOS builds."
      ],
      "pt": {
        "lines": [
          "O texto do mundo segue o cânone de Highland: a Legião de Cinzas, suas patrulhas e as sete zonas.",
          "Nomes de zona, bloqueios de estrada e portais também em português; cada vocação mostra seu papel.",
          "O inventário volta a abrir no celular.",
          "Toda versão traz builds para Windows, Linux, macOS, Android e iOS."
        ]
      }
    },
    {
      "version": "alpha 0.5",
      "date": "2026-12-02",
      "lines": [
        "Spell effects for every calling: projectiles, slash arcs, healing pillars, auras and area rings.",
        "Heavy blows shake the battlefield; combat numbers pop and stack."
      ],
      "pt": {
        "lines": [
          "Efeitos de magia para todas as vocações: projéteis, arcos de corte, pilares de cura, auras e anéis de área.",
          "Golpes pesados sacodem o campo de batalha; números de combate saltam e se empilham."
        ]
      }
    },
    {
      "version": "alpha 0.4",
      "date": "2026-12-02",
      "lines": [
        "Title screen with news, character select (3 heroes per account), and a game menu with log out and change server.",
        "Spent skill and attribute points are kept online.",
        "Closing the game signs the hero out and leaves the party."
      ],
      "pt": {
        "lines": [
          "Tela de título com notícias, seleção de personagem (3 heróis por conta) e menu do jogo com sair e trocar servidor.",
          "Pontos de habilidade e de atributo gastos ficam salvos online.",
          "Fechar o jogo desconecta o herói e o tira do grupo."
        ]
      }
    }
  ],
  // Downloads: each platform's formats, matched against the release's file names by `suffix`.
  // A format the release lacks shows as unavailable, never as a dead button.
  downloads: [
    {
      "id": "windows",
      "os": "Windows",
      "formats": [
        {
          "id": "exe",
          "suffix": "_x64-setup.exe",
          "label": "Installer (.exe)",
          "note": "64-bit, recommended",
          "pt": {
            "label": "Instalador (.exe)",
            "note": "64 bits, recomendado"
          }
        },
        {
          "id": "msi",
          "suffix": "_x64_en-US.msi",
          "label": "MSI package",
          "note": "For managed installs",
          "pt": {
            "label": "Pacote MSI",
            "note": "Para instalações gerenciadas"
          }
        }
      ]
    },
    {
      "id": "linux",
      "os": "Linux",
      "formats": [
        {
          "id": "appimage",
          "suffix": "_amd64.AppImage",
          "label": "AppImage",
          "note": "x86-64, runs on most distributions",
          "pt": {
            "note": "x86-64, roda na maioria das distribuições"
          }
        },
        {
          "id": "deb",
          "suffix": "_amd64.deb",
          "label": ".deb package",
          "note": "Debian, Ubuntu and derivatives (x86-64)",
          "pt": {
            "label": "Pacote .deb",
            "note": "Debian, Ubuntu e derivados (x86-64)"
          }
        }
      ]
    },
    {
      "id": "macos",
      "os": "macOS",
      "formats": [
        {
          "id": "dmg",
          "suffix": "_universal.dmg",
          "label": "Disk image (.dmg)",
          "note": "Universal: Apple silicon and Intel",
          "pt": {
            "label": "Imagem de disco (.dmg)",
            "note": "Universal: Apple silicon e Intel"
          }
        }
      ]
    },
    {
      "id": "android",
      "os": "Android",
      "formats": [
        {
          "id": "apk",
          "suffix": "highland-tactics.apk",
          "label": "APK",
          "note": "Manual install: allow installs from this source",
          "pt": {
            "note": "Instalação manual: permita instalar desta origem"
          }
        }
      ]
    },
    {
      "id": "ios",
      "os": "iOS",
      "formats": [
        {
          "id": "ipa",
          "suffix": "highland-tactics-unsigned.ipa",
          "label": "Unsigned .ipa",
          "technical": true,
          "note": "Technical option: you must sign it yourself (for example with your own developer account) before an iPhone or iPad will install it. Not on the App Store.",
          "pt": {
            "label": ".ipa sem assinatura",
            "note": "Opção técnica: você precisa assiná-lo (por exemplo com sua própria conta de desenvolvedor) antes que um iPhone ou iPad o instale. Não está na App Store."
          }
        }
      ]
    }
  ],
};
