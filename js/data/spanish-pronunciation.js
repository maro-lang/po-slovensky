/*
 * data/spanish-pronunciation.js — Pronunciation of the Spanish course for
 * Slovak speakers (version 0.10.2).
 *
 * What it holds:
 *   AppData.spanish.PRONUNCIATION = [ ten topics ], each with
 *     id, symbol           -> short name and the text drawn on its chip
 *     title / rule         -> { sk } name and short rule, in Slovak
 *     words                -> [ { es, sk, sounds } ] example words: the Spanish
 *                             word, its meaning, and how it sounds written with
 *                             Slovak spelling ("jamón" -> "chamón")
 *   AppData.spanish.PRONUNCIATION_EXERCISES = [ … ] the listening practice:
 *     type "listen"   : hear a Spanish word (es) and choose how it is written
 *                       (options are Spanish words; often a pair that differs
 *                       in one sound, like pero / perro)
 *     type "question" : a question in Slovak (prompt.sk) with Slovak or
 *                       Spanish options
 *     `answer` is the index of the right option (the app shuffles them).
 *
 * The sounds are those of neutral Latin American Spanish (ce, ci and z sound
 * like "s"; ll and y like Slovak "j"); where Spain or Argentina differ, the
 * rule says so.
 *
 * Depends on: nothing. Used by js/screens-spanish-pron.js.
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  const PRONUNCIATION = [
    {
      id: "vowels-stress",
      symbol: "á",
      title: { sk: "Samohlásky a prízvuk" },
      rule: {
        sk: "Španielčina má päť samohlások: a, e, i, o, u. Všetky sú krátke a jasné, dlhé samohlásky nemá. Čiarka nad samohláskou neznamená dĺžku ako v slovenčine, ale prízvuk: túto slabiku vyslovte dôraznejšie. Bez čiarky je prízvuk na predposlednej slabike, ak slovo končí na samohlásku, -n alebo -s; inak na poslednej."
      },
      words: [
        { es: "casa", sk: "dom", sounds: "KA-sa" },
        { es: "papá", sk: "otec", sounds: "pa-PA" },
        { es: "café", sk: "káva", sounds: "ka-FE" },
        { es: "hablar", sk: "hovoriť", sounds: "a-BLAR" },
        { es: "teléfono", sk: "telefón", sounds: "te-LE-fo-no" },
        { es: "está", sk: "je (niekde)", sounds: "es-TA" }
      ]
    },
    {
      id: "silent-h",
      symbol: "h",
      title: { sk: "Nemé h" },
      rule: {
        sk: "Písmeno h sa v španielčine nikdy nevyslovuje. Slovo začína rovno samohláskou."
      },
      words: [
        { es: "hola", sk: "ahoj", sounds: "ola" },
        { es: "hotel", sk: "hotel", sounds: "otel" },
        { es: "hermano", sk: "brat", sounds: "ermano" },
        { es: "ahora", sk: "teraz", sounds: "aora" },
        { es: "hay", sk: "je, sú (existuje)", sounds: "aj" }
      ]
    },
    {
      id: "j-g",
      symbol: "j",
      title: { sk: "J a G ako slovenské ch" },
      rule: {
        sk: "Písmeno j znie ako slovenské ch. Rovnako znie g pred e a i (ge, gi). Pred a, o, u je g ako slovenské g; v skupinách gue a gui sa u nevyslovuje."
      },
      words: [
        { es: "jamón", sk: "šunka", sounds: "chamón" },
        { es: "rojo", sk: "červený", sounds: "rocho" },
        { es: "gente", sk: "ľudia", sounds: "chente" },
        { es: "gimnasio", sk: "posilňovňa", sounds: "chimnasio" },
        { es: "gato", sk: "mačka", sounds: "gato" },
        { es: "guitarra", sk: "gitara", sounds: "gitarra" }
      ]
    },
    {
      id: "r-rr",
      symbol: "rr",
      title: { sk: "R a RR" },
      rule: {
        sk: "Jedno r medzi samohláskami je krátke, jeden kmit jazyka, ako slovenské r. Dvojité rr a r na začiatku slova sa vyslovujú dlho, s viacerými kmitmi. Rozdiel mení význam: pero (ale) a perro (pes)."
      },
      words: [
        { es: "pero", sk: "ale", sounds: "pero" },
        { es: "perro", sk: "pes", sounds: "perrro" },
        { es: "caro", sk: "drahý", sounds: "karo" },
        { es: "carro", sk: "auto (v Mexiku), vozík", sounds: "karrro" },
        { es: "rosa", sk: "ruža", sounds: "rrrosa" }
      ]
    },
    {
      id: "ll-y",
      symbol: "ll",
      title: { sk: "LL a Y ako slovenské j" },
      rule: {
        sk: "Dvojité ll aj y pred samohláskou znejú ako slovenské j. V Argentíne a Uruguaji ich vyslovujú ako š alebo ž, ale tento kurz učí j."
      },
      words: [
        { es: "llamar", sk: "volať", sounds: "jamar" },
        { es: "calle", sk: "ulica", sounds: "kaje" },
        { es: "pollo", sk: "kura", sounds: "pojo" },
        { es: "yo", sk: "ja", sounds: "jo" },
        { es: "playa", sk: "pláž", sounds: "plaja" }
      ]
    },
    {
      id: "enye",
      symbol: "ñ",
      title: { sk: "Ñ ako slovenské ň" },
      rule: {
        sk: "Písmeno ñ (enie) je samostatné písmeno abecedy a znie presne ako slovenské ň."
      },
      words: [
        { es: "niño", sk: "chlapec, dieťa", sounds: "niňo" },
        { es: "año", sk: "rok", sounds: "aňo" },
        { es: "mañana", sk: "zajtra, ráno", sounds: "maňana" },
        { es: "España", sk: "Španielsko", sounds: "espaňa" }
      ]
    },
    {
      id: "c-z-qu",
      symbol: "c",
      title: { sk: "C, Z a QU" },
      rule: {
        sk: "Pred e a i sa c vyslovuje ako s; aj z znie ako s. Pred a, o, u je c ako k. Skupiny que a qui znejú ke a ki (u sa nevyslovuje). V Španielsku sa ce, ci a z vyslovujú ako anglické th."
      },
      words: [
        { es: "cena", sk: "večera", sounds: "sena" },
        { es: "cielo", sk: "nebo", sounds: "sjelo" },
        { es: "zapato", sk: "topánka", sounds: "sapato" },
        { es: "casa", sk: "dom", sounds: "kasa" },
        { es: "queso", sk: "syr", sounds: "keso" },
        { es: "quiero", sk: "chcem", sounds: "kjero" }
      ]
    },
    {
      id: "b-v",
      symbol: "b·v",
      title: { sk: "B a V znejú rovnako" },
      rule: {
        sk: "V španielčine b a v znejú rovnako, ako slovenské b. Medzi samohláskami je to b mäkké, pery sa takmer nedotknú."
      },
      words: [
        { es: "vino", sk: "víno", sounds: "bino" },
        { es: "vaca", sk: "krava", sounds: "baka" },
        { es: "beber", sk: "piť", sounds: "be-BER" },
        { es: "bueno", sk: "dobrý", sounds: "bueno" },
        { es: "nuevo", sk: "nový", sounds: "nuebo" }
      ]
    },
    {
      id: "ch",
      symbol: "ch",
      title: { sk: "CH ako slovenské č" },
      rule: {
        sk: "Pozor: španielske ch nie je slovenské ch. Znie ako slovenské č."
      },
      words: [
        { es: "chico", sk: "chlapec", sounds: "čiko" },
        { es: "leche", sk: "mlieko", sounds: "leče" },
        { es: "mucho", sk: "veľa", sounds: "mučo" },
        { es: "chocolate", sk: "čokoláda", sounds: "čokolate" }
      ]
    },
    {
      id: "intonation",
      symbol: "¿?",
      title: { sk: "Intonácia otázky" },
      rule: {
        sk: "Otázku na áno alebo nie poznáte len podľa melódie: na konci hlas stúpa. Otázka so slovom ako dónde, qué, cómo na konci klesá. Píše sa so znamienkom ¿ na začiatku."
      },
      words: [
        { es: "Hablas español.", sk: "Hovoríš po španielsky. (hlas klesá)", sounds: "" },
        { es: "¿Hablas español?", sk: "Hovoríš po španielsky? (hlas stúpa)", sounds: "" },
        { es: "¿Dónde vives?", sk: "Kde bývaš? (hlas klesá)", sounds: "" },
        { es: "¿Tienes tiempo?", sk: "Máš čas? (hlas stúpa)", sounds: "" }
      ]
    }
  ];

  const PRONUNCIATION_EXERCISES = [
    { type: "listen", es: "perro", options: ["perro", "pero"], answer: 0 },
    { type: "listen", es: "caro", options: ["caro", "carro"], answer: 0 },
    { type: "listen", es: "está", options: ["está", "esta"], answer: 0 },
    { type: "listen", es: "pollo", options: ["pollo", "polo"], answer: 0 },
    { type: "listen", es: "gente", options: ["gente", "guante"], answer: 0 },
    { type: "listen", es: "queso", options: ["queso", "peso"], answer: 0 },
    { type: "listen", es: "cena", options: ["cena", "pena"], answer: 0 },
    { type: "listen", es: "chico", options: ["chico", "cinco"], answer: 0 },
    { type: "listen", es: "mañana", options: ["mañana", "manzana"], answer: 0 },
    { type: "listen", es: "cerro", options: ["cerro", "cero"], answer: 0 },
    { type: "question", prompt: { sk: "Ako sa vyslovuje „gente“?" }, options: ["chente", "gente (ako v slovenčine)", "džente"], answer: 0 },
    { type: "question", prompt: { sk: "Ako sa vyslovuje „hotel“?" }, options: ["otel", "chotel", "hotel (s h)"], answer: 0 },
    { type: "question", prompt: { sk: "Ako znie „ll“ v slove „calle“?" }, options: ["ako slovenské j", "ako slovenské ľ", "ako dve l"], answer: 0 },
    { type: "question", prompt: { sk: "Ako znie „z“ v slove „zapato“ v Latinskej Amerike?" }, options: ["ako s", "ako slovenské z", "ako c"], answer: 0 },
    { type: "question", prompt: { sk: "Ako znie španielske „ch“ v slove „leche“?" }, options: ["ako slovenské č", "ako slovenské ch", "ako k"], answer: 0 },
    { type: "question", prompt: { sk: "Na ktorej slabike je prízvuk v slove „teléfono“?" }, options: ["le", "te", "fo"], answer: 0 }
  ];

  window.AppData.spanish = window.AppData.spanish || {};
  window.AppData.spanish.PRONUNCIATION = PRONUNCIATION;
  window.AppData.spanish.PRONUNCIATION_EXERCISES = PRONUNCIATION_EXERCISES;
})();
