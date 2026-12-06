/**
 * The site's languages. Static text in index.html carries `data-i18n="key"` (text) or
 * `data-i18n-attr="attribute:key"` (an attribute); config.js entries may carry a `pt` object with
 * the Portuguese copy. The choice comes from `?lang=`, then the visitor's earlier pick, then the
 * browser's languages, else English; the PT / EN switch in the top bar changes it at once.
 *
 * Adding a language: add its dictionary below (missing keys fall back to English) and a button.
 */
window.HighlandI18n = (function () {
  const StorageKey = 'highland-site-locale';
  const dictionaries = {
    en: {
      'meta.title': 'Highland Tactics: a turn-based tale of the shared Highlands',
      'meta.description': 'Highland Tactics is a free turn-based tactics MMO in your browser. The Ash Legion\'s patrols return: choose a calling, set out from Hearthvale with other heroes and fight grid battles across seven zones. Powered by GameForgeJS & LostDreams.',
      'meta.og': 'A free turn-based tactics MMO in the shared Highlands. Play in your browser, or download for Windows, Linux, macOS, Android and iOS.',
      'nav.world': "Worlds",
      'world.title': 'The ten zones', 'world.text': 'From Hearthvale the roads climb toward the passes. Every zone has its own patrols, and the packs that survive grow stronger.',
      'legion.title': 'The Ash Legion',
      'legion.p1': 'Long ago the Legion broke against the walls of the Highland Citadel and scattered into the mist. Now its patrols return from the Ashen Ridge.',
      'legion.p2': 'Who leads them, and why they came back, no one in Hearthvale can say for certain. Travellers\' tales disagree, and the old accounts of the defeat are incomplete.',
      'nav.lore': 'Lore', 'nav.classes': 'Classes', 'nav.media': 'Media', 'nav.news': 'News', 'nav.downloads': 'Downloads', 'nav.support': 'Support',
      'nav.overview': "Game",
      'more.lore': "Read the full lore →",
      'more.worlds': "Explore every zone →",
      'lorepage.meta.title': "Lore · Highland Tactics",
      'lorepage.tagline': "The Highlands remember. What will you leave behind?",
      'lorepage.intro': "Stones, trees and still water here keep what happened in them. Scholars call it the Echo: a road that feels walked before, a song in an empty hall, a field that smells of smoke a hundred years after the fire. You are not a chosen hero. You are one of many who set out from Hearthvale, and the Highlands will remember what you all leave behind.",
      'eras.title': "The Five Eras",
      'eras.text': "As the chronicles of Hearthvale tell it.",
      'legion.p3': "What accounts survive are short and oddly alike, as if copied from one another. The chronicles, the old soldiers say, were written by the side that survived.",
      'principles.title': "Root, Echo and Ash",
      'principles.text': "Scholars name three forces in the Highlands. None of them is good or evil.",
      'covenant.title': "The Covenant of Three",
      'covenant.text': "The faith of most of the Highlands honours three aspects, and clerics heal in its name. Everyone reads it their own way: the Crown says it blesses rightful rule, the Verdant Circle sees the cycles of nature in it, and some scholars claim its true meaning was forgotten long ago.",
      'peoples.title': "The peoples",
      'peoples.text': "Six peoples share the Highlands. None of them is evil by birth.",
      'factions.title': "Factions",
      'factions.text': "No faction rules a whole region, and none is simply right.",
      'factions.goal': "Wants to",
      'characters.title': "People you will meet",
      'questions.title': "Open questions",
      'questions.text': "What no one in Hearthvale can answer yet.",
      'worldspage.meta.title': "Worlds · Highland Tactics",
      'worldspage.title': "The worlds of the Highlands",
      'worldspage.lead': "Ten zones, from the last market town past the Citadel walls to the Shattered Causeway, and the drowned Duskmire Reach at level 100. The roads open in order as you break the patrols that hold them.",
      'worlds.dangers': "Dangers",
      'worlds.people': "People",
      'worlds.jump': "Zones",
      'nav.play': 'Play free', 'nav.home': 'Highland Tactics home', 'nav.language': 'Language',
      'hero.tagline': 'A turn-based tale of the shared Highlands',
      'hero.text': 'Choose a calling, gather a party and fight grid battles in a living world with other heroes, free in your browser.',
      'hero.play': 'Play Free Now', 'hero.download': 'Download', 'hero.status': 'Open alpha · free to play',
      'lore.title': 'The Highlands remember',
      'lore.p1': 'Long ago the Ash Legion broke against the walls of the Highland Citadel and scattered into the mist. Now its patrols return. They pour out of the Ashen Ridge, haunt the Whispering Woods and wake old things in the Sunken Ruins.',
      'lore.p2': 'From Hearthvale, the last market town before the passes, heroes set out together. Every hill is a battlefield: high ground, flanks and a well-timed shield decide who walks home.',
      'fact.grid.title': 'Turn-based grid battles', 'fact.grid': 'Action and movement points, facing, height and splash: tactics in the spirit of the classics.',
      'fact.world.title': 'A shared world', 'fact.world': 'Parties, guilds, trade, chat and a bank, with heroes from everywhere in the same Highlands.',
      'fact.zones.title': 'Ten zones', 'fact.zones': 'From Mistfell Pass (level 1) to the Shattered Causeway (level 30), and Duskmire Reach at level 100, with roaming packs that grow stronger the longer they live.',
      'fact.free.title': 'Free to play', 'fact.free': 'Runs in any modern browser, on desktop and mobile. No downloads required.',
      'classes.title': 'Choose your calling', 'media.title': 'Media',
      'media.alt': 'A battle in the Mistfell arena: heroes deployed on a terraced grid facing an Ash patrol',
      'media.caption': 'Deploying for battle in the Mistfell arena.',
      'news.title': 'News', 'patches.title': 'Patch notes',
      'downloads.title': 'Downloads',
      'downloads.text': 'The browser version is always the newest. The apps run the same game in their own window and connect to the same world.',
      'downloads.fine': 'Builds come from the tagged release on GitHub. Unsigned alpha builds may show a warning from Windows SmartScreen or macOS Gatekeeper.',
      'donate.title': 'Support the Highlands',
      'donate.text': 'Highland Tactics is free and made by a small team. Donations keep the servers running and the next zone coming. Nothing in the game is for sale.',
      'donate.button': 'Donate',
      'newsletter.title': 'Newsletter', 'newsletter.text': 'Patch notes and events, about once a month.', 'newsletter.button': 'Subscribe',
      'footer.source': 'Source',
      'nav.guide': 'Guide', 'nav.updates': 'Updates', 'nav.menu': 'Menu',
      'more.classes': 'Every skill of every calling →', 'more.updates': 'All news and patch notes →', 'more.guide': 'New here? Read the guide →',
      'fact.quests.title': 'Quests and levels to 30', 'fact.quests': 'Thirteen quests in five chapters, skill mastery to rank 3 and the four Echo depths of the Sunken Crypt.',
      'downloads.latest': 'Latest release: {version}',
      'classespage.meta.title': 'Classes · Highland Tactics',
      'classespage.title': 'The four callings',
      'classespage.lead': 'Every hero follows one calling. Each has seven skills: six active and one passive, learned in order with skill points [K]. There is no wrong choice; a party is strongest when it mixes them.',
      'classes.skills': 'Skills', 'classes.active': 'Active', 'classes.passive': 'Passive',
      'classes.mastery.title': 'Skill mastery',
      'classes.mastery.text': 'A calling\'s seven skills are usually learned by level 8. After that, a skill point spent on a learned skill raises its rank: rank 2 from level 12, rank 3 from level 20. Each rank adds 15% power, 4 healing and 3 shield to an active skill; a passive adds its bonus again.',
      'guidepage.meta.title': 'Guide · Highland Tactics',
      'guidepage.title': 'How to play',
      'guidepage.lead': 'Your first steps, the controls, how battles work and how far a hero can grow. The game has the same guide in its menu [H].',
      'guide.start.title': 'First steps',
      'guide.controls.title': 'Controls',
      'guide.conditions.title': 'Battle conditions',
      'guide.conditions.text': 'Skills leave marks on the units they hit. The icons over a unit show which.',
      'guide.progress.title': 'Levels and milestones',
      'guide.progress.text': 'Heroes grow to level 30. Every level gives 1 skill point, 5 attribute points and 6 HP; past level 10 each level costs more experience, and enemies grow tougher too. Reaching these levels pays a reward once:',
      'guide.level': 'Level', 'guide.reward': 'Reward',
      'guide.quests.title': 'Quests',
      'guide.quests.text': 'The people of Hearthvale and the Crypt Keeper ask for help. Speak to them [F]: whoever has work for you talks first. The Codex [J] opens on your quest journal, with each objective\'s progress and the reward.',
      'guide.crypt.title': 'The Sunken Crypt and its Echo depths',
      'guide.crypt.text': 'Below the Sunken Ruins, Ysolde the Crypt Keeper guards a stair. Each depth is four halls fought in a row, ending with a boss whose first defeat pays its own item. Deeper depths replay the halls stronger, as the Echo remembers them.',
      'guide.crypt.depth': 'Depth', 'guide.crypt.opens': 'Opens at', 'guide.crypt.rooms': 'Hall levels', 'guide.crypt.reward': 'Boss, first clear',
      'guide.faq.title': 'Questions',
      'updatespage.meta.title': 'Updates · Highland Tactics',
      'updatespage.title': 'News and patch notes',
      'updatespage.lead': 'Everything that changed in the Highlands, newest first. Every game update ships to the browser and to all the apps at once.',
    },
    'pt-BR': {
      'meta.title': 'Highland Tactics: uma saga tática por turnos nas Highlands compartilhadas',
      'meta.description': 'Highland Tactics é um MMO tático por turnos gratuito no navegador. As patrulhas da Legião de Cinzas voltaram: escolha uma vocação, parta de Hearthvale com outros heróis e lute batalhas em grade por sete zonas. Powered by GameForgeJS & LostDreams.',
      'meta.og': 'Um MMO tático por turnos gratuito nas Highlands compartilhadas. Jogue no navegador ou baixe para Windows, Linux, macOS, Android e iOS.',
      'nav.world': "Mundos",
      'world.title': 'As dez zonas', 'world.text': 'De Hearthvale as estradas sobem rumo aos passos. Cada zona tem suas patrulhas, e os bandos que sobrevivem ficam mais fortes.',
      'legion.title': 'A Legião de Cinzas',
      'legion.p1': 'Há muito tempo a Legião se partiu contra as muralhas da Cidadela das Highlands e se dispersou na névoa. Agora suas patrulhas voltam da Cordilheira Cinzenta.',
      'legion.p2': 'Quem as lidera, e por que voltaram, ninguém em Hearthvale sabe dizer ao certo. Os relatos dos viajantes divergem, e as antigas crônicas da derrota estão incompletas.',
      'nav.lore': 'História', 'nav.classes': 'Classes', 'nav.media': 'Mídia', 'nav.news': 'Notícias', 'nav.downloads': 'Downloads', 'nav.support': 'Apoie',
      'nav.overview': "Jogo",
      'more.lore': "Leia a história completa →",
      'more.worlds': "Explore todas as zonas →",
      'lorepage.meta.title': "História · Highland Tactics",
      'lorepage.tagline': "As Highlands se lembram. O que você vai deixar para trás?",
      'lorepage.intro': "Pedras, árvores e águas paradas guardam aqui o que aconteceu nelas. Os estudiosos chamam isso de Eco: uma estrada que parece já ter sido percorrida, uma canção num salão vazio, um campo que cheira a fumaça cem anos depois do incêndio. Você não é um herói escolhido. É um entre muitos que partem de Hearthvale, e as Highlands vão se lembrar do que todos vocês deixarem para trás.",
      'eras.title': "As Cinco Eras",
      'eras.text': "Como contam as crônicas de Hearthvale.",
      'legion.p3': "Os relatos que restam são curtos e estranhamente parecidos, como se copiados uns dos outros. As crônicas, dizem os velhos soldados, foram escritas por quem sobreviveu.",
      'principles.title': "Raiz, Eco e Cinzas",
      'principles.text': "Os estudiosos nomeiam três forças nas Highlands. Nenhuma delas é boa ou má.",
      'covenant.title': "O Pacto dos Três",
      'covenant.text': "A fé da maior parte das Highlands honra três aspectos, e os clérigos curam em seu nome. Cada um a lê à sua maneira: a Coroa diz que ela abençoa o governo legítimo, o Círculo Verdejante vê nela os ciclos da natureza, e alguns estudiosos afirmam que seu verdadeiro sentido foi esquecido há muito tempo.",
      'peoples.title': "Os povos",
      'peoples.text': "Seis povos dividem as Highlands. Nenhum deles nasce mau.",
      'factions.title': "Facções",
      'factions.text': "Nenhuma facção governa uma região inteira, e nenhuma está simplesmente certa.",
      'factions.goal': "Quer",
      'characters.title': "Pessoas que você vai conhecer",
      'questions.title': "Perguntas em aberto",
      'questions.text': "O que ninguém em Hearthvale sabe responder ainda.",
      'worldspage.meta.title': "Mundos · Highland Tactics",
      'worldspage.title': "Os mundos das Highlands",
      'worldspage.lead': "Dez zonas, da última vila mercante, passando pelas muralhas da Cidadela, até a Calçada Partida, e o Charco do Crepúsculo afogado no nível 100. As estradas se abrem em ordem conforme você quebra as patrulhas que as guardam.",
      'worlds.dangers': "Perigos",
      'worlds.people': "Pessoas",
      'worlds.jump': "Zonas",
      'nav.play': 'Jogar grátis', 'nav.home': 'Início do Highland Tactics', 'nav.language': 'Idioma',
      'hero.tagline': 'Uma saga tática por turnos nas Highlands compartilhadas',
      'hero.text': 'Escolha uma vocação, reúna um grupo e lute batalhas em grade num mundo vivo com outros heróis, de graça no navegador.',
      'hero.play': 'Jogar grátis agora', 'hero.download': 'Baixar', 'hero.status': 'Alfa aberto · gratuito',
      'lore.title': 'As Highlands se lembram',
      'lore.p1': 'Há muito tempo a Legião de Cinzas se partiu contra as muralhas da Cidadela das Highlands e se dispersou na névoa. Agora suas patrulhas voltam. Elas descem da Cordilheira Cinzenta, assombram o Bosque Sussurrante e despertam coisas antigas nas Ruínas Submersas.',
      'lore.p2': 'De Hearthvale, a última vila mercante antes dos passos, os heróis partem juntos. Cada colina é um campo de batalha: terreno alto, flancos e um escudo na hora certa decidem quem volta para casa.',
      'fact.grid.title': 'Batalhas táticas em grade', 'fact.grid': 'Pontos de ação e de movimento, direção, altura e dano em área: tática no espírito dos clássicos.',
      'fact.world.title': 'Um mundo compartilhado', 'fact.world': 'Grupos, guildas, trocas, chat e banco, com heróis de toda parte nas mesmas Highlands.',
      'fact.zones.title': 'Dez zonas', 'fact.zones': 'Do Passo de Mistfell (nível 1) à Calçada Partida (nível 30), e o Charco do Crepúsculo no nível 100, com bandos errantes que ficam mais fortes quanto mais vivem.',
      'fact.free.title': 'Gratuito', 'fact.free': 'Roda em qualquer navegador moderno, no computador e no celular. Sem downloads.',
      'classes.title': 'Escolha sua vocação', 'media.title': 'Mídia',
      'media.alt': 'Uma batalha na arena de Mistfell: heróis posicionados numa grade em terraços diante de uma patrulha de Cinzas',
      'media.caption': 'Posicionando-se para a batalha na arena de Mistfell.',
      'news.title': 'Notícias', 'patches.title': 'Atualizações',
      'downloads.title': 'Downloads',
      'downloads.text': 'A versão do navegador é sempre a mais nova. Os aplicativos rodam o mesmo jogo em janela própria e se conectam ao mesmo mundo.',
      'downloads.fine': 'As versões vêm do release marcado no GitHub. Versões alfa sem assinatura podem mostrar um aviso do Windows SmartScreen ou do macOS Gatekeeper.',
      'donate.title': 'Apoie as Highlands',
      'donate.text': 'Highland Tactics é gratuito e feito por uma equipe pequena. As doações mantêm os servidores no ar e a próxima zona a caminho. Nada no jogo está à venda.',
      'donate.button': 'Doar',
      'newsletter.title': 'Newsletter', 'newsletter.text': 'Atualizações e eventos, cerca de uma vez por mês.', 'newsletter.button': 'Inscrever-se',
      'footer.source': 'Código-fonte',
      'nav.guide': 'Guia', 'nav.updates': 'Novidades', 'nav.menu': 'Menu',
      'more.classes': 'Todas as habilidades de cada vocação →', 'more.updates': 'Todas as notícias e atualizações →', 'more.guide': 'Primeira vez? Leia o guia →',
      'fact.quests.title': 'Missões e níveis até 30', 'fact.quests': 'Treze missões em cinco capítulos, maestria de habilidades até o grau 3 e as quatro profundezas do Eco da Cripta Submersa.',
      'downloads.latest': 'Versão mais recente: {version}',
      'classespage.meta.title': 'Classes · Highland Tactics',
      'classespage.title': 'As quatro vocações',
      'classespage.lead': 'Todo herói segue uma vocação. Cada uma tem sete habilidades, seis ativas e uma passiva, aprendidas em ordem com pontos de habilidade [K]. Não existe escolha errada; um grupo é mais forte quando as mistura.',
      'classes.skills': 'Habilidades', 'classes.active': 'Ativa', 'classes.passive': 'Passiva',
      'classes.mastery.title': 'Maestria',
      'classes.mastery.text': 'As sete habilidades de uma vocação costumam estar aprendidas no nível 8. Depois disso, um ponto gasto numa habilidade aprendida eleva seu grau: grau 2 a partir do nível 12, grau 3 a partir do nível 20. Cada grau soma 15% de poder, 4 de cura e 3 de escudo a uma habilidade ativa; uma passiva soma seu bônus de novo.',
      'guidepage.meta.title': 'Guia · Highland Tactics',
      'guidepage.title': 'Como jogar',
      'guidepage.lead': 'Seus primeiros passos, os controles, como funcionam as batalhas e até onde um herói pode crescer. O jogo tem o mesmo guia no menu [H].',
      'guide.start.title': 'Primeiros passos',
      'guide.controls.title': 'Controles',
      'guide.conditions.title': 'Condições de batalha',
      'guide.conditions.text': 'Habilidades deixam marcas nas unidades que atingem. Os ícones sobre a unidade mostram quais.',
      'guide.progress.title': 'Níveis e marcos',
      'guide.progress.text': 'Os heróis crescem até o nível 30. Cada nível dá 1 ponto de habilidade, 5 pontos de atributo e 6 PV; acima do nível 10 cada nível custa mais experiência, e os inimigos também ficam mais duros. Chegar a estes níveis paga uma recompensa uma vez:',
      'guide.level': 'Nível', 'guide.reward': 'Recompensa',
      'guide.quests.title': 'Missões',
      'guide.quests.text': 'O povo de Hearthvale e a Guardiã da Cripta pedem ajuda. Fale com eles [F]: quem tem trabalho para você fala primeiro. O Códice [J] abre no seu diário de missões, com o progresso de cada objetivo e a recompensa.',
      'guide.crypt.title': 'A Cripta Submersa e suas profundezas do Eco',
      'guide.crypt.text': 'Abaixo das Ruínas Submersas, Ysolde, a Guardiã da Cripta, vigia uma escada. Cada profundeza são quatro salões lutados em sequência, terminando num chefe cuja primeira derrota paga um item próprio. As profundezas mais fundas repetem os salões mais fortes, como o Eco se lembra deles.',
      'guide.crypt.depth': 'Profundeza', 'guide.crypt.opens': 'Abre com', 'guide.crypt.rooms': 'Nível dos salões', 'guide.crypt.reward': 'Chefe, primeira vitória',
      'guide.faq.title': 'Perguntas',
      'updatespage.meta.title': 'Novidades · Highland Tactics',
      'updatespage.title': 'Notícias e atualizações',
      'updatespage.lead': 'Tudo o que mudou nas Highlands, do mais novo ao mais antigo. Cada atualização do jogo chega ao navegador e a todos os aplicativos ao mesmo tempo.',
    },
  };
  const locales = Object.keys(dictionaries);
  const listeners = [];

  function Match(languages) {
    for (const wanted of languages) {
      const lower = String(wanted || '').toLowerCase();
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

  /** The text for `key` in `locale` (the current language by default), else English, else the key. */
  function T(key, locale = current) {
    const text = (dictionaries[locale] || dictionaries.en)[key];
    return text !== undefined ? text : dictionaries.en[key] !== undefined ? dictionaries.en[key] : key;
  }

  /** A config entry's text in the current language: `entry.pt[field]` for Portuguese, else `entry[field]`. */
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
    if (!dictionaries[id]) return;
    current = id;
    try { localStorage.setItem(StorageKey, id); }
    catch (error) { /* private mode: lasts for this page */ }
    Apply();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-locale]');
    if (button) Set(button.dataset.locale);
  });

  return { T, Pick, Apply, Set, Match, OnChange: listener => listeners.push(listener), get locale() { return current; } };
})();
