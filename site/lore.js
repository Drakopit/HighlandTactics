/**
 * The world's public lore for the Lore page (lore/), in the game's words: the same canon as the
 * in-game Codex (HighlandTactics3D, codex.* dictionary entries). A `pt`
 * object holds the Brazilian Portuguese copy. "Highlands" is a name: it is never translated.
 *
 * Public knowledge and hints only. This repository and the site are public; the world's hidden
 * canon stays in the game's private design docs.
 */
window.HighlandLore = {
  eras: [
    { name: 'Age of First Growth', text: 'The land wakes, and the first peoples settle in the valleys.',
      pt: { name: 'Era do Primeiro Crescimento', text: 'A terra desperta, e os primeiros povos se assentam nos vales.' } },
    { name: 'Age of Wandering', text: 'The great migrations: the peoples cross the passes and meet.',
      pt: { name: 'Era das Andanças', text: 'As grandes migrações: os povos cruzam os passos e se encontram.' } },
    { name: 'Age of Crowns', text: 'Kingdoms rise and learn to work the Echo, the memory the land keeps.',
      pt: { name: 'Era das Coroas', text: 'Reinos surgem e aprendem a trabalhar o Eco, a memória que a terra guarda.' } },
    { name: 'Age of Ash', text: 'A kingdom whose name the chronicles do not keep reaches too far, and something breaks. The Ash Legion breaks against the walls of the Highland Citadel and scatters into the mist.',
      pt: { name: 'Era das Cinzas', text: 'Um reino cujo nome as crônicas não guardam vai longe demais, e algo se rompe. A Legião de Cinzas se parte contra as muralhas da Cidadela das Highlands e se dispersa na névoa.' } },
    { name: 'Age of Returning', text: 'Our own time. The old seals weaken, beasts change, packs grow stronger the longer they live, and the Legion\'s patrols come back.',
      pt: { name: 'Era do Retorno', text: 'O nosso tempo. Os selos antigos enfraquecem, as feras mudam, os bandos ficam mais fortes quanto mais vivem, e as patrulhas da Legião voltam.' } },
  ],
  principles: [
    { id: 'root', name: 'Root', text: 'Life and origin: what grows and begins.', pt: { name: 'Raiz', text: 'Vida e origem: o que cresce e começa.' } },
    { id: 'echo', name: 'Echo', text: 'Memory: what remains. Stones, trees and still water keep what happened in them.', pt: { name: 'Eco', text: 'Memória: o que permanece. Pedras, árvores e águas paradas guardam o que aconteceu nelas.' } },
    { id: 'ash', name: 'Ash', text: 'Rupture: what breaks and transforms. A forest fire is Ash, and so is the clearing where new trees grow.', pt: { name: 'Cinzas', text: 'Ruptura: o que se rompe e se transforma. Um incêndio na floresta é Cinzas, e também a clareira onde novas árvores nascem.' } },
  ],
  covenant: [
    { name: 'Birth', text: 'What begins.', pt: { name: 'Nascimento', text: 'O que começa.' } },
    { name: 'Memory', text: 'What remains.', pt: { name: 'Memória', text: 'O que permanece.' } },
    { name: 'Return', text: 'What transforms.', pt: { name: 'Retorno', text: 'O que se transforma.' } },
  ],
  peoples: [
    { name: 'Hearthfolk', text: 'Farmers, merchants and artisans who hold to community and tradition.', pt: { name: 'Lareirenses', text: 'Lavradores, mercadores e artesãos fiéis à comunidade e à tradição.' } },
    { name: 'Verdants', text: 'Close to the forests and the Echo; keepers of balance.', pt: { name: 'Verdejantes', text: 'Próximos das florestas e do Eco; guardiões do equilíbrio.' } },
    { name: 'Stonekin', text: 'Miners and builders of the mountains, proud of their honour and their craft.', pt: { name: 'Pedrenses', text: 'Mineiros e construtores das montanhas, orgulhosos de sua honra e de seu ofício.' } },
    { name: 'Wildborn', text: 'Part beast; they prize freedom and instinct.', pt: { name: 'Selvagens', text: 'Em parte feras; prezam a liberdade e o instinto.' } },
    { name: 'The Remembered', text: 'Changed by the Echo, they carry memories that are not their own.', pt: { name: 'Os Lembrados', text: 'Mudados pelo Eco, carregam memórias que não são suas.' } },
    { name: 'The Ashmarked', text: 'Touched by the Ash, they survive where others turn them away.', pt: { name: 'Os Marcados pelas Cinzas', text: 'Tocados pelas Cinzas, sobrevivem onde os outros os rejeitam.' } },
  ],
  factions: [
    { id: 'crown', name: 'The Highland Crown', goal: 'Restore order', text: 'Keeps the roads, the garrisons and the official chronicles, and pays heroes well to drive the patrols back. Its archives about the Age of Ash are sealed, for the good of the realm.',
      pt: { name: 'A Coroa das Highlands', goal: 'Restaurar a ordem', text: 'Mantém as estradas, as guarnições e as crônicas oficiais, e paga bem aos heróis que rechaçam as patrulhas. Seus arquivos sobre a Era das Cinzas estão lacrados, pelo bem do reino.' } },
    { id: 'ashbound', name: 'The Ashbound', goal: 'Keep the old seals', text: 'Grim watchers in the camps below the Ashen Ridge, who say the seals must hold at any cost. They know the Ridge better than the Crown\'s scouts, and they do not say how.',
      pt: { name: 'Os Vinculados às Cinzas', goal: 'Manter os selos antigos', text: 'Vigias severos nos acampamentos abaixo da Cordilheira Cinzenta, que dizem que os selos devem resistir a qualquer custo. Conhecem a Cordilheira melhor do que os batedores da Coroa, e não dizem como.' } },
    { id: 'verdant', name: 'The Verdant Circle', goal: 'Restore balance', text: 'Druids and wardens of the old forests, who read the drifting lights of the Whispering Woods the way sailors read the stars. They distrust mills, mines and Echo-craft alike.',
      pt: { name: 'O Círculo Verdejante', goal: 'Restaurar o equilíbrio', text: 'Druidas e guardiões das florestas antigas, que leem as luzes errantes do Bosque Sussurrante como marinheiros leem as estrelas. Desconfiam de moinhos, minas e da arte do Eco por igual.' } },
    { id: 'consortium', name: 'The Gilded Consortium', goal: 'Put the Echo to use', text: 'Merchants and researchers who buy, study and sell Echo relics. They ask a great deal about what a relic can do, and very little about what it might wake.',
      pt: { name: 'O Consórcio Dourado', goal: 'Pôr o Eco a serviço', text: 'Mercadores e pesquisadores que compram, estudam e vendem relíquias do Eco. Perguntam muito sobre o que uma relíquia pode fazer, e muito pouco sobre o que ela pode despertar.' } },
    { id: 'choir', name: 'The Hollow Choir', goal: 'Understand the mind', text: 'A society of scholars and seekers who study memory, the mind and what is left of a person after death. They go down into the Sunken Ruins on purpose, and not all of them come back the same.',
      pt: { name: 'O Coro Oco', goal: 'Compreender a mente', text: 'Uma sociedade de estudiosos e buscadores que estuda a memória, a mente e o que resta de uma pessoa depois da morte. Descem de propósito às Ruínas Submersas, e nem todos voltam iguais.' } },
  ],
  // `source`: how a hero knows them: `met` (you speak to them in the game), `codex` (the in-game
  // Codex and letters tell of them) or `rumour` (only hearsay so far).
  characters: [
    { name: 'Mara Hearthwell', source: 'met', place: 'Hearthvale', text: 'Head of Hearthwell House, the town\'s oldest trading house, and its weaponsmith. Charming, practical and very hard to fool. Lately she asks heroes what they saw on the roads.',
      pt: { text: 'Chefe da Casa Hearthwell, a casa mercante mais antiga da vila, e sua armeira. Encantadora, prática e muito difícil de enganar. Ultimamente pergunta aos heróis o que viram nas estradas.' } },
    { name: 'Professor Brindle', source: 'codex', place: 'Hearthvale', text: 'A researcher of the Gilded Consortium: eccentric, clumsy and brilliant. He pays well for relics and talks about them for an hour.',
      pt: { text: 'Um pesquisador do Consórcio Dourado: excêntrico, desastrado e brilhante. Paga bem por relíquias e fala sobre elas por uma hora.' } },
    { name: 'Elowen', source: 'codex', place: 'Whispering Woods', text: 'A scholar who lives among the drifting lights. Curious and good-humoured, she believes the forest is trying to tell us something.',
      pt: { place: 'Bosque Sussurrante', text: 'Uma estudiosa que vive entre as luzes errantes. Curiosa e bem-humorada, acredita que a floresta está tentando nos dizer algo.' } },
    { name: 'Captain Vael', source: 'rumour', place: 'Ashen Ridge (rumour)', text: 'The camps talk of a man who calls himself Captain Vael. He claims he once marched with the Ash Legion, and that he does not remember losing any war.',
      pt: { name: 'Capitão Vael', place: 'Cordilheira Cinzenta (boato)', text: 'Os acampamentos falam de um homem que se diz Capitão Vael. Ele afirma que já marchou com a Legião de Cinzas, e que não se lembra de ter perdido guerra nenhuma.' } },
    { name: 'Ysolde, the Crypt Keeper', source: 'met', place: 'Sunken Ruins', text: 'She keeps the stair to the Sunken Crypt and the names of those who go down, and warns every party about the Drowned Warden.',
      pt: { name: 'Ysolde, a Guardiã da Cripta', place: 'Ruínas Submersas', text: 'Guarda a escada da Cripta Submersa e os nomes de quem desce, e avisa todo grupo sobre o Guardião Afogado.' } },
    { name: 'The Pale Witness', source: 'codex', place: 'Where the Echo breaks', text: 'A figure in grey seen with the Hollow Choir. Those who have spoken to the Witness say it seemed to know what would happen before it did.',
      pt: { name: 'A Testemunha Pálida', place: 'Onde o Eco se rompe', text: 'Uma figura de cinza vista com o Coro Oco. Quem falou com a Testemunha diz que ela parecia saber o que ia acontecer antes de acontecer.' } },
  ],
  questions: [
    { text: 'What really happened at the Highland Citadel?', pt: { text: 'O que realmente aconteceu na Cidadela das Highlands?' } },
    { text: 'Why are the Legion\'s patrols coming back now?', pt: { text: 'Por que as patrulhas da Legião estão voltando agora?' } },
    { text: 'What lies beneath the Highlands?', pt: { text: 'O que há sob as Highlands?' } },
    { text: 'Who gained from the way the chronicles were written?', pt: { text: 'Quem ganhou com o jeito como as crônicas foram escritas?' } },
    { text: 'What happens if the old seals break?', pt: { text: 'O que acontece se os selos antigos se romperem?' } },
  ],
};
