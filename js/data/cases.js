/*
 * data/cases.js — Content of the case workshop (taller de casos).
 *
 * What it holds:
 *   AppData.cases.ORDER       -> the six cases in their traditional order
 *   AppData.cases.CASES       -> name, questions, uses, examples and
 *                                prepositions of each case
 *   AppData.cases.PARADIGMS   -> the 12 classic declension models with
 *                                their full singular and plural tables
 *   AppData.cases.EXERCISES   -> "choose the right form" sentences (nouns,
 *                                singular and plural)
 *   AppData.cases.TOPICS      -> 5 topics beyond the noun (0.9.0):
 *                                adjectives, pronouns, prepositions with two
 *                                cases, numbers, the plural; each with
 *                                tables, examples, a tip and exercises
 *
 * Conventions:
 *   - Slovak text is always in a field called `sk`, so the quality-check
 *     script (tools/check_slovak.js, outside the app) can find it.
 *   - In the tables, "|" separates the stem from the ending:
 *     "chlap|ovi" is shown as "chlap" + coloured "ovi". A form ending in
 *     "|" has no ending (for example the genitive plural "žien|").
 *   - Forms are listed in case order: nom, gen, dat, acc, loc, ins.
 *   - The vocative (5th case) is left out: modern Slovak barely uses it.
 *
 * Depends on: nothing. Used by js/screens-cases.js.
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  // ===== The six cases =====

  const ORDER = ["nom", "gen", "dat", "acc", "loc", "ins"];

  const CASES = {
    nom: {
      number: 1,
      sk: "nominatív",
      name: { es: "Nominativo", en: "Nominative" },
      questions: { sk: "kto? čo?" },
      use: {
        es: "Es la forma del diccionario. Se usa para el sujeto: quién o qué hace la acción.",
        en: "The dictionary form. Used for the subject: who or what does the action."
      },
      examples: [
        { sk: "Brat je doma.", es: "Mi hermano está en casa.", en: "My brother is at home." },
        { sk: "Mesto je veľké.", es: "La ciudad es grande.", en: "The city is big." },
        { sk: "Moja sestra je učiteľka.", es: "Mi hermana es profesora.", en: "My sister is a teacher." },
        { sk: "Kto je to? To je môj nový kolega.", es: "¿Quién es? Es mi nuevo compañero de trabajo.", en: "Who is it? It's my new colleague." },
        { sk: "Moji rodičia sú doma.", es: "Mis padres están en casa.", en: "My parents are at home." },
        { sk: "Študenti sú v triede.", es: "Los estudiantes están en el aula.", en: "The students are in the classroom." },
        { sk: "Tie autá sú nové.", es: "Esos autos son nuevos.", en: "Those cars are new." },
        { sk: "Obchody sú v nedeľu zatvorené.", es: "Las tiendas están cerradas el domingo.", en: "The shops are closed on Sunday." }
      ],
      prepositions: []
    },

    gen: {
      number: 2,
      sk: "genitív",
      name: { es: "Genitivo", en: "Genitive" },
      questions: { sk: "koho? čoho?" },
      use: {
        es: "Indica de quién es algo (como «de» en castellano) y va después de preposiciones como do, z, od, bez y u.",
        en: "Shows whose something is (like English «of» or «'s») and follows prepositions such as do, z, od, bez and u."
      },
      examples: [
        { sk: "Idem do mesta.", es: "Voy a la ciudad.", en: "I'm going to the city." },
        { sk: "To je auto môjho brata.", es: "Es el auto de mi hermano.", en: "It's my brother's car." },
        { sk: "Bývam blízko centra.", es: "Vivo cerca del centro.", en: "I live near the centre." },
        { sk: "Vraciam sa z práce.", es: "Vuelvo del trabajo.", en: "I'm coming back from work." },
        { sk: "Kávu pijem bez mlieka.", es: "Tomo el café sin leche.", en: "I drink coffee without milk." },
        { sk: "Od pondelka do piatku pracujem.", es: "De lunes a viernes trabajo.", en: "I work from Monday to Friday." },
        { sk: "Kúpim kilo jabĺk.", es: "Compro un kilo de manzanas.", en: "I'll buy a kilo of apples." },
        { sk: "V meste je veľa ľudí.", es: "Hay mucha gente en la ciudad.", en: "There are a lot of people in town." }
      ],
      prepositions: [
        { sk: "do", es: "a, hacia adentro", en: "to, into" },
        { sk: "z / zo", es: "de, desde (adentro)", en: "from, out of" },
        { sk: "od", es: "de, desde (alguien)", en: "from (someone)" },
        { sk: "bez", es: "sin", en: "without" },
        { sk: "u", es: "en casa de, junto a", en: "at someone's place" },
        { sk: "vedľa", es: "al lado de", en: "next to" },
        { sk: "počas", es: "durante", en: "during" },
        { sk: "podľa", es: "según", en: "according to" }
      ]
    },

    dat: {
      number: 3,
      sk: "datív",
      name: { es: "Dativo", en: "Dative" },
      questions: { sk: "komu? čomu?" },
      use: {
        es: "Indica a quién va dirigida la acción (el complemento indirecto) y va después de k, proti y vďaka.",
        en: "Shows who receives the action (the indirect object) and follows k, proti and vďaka."
      },
      examples: [
        { sk: "Dám knihu bratovi.", es: "Le doy el libro a mi hermano.", en: "I'll give the book to my brother." },
        { sk: "Idem k doktorovi.", es: "Voy al médico.", en: "I'm going to the doctor." },
        { sk: "Pomáham kamarátke.", es: "Ayudo a una amiga.", en: "I'm helping a friend." },
        { sk: "Napíšem mame správu.", es: "Le escribo un mensaje a mamá.", en: "I'll write Mum a message." },
        { sk: "Ideme k babke na návštevu.", es: "Vamos de visita a la casa de la abuela.", en: "We're going to visit Grandma." },
        { sk: "Ako sa darí tvojim rodičom?", es: "¿Cómo les va a tus padres?", en: "How are your parents doing?" },
        { sk: "Vďaka priateľom som našiel prácu.", es: "Gracias a unos amigos encontré trabajo.", en: "Thanks to friends, I found a job." },
        { sk: "Kvôli dažďu zostaneme doma.", es: "Por la lluvia nos quedamos en casa.", en: "Because of the rain we'll stay at home." }
      ],
      prepositions: [
        { sk: "k / ku", es: "hacia, a (una persona o lugar)", en: "towards, to" },
        { sk: "proti", es: "contra", en: "against" },
        { sk: "oproti", es: "enfrente de", en: "opposite" },
        { sk: "vďaka", es: "gracias a", en: "thanks to" },
        { sk: "kvôli", es: "por, a causa de", en: "because of" }
      ]
    },

    acc: {
      number: 4,
      sk: "akuzatív",
      name: { es: "Acusativo", en: "Accusative" },
      questions: { sk: "koho? čo?" },
      use: {
        es: "Es el complemento directo: lo que se ve, se compra o se busca. También va después de pre, cez y de na cuando indica adónde.",
        en: "The direct object: what you see, buy or look for. It also follows pre, cez, and na when it means «where to»."
      },
      examples: [
        { sk: "Vidím ženu.", es: "Veo a la mujer.", en: "I see the woman." },
        { sk: "Čakám na autobus.", es: "Espero el autobús.", en: "I'm waiting for the bus." },
        { sk: "Mám brata a sestru.", es: "Tengo un hermano y una hermana.", en: "I have a brother and a sister." },
        { sk: "Hľadám nový byt.", es: "Busco un departamento nuevo.", en: "I'm looking for a new flat." },
        { sk: "Potrebujem novú bundu.", es: "Necesito una chaqueta nueva.", en: "I need a new jacket." },
        { sk: "Kúpil som lístky na koncert.", es: "Compré las entradas para el concierto.", en: "I bought tickets for the concert." },
        { sk: "Pozvem kamarátov na večeru.", es: "Invito a mis amigos a cenar.", en: "I'll invite my friends to dinner." },
        { sk: "Ideme cez most.", es: "Cruzamos el puente.", en: "We're going across the bridge." }
      ],
      prepositions: [
        { sk: "pre", es: "para", en: "for" },
        { sk: "cez", es: "a través de, por", en: "through, across" },
        { sk: "na (kam?)", es: "a, hacia (adónde)", en: "to, onto (where to)" },
        { sk: "za (kam?)", es: "detrás de (con movimiento)", en: "behind (with movement)" }
      ]
    },

    loc: {
      number: 6,
      sk: "lokál",
      name: { es: "Locativo", en: "Locative" },
      questions: { sk: "o kom? o čom?" },
      use: {
        es: "Siempre va con preposición. Indica dónde está algo (v, na) o de qué se habla (o).",
        en: "Always used with a preposition. Says where something is (v, na) or what you talk about (o)."
      },
      examples: [
        { sk: "Bývam v meste.", es: "Vivo en la ciudad.", en: "I live in the city." },
        { sk: "Hovoríme o filme.", es: "Hablamos de la película.", en: "We're talking about the film." },
        { sk: "Stretneme sa na námestí.", es: "Nos vemos en la plaza.", en: "We'll meet in the square." },
        { sk: "Bývame v novom byte.", es: "Vivimos en un departamento nuevo.", en: "We live in a new flat." },
        { sk: "Po obede idem na prechádzku.", es: "Después del almuerzo salgo a caminar.", en: "After lunch I go for a walk." },
        { sk: "Žijem na Slovensku.", es: "Vivo en Eslovaquia.", en: "I live in Slovakia." },
        { sk: "Deti sú v škole.", es: "Los niños están en la escuela.", en: "The children are at school." },
        { sk: "Rozprávali sme sa o deťoch.", es: "Hablamos de los niños.", en: "We talked about the children." }
      ],
      prepositions: [
        { sk: "v / vo", es: "en (dentro de)", en: "in" },
        { sk: "na (kde?)", es: "en, sobre (dónde)", en: "on, at (where)" },
        { sk: "o", es: "sobre, acerca de", en: "about" },
        { sk: "po", es: "después de, por", en: "after, around" },
        { sk: "pri", es: "junto a, cerca de", en: "by, near" }
      ]
    },

    ins: {
      number: 7,
      sk: "inštrumentál",
      name: { es: "Instrumental", en: "Instrumental" },
      questions: { sk: "s kým? s čím?" },
      use: {
        es: "Indica con quién o con qué se hace algo (s) y la posición con pred, za, nad, pod y medzi.",
        en: "Says who or what you do something with (s) and position with pred, za, nad, pod and medzi."
      },
      examples: [
        { sk: "Idem s kamarátom.", es: "Voy con un amigo.", en: "I'm going with a friend." },
        { sk: "Píšem perom.", es: "Escribo con bolígrafo.", en: "I write with a pen." },
        { sk: "Cestujem vlakom.", es: "Viajo en tren.", en: "I travel by train." },
        { sk: "Čakám pred kinom.", es: "Espero delante del cine.", en: "I'm waiting in front of the cinema." },
        { sk: "Byt je nad obchodom.", es: "El departamento está encima de la tienda.", en: "The flat is above the shop." },
        { sk: "Medzi oknom a dverami je stôl.", es: "Entre la ventana y la puerta hay una mesa.", en: "There's a table between the window and the door." },
        { sk: "Idem s deťmi do parku.", es: "Voy al parque con los niños.", en: "I'm going to the park with the children." },
        { sk: "Rád sa rozprávam s ľuďmi.", es: "Me gusta hablar con la gente.", en: "I like talking to people." }
      ],
      prepositions: [
        { sk: "s / so", es: "con", en: "with" },
        { sk: "pred", es: "delante de, antes de", en: "in front of, before" },
        { sk: "za (kde?)", es: "detrás de (sin movimiento)", en: "behind (no movement)" },
        { sk: "nad", es: "encima de", en: "above" },
        { sk: "pod", es: "debajo de", en: "under" },
        { sk: "medzi", es: "entre", en: "between" }
      ]
    }
  };

  // ===== The 12 declension models =====
  // gender: "m-anim" masculine people/animals, "m-inan" masculine things,
  //         "f" feminine, "n" neuter.

  const GENDERS = {
    "m-anim": { es: "Masculino animado (personas y animales)", en: "Masculine animate (people and animals)" },
    "m-inan": { es: "Masculino inanimado (cosas)", en: "Masculine inanimate (things)" },
    "f": { es: "Femenino", en: "Feminine" },
    "n": { es: "Neutro", en: "Neuter" }
  };

  const PARADIGMS = [
    {
      id: "chlap", gender: "m-anim",
      hint: { es: "Termina en consonante", en: "Ends in a consonant" },
      alsoLike: { sk: "brat, kamarát, doktor" },
      sg: ["chlap|", "chlap|a", "chlap|ovi", "chlap|a", "chlap|ovi", "chlap|om"],
      pl: ["chlap|i", "chlap|ov", "chlap|om", "chlap|ov", "chlap|och", "chlap|mi"]
    },
    {
      id: "hrdina", gender: "m-anim",
      hint: { es: "Termina en -a", en: "Ends in -a" },
      alsoLike: { sk: "kolega, turista" },
      sg: ["hrdin|a", "hrdin|u", "hrdin|ovi", "hrdin|u", "hrdin|ovi", "hrdin|om"],
      pl: ["hrdin|ovia", "hrdin|ov", "hrdin|om", "hrdin|ov", "hrdin|och", "hrdin|ami"]
    },
    {
      id: "dub", gender: "m-inan",
      hint: { es: "Termina en consonante dura", en: "Ends in a hard consonant" },
      alsoLike: { sk: "obchod, film, autobus" },
      sg: ["dub|", "dub|a", "dub|u", "dub|", "dub|e", "dub|om"],
      pl: ["dub|y", "dub|ov", "dub|om", "dub|y", "dub|och", "dub|mi"]
    },
    {
      id: "stroj", gender: "m-inan",
      hint: { es: "Termina en consonante suave", en: "Ends in a soft consonant" },
      alsoLike: { sk: "čaj, počítač, kľúč" },
      sg: ["stroj|", "stroj|a", "stroj|u", "stroj|", "stroj|i", "stroj|om"],
      pl: ["stroj|e", "stroj|ov", "stroj|om", "stroj|e", "stroj|och", "stroj|mi"]
    },
    {
      id: "žena", gender: "f",
      hint: { es: "Termina en -a después de consonante dura", en: "Ends in -a after a hard consonant" },
      alsoLike: { sk: "mama, škola, káva" },
      sg: ["žen|a", "žen|y", "žen|e", "žen|u", "žen|e", "žen|ou"],
      pl: ["žen|y", "žien|", "žen|ám", "žen|y", "žen|ách", "žen|ami"]
    },
    {
      id: "ulica", gender: "f",
      hint: { es: "Termina en -a después de consonante suave", en: "Ends in -a after a soft consonant" },
      alsoLike: { sk: "stanica, práca" },
      sg: ["ulic|a", "ulic|e", "ulic|i", "ulic|u", "ulic|i", "ulic|ou"],
      pl: ["ulic|e", "ulíc|", "ulic|iam", "ulic|e", "ulic|iach", "ulic|ami"]
    },
    {
      id: "dlaň", gender: "f",
      hint: { es: "Termina en consonante suave (genitivo en -e)", en: "Ends in a soft consonant (genitive in -e)" },
      alsoLike: { sk: "pieseň, báseň" },
      sg: ["dlaň|", "dlan|e", "dlan|i", "dlaň|", "dlan|i", "dlaň|ou"],
      pl: ["dlan|e", "dlan|í", "dlan|iam", "dlan|e", "dlan|iach", "dlaň|ami"]
    },
    {
      id: "kosť", gender: "f",
      hint: { es: "Termina en consonante (genitivo en -i)", en: "Ends in a consonant (genitive in -i)" },
      alsoLike: { sk: "radosť, noc, vec" },
      sg: ["kosť|", "kost|i", "kost|i", "kosť|", "kost|i", "kosť|ou"],
      pl: ["kost|i", "kost|í", "kost|iam", "kost|i", "kost|iach", "kosť|ami"]
    },
    {
      id: "mesto", gender: "n",
      hint: { es: "Termina en -o", en: "Ends in -o" },
      alsoLike: { sk: "auto, okno, pero" },
      sg: ["mest|o", "mest|a", "mest|u", "mest|o", "mest|e", "mest|om"],
      pl: ["mest|á", "miest|", "mest|ám", "mest|á", "mest|ách", "mest|ami"]
    },
    {
      id: "srdce", gender: "n",
      hint: { es: "Termina en -e", en: "Ends in -e" },
      alsoLike: { sk: "more, vajce" },
      sg: ["srdc|e", "srdc|a", "srdc|u", "srdc|e", "srdc|i", "srdc|om"],
      pl: ["srdc|ia", "sŕdc|", "srdc|iam", "srdc|ia", "srdc|iach", "srdc|ami"]
    },
    {
      id: "vysvedčenie", gender: "n",
      hint: { es: "Termina en -ie", en: "Ends in -ie" },
      alsoLike: { sk: "námestie, stretnutie" },
      sg: ["vysvedčen|ie", "vysvedčen|ia", "vysvedčen|iu", "vysvedčen|ie", "vysvedčen|í", "vysvedčen|ím"],
      pl: ["vysvedčen|ia", "vysvedčen|í", "vysvedčen|iam", "vysvedčen|ia", "vysvedčen|iach", "vysvedčen|iami"]
    },
    {
      id: "dievča", gender: "n",
      hint: { es: "Termina en -a o -ä (seres jóvenes)", en: "Ends in -a or -ä (young beings)" },
      alsoLike: { sk: "mača, šteňa" },
      sg: ["dievč|a", "dievč|aťa", "dievč|aťu", "dievč|a", "dievč|ati", "dievč|aťom"],
      pl: ["dievč|atá", "dievč|at", "dievč|atám", "dievč|atá", "dievč|atách", "dievč|atami"]
    }
  ];

  // ===== Practice sentences =====
  // `forms` are the six forms of the noun (case order), used to build the
  // answer options: singular forms, or plural forms when `plural` is true.
  // `noun` is the dictionary form shown in the question; `answerCase` is the
  // case of the right form. New sentences go at the END of the list: the
  // "understood" marks are saved with each sentence's number in it.

  const EXERCISES = [
    { sk: "To je môj ___.", noun: "brat", answerCase: "nom",
      forms: ["brat", "brata", "bratovi", "brata", "bratovi", "bratom"],
      es: "Es mi hermano.", en: "This is my brother." },
    { sk: "Kde je ___?", noun: "stanica", answerCase: "nom",
      forms: ["stanica", "stanice", "stanici", "stanicu", "stanici", "stanicou"],
      es: "¿Dónde está la estación?", en: "Where is the station?" },
    { sk: "___ je veľké.", noun: "mesto", answerCase: "nom",
      forms: ["mesto", "mesta", "mestu", "mesto", "meste", "mestom"],
      es: "La ciudad es grande.", en: "The city is big." },

    { sk: "Idem do ___.", noun: "obchod", answerCase: "gen",
      forms: ["obchod", "obchodu", "obchodu", "obchod", "obchode", "obchodom"],
      es: "Voy a la tienda.", en: "I'm going to the shop." },
    { sk: "Pijem kávu bez ___.", noun: "cukor", answerCase: "gen",
      forms: ["cukor", "cukru", "cukru", "cukor", "cukre", "cukrom"],
      es: "Tomo café sin azúcar.", en: "I drink coffee without sugar." },
    { sk: "To je auto môjho ___.", noun: "otec", answerCase: "gen",
      forms: ["otec", "otca", "otcovi", "otca", "otcovi", "otcom"],
      es: "Es el auto de mi padre.", en: "It's my father's car." },
    { sk: "Bývam u ___.", noun: "sestra", answerCase: "gen",
      forms: ["sestra", "sestry", "sestre", "sestru", "sestre", "sestrou"],
      es: "Me quedo en casa de mi hermana.", en: "I'm staying at my sister's." },
    { sk: "Idem do ___.", noun: "škola", answerCase: "gen",
      forms: ["škola", "školy", "škole", "školu", "škole", "školou"],
      es: "Voy a la escuela.", en: "I'm going to school." },

    { sk: "Volám ___.", noun: "mama", answerCase: "dat",
      forms: ["mama", "mamy", "mame", "mamu", "mame", "mamou"],
      es: "Llamo a mamá (por teléfono).", en: "I'm calling Mum." },
    { sk: "Idem k ___.", noun: "doktor", answerCase: "dat",
      forms: ["doktor", "doktora", "doktorovi", "doktora", "doktorovi", "doktorom"],
      es: "Voy al médico.", en: "I'm going to the doctor." },
    { sk: "Ďakujem ___.", noun: "učiteľka", answerCase: "dat",
      forms: ["učiteľka", "učiteľky", "učiteľke", "učiteľku", "učiteľke", "učiteľkou"],
      es: "Le doy las gracias a la profesora.", en: "I thank the teacher." },
    { sk: "Ideme k ___.", noun: "stanica", answerCase: "dat",
      forms: ["stanica", "stanice", "stanici", "stanicu", "stanici", "stanicou"],
      es: "Vamos hacia la estación.", en: "We're going to the station." },

    { sk: "Vidím ___.", noun: "žena", answerCase: "acc",
      forms: ["žena", "ženy", "žene", "ženu", "žene", "ženou"],
      es: "Veo a la mujer.", en: "I see the woman." },
    { sk: "Čakám na ___.", noun: "autobus", answerCase: "acc",
      forms: ["autobus", "autobusu", "autobusu", "autobus", "autobuse", "autobusom"],
      es: "Espero el autobús.", en: "I'm waiting for the bus." },
    { sk: "Toto je darček pre ___.", noun: "brat", answerCase: "acc",
      forms: ["brat", "brata", "bratovi", "brata", "bratovi", "bratom"],
      es: "Este es un regalo para mi hermano.", en: "This is a present for my brother." },
    { sk: "Idem na ___.", noun: "pošta", answerCase: "acc",
      forms: ["pošta", "pošty", "pošte", "poštu", "pošte", "poštou"],
      es: "Voy al correo.", en: "I'm going to the post office." },

    { sk: "Bývam v ___.", noun: "mesto", answerCase: "loc",
      forms: ["mesto", "mesta", "mestu", "mesto", "meste", "mestom"],
      es: "Vivo en la ciudad.", en: "I live in the city." },
    { sk: "Rozprávame sa o ___.", noun: "film", answerCase: "loc",
      forms: ["film", "filmu", "filmu", "film", "filme", "filmom"],
      es: "Hablamos de la película.", en: "We're talking about the film." },
    { sk: "Pracujem v ___.", noun: "kancelária", answerCase: "loc",
      forms: ["kancelária", "kancelárie", "kancelárii", "kanceláriu", "kancelárii", "kanceláriou"],
      es: "Trabajo en la oficina.", en: "I work in the office." },
    { sk: "Kniha je na ___.", noun: "stôl", answerCase: "loc",
      forms: ["stôl", "stola", "stolu", "stôl", "stole", "stolom"],
      es: "El libro está sobre la mesa.", en: "The book is on the table." },

    { sk: "Pijem čaj s ___.", noun: "mlieko", answerCase: "ins",
      forms: ["mlieko", "mlieka", "mlieku", "mlieko", "mlieku", "mliekom"],
      es: "Tomo té con leche.", en: "I drink tea with milk." },
    { sk: "Stretnem sa s ___.", noun: "kamarát", answerCase: "ins",
      forms: ["kamarát", "kamaráta", "kamarátovi", "kamaráta", "kamarátovi", "kamarátom"],
      es: "Me encuentro con un amigo.", en: "I'm meeting a friend." },
    { sk: "Píšem ___.", noun: "pero", answerCase: "ins",
      forms: ["pero", "pera", "peru", "pero", "pere", "perom"],
      es: "Escribo con bolígrafo.", en: "I write with a pen." },

    // --- Added in 0.9.0 (kept after the first 23, so saved marks keep their numbers) ---
    { sk: "___ sú doma.", noun: "dieťa", answerCase: "nom", plural: true,
      forms: ["deti",  "detí",  "deťom",  "deti",  "deťoch",  "deťmi"],
      es: "Los niños están en casa.", en: "The children are at home." },
    { sk: "Kde sú ___?", noun: "kľúč", answerCase: "nom", plural: true,
      forms: ["kľúče",  "kľúčov",  "kľúčom",  "kľúče",  "kľúčoch",  "kľúčmi"],
      es: "¿Dónde están las llaves?", en: "Where are the keys?" },
    { sk: "Moja ___ je lekárka.", noun: "sestra", answerCase: "nom",
      forms: ["sestra",  "sestry",  "sestre",  "sestru",  "sestre",  "sestrou"],
      es: "Mi hermana es médica.", en: "My sister is a doctor." },
    { sk: "___ sú v triede.", noun: "študent", answerCase: "nom", plural: true,
      forms: ["študenti",  "študentov",  "študentom",  "študentov",  "študentoch",  "študentmi"],
      es: "Los estudiantes están en el aula.", en: "The students are in the classroom." },
    { sk: "To je náš nový ___.", noun: "učiteľ", answerCase: "nom",
      forms: ["učiteľ",  "učiteľa",  "učiteľovi",  "učiteľa",  "učiteľovi",  "učiteľom"],
      es: "Es nuestro nuevo profesor.", en: "This is our new teacher." },
    { sk: "V nedeľu sú ___ zatvorené.", noun: "obchod", answerCase: "nom", plural: true,
      forms: ["obchody",  "obchodov",  "obchodom",  "obchody",  "obchodoch",  "obchodmi"],
      es: "El domingo las tiendas están cerradas.", en: "On Sunday the shops are closed." },
    { sk: "Kúpim kilo ___.", noun: "jablko", answerCase: "gen", plural: true,
      forms: ["jablká",  "jabĺk",  "jablkám",  "jablká",  "jablkách",  "jablkami"],
      es: "Compro un kilo de manzanas.", en: "I'll buy a kilo of apples." },
    { sk: "Bývam blízko ___.", noun: "centrum", answerCase: "gen",
      forms: ["centrum",  "centra",  "centru",  "centrum",  "centre",  "centrom"],
      es: "Vivo cerca del centro.", en: "I live near the centre." },
    { sk: "Vraciam sa z ___.", noun: "práca", answerCase: "gen",
      forms: ["práca",  "práce",  "práci",  "prácu",  "práci",  "prácou"],
      es: "Vuelvo del trabajo.", en: "I'm coming back from work." },
    { sk: "To je izba mojich ___.", noun: "dieťa", answerCase: "gen", plural: true,
      forms: ["deti",  "detí",  "deťom",  "deti",  "deťoch",  "deťmi"],
      es: "Este es el cuarto de mis hijos.", en: "This is my children's room." },
    { sk: "V meste je veľa ___.", noun: "človek", answerCase: "gen", plural: true,
      forms: ["ľudia",  "ľudí",  "ľuďom",  "ľudí",  "ľuďoch",  "ľuďmi"],
      es: "Hay mucha gente en la ciudad.", en: "There are a lot of people in town." },
    { sk: "Dostal som list od ___.", noun: "babka", answerCase: "gen",
      forms: ["babka",  "babky",  "babke",  "babku",  "babke",  "babkou"],
      es: "Recibí una carta de la abuela.", en: "I got a letter from Grandma." },
    { sk: "Pracujem od ___ do piatku.", noun: "pondelok", answerCase: "gen",
      forms: ["pondelok",  "pondelka",  "pondelku",  "pondelok",  "pondelku",  "pondelkom"],
      es: "Trabajo de lunes a viernes.", en: "I work from Monday to Friday." },
    { sk: "Večer idem do ___.", noun: "kino", answerCase: "gen",
      forms: ["kino",  "kina",  "kinu",  "kino",  "kine",  "kinom"],
      es: "Esta noche voy al cine.", en: "I'm going to the cinema tonight." },
    { sk: "Pomáham ___.", noun: "kamarátka", answerCase: "dat",
      forms: ["kamarátka",  "kamarátky",  "kamarátke",  "kamarátku",  "kamarátke",  "kamarátkou"],
      es: "Ayudo a una amiga.", en: "I'm helping a friend." },
    { sk: "Napíšem správu ___.", noun: "brat", answerCase: "dat",
      forms: ["brat",  "brata",  "bratovi",  "brata",  "bratovi",  "bratom"],
      es: "Le escribo un mensaje a mi hermano.", en: "I'll write my brother a message." },
    { sk: "Kúpim darčeky ___.", noun: "dieťa", answerCase: "dat", plural: true,
      forms: ["deti",  "detí",  "deťom",  "deti",  "deťoch",  "deťmi"],
      es: "Les compro regalos a los niños.", en: "I'll buy presents for the children." },
    { sk: "Ako sa darí vašim ___?", noun: "rodič", answerCase: "dat", plural: true,
      forms: ["rodičia",  "rodičov",  "rodičom",  "rodičov",  "rodičoch",  "rodičmi"],
      es: "¿Cómo les va a sus padres?", en: "How are your parents doing?" },
    { sk: "Zajtra idem k ___.", noun: "zubár", answerCase: "dat",
      forms: ["zubár",  "zubára",  "zubárovi",  "zubára",  "zubárovi",  "zubárom"],
      es: "Mañana voy al dentista.", en: "Tomorrow I'm going to the dentist." },
    { sk: "Vďaka ___ som našiel prácu.", noun: "priateľ", answerCase: "dat", plural: true,
      forms: ["priatelia",  "priateľov",  "priateľom",  "priateľov",  "priateľoch",  "priateľmi"],
      es: "Gracias a unos amigos encontré trabajo.", en: "Thanks to friends, I found a job." },
    { sk: "Kvôli ___ zostaneme doma.", noun: "dážď", answerCase: "dat",
      forms: ["dážď",  "dažďa",  "dažďu",  "dážď",  "daždi",  "dažďom"],
      es: "Por la lluvia nos quedamos en casa.", en: "Because of the rain we'll stay at home." },
    { sk: "Blahoželám ___ k narodeninám.", noun: "sestra", answerCase: "dat",
      forms: ["sestra",  "sestry",  "sestre",  "sestru",  "sestre",  "sestrou"],
      es: "Felicito a mi hermana por su cumpleaños.", en: "I wish my sister a happy birthday." },
    { sk: "Mám staršieho ___.", noun: "brat", answerCase: "acc",
      forms: ["brat",  "brata",  "bratovi",  "brata",  "bratovi",  "bratom"],
      es: "Tengo un hermano mayor.", en: "I have an older brother." },
    { sk: "Hľadám ___ v centre.", noun: "byt", answerCase: "acc",
      forms: ["byt",  "bytu",  "bytu",  "byt",  "byte",  "bytom"],
      es: "Busco un departamento en el centro.", en: "I'm looking for a flat in the centre." },
    { sk: "Kúpil som ___ na koncert.", noun: "lístok", answerCase: "acc", plural: true,
      forms: ["lístky",  "lístkov",  "lístkom",  "lístky",  "lístkoch",  "lístkami"],
      es: "Compré las entradas para el concierto.", en: "I bought the tickets for the concert." },
    { sk: "Pozvem ___ na večeru.", noun: "kamarát", answerCase: "acc", plural: true,
      forms: ["kamaráti",  "kamarátov",  "kamarátom",  "kamarátov",  "kamarátoch",  "kamarátmi"],
      es: "Invito a mis amigos a cenar.", en: "I'll invite my friends to dinner." },
    { sk: "Ideme cez ___.", noun: "most", answerCase: "acc",
      forms: ["most",  "mosta",  "mostu",  "most",  "moste",  "mostom"],
      es: "Cruzamos el puente.", en: "We're going across the bridge." },
    { sk: "Potrebujem novú ___.", noun: "bunda", answerCase: "acc",
      forms: ["bunda",  "bundy",  "bunde",  "bundu",  "bunde",  "bundou"],
      es: "Necesito una chaqueta nueva.", en: "I need a new jacket." },
    { sk: "Večer pozerám ___.", noun: "televízia", answerCase: "acc",
      forms: ["televízia",  "televízie",  "televízii",  "televíziu",  "televízii",  "televíziou"],
      es: "Por la noche miro televisión.", en: "In the evening I watch TV." },
    { sk: "Čakáme na ___ do Viedne.", noun: "vlak", answerCase: "acc",
      forms: ["vlak",  "vlaku",  "vlaku",  "vlak",  "vlaku",  "vlakom"],
      es: "Esperamos el tren a Viena.", en: "We're waiting for the train to Vienna." },
    { sk: "Stretneme sa na ___.", noun: "námestie", answerCase: "loc",
      forms: ["námestie",  "námestia",  "námestiu",  "námestie",  "námestí",  "námestím"],
      es: "Nos vemos en la plaza.", en: "We'll meet in the square." },
    { sk: "Deti sú v ___.", noun: "škola", answerCase: "loc",
      forms: ["škola",  "školy",  "škole",  "školu",  "škole",  "školou"],
      es: "Los niños están en la escuela.", en: "The children are at school." },
    { sk: "Po ___ idem na prechádzku.", noun: "obed", answerCase: "loc",
      forms: ["obed",  "obeda",  "obedu",  "obed",  "obede",  "obedom"],
      es: "Después del almuerzo salgo a caminar.", en: "After lunch I go for a walk." },
    { sk: "Rozprávali sme sa o ___.", noun: "dieťa", answerCase: "loc", plural: true,
      forms: ["deti",  "detí",  "deťom",  "deti",  "deťoch",  "deťmi"],
      es: "Hablamos de los niños.", en: "We talked about the children." },
    { sk: "V ___ sú zľavy.", noun: "obchod", answerCase: "loc", plural: true,
      forms: ["obchody",  "obchodov",  "obchodom",  "obchody",  "obchodoch",  "obchodmi"],
      es: "En las tiendas hay descuentos.", en: "There are sales in the shops." },
    { sk: "Žijem na ___.", noun: "Slovensko", answerCase: "loc",
      forms: ["Slovensko",  "Slovenska",  "Slovensku",  "Slovensko",  "Slovensku",  "Slovenskom"],
      es: "Vivo en Eslovaquia.", en: "I live in Slovakia." },
    { sk: "Večer sedíme v ___.", noun: "záhrada", answerCase: "loc",
      forms: ["záhrada",  "záhrady",  "záhrade",  "záhradu",  "záhrade",  "záhradou"],
      es: "Por la noche nos sentamos en el jardín.", en: "In the evening we sit in the garden." },
    { sk: "Kľúče sú v ___.", noun: "taška", answerCase: "loc",
      forms: ["taška",  "tašky",  "taške",  "tašku",  "taške",  "taškou"],
      es: "Las llaves están en el bolso.", en: "The keys are in the bag." },
    { sk: "Do práce cestujem ___.", noun: "vlak", answerCase: "ins",
      forms: ["vlak",  "vlaku",  "vlaku",  "vlak",  "vlaku",  "vlakom"],
      es: "Viajo al trabajo en tren.", en: "I go to work by train." },
    { sk: "Byt je nad ___.", noun: "obchod", answerCase: "ins",
      forms: ["obchod",  "obchodu",  "obchodu",  "obchod",  "obchode",  "obchodom"],
      es: "El departamento está encima de la tienda.", en: "The flat is above the shop." },
    { sk: "Čakám pred ___.", noun: "kino", answerCase: "ins",
      forms: ["kino",  "kina",  "kinu",  "kino",  "kine",  "kinom"],
      es: "Espero delante del cine.", en: "I'm waiting in front of the cinema." },
    { sk: "Idem s ___ do parku.", noun: "dieťa", answerCase: "ins", plural: true,
      forms: ["deti",  "detí",  "deťom",  "deti",  "deťoch",  "deťmi"],
      es: "Voy al parque con los niños.", en: "I'm going to the park with the children." },
    { sk: "Rád sa rozprávam s ___.", noun: "človek", answerCase: "ins", plural: true,
      forms: ["ľudia",  "ľudí",  "ľuďom",  "ľudí",  "ľuďoch",  "ľuďmi"],
      es: "Me gusta hablar con la gente.", en: "I like talking to people." },
    { sk: "Pes leží pod ___.", noun: "stôl", answerCase: "ins",
      forms: ["stôl",  "stola",  "stolu",  "stôl",  "stole",  "stolom"],
      es: "El perro está acostado debajo de la mesa.", en: "The dog is lying under the table." },
    { sk: "Pijem čaj s ___.", noun: "cukor", answerCase: "ins",
      forms: ["cukor",  "cukru",  "cukru",  "cukor",  "cukre",  "cukrom"],
      es: "Tomo el té con azúcar.", en: "I drink tea with sugar." },
    { sk: "Bývame za ___.", noun: "mesto", answerCase: "ins",
      forms: ["mesto",  "mesta",  "mestu",  "mesto",  "meste",  "mestom"],
      es: "Vivimos fuera de la ciudad.", en: "We live outside the town." }
  ];

  // ===== Topics beyond the noun (added in 0.9.0) =====
  // Each topic: title, intro, one or more tables, examples with audio, a tip
  // and its own exercises.
  //   tables[].head  -> column titles ({es, en} or Slovak text); the first
  //                     column is the row label
  //   tables[].rows  -> { case: "gen", cells: [...] } (row label = case badge)
  //                     or { label: "na", cells: [...] } (row label = text)
  //   exercises[]    -> sentence with "___", options with the RIGHT ONE FIRST
  //                     (the quiz shuffles them), optional hint, translation.
  // Exercise marks are saved as "casetopic:<id>#<n>" (exercise-marks.js), so
  // new exercises go at the end of each list.

  const COL = {
    masc: { es: "Masc.", en: "Masc." },
    fem: { es: "Fem.", en: "Fem." },
    neut: { es: "Neutro", en: "Neuter" },
    plural: { es: "Plural", en: "Plural" }
  };

  const TOPICS = [
    {
      id: "adjectives",
      sk: "Prídavné mená v pádoch",
      title: { es: "Adjetivos con los casos", en: "Adjectives in the cases" },
      intro: {
        es: "El adjetivo toma el caso, el género y el número del sustantivo: «nový byt», pero «v novom byte». Hay dos modelos: pekný (terminación dura -ý) y cudzí (terminación suave -í). Los posesivos y demostrativos (môj, ten) cambian de forma parecida.",
        en: "The adjective takes the case, gender and number of the noun: «nový byt», but «v novom byte». There are two models: pekný (hard ending -ý) and cudzí (soft ending -í). Possessives and demonstratives (môj, ten) change in a similar way."
      },
      tables: [
        {
          title: { es: "Modelo pekný (lindo)", en: "Model pekný (nice)" },
          head: ["", COL.masc, COL.fem, COL.neut, COL.plural],
          rows: [
            { case: "nom", cells: ["pekný", "pekná", "pekné", "pekné / pekní"] },
            { case: "gen", cells: ["pekného", "peknej", "pekného", "pekných"] },
            { case: "dat", cells: ["peknému", "peknej", "peknému", "pekným"] },
            { case: "acc", cells: ["pekný / pekného", "peknú", "pekné", "pekné / pekných"] },
            { case: "loc", cells: ["peknom", "peknej", "peknom", "pekných"] },
            { case: "ins", cells: ["pekným", "peknou", "pekným", "peknými"] }
          ]
        },
        {
          title: { es: "Modelo cudzí (ajeno, extranjero)", en: "Model cudzí (foreign)" },
          head: ["", COL.masc, COL.fem, COL.neut, COL.plural],
          rows: [
            { case: "nom", cells: ["cudzí", "cudzia", "cudzie", "cudzie / cudzí"] },
            { case: "gen", cells: ["cudzieho", "cudzej", "cudzieho", "cudzích"] },
            { case: "dat", cells: ["cudziemu", "cudzej", "cudziemu", "cudzím"] },
            { case: "acc", cells: ["cudzí / cudzieho", "cudziu", "cudzie", "cudzie / cudzích"] },
            { case: "loc", cells: ["cudzom", "cudzej", "cudzom", "cudzích"] },
            { case: "ins", cells: ["cudzím", "cudzou", "cudzím", "cudzími"] }
          ]
        }
      ],
      examples: [
        { sk: "Bývam v novom byte.", es: "Vivo en un departamento nuevo.", en: "I live in a new flat." },
        { sk: "Mám mladšiu sestru.", es: "Tengo una hermana menor.", en: "I have a younger sister." },
        { sk: "Idem s dobrým kamarátom do kina.", es: "Voy al cine con un buen amigo.", en: "I'm going to the cinema with a good friend." },
        { sk: "Kúpil som si čiernu bundu.", es: "Me compré una chaqueta negra.", en: "I bought a black jacket." },
        { sk: "Mám darček od starej mamy.", es: "Tengo un regalo de la abuela.", en: "I have a present from Grandma." },
        { sk: "V malých mestách je pokoj.", es: "En las ciudades pequeñas hay tranquilidad.", en: "Small towns are quiet." }
      ],
      tip: {
        es: "Donde hay dos formas separadas por «/», la segunda es para personas y animales de género masculino: «vidím pekný dom», pero «vidím pekného psa»; «pekné domy», pero «pekní chlapci». Después de una sílaba larga la terminación se acorta (ley rítmica): krásny, krásna, krásne, no «krásný».",
        en: "Where there are two forms separated by «/», the second one is for masculine people and animals: «vidím pekný dom», but «vidím pekného psa»; «pekné domy», but «pekní chlapci». After a long syllable the ending gets short (rhythmic law): krásny, krásna, krásne, not «krásný»."
      },
      exercises: [
        { sk: "Bývam v ___ byte.", options: ["novom", "nový", "nového", "novým"], es: "Vivo en un departamento nuevo.", en: "I live in a new flat." },
        { sk: "Mám ___ sestru.", options: ["mladšiu", "mladšia", "mladšej", "mladšou"], es: "Tengo una hermana menor.", en: "I have a younger sister." },
        { sk: "Idem do kina s ___ kamarátom.", options: ["dobrým", "dobrý", "dobrého", "dobrom"], es: "Voy al cine con un buen amigo.", en: "I'm going to the cinema with a good friend." },
        { sk: "Kúpil som si ___ bundu.", options: ["čiernu", "čierna", "čiernej", "čiernou"], es: "Me compré una chaqueta negra.", en: "I bought a black jacket." },
        { sk: "To je auto môjho ___ brata.", options: ["staršieho", "starší", "staršiemu", "starším"], es: "Es el auto de mi hermano mayor.", en: "It's my older brother's car." },
        { sk: "Rád pijem ___ kávu.", options: ["silnú", "silná", "silnej", "silnou"], es: "Me gusta tomar café fuerte.", en: "I like drinking strong coffee." },
        { sk: "Daj to ___ susedovi.", options: ["novému", "nový", "nového", "novom"], es: "Dáselo al vecino nuevo.", en: "Give it to the new neighbour." },
        { sk: "Bývame na ___ ulici.", options: ["hlavnej", "hlavná", "hlavnú", "hlavnou"], es: "Vivimos en la calle principal.", en: "We live on the main street." },
        { sk: "V ___ mestách je pokoj.", options: ["malých", "malé", "malým", "malými"], es: "En las ciudades pequeñas hay tranquilidad.", en: "Small towns are quiet." },
        { sk: "Stretli sme sa s ___ ľuďmi.", options: ["milými", "milí", "milých", "milým"], es: "Nos encontramos con gente simpática.", en: "We met some nice people." },
        { sk: "Hľadám ___ prácu.", options: ["novú", "nová", "novej", "novou"], es: "Busco un trabajo nuevo.", en: "I'm looking for a new job." },
        { sk: "Čakám na ___ autobus.", options: ["nočný", "nočného", "nočnom", "nočným"], es: "Espero el autobús nocturno.", en: "I'm waiting for the night bus." },
        { sk: "Píšem list ___ kamarátke.", options: ["starej", "stará", "starú", "starou"], es: "Le escribo una carta a una vieja amiga.", en: "I'm writing a letter to an old friend." },
        { sk: "Kávu s ___ mliekom, prosím.", options: ["teplým", "teplé", "teplého", "teplom"], es: "Café con leche caliente, por favor.", en: "Coffee with warm milk, please." },
        { sk: "Poznáš tých ___ študentov?", options: ["nových", "noví", "novým", "novými"], es: "¿Conoces a esos estudiantes nuevos?", en: "Do you know those new students?" },
        { sk: "Na ___ stole je kniha.", options: ["veľkom", "veľký", "veľkého", "veľkým"], es: "Sobre la mesa grande hay un libro.", en: "There's a book on the big table." }
      ]
    },

    {
      id: "pronouns",
      sk: "Osobné a privlastňovacie zámená",
      title: { es: "Pronombres en los casos", en: "Pronouns in the cases" },
      intro: {
        es: "Los pronombres personales también cambian con el caso: «ja» → «mňa, mi, mnou». Muchos tienen una forma corta (ma, ti, ho, mu) que se usa sin énfasis, y una larga (mňa, tebe, jemu) para destacar o al principio de la frase. Después de una preposición, los de 3.ª persona empiezan con n-: pre neho, k nej, s nimi.",
        en: "Personal pronouns also change with the case: «ja» → «mňa, mi, mnou». Many have a short form (ma, ti, ho, mu) used without stress, and a long one (mňa, tebe, jemu) for emphasis or at the start of the sentence. After a preposition, 3rd-person pronouns start with n-: pre neho, k nej, s nimi."
      },
      tables: [
        {
          title: { es: "Singular", en: "Singular" },
          head: ["", "ja", "ty", "on / ono", "ona"],
          rows: [
            { case: "nom", cells: ["ja", "ty", "on / ono", "ona"] },
            { case: "gen", cells: ["mňa, ma", "teba, ťa", "jeho, ho · (bez) neho", "jej · (bez) nej"] },
            { case: "dat", cells: ["mne, mi", "tebe, ti", "jemu, mu · (k) nemu", "jej · (k) nej"] },
            { case: "acc", cells: ["mňa, ma", "teba, ťa", "jeho, ho · (pre) neho", "ju · (pre) ňu"] },
            { case: "loc", cells: ["(o) mne", "(o) tebe", "(o) ňom", "(o) nej"] },
            { case: "ins", cells: ["(s) mnou", "(s) tebou", "(s) ním", "(s) ňou"] }
          ]
        },
        {
          title: { es: "Plural", en: "Plural" },
          head: ["", "my", "vy", "oni / ony"],
          rows: [
            { case: "nom", cells: ["my", "vy", "oni / ony"] },
            { case: "gen", cells: ["nás", "vás", "ich · (bez) nich"] },
            { case: "dat", cells: ["nám", "vám", "im · (k) nim"] },
            { case: "acc", cells: ["nás", "vás", "ich · (pre) nich / ne"] },
            { case: "loc", cells: ["(o) nás", "(o) vás", "(o) nich"] },
            { case: "ins", cells: ["(s) nami", "(s) vami", "(s) nimi"] }
          ]
        },
        {
          title: { es: "Posesivo môj (mi, mío); tvoj y svoj igual", en: "Possessive môj (my, mine); tvoj and svoj the same" },
          head: ["", COL.masc, COL.fem, COL.neut, COL.plural],
          rows: [
            { case: "nom", cells: ["môj", "moja", "moje", "moje / moji"] },
            { case: "gen", cells: ["môjho", "mojej", "môjho", "mojich"] },
            { case: "dat", cells: ["môjmu", "mojej", "môjmu", "mojim"] },
            { case: "acc", cells: ["môj / môjho", "moju", "moje", "moje / mojich"] },
            { case: "loc", cells: ["mojom", "mojej", "mojom", "mojich"] },
            { case: "ins", cells: ["mojím", "mojou", "mojím", "mojimi"] }
          ]
        },
        {
          title: { es: "Posesivo náš (nuestro); váš igual", en: "Possessive náš (our); váš the same" },
          head: ["", COL.masc, COL.fem, COL.neut, COL.plural],
          rows: [
            { case: "nom", cells: ["náš", "naša", "naše", "naše / naši"] },
            { case: "gen", cells: ["nášho", "našej", "nášho", "našich"] },
            { case: "dat", cells: ["nášmu", "našej", "nášmu", "našim"] },
            { case: "acc", cells: ["náš / nášho", "našu", "naše", "naše / našich"] },
            { case: "loc", cells: ["našom", "našej", "našom", "našich"] },
            { case: "ins", cells: ["naším", "našou", "naším", "našimi"] }
          ]
        }
      ],
      examples: [
        { sk: "Zavolám ti zajtra.", es: "Te llamo mañana.", en: "I'll call you tomorrow." },
        { sk: "Daj mi to, prosím.", es: "Dámelo, por favor.", en: "Give it to me, please." },
        { sk: "Poznáš ho?", es: "¿Lo conoces?", en: "Do you know him?" },
        { sk: "Idem s ňou do kina.", es: "Voy al cine con ella.", en: "I'm going to the cinema with her." },
        { sk: "To je pre teba.", es: "Es para ti.", en: "It's for you." },
        { sk: "Rozprávali sme sa o nich.", es: "Hablamos de ellos.", en: "We talked about them." }
      ],
      tip: {
        es: "Las formas cortas (ma, ťa, mi, ti, ho, mu) nunca van al principio de la frase ni después de una preposición: «Vidíš ma?», pero «Mňa nevidíš?» y «pre mňa». Las formas de ono son las mismas que las de on. Con «/» en los posesivos: la segunda forma es para personas y animales de género masculino («moji bratia», «vidím môjho psa»).",
        en: "Short forms (ma, ťa, mi, ti, ho, mu) never go at the start of the sentence or after a preposition: «Vidíš ma?», but «Mňa nevidíš?» and «pre mňa». The forms of ono are the same as those of on. With «/» in the possessives: the second form is for masculine people and animals («moji bratia», «vidím môjho psa»)."
      },
      exercises: [
        { sk: "Zavolám ___ zajtra.", hint: { es: "a ti", en: "you" }, options: ["ti", "ty", "tebou", "tvoj"], es: "Te llamo mañana.", en: "I'll call you tomorrow." },
        { sk: "Daj ___ to, prosím.", hint: { es: "a mí", en: "me" }, options: ["mi", "ja", "mnou", "môj"], es: "Dámelo, por favor.", en: "Give it to me, please." },
        { sk: "Poznáš ___?", hint: { es: "a él", en: "him" }, options: ["ho", "on", "mu", "ním"], es: "¿Lo conoces?", en: "Do you know him?" },
        { sk: "Idem do kina s ___.", hint: { es: "ella", en: "her" }, options: ["ňou", "ona", "ju", "jej"], es: "Voy al cine con ella.", en: "I'm going to the cinema with her." },
        { sk: "To je darček pre ___.", hint: { es: "ti", en: "you" }, options: ["teba", "ti", "ty", "tebou"], es: "Es un regalo para ti.", en: "It's a present for you." },
        { sk: "Rozprávali sme sa o ___.", hint: { es: "ellos", en: "them" }, options: ["nich", "oni", "im", "nimi"], es: "Hablamos de ellos.", en: "We talked about them." },
        { sk: "Páči sa ___ tento film?", hint: { es: "a ti", en: "you" }, options: ["ti", "ty", "ťa", "tebou"], es: "¿Te gusta esta película?", en: "Do you like this film?" },
        { sk: "Čakáme na ___.", hint: { es: "ustedes (vy)", en: "you (plural)" }, options: ["vás", "vy", "vám", "vami"], es: "Los estamos esperando.", en: "We're waiting for you." },
        { sk: "Pomôžeš ___?", hint: { es: "a nosotros", en: "us" }, options: ["nám", "my", "nami", "naše"], es: "¿Nos ayudas?", en: "Will you help us?" },
        { sk: "Bez ___ nejdem.", hint: { es: "él", en: "him" }, options: ["neho", "on", "mu", "ním"], es: "Sin él no voy.", en: "I'm not going without him." },
        { sk: "Môžem ísť s ___?", hint: { es: "ustedes (vy)", en: "you (plural)" }, options: ["vami", "vy", "vás", "vám"], es: "¿Puedo ir con ustedes?", en: "Can I go with you?" },
        { sk: "Toto je ___ brat.", hint: { es: "mi", en: "my" }, options: ["môj", "moja", "moje", "môjho"], es: "Este es mi hermano.", en: "This is my brother." },
        { sk: "Bývam u ___ sestry.", hint: { es: "mi", en: "my" }, options: ["mojej", "moja", "moju", "mojou"], es: "Me quedo en casa de mi hermana.", en: "I'm staying at my sister's." },
        { sk: "Idem na nákup s ___ synom.", hint: { es: "nuestro", en: "our" }, options: ["naším", "náš", "nášho", "našom"], es: "Voy de compras con nuestro hijo.", en: "I'm going shopping with our son." },
        { sk: "Daj to ___ kamarátovi.", hint: { es: "tu", en: "your" }, options: ["tvojmu", "tvoj", "tvojho", "tvojom"], es: "Dáselo a tu amigo.", en: "Give it to your friend." },
        { sk: "Ako sa volá ___ mama?", hint: { es: "su (de ustedes: váš)", en: "your (plural: váš)" }, options: ["vaša", "váš", "vašu", "vašej"], es: "¿Cómo se llama su mamá?", en: "What's your mum's name?" }
      ]
    },

    {
      id: "twoway",
      sk: "Kam? alebo kde?",
      title: { es: "Preposiciones con dos casos", en: "Prepositions with two cases" },
      intro: {
        es: "Algunas preposiciones piden un caso u otro según la pregunta. Si hay movimiento hacia un lugar (kam? = ¿adónde?), van con acusativo; si es el lugar donde algo está (kde? = ¿dónde?), con locativo (na) o con instrumental (za, pod, nad, pred). Para lugares cerrados se dice «do» + genitivo para ir y «v» + locativo para estar.",
        en: "Some prepositions take one case or another depending on the question. With movement towards a place (kam? = where to?) they take the accusative; for the place where something is (kde? = where?), the locative (na) or the instrumental (za, pod, nad, pred). For closed places you say «do» + genitive for going and «v» + locative for being there."
      },
      tables: [
        {
          title: { es: "¿Adónde? frente a ¿dónde?", en: "Where to? versus where?" },
          head: ["", { es: "Kam? (adónde)", en: "Kam? (where to)" }, { es: "Kde? (dónde)", en: "Kde? (where)" }],
          rows: [
            { label: "na", cells: ["na poštu (akuzatív)", "na pošte (lokál)"] },
            { label: "do / v", cells: ["do školy (genitív)", "v škole (lokál)"] },
            { label: "za", cells: ["za dom (akuzatív)", "za domom (inštrumentál)"] },
            { label: "pod", cells: ["pod stôl (akuzatív)", "pod stolom (inštrumentál)"] },
            { label: "nad", cells: ["nad posteľ (akuzatív)", "nad posteľou (inštrumentál)"] },
            { label: "pred", cells: ["pred dom (akuzatív)", "pred domom (inštrumentál)"] }
          ]
        }
      ],
      examples: [
        { sk: "Idem na poštu.", es: "Voy al correo.", en: "I'm going to the post office." },
        { sk: "Som na pošte.", es: "Estoy en el correo.", en: "I'm at the post office." },
        { sk: "Pes vliezol pod stôl.", es: "El perro se metió debajo de la mesa.", en: "The dog crawled under the table." },
        { sk: "Pes leží pod stolom.", es: "El perro está acostado debajo de la mesa.", en: "The dog is lying under the table." },
        { sk: "Zaparkuj auto pred dom.", es: "Estaciona el auto delante de la casa.", en: "Park the car in front of the house." },
        { sk: "Auto stojí pred domom.", es: "El auto está delante de la casa.", en: "The car is in front of the house." }
      ],
      tip: {
        es: "«Na» se usa con lugares abiertos, eventos y algunas oficinas: na námestie, na koncert, na úrad, na poštu, na stanicu. «Do» y «v» con lugares cerrados o ciudades y países: do Bratislavy / v Bratislave, do obchodu / v obchode. Pero con Eslovaquia se dice «na Slovensko / na Slovensku».",
        en: "«Na» is used with open places, events and some offices: na námestie, na koncert, na úrad, na poštu, na stanicu. «Do» and «v» with closed places or cities and countries: do Bratislavy / v Bratislave, do obchodu / v obchode. But with Slovakia you say «na Slovensko / na Slovensku»."
      },
      exercises: [
        { sk: "Idem na ___.", hint: { es: "pošta, ¿adónde?", en: "pošta, where to?" }, options: ["poštu", "pošte", "pošty", "poštou"], es: "Voy al correo.", en: "I'm going to the post office." },
        { sk: "Som na ___.", hint: { es: "pošta, ¿dónde?", en: "pošta, where?" }, options: ["pošte", "poštu", "pošty", "poštou"], es: "Estoy en el correo.", en: "I'm at the post office." },
        { sk: "Pes leží pod ___.", hint: { es: "stôl", en: "stôl" }, options: ["stolom", "stôl", "stola", "stole"], es: "El perro está acostado debajo de la mesa.", en: "The dog is lying under the table." },
        { sk: "Pes vliezol pod ___.", hint: { es: "stôl", en: "stôl" }, options: ["stôl", "stolom", "stola", "stole"], es: "El perro se metió debajo de la mesa.", en: "The dog crawled under the table." },
        { sk: "Auto stojí pred ___.", hint: { es: "dom", en: "dom" }, options: ["domom", "dom", "domu", "dome"], es: "El auto está delante de la casa.", en: "The car is in front of the house." },
        { sk: "Zaparkuj auto pred ___.", hint: { es: "dom", en: "dom" }, options: ["dom", "domom", "domu", "dome"], es: "Estaciona el auto delante de la casa.", en: "Park the car in front of the house." },
        { sk: "Večer ideme na ___.", hint: { es: "koncert", en: "koncert" }, options: ["koncert", "koncerte", "koncertu", "koncertom"], es: "Esta noche vamos a un concierto.", en: "Tonight we're going to a concert." },
        { sk: "Včera sme boli na ___.", hint: { es: "koncert", en: "koncert" }, options: ["koncerte", "koncert", "koncertu", "koncertom"], es: "Ayer estuvimos en un concierto.", en: "Yesterday we were at a concert." },
        { sk: "Obraz visí nad ___.", hint: { es: "posteľ", en: "posteľ" }, options: ["posteľou", "posteľ", "postele", "posteli"], es: "El cuadro cuelga encima de la cama.", en: "The picture hangs above the bed." },
        { sk: "Idem do ___.", hint: { es: "banka", en: "banka" }, options: ["banky", "banke", "banku", "bankou"], es: "Voy al banco.", en: "I'm going to the bank." },
        { sk: "Pracujem v ___.", hint: { es: "banka", en: "banka" }, options: ["banke", "banku", "banky", "bankou"], es: "Trabajo en un banco.", en: "I work in a bank." },
        { sk: "Kľúče spadli za ___.", hint: { es: "skriňa", en: "skriňa" }, options: ["skriňu", "skriňou", "skrine", "skrini"], es: "Las llaves se cayeron detrás del armario.", en: "The keys fell behind the wardrobe." },
        { sk: "Kľúče sú za ___.", hint: { es: "skriňa", en: "skriňa" }, options: ["skriňou", "skriňu", "skrine", "skrini"], es: "Las llaves están detrás del armario.", en: "The keys are behind the wardrobe." }
      ]
    },

    {
      id: "numbers",
      sk: "Čísla a množstvo",
      title: { es: "Números y cantidades", en: "Numbers and quantities" },
      intro: {
        es: "El caso del sustantivo depende del número: con 1 va en nominativo singular (jeden lístok), con 2, 3 y 4 en nominativo plural (dva lístky) y desde 5 en genitivo plural (päť lístkov). Las palabras de cantidad (veľa, málo, koľko, niekoľko) y las medidas (kilo, liter, fľaša) también piden genitivo.",
        en: "The case of the noun depends on the number: with 1 it's nominative singular (jeden lístok), with 2, 3 and 4 nominative plural (dva lístky) and from 5 genitive plural (päť lístkov). Quantity words (veľa, málo, koľko, niekoľko) and measures (kilo, liter, fľaša) also take the genitive."
      },
      tables: [
        {
          title: { es: "Qué caso va después del número", en: "Which case follows the number" },
          head: ["", { es: "Ejemplos", en: "Examples" }, { es: "Caso", en: "Case" }],
          rows: [
            { label: "1", cells: ["jeden lístok · jedna káva · jedno pivo", "nominatív singulár"] },
            { label: "2–4", cells: ["dva lístky · dve kávy · dve pivá", "nominatív plurál"] },
            { label: "5+", cells: ["päť lístkov · päť káv · päť pív", "genitív plurál"] },
            { label: { es: "hombres", en: "men" }, cells: ["dvaja bratia · piati bratia / päť bratov", "nominatív / genitív"] },
            { label: "veľa…", cells: ["veľa ľudí · málo času · koľko eur?", "genitív"] },
            { label: "kilo…", cells: ["kilo jabĺk · liter mlieka · fľaša vody", "genitív"] }
          ]
        }
      ],
      examples: [
        { sk: "Dve kávy, prosím.", es: "Dos cafés, por favor.", en: "Two coffees, please." },
        { sk: "Mám tri sestry.", es: "Tengo tres hermanas.", en: "I have three sisters." },
        { sk: "Čakám už desať minút.", es: "Ya hace diez minutos que espero.", en: "I've been waiting for ten minutes." },
        { sk: "V triede je dvanásť študentov.", es: "En el aula hay doce estudiantes.", en: "There are twelve students in the classroom." },
        { sk: "Koľko stojí kilo jahôd?", es: "¿Cuánto cuesta un kilo de fresas?", en: "How much is a kilo of strawberries?" },
        { sk: "Kúpil som fľašu vína.", es: "Compré una botella de vino.", en: "I bought a bottle of wine." }
      ],
      tip: {
        es: "«Dva» es para el masculino (dva stoly) y «dve» para el femenino y el neutro (dve ženy, dve autá). Con hombres se dice «dvaja, traja, štyria» (dvaja bratia). En el genitivo plural muchas palabras femeninas y neutras no tienen terminación y cambian una vocal: káva → káv, sestra → sestier, izba → izieb, jablko → jabĺk.",
        en: "«Dva» is for the masculine (dva stoly) and «dve» for the feminine and neuter (dve ženy, dve autá). With men you say «dvaja, traja, štyria» (dvaja bratia). In the genitive plural many feminine and neuter words have no ending and change a vowel: káva → káv, sestra → sestier, izba → izieb, jablko → jabĺk."
      },
      exercises: [
        { sk: "Dve ___, prosím.", hint: { es: "káva", en: "káva" }, options: ["kávy", "káv", "kávu", "káva"], es: "Dos cafés, por favor.", en: "Two coffees, please." },
        { sk: "Päť ___, prosím.", hint: { es: "pivo", en: "pivo" }, options: ["pív", "pivá", "piva", "pivo"], es: "Cinco cervezas, por favor.", en: "Five beers, please." },
        { sk: "Mám tri ___.", hint: { es: "sestra", en: "sestra" }, options: ["sestry", "sestier", "sestru", "sestra"], es: "Tengo tres hermanas.", en: "I have three sisters." },
        { sk: "Čakám už desať ___.", hint: { es: "minúta", en: "minúta" }, options: ["minút", "minúty", "minútu", "minúta"], es: "Ya hace diez minutos que espero.", en: "I've been waiting for ten minutes." },
        { sk: "V triede je dvanásť ___.", hint: { es: "študent", en: "študent" }, options: ["študentov", "študenti", "študenta", "študentom"], es: "En el aula hay doce estudiantes.", en: "There are twelve students in the classroom." },
        { sk: "Kilo ___, prosím.", hint: { es: "jablko", en: "jablko" }, options: ["jabĺk", "jablká", "jablko", "jablkom"], es: "Un kilo de manzanas, por favor.", en: "A kilo of apples, please." },
        { sk: "Fľaša ___ stojí euro.", hint: { es: "voda", en: "voda" }, options: ["vody", "voda", "vodu", "vode"], es: "Una botella de agua cuesta un euro.", en: "A bottle of water costs one euro." },
        { sk: "Máme dve ___.", hint: { es: "mačka", en: "mačka" }, options: ["mačky", "mačiek", "mačku", "mačka"], es: "Tenemos dos gatas.", en: "We have two cats." },
        { sk: "Na námestí je veľa ___.", hint: { es: "človek (plural: ľudia)", en: "človek (plural: ľudia)" }, options: ["ľudí", "ľudia", "človek", "ľuďmi"], es: "En la plaza hay mucha gente.", en: "There are a lot of people in the square." },
        { sk: "Byt má štyri ___.", hint: { es: "izba", en: "izba" }, options: ["izby", "izieb", "izbu", "izba"], es: "El departamento tiene cuatro habitaciones.", en: "The flat has four rooms." },
        { sk: "Pracujem osem ___ denne.", hint: { es: "hodina", en: "hodina" }, options: ["hodín", "hodiny", "hodinu", "hodina"], es: "Trabajo ocho horas por día.", en: "I work eight hours a day." },
        { sk: "Mám dvadsať ___.", hint: { es: "rok", en: "rok" }, options: ["rokov", "roky", "roka", "rok"], es: "Tengo veinte años.", en: "I'm twenty years old." },
        { sk: "Dva ___ do Košíc, prosím.", hint: { es: "lístok", en: "lístok" }, options: ["lístky", "lístkov", "lístok", "lístka"], es: "Dos boletos a Košice, por favor.", en: "Two tickets to Košice, please." }
      ]
    },

    {
      id: "plural",
      sk: "Množné číslo v pádoch",
      title: { es: "El plural en los casos", en: "The plural in the cases" },
      intro: {
        es: "En plural las terminaciones son más regulares que en singular: los masculinos usan -ov, -om, -och, -mi, y los femeninos y neutros -ám, -ách, -ami (después de consonante suave: -iam, -iach). La tabla muestra cuatro palabras típicas; las 12 tablas completas están en «Modelos de declinación».",
        en: "In the plural the endings are more regular than in the singular: masculines use -ov, -om, -och, -mi, and feminines and neuters -ám, -ách, -ami (after a soft consonant: -iam, -iach). The table shows four typical words; the 12 full tables are in «Declension models»."
      },
      tables: [
        {
          title: { es: "Cuatro palabras típicas en plural", en: "Four typical words in the plural" },
          head: ["", { es: "Masc. (personas)", en: "Masc. (people)" }, { es: "Masc. (cosas)", en: "Masc. (things)" }, COL.fem, COL.neut],
          rows: [
            { case: "nom", cells: ["chlapi", "stoly", "ženy", "mestá"] },
            { case: "gen", cells: ["chlapov", "stolov", "žien", "miest"] },
            { case: "dat", cells: ["chlapom", "stolom", "ženám", "mestám"] },
            { case: "acc", cells: ["chlapov", "stoly", "ženy", "mestá"] },
            { case: "loc", cells: ["chlapoch", "stoloch", "ženách", "mestách"] },
            { case: "ins", cells: ["chlapmi", "stolmi", "ženami", "mestami"] }
          ]
        }
      ],
      examples: [
        { sk: "Vidím tvojich kamarátov.", es: "Veo a tus amigos.", en: "I can see your friends." },
        { sk: "Idem s kamarátmi na pivo.", es: "Voy a tomar una cerveza con amigos.", en: "I'm going for a beer with friends." },
        { sk: "Na stoloch sú kvety.", es: "Sobre las mesas hay flores.", en: "There are flowers on the tables." },
        { sk: "Študenti píšu test.", es: "Los estudiantes escriben un examen.", en: "The students are writing a test." },
        { sk: "Daj to deťom.", es: "Dáselo a los niños.", en: "Give it to the children." },
        { sk: "Rád chodím do hôr.", es: "Me gusta ir a la montaña.", en: "I like going to the mountains." }
      ],
      tip: {
        es: "En plural, el acusativo de los masculinos de personas es igual al genitivo (vidím chlapov); el de los demás es igual al nominativo (vidím stoly, ženy, mestá). Algunos plurales son irregulares: človek → ľudia, dieťa → deti, oko → oči, ucho → uši.",
        en: "In the plural, the accusative of masculine people is the same as the genitive (vidím chlapov); for everything else it's the same as the nominative (vidím stoly, ženy, mestá). Some plurals are irregular: človek → ľudia, dieťa → deti, oko → oči, ucho → uši."
      },
      exercises: [
        { sk: "Vidím tvojich ___.", hint: { es: "kamarát, plural", en: "kamarát, plural" }, options: ["kamarátov", "kamaráti", "kamarátom", "kamarátmi"], es: "Veo a tus amigos.", en: "I can see your friends." },
        { sk: "Idem s ___ na pivo.", hint: { es: "kamarát, plural", en: "kamarát, plural" }, options: ["kamarátmi", "kamarátov", "kamarátom", "kamaráti"], es: "Voy a tomar una cerveza con amigos.", en: "I'm going for a beer with friends." },
        { sk: "Na ___ sú kvety.", hint: { es: "stôl, plural", en: "stôl, plural" }, options: ["stoloch", "stoly", "stolov", "stolmi"], es: "Sobre las mesas hay flores.", en: "There are flowers on the tables." },
        { sk: "Kúpila som si nové ___.", hint: { es: "topánka, plural", en: "topánka, plural" }, options: ["topánky", "topánok", "topánkach", "topánkami"], es: "Me compré zapatos nuevos.", en: "I bought new shoes." },
        { sk: "Rozprávame sa o ___.", hint: { es: "film, plural", en: "film, plural" }, options: ["filmoch", "filmy", "filmov", "filmom"], es: "Hablamos de películas.", en: "We're talking about films." },
        { sk: "V Bratislave je veľa ___.", hint: { es: "múzeum, plural", en: "múzeum, plural" }, options: ["múzeí", "múzeá", "múzeách", "múzeami"], es: "En Bratislava hay muchos museos.", en: "There are many museums in Bratislava." },
        { sk: "Rád pomáham ___.", hint: { es: "sused, plural", en: "sused, plural" }, options: ["susedom", "susedov", "susedia", "susedmi"], es: "Me gusta ayudar a los vecinos.", en: "I like helping the neighbours." },
        { sk: "Rád chodím do ___.", hint: { es: "hora (montaña), plural", en: "hora (mountain), plural" }, options: ["hôr", "hory", "horách", "horami"], es: "Me gusta ir a la montaña.", en: "I like going to the mountains." },
        { sk: "Na ___ je veľa turistov.", hint: { es: "námestie, plural", en: "námestie, plural" }, options: ["námestiach", "námestia", "námestí", "námestiami"], es: "En las plazas hay muchos turistas.", en: "There are a lot of tourists in the squares." },
        { sk: "Píšem ___ správy.", hint: { es: "priateľ, plural", en: "priateľ, plural" }, options: ["priateľom", "priatelia", "priateľov", "priateľmi"], es: "Les escribo mensajes a mis amigos.", en: "I'm writing messages to my friends." },
        { sk: "Rada čítam ___.", hint: { es: "kniha, plural", en: "kniha, plural" }, options: ["knihy", "kníh", "knihách", "knihami"], es: "Me gusta leer libros.", en: "I like reading books." },
        { sk: "Kúpim kilo ___.", hint: { es: "paradajka, plural", en: "paradajka, plural" }, options: ["paradajok", "paradajky", "paradajkách", "paradajkami"], es: "Compro un kilo de tomates.", en: "I'll buy a kilo of tomatoes." }
      ]
    }
  ];

  window.AppData.cases = {
    ORDER: ORDER,
    CASES: CASES,
    GENDERS: GENDERS,
    PARADIGMS: PARADIGMS,
    EXERCISES: EXERCISES,
    TOPICS: TOPICS
  };
})();
