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
      'world.title': 'The seven zones', 'world.text': 'From Hearthvale the roads climb toward the passes. Every zone has its own patrols, and the packs that survive grow stronger.',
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
      'worldspage.lead': "Seven zones, from the last market town to the Citadel walls. The roads open in order as you break the patrols that hold them.",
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
      'fact.zones.title': 'Seven zones', 'fact.zones': 'From the Sunlit Meadow to the Highland Citadel, with roaming packs that grow stronger the longer they live.',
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
    },
    'pt-BR': {
      'meta.title': 'Highland Tactics: uma saga tática por turnos nas Highlands compartilhadas',
      'meta.description': 'Highland Tactics é um MMO tático por turnos gratuito no navegador. As patrulhas da Legião de Cinzas voltaram: escolha uma vocação, parta de Hearthvale com outros heróis e lute batalhas em grade por sete zonas. Powered by GameForgeJS & LostDreams.',
      'meta.og': 'Um MMO tático por turnos gratuito nas Highlands compartilhadas. Jogue no navegador ou baixe para Windows, Linux, macOS, Android e iOS.',
      'nav.world': "Mundos",
      'world.title': 'As sete zonas', 'world.text': 'De Hearthvale as estradas sobem rumo aos passos. Cada zona tem suas patrulhas, e os bandos que sobrevivem ficam mais fortes.',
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
      'worldspage.lead': "Sete zonas, da última vila mercante às muralhas da Cidadela. As estradas se abrem em ordem conforme você quebra as patrulhas que as guardam.",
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
      'fact.zones.title': 'Sete zonas', 'fact.zones': 'Do Prado Ensolarado à Cidadela das Highlands, com bandos errantes que ficam mais fortes quanto mais vivem.',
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
