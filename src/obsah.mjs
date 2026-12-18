// Samovy pohádky a písničky — jen vlastní krátké texty alfy 0.1.0 (CZ+SK).
// Žádné převzaté pohádky ani písně. Obsah není odborně ověřený.
export const META = {
  projekt: 'samovy-pohadky-a-pisnicky',
  verze: '0.1.0',
  nazev: { cs: 'Samovy pohádky a písničky', sk: 'Samove rozprávky a pesničky' },
  vek: { od: 2, do: 10 },
  jazyky: ['cs', 'sk'],
  odborneOvereno: false,
  vlastniTexty: true,
  upozorneni: {
    cs: 'Všechny texty jsou vlastní a zatím nejsou odborně ověřené.',
    sk: 'Všetky texty sú vlastné a zatiaľ nie sú odborne overené.',
  },
  casovyLimit: null,
  maxMoznosti: 3,
  vecerniRezim: { pripraven: true, casovacUsinaniMinut: [5, 10, 15] },
};

const m = (id, cs, sk) => ({ id, text: { cs, sk } });

export const SVETY = [
  {
    id: 'pohadky',
    nazev: { cs: 'Pohádky', sk: 'Rozprávky' },
    popis: {
      cs: 'Krátké vlastní příběhy na poslech a čtení.',
      sk: 'Krátke vlastné príbehy na počúvanie a čítanie.',
    },
    polozky: [
      {
        id: 'pohadka-lucernicka',
        titul: { cs: 'Sam a lucernička', sk: 'Sam a lampášik' },
        text: {
          cs: 'Sam našel na cestě malou lucerničku. Nebyla rozbitá, jen zhasnutá. Sam ji opatrně rozsvítil a světlo ukázalo cestu malému ježkovi domů pod keř. „Děkuji,“ řekl ježek a Sam se usmál.',
          sk: 'Sam našiel na ceste malý lampášik. Nebol pokazený, len zhasnutý. Sam ho opatrne rozsvietil a svetlo ukázalo cestu malému ježkovi domov pod krík. „Ďakujem,“ povedal ježko a Sam sa usmial.',
        },
        otazka: { cs: 'Komu lucernička ukázala cestu domů?', sk: 'Komu lampášik ukázal cestu domov?' },
        moznosti: [m('jezek', 'Ježkovi', 'Ježkovi'), m('ptak', 'Ptákovi', 'Vtákovi'), m('ryba', 'Rybě', 'Rybe')],
        spravnaId: 'jezek',
        vysvetleni: { cs: 'Světlo pomohlo ježkovi najít cestu pod keř.', sk: 'Svetlo pomohlo ježkovi nájsť cestu pod krík.' },
      },
      {
        id: 'pohadka-destova-kapka',
        titul: { cs: 'Dešťová kapka', sk: 'Dažďová kvapka' },
        text: {
          cs: 'Malá kapka spadla z mraku na list. Skutálela se dolů a napojila žíznivou květinu. Květina se narovnala a řekla: „Každá kapka pomáhá.“ Kapka byla šťastná.',
          sk: 'Malá kvapka spadla z mraku na list. Skotúľala sa dolu a napojila smädný kvet. Kvet sa narovnal a povedal: „Každá kvapka pomáha.“ Kvapka bola šťastná.',
        },
        otazka: { cs: 'Koho kapka napojila?', sk: 'Koho kvapka napojila?' },
        moznosti: [m('kamen', 'Kámen', 'Kameň'), m('kvetina', 'Květinu', 'Kvet'), m('strom', 'Strom', 'Strom')],
        spravnaId: 'kvetina',
        vysvetleni: { cs: 'Kapka napojila žíznivou květinu.', sk: 'Kvapka napojila smädný kvet.' },
      },
      {
        id: 'pohadka-ztrateny-klic',
        titul: { cs: 'Ztracený klíč', sk: 'Stratený kľúč' },
        text: {
          cs: 'Sam ztratil klíč od zahradní branky. Hledal pomalu a klidně: u lavičky, u záhonu, u stromu. Klíč ležel v trávě u stromu. Sam si řekl: „Když hledám klidně, najdu to.“',
          sk: 'Sam stratil kľúč od záhradnej bránky. Hľadal pomaly a pokojne: pri lavičke, pri záhone, pri strome. Kľúč ležal v tráve pri strome. Sam si povedal: „Keď hľadám pokojne, nájdem to.“',
        },
        otazka: { cs: 'Kde klíč ležel?', sk: 'Kde kľúč ležal?' },
        moznosti: [m('lavicka', 'U lavičky', 'Pri lavičke'), m('zahon', 'U záhonu', 'Pri záhone'), m('strom', 'U stromu', 'Pri strome')],
        spravnaId: 'strom',
        vysvetleni: { cs: 'Klíč ležel v trávě u stromu.', sk: 'Kľúč ležal v tráve pri strome.' },
      },
      {
        id: 'pohadka-mesic',
        titul: { cs: 'Měsíc a hvězda', sk: 'Mesiac a hviezda' },
        text: {
          cs: 'Malá hvězda se bála tmy. Měsíc jí řekl: „Tma je jen čas na odpočinek. Zůstanu svítit s tebou.“ Hvězda se uklidnila a tiše svítila až do rána.',
          sk: 'Malá hviezda sa bála tmy. Mesiac jej povedal: „Tma je len čas na oddych. Zostanem svietiť s tebou.“ Hviezda sa upokojila a ticho svietila až do rána.',
        },
        otazka: { cs: 'Co řekl měsíc hvězdě?', sk: 'Čo povedal mesiac hviezde?' },
        moznosti: [m('odpocinek', 'Tma je čas na odpočinek', 'Tma je čas na oddych'), m('utikej', 'Rychle uteč', 'Rýchlo uteč'), m('nesvit', 'Nesviť', 'Nesvieť')],
        spravnaId: 'odpocinek',
        vysvetleni: { cs: 'Měsíc hvězdu uklidnil a svítil s ní.', sk: 'Mesiac hviezdu upokojil a svietil s ňou.' },
      },
    ],
  },
  {
    id: 'pisnicky',
    nazev: { cs: 'Písničky', sk: 'Pesničky' },
    popis: {
      cs: 'Krátké vlastní říkanky a písničky.',
      sk: 'Krátke vlastné riekanky a pesničky.',
    },
    polozky: [
      {
        id: 'pisen-rano',
        titul: { cs: 'Dobré ráno, sluníčko', sk: 'Dobré ráno, slniečko' },
        text: {
          cs: 'Dobré ráno, sluníčko, svítíš nám na líčko. Vstaneme a protáhneme se, den začíná vesele.',
          sk: 'Dobré ráno, slniečko, svietiš nám na líčko. Vstaneme a ponaťahujeme sa, deň sa začína veselo.',
        },
        otazka: { cs: 'O čem písnička je?', sk: 'O čom je pesnička?' },
        moznosti: [m('rano', 'O ránu a sluníčku', 'O ráne a slniečku'), m('noc', 'O noci', 'O noci'), m('dest', 'O dešti', 'O daždi')],
        spravnaId: 'rano',
        vysvetleni: { cs: 'Písnička vítá ráno a sluníčko.', sk: 'Pesnička víta ráno a slniečko.' },
      },
      {
        id: 'pisen-dest',
        titul: { cs: 'Kap, kap, kap', sk: 'Kvap, kvap, kvap' },
        text: {
          cs: 'Kap, kap, kap, déšť si zpívá, kapka za kapkou přibývá. Louže roste, strom se směje, voda všechno zalije.',
          sk: 'Kvap, kvap, kvap, dážď si spieva, kvapka za kvapkou pribúda. Kaluž rastie, strom sa smeje, voda všetko zaleje.',
        },
        otazka: { cs: 'Jaký zvuk dělá déšť v písničce?', sk: 'Aký zvuk robí dážď v pesničke?' },
        moznosti: [m('bum', 'Bum, bum', 'Bum, bum'), m('kap', 'Kap, kap', 'Kvap, kvap'), m('cink', 'Cink, cink', 'Cink, cink')],
        spravnaId: 'kap',
        vysvetleni: { cs: 'Déšť v písničce dělá kap, kap.', sk: 'Dážď v pesničke robí kvap, kvap.' },
      },
      {
        id: 'pisen-vlak',
        titul: { cs: 'Malý vlak', sk: 'Malý vlak' },
        text: {
          cs: 'Malý vlak jede krajinou, veze radost s sebou svou. Houká tiše, jede dál, každý se na něj usmíval.',
          sk: 'Malý vlak ide krajinou, vezie radosť so sebou. Húka ticho, ide ďalej, každý sa naň usmieval.',
        },
        otazka: { cs: 'Co malý vlak veze?', sk: 'Čo malý vlak vezie?' },
        moznosti: [m('radost', 'Radost', 'Radosť'), m('snih', 'Sníh', 'Sneh'), m('kameny', 'Kameny', 'Kamene')],
        spravnaId: 'radost',
        vysvetleni: { cs: 'Vlak veze radost.', sk: 'Vlak vezie radosť.' },
      },
      {
        id: 'pisen-ovecka',
        titul: { cs: 'Ovečka na louce', sk: 'Ovečka na lúke' },
        text: {
          cs: 'Ovečka se pase na louce, tráva voní na slunce. Bé, bé, bé, zpívá si, den je krásný, jak se patří.',
          sk: 'Ovečka sa pasie na lúke, tráva vonia na slnku. Bé, bé, bé, spieva si, deň je krásny, ako sa patrí.',
        },
        otazka: { cs: 'Kde se ovečka pase?', sk: 'Kde sa ovečka pasie?' },
        moznosti: [m('louka', 'Na louce', 'Na lúke'), m('voda', 'Ve vodě', 'Vo vode'), m('les', 'V lese', 'V lese')],
        spravnaId: 'louka',
        vysvetleni: { cs: 'Ovečka se pase na louce.', sk: 'Ovečka sa pasie na lúke.' },
      },
    ],
  },
  {
    id: 'vecerni-rezim',
    nazev: { cs: 'Večerní režim', sk: 'Večerný režim' },
    popis: {
      cs: 'Klidný večerní rituál a časovač usínání, i bez obrazovky.',
      sk: 'Pokojný večerný rituál a časovač zaspávania, aj bez obrazovky.',
    },
    polozky: [
      {
        id: 'vecer-pyzamo',
        titul: { cs: 'Pyžamo a zuby', sk: 'Pyžamo a zuby' },
        text: {
          cs: 'Nejdřív pyžamo, potom vyčistit zuby a napít se vody. Klidně a pomalu, krok za krokem.',
          sk: 'Najprv pyžamo, potom vyčistiť zuby a napiť sa vody. Pokojne a pomaly, krok za krokom.',
        },
        otazka: { cs: 'Co uděláš po pyžamu?', sk: 'Čo urobíš po pyžame?' },
        moznosti: [m('zuby', 'Vyčistím si zuby', 'Vyčistím si zuby'), m('behat', 'Budu běhat', 'Budem behať'), m('hrat-hlasite', 'Budu hlasitě hrát', 'Budem hlasno hrať')],
        spravnaId: 'zuby',
        vysvetleni: { cs: 'Po pyžamu si vyčistíme zuby.', sk: 'Po pyžame si vyčistíme zuby.' },
      },
      {
        id: 'vecer-pohadka',
        titul: { cs: 'Jedna pohádka', sk: 'Jedna rozprávka' },
        text: {
          cs: 'Vyber si jednu krátkou pohádku. Poslouchej ji v posteli a potom obrazovku vypneme.',
          sk: 'Vyber si jednu krátku rozprávku. Počúvaj ju v posteli a potom obrazovku vypneme.',
        },
        otazka: { cs: 'Kolik pohádek si vybereš?', sk: 'Koľko rozprávok si vyberieš?' },
        moznosti: [m('jedna', 'Jednu', 'Jednu'), m('deset', 'Deset', 'Desať'), m('zadnou-nikdy', 'Žádnou nikdy', 'Žiadnu nikdy')],
        spravnaId: 'jedna',
        vysvetleni: { cs: 'Jedna pohádka a pak spánek.', sk: 'Jedna rozprávka a potom spánok.' },
      },
      {
        id: 'vecer-svetlo',
        titul: { cs: 'Tlumené světlo', sk: 'Tlmené svetlo' },
        text: {
          cs: 'Světlo ztlumíme, aby oči odpočívaly. Večerní režim je tichý a pomalý.',
          sk: 'Svetlo stlmíme, aby oči odpočívali. Večerný režim je tichý a pomalý.',
        },
        otazka: { cs: 'Jaké má být večerní světlo?', sk: 'Aké má byť večerné svetlo?' },
        moznosti: [m('jasne', 'Co nejjasnější', 'Čo najjasnejšie'), m('tlumene', 'Tlumené', 'Tlmené'), m('blikajici', 'Blikající', 'Blikajúce')],
        spravnaId: 'tlumene',
        vysvetleni: { cs: 'Tlumené světlo pomáhá usínání.', sk: 'Tlmené svetlo pomáha zaspávaniu.' },
      },
      {
        id: 'vecer-casovac',
        titul: { cs: 'Časovač usínání', sk: 'Časovač zaspávania' },
        text: {
          cs: 'Časovač tiše odpočítává a zvuk se sám vypne. Nemusíš nic hlídat.',
          sk: 'Časovač ticho odpočítava a zvuk sa sám vypne. Nemusíš nič strážiť.',
        },
        otazka: { cs: 'Co udělá časovač na konci?', sk: 'Čo urobí časovač na konci?' },
        moznosti: [m('vypne-zvuk', 'Sám vypne zvuk', 'Sám vypne zvuk'), m('hlasite-zvoni', 'Hlasitě zazvoní', 'Hlasno zazvoní'), m('rozsviti', 'Rozsvítí všechna světla', 'Rozsvieti všetky svetlá')],
        spravnaId: 'vypne-zvuk',
        vysvetleni: { cs: 'Zvuk se sám tiše vypne.', sk: 'Zvuk sa sám ticho vypne.' },
      },
    ],
  },
];

export function najdiSvet(id) {
  return SVETY.find((s) => s.id === id) ?? null;
}
export function vsechnyPolozky() {
  return SVETY.flatMap((s) => s.polozky.map((p) => ({ svetId: s.id, ...p })));
}
