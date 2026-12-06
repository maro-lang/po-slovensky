/*
 * data/spanish-lessons-a2.js — Spanish A2 lessons for Slovak speakers
 * (module "spanish", version 0.12.0).
 *
 * What it holds: 8 more units, added to AppData.spanish.UNITS after the A1
 * ones (so this file must load after data/spanish-lessons-a1.js). Each unit
 * has exactly the same fields as an A1 unit (see that file): id, level "A2",
 * number, title, intro, phrases, grammar, note and exercises.
 *
 * Topics: the A2 grammar of the Plan curricular del Instituto Cervantes,
 * where the three past tenses (perfecto, indefinido, imperfecto) start:
 *   1 pretérito perfecto (experiences, "today", "already / not yet")
 *   2 pretérito indefinido, regular verbs (last weekend, yesterday)
 *   3 pretérito indefinido, irregular verbs (a trip)
 *   4 pretérito imperfecto (childhood, habits and descriptions in the past)
 *   5 comparisons and object pronouns lo / la / los / las (shopping)
 *   6 imperative for tú and usted (recipes, directions, advice)
 *   7 simple future and "si + present, future" (plans)
 *   8 estar + gerund, reflexive verbs and "doler" (daily routine and health)
 *
 * Same Spanish as A1: neutral Latin American ("tú" and "ustedes", no
 * "vosotros", no "vos"). Spanish text in fields called `es`, Slovak in `sk`.
 *
 * Depends on: data/spanish-lessons-a1.js (creates UNITS). Used by
 * js/screens-spanish.js and js/exercise-marks.js.
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  const UNITS_A2 = [
    // ===== Unit 1: pretérito perfecto =====
    {
      id: "es-a2-1",
      level: "A2",
      number: 1,
      title: { es: "¿Qué has hecho hoy?", sk: "Čo ste dnes robili?" },
      intro: {
        sk: "Minulý čas so slovesom haber (pretérito perfecto): hovorí o tom, čo sa stalo dnes, tento týždeň alebo niekedy v živote. V Latinskej Amerike sa používa najmä pri skúsenostiach („Už ste boli v Mexiku?“) a pri slovách ya (už) a todavía no (ešte nie)."
      },
      phrases: [
        { es: "¿Qué has hecho hoy?", sk: "Čo si dnes robil(a)?" },
        { es: "Hoy he trabajado mucho.", sk: "Dnes som veľa pracoval(a)." },
        { es: "¿Has estado alguna vez en México?", sk: "Bol(a) si niekedy v Mexiku?" },
        { es: "No, nunca he estado allí.", sk: "Nie, nikdy som tam nebol(a)." },
        { es: "Ya he comido.", sk: "Už som jedol / jedla." },
        { es: "Todavía no he terminado.", sk: "Ešte som neskončil(a)." },
        { es: "Esta semana hemos visto dos películas.", sk: "Tento týždeň sme videli dva filmy." },
        { es: "¿Ya has hablado con Ana?", sk: "Už si hovoril(a) s Anou?" },
        { es: "He perdido las llaves.", sk: "Stratil(a) som kľúče." },
        { es: "Nunca he comido sushi.", sk: "Nikdy som nejedol / nejedla sushi." },
        { es: "Mis padres han viajado mucho.", sk: "Moji rodičia veľa cestovali." },
        { es: "¿Has leído este libro?", sk: "Čítal(a) si túto knihu?" },
        { es: "He escrito un correo a mi jefe.", sk: "Napísal(a) som e-mail šéfovi." },
        { es: "¿Qué te ha dicho?", sk: "Čo ti povedal(a)?" }
      ],
      grammar: {
        title: { sk: "haber + príčastie (hablar → hablado, comer → comido, vivir → vivido)" },
        rows: [
          { es: "yo he hablado", sk: "ja som hovoril(a)" },
          { es: "tú has comido", sk: "ty si jedol / jedla" },
          { es: "él / ella / usted ha vivido", sk: "on / ona žil(a), vy ste žili (zdvorilo)" },
          { es: "nosotros hemos hablado", sk: "my sme hovorili" },
          { es: "ellos / ustedes han comido", sk: "oni jedli, vy ste jedli" },
          { es: "hacer → hecho · decir → dicho", sk: "nepravidelné: urobený · povedaný" },
          { es: "ver → visto · escribir → escrito", sk: "nepravidelné: videný · napísaný" },
          { es: "poner → puesto · volver → vuelto · abrir → abierto", sk: "nepravidelné: položený · vrátený · otvorený" }
        ]
      },
      note: {
        sk: "Príčastie sa nemení: „Ana ha comido“ aj „nosotros hemos comido“. Medzi haber a príčastie nič nevkladajte: zápor a zámená idú pred haber („No lo he visto.“ = Nevidel som ho.). Pri otázke na skúsenosť sa pridáva „alguna vez“ (niekedy) a v zápore „nunca“ (nikdy)."
      },
      exercises: [
        { type: "fill", es: "Hoy ___ trabajado mucho.", options: ["he", "ha", "has", "hemos"], answer: 0 },
        { type: "fill", es: "¿___ estado alguna vez en Perú?", options: ["Has", "He", "Han", "Hemos"], answer: 0 },
        { type: "fill", es: "Nosotros ___ visto la película.", options: ["hemos", "han", "he", "has"], answer: 0 },
        { type: "fill", es: "Todavía no he ___ la carta. (escribir)", options: ["escrito", "escribido", "escribo", "escribí"], answer: 0 },
        { type: "fill", es: "¿Qué has ___ hoy? (hacer)", options: ["hecho", "hacido", "hace", "hizo"], answer: 0 },
        { type: "meaning", es: "Nunca he estado en Chile.", options: ["Nikdy som nebol v Čile.", "Ešte som nebol v Čile.", "Bol som v Čile.", "Nechcem ísť do Čile."], answer: 0 },
        { type: "meaning", es: "Ya he comido.", options: ["Už som jedol.", "Ešte som nejedol.", "Idem jesť.", "Jem."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate kamaráta, či už hovoril s Martou?" }, options: ["¿Ya has hablado con Marta?", "¿Ya ha hablado con Marta?", "¿Hablas con Marta?", "¿Has hablando con Marta?"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Stratil som kľúče.“?" }, options: ["He perdido las llaves.", "He perdo las llaves.", "Ha perdido las llaves.", "Perdo las llaves."], answer: 0 },
        { type: "listen", es: "Todavía no he terminado.", options: ["Ešte som neskončil.", "Už som skončil.", "Nikdy neskončím.", "Dnes som skončil."], answer: 0 }
      ]
    },

    // ===== Unit 2: pretérito indefinido, regular =====
    {
      id: "es-a2-2",
      level: "A2",
      number: 2,
      title: { es: "El fin de semana pasado", sk: "Minulý víkend" },
      intro: {
        sk: "Jednoduchý minulý čas (pretérito indefinido) rozpráva o ukončených udalostiach v minulosti: včera, minulý týždeň, v roku 2020. V Latinskej Amerike je to najčastejší minulý čas v bežnej reči."
      },
      phrases: [
        { es: "¿Qué hiciste el fin de semana?", sk: "Čo si robil(a) cez víkend?" },
        { es: "El sábado visité a mis abuelos.", sk: "V sobotu som navštívil(a) starých rodičov." },
        { es: "Ayer cené con unos amigos.", sk: "Včera som večeral(a) s priateľmi." },
        { es: "Anoche no dormí bien.", sk: "Včera v noci som nespal(a) dobre." },
        { es: "La semana pasada empecé un curso de cocina.", sk: "Minulý týždeň som začal(a) kurz varenia." },
        { es: "¿A qué hora llegaste?", sk: "O koľkej si prišiel / prišla?" },
        { es: "Llegué a las once.", sk: "Prišiel / prišla som o jedenástej." },
        { es: "Mi hermano compró un auto nuevo.", sk: "Môj brat si kúpil nové auto." },
        { es: "Comimos en un restaurante peruano.", sk: "Jedli sme v peruánskej reštaurácii." },
        { es: "Ellos vivieron en Madrid tres años.", sk: "Žili v Madride tri roky." },
        { es: "En 2019 terminé la universidad.", sk: "V roku 2019 som skončil(a) univerzitu." },
        { es: "¿Viste el partido ayer?", sk: "Videl(a) si včera zápas?" },
        { es: "Salimos a bailar el sábado por la noche.", sk: "V sobotu večer sme išli tancovať." },
        { es: "Hace dos días me escribió Pedro.", sk: "Pred dvoma dňami mi napísal Pedro." }
      ],
      grammar: {
        title: { sk: "Pravidelné slovesá: hablar, comer, vivir" },
        rows: [
          { es: "hablé · comí · viví", sk: "ja" },
          { es: "hablaste · comiste · viviste", sk: "ty" },
          { es: "habló · comió · vivió", sk: "on, ona, vy (zdvorilo)" },
          { es: "hablamos · comimos · vivimos", sk: "my" },
          { es: "hablaron · comieron · vivieron", sk: "oni, ony, vy" },
          { es: "llegar → llegué · empezar → empecé · buscar → busqué", sk: "zmena písania v 1. osobe (výslovnosť zostáva)" },
          { es: "ayer · anoche · el año pasado · hace dos días", sk: "včera · včera v noci · minulý rok · pred dvoma dňami" }
        ]
      },
      note: {
        sk: "Prízvuk je dôležitý: „hablo“ (hovorím) a „habló“ (hovoril) sa líšia len prízvukom. Tvary „hablamos, vivimos“ sú rovnaké v prítomnom aj minulom čase; čas spoznáte podľa slov ako „ayer“ alebo „el sábado pasado“. Slová ver a dar majú v minulom čase krátke tvary bez prízvuku: vi, vio; di, dio."
      },
      exercises: [
        { type: "fill", es: "Ayer ___ con mi madre. (hablar, yo)", options: ["hablé", "hablo", "habló", "hablaste"], answer: 0 },
        { type: "fill", es: "¿Dónde ___ el sábado? (comer, tú)", options: ["comiste", "comí", "comió", "comes"], answer: 0 },
        { type: "fill", es: "Ellos ___ en Lima diez años. (vivir)", options: ["vivieron", "vivimos", "vivió", "viven"], answer: 0 },
        { type: "fill", es: "Ayer ___ a las nueve. (llegar, yo)", options: ["llegué", "llegé", "llegó", "llego"], answer: 0 },
        { type: "fill", es: "Mi hermana ___ un auto. (comprar)", options: ["compró", "compré", "compra", "compraron"], answer: 0 },
        { type: "meaning", es: "Anoche no dormí bien.", options: ["Včera v noci som nespal dobre.", "Dnes v noci nebudem spať.", "Nespím dobre.", "Včera som spal dlho."], answer: 0 },
        { type: "meaning", es: "Hace dos días me escribió.", options: ["Pred dvoma dňami mi napísal.", "O dva dni mi napíše.", "Píše mi každé dva dni.", "Napísal mi dve správy."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Čo si robil cez víkend?“" }, options: ["¿Qué hiciste el fin de semana?", "¿Qué haces el fin de semana?", "¿Qué vas a hacer el fin de semana?", "¿Qué hizo el fin de semana?"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Jedli sme v reštaurácii.“?" }, options: ["Comimos en un restaurante.", "Comemos en un restaurante.", "Comieron en un restaurante.", "Comí en un restaurante."], answer: 0 },
        { type: "listen", es: "¿Viste el partido ayer?", options: ["Videl si včera zápas?", "Pozrieš si zápas?", "Kde je zápas?", "Hral si včera?"], answer: 0 }
      ]
    },

    // ===== Unit 3: pretérito indefinido, irregular =====
    {
      id: "es-a2-3",
      level: "A2",
      number: 3,
      title: { es: "Un viaje inolvidable", sk: "Nezabudnuteľná cesta" },
      intro: {
        sk: "Najčastejšie slovesá majú v jednoduchom minulom čase nepravidelné tvary: fui, tuve, estuve, hice, pude… Naučte sa ich ako slovíčka; sú v každom rozprávaní o ceste alebo o minulom víkende."
      },
      phrases: [
        { es: "El verano pasado fui a Cuba.", sk: "Minulé leto som išiel / išla na Kubu." },
        { es: "Fue un viaje increíble.", sk: "Bola to neuveriteľná cesta." },
        { es: "Estuve dos semanas en La Habana.", sk: "Bol(a) som dva týždne v Havane." },
        { es: "Tuvimos mucha suerte con el clima.", sk: "S počasím sme mali veľké šťastie." },
        { es: "Hice muchas fotos.", sk: "Urobil(a) som veľa fotiek." },
        { es: "No pude visitar el museo.", sk: "Nemohol / nemohla som navštíviť múzeum." },
        { es: "Mis amigos vinieron conmigo.", sk: "Moji priatelia išli so mnou." },
        { es: "¿Dónde pusiste el pasaporte?", sk: "Kam si dal(a) pas?" },
        { es: "El guía nos dijo la verdad.", sk: "Sprievodca nám povedal pravdu." },
        { es: "Quise aprender a bailar salsa.", sk: "Chcel(a) som sa naučiť tancovať salsu." },
        { es: "¿Cómo fue el viaje?", sk: "Aká bola cesta?" },
        { es: "Fuimos a la playa todos los días.", sk: "Každý deň sme chodili na pláž." },
        { es: "El avión salió con retraso.", sk: "Lietadlo odletelo s meškaním." },
        { es: "Me encantó la comida.", sk: "Jedlo sa mi veľmi páčilo." }
      ],
      grammar: {
        title: { sk: "Nepravidelné slovesá (yo · él · ellos)" },
        rows: [
          { es: "ser / ir: fui · fue · fueron", sk: "byť / ísť — rovnaké tvary, význam podľa vety" },
          { es: "tener: tuve · tuvo · tuvieron", sk: "mať" },
          { es: "estar: estuve · estuvo · estuvieron", sk: "byť (niekde)" },
          { es: "hacer: hice · hizo · hicieron", sk: "robiť" },
          { es: "poder: pude · pudo · pudieron", sk: "môcť" },
          { es: "poner: puse · puso · pusieron", sk: "položiť, dať" },
          { es: "venir: vine · vino · vinieron", sk: "prísť" },
          { es: "decir: dije · dijo · dijeron", sk: "povedať" },
          { es: "querer: quise · quiso · quisieron", sk: "chcieť" }
        ]
      },
      note: {
        sk: "Nepravidelné tvary nemajú prízvuk: tuve, hizo, dijo (nie „tuvé“). „Fui a Cuba“ znamená „išiel som na Kubu“, ale „Fue increíble“ znamená „bolo to neuveriteľné“ — ser aj ir majú v tomto čase rovnaké tvary. Pri dijeron a trajeron sa v 3. osobe množného čísla píše -eron, nie -ieron."
      },
      exercises: [
        { type: "fill", es: "El año pasado ___ a Colombia. (ir, yo)", options: ["fui", "fue", "iba", "voy"], answer: 0 },
        { type: "fill", es: "¿Dónde ___ en las vacaciones? (estar, tú)", options: ["estuviste", "estabas", "estuvo", "estás"], answer: 0 },
        { type: "fill", es: "Nosotros ___ mucho calor. (tener)", options: ["tuvimos", "tenimos", "tuvieron", "tenemos"], answer: 0 },
        { type: "fill", es: "Ella no ___ venir. (poder)", options: ["pudo", "podió", "puede", "pude"], answer: 0 },
        { type: "fill", es: "Ellos me ___ la verdad. (decir)", options: ["dijeron", "dijieron", "decieron", "dicen"], answer: 0 },
        { type: "fill", es: "¿Qué ___ ayer? (hacer, usted)", options: ["hizo", "hició", "hace", "hice"], answer: 0 },
        { type: "meaning", es: "Fue un viaje increíble.", options: ["Bola to neuveriteľná cesta.", "Išiel na neuveriteľnú cestu.", "Bude to neuveriteľná cesta.", "Cesta bola dlhá."], answer: 0 },
        { type: "meaning", es: "No pude visitar el museo.", options: ["Nemohol som navštíviť múzeum.", "Nechcel som ísť do múzea.", "Múzeum bolo zatvorené.", "Nemôžem nájsť múzeum."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Aká bola cesta?“" }, options: ["¿Cómo fue el viaje?", "¿Cómo es el viaje?", "¿Dónde fue el viaje?", "¿Cómo estuvo usted?"], answer: 0 },
        { type: "listen", es: "Mis amigos vinieron conmigo.", options: ["Moji priatelia išli so mnou.", "Moji priatelia prídu ku mne.", "Išiel som k priateľom.", "Moji priatelia sú tu."], answer: 0 }
      ]
    },

    // ===== Unit 4: pretérito imperfecto =====
    {
      id: "es-a2-4",
      level: "A2",
      number: 4,
      title: { es: "Cuando era niño", sk: "Keď som bol dieťa" },
      intro: {
        sk: "Minulý čas imperfecto opisuje, aké veci boli a čo sa robilo zvyčajne: „Keď som bol malý, býval som na dedine a každé leto som chodil k moru.“ Rozprávanie o jednej ukončenej udalosti zostáva v čase indefinido."
      },
      phrases: [
        { es: "Cuando era niño, vivía en un pueblo.", sk: "Keď som bol dieťa, býval som na dedine." },
        { es: "Mi casa era pequeña y tenía un jardín.", sk: "Môj dom bol malý a mal záhradu." },
        { es: "Todos los veranos íbamos al mar.", sk: "Každé leto sme chodili k moru." },
        { es: "Mi abuela cocinaba muy bien.", sk: "Moja stará mama varila veľmi dobre." },
        { es: "Siempre jugaba al fútbol con mis primos.", sk: "Vždy som hrával futbal s bratrancami." },
        { es: "No me gustaban las verduras.", sk: "Nechutila mi zelenina." },
        { es: "Antes no había internet en el pueblo.", sk: "Predtým na dedine nebol internet." },
        { es: "¿Qué querías ser de mayor?", sk: "Čím si chcel(a) byť, keď vyrastieš?" },
        { es: "Quería ser piloto.", sk: "Chcel(a) som byť pilotom." },
        { es: "Mis padres trabajaban en una fábrica.", sk: "Moji rodičia pracovali v továrni." },
        { es: "Veíamos dibujos animados los sábados.", sk: "V sobotu sme pozerali rozprávky." },
        { es: "Hacía mucho frío en invierno.", sk: "V zime bývala veľká zima." },
        { es: "Mi maestra se llamaba Elena.", sk: "Moja učiteľka sa volala Elena." },
        { es: "Estaba en casa cuando llamaste.", sk: "Bol(a) som doma, keď si zavolal(a)." }
      ],
      grammar: {
        title: { sk: "Imperfecto: hablar, comer, vivir a tri nepravidelné slovesá" },
        rows: [
          { es: "hablaba · comía · vivía", sk: "ja; aj on, ona, vy (zdvorilo) — rovnaký tvar" },
          { es: "hablabas · comías · vivías", sk: "ty" },
          { es: "hablábamos · comíamos · vivíamos", sk: "my" },
          { es: "hablaban · comían · vivían", sk: "oni, ony, vy" },
          { es: "ser: era · eras · éramos · eran", sk: "byť (nepravidelné)" },
          { es: "ir: iba · ibas · íbamos · iban", sk: "ísť (nepravidelné)" },
          { es: "ver: veía · veías · veíamos · veían", sk: "vidieť (nepravidelné)" },
          { es: "siempre · todos los días · antes · de niño", sk: "vždy · každý deň · predtým · ako dieťa" }
        ]
      },
      note: {
        sk: "Imperfecto zodpovedá slovenskému nedokonavému opisu minulosti, často so slovami „zvykol som“ alebo „chodieval som“. Indefinido povie, čo sa stalo; imperfecto opíše okolnosti: „Estaba en casa (okolnosť) cuando llamaste (udalosť).“ Tvar pre „ja“ a „on“ je rovnaký (yo hablaba, él hablaba), preto sa zámeno často povie."
      },
      exercises: [
        { type: "fill", es: "Cuando ___ niño, vivía en un pueblo. (ser, yo)", options: ["era", "fui", "soy", "estaba"], answer: 0 },
        { type: "fill", es: "Todos los veranos ___ al mar. (ir, nosotros)", options: ["íbamos", "fuimos", "vamos", "ibámos"], answer: 0 },
        { type: "fill", es: "Mi abuela ___ muy bien. (cocinar)", options: ["cocinaba", "cocinó", "cocinaban", "cocina"], answer: 0 },
        { type: "fill", es: "Antes no ___ internet. (haber)", options: ["había", "hubo", "hay", "habían"], answer: 0 },
        { type: "fill", es: "Estaba en casa cuando ___. (llamar, tú)", options: ["llamaste", "llamabas", "llamas", "llamé"], answer: 0 },
        { type: "meaning", es: "Siempre jugaba al fútbol con mis primos.", options: ["Vždy som hrával futbal s bratrancami.", "Raz som hral futbal s bratrancami.", "Budem hrať futbal s bratrancami.", "Nikdy som nehral futbal."], answer: 0 },
        { type: "meaning", es: "¿Qué querías ser de mayor?", options: ["Čím si chcel byť, keď vyrastieš?", "Čo chceš robiť zajtra?", "Koľko máš rokov?", "Kto je najstarší?"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Môj dom bol malý.“ (opis)?" }, options: ["Mi casa era pequeña.", "Mi casa fue pequeña.", "Mi casa estaba pequeña.", "Mi casa es pequeña."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Nechutila mi zelenina.“ (keď som bol malý)?" }, options: ["No me gustaban las verduras.", "No me gustaba las verduras.", "No me gustaron las verduras.", "No gustaba las verduras."], answer: 0 },
        { type: "listen", es: "Hacía mucho frío en invierno.", options: ["V zime bývala veľká zima.", "V zime bude veľká zima.", "Dnes je veľká zima.", "V lete bolo teplo."], answer: 0 }
      ]
    },

    // ===== Unit 5: comparisons and object pronouns =====
    {
      id: "es-a2-5",
      level: "A2",
      number: 5,
      title: { es: "De compras", sk: "Na nákupe" },
      intro: {
        sk: "Ako porovnávať veci (väčší, lacnejší, taký istý ako) a ako sa vyhnúť opakovaniu slov pomocou zámen lo, la, los, las: „¿Le gusta esta camisa? — Sí, la compro.“ (Áno, kúpim si ju.)"
      },
      phrases: [
        { es: "Esta camisa es más barata que esa.", sk: "Táto košeľa je lacnejšia ako tamtá." },
        { es: "Este celular es menos caro que el otro.", sk: "Tento mobil je menej drahý ako ten druhý." },
        { es: "Los zapatos negros son tan cómodos como los marrones.", sk: "Čierne topánky sú také pohodlné ako hnedé." },
        { es: "Esta tienda es mejor que la del centro.", sk: "Tento obchod je lepší ako ten v centre." },
        { es: "Es el vestido más bonito de la tienda.", sk: "Sú to najkrajšie šaty v obchode." },
        { es: "Es carísimo.", sk: "Je to veľmi drahé." },
        { es: "¿Puedo probármelo?", sk: "Môžem si to vyskúšať?" },
        { es: "¿Tiene esta camisa en talla grande?", sk: "Máte túto košeľu vo veľkosti L?" },
        { es: "Me queda pequeño.", sk: "Je mi to malé." },
        { es: "¿El suéter azul? Sí, lo compro.", sk: "Ten modrý sveter? Áno, kúpim si ho." },
        { es: "¿Y las botas? No, no las quiero.", sk: "A tie čižmy? Nie, nechcem ich." },
        { es: "¿Me lo envuelve para regalo?", sk: "Zabalíte mi to ako darček?" },
        { es: "¿Aceptan tarjeta?", sk: "Prijímate kartu?" },
        { es: "Quiero devolver estos pantalones.", sk: "Chcem vrátiť tieto nohavice." }
      ],
      grammar: {
        title: { sk: "Porovnávanie a zámená lo, la, los, las" },
        rows: [
          { es: "más … que · menos … que", sk: "viac … ako · menej … ako" },
          { es: "tan … como", sk: "taký … ako" },
          { es: "mejor · peor · mayor · menor", sk: "lepší · horší · starší · mladší" },
          { es: "el / la más … de", sk: "najviac … z (najkrajší v obchode)" },
          { es: "caro → carísimo", sk: "veľmi drahý" },
          { es: "lo (el suéter) · la (la camisa)", sk: "ho · ju" },
          { es: "los (los zapatos) · las (las botas)", sk: "ich (mužský rod) · ich (ženský rod)" }
        ]
      },
      note: {
        sk: "Zámeno ide pred časované sloveso: „Lo compro.“ (Kúpim ho.), „No las quiero.“ (Nechcem ich.). Pri neurčitku sa pripája na koniec: „Quiero comprarlo.“ (Chcem ho kúpiť.). Hovorí sa „mejor“, nie „más bueno“, a „peor“, nie „más malo“."
      },
      exercises: [
        { type: "fill", es: "Esta camisa es más barata ___ esa.", options: ["que", "como", "de", "tan"], answer: 0 },
        { type: "fill", es: "Los zapatos negros son tan cómodos ___ los marrones.", options: ["como", "que", "de", "más"], answer: 0 },
        { type: "fill", es: "Esta tienda es ___ que la otra. (buena)", options: ["mejor", "más buena", "buenísima", "peor"], answer: 0 },
        { type: "fill", es: "¿El suéter? Sí, ___ compro.", options: ["lo", "la", "los", "le"], answer: 0 },
        { type: "fill", es: "¿Las botas? No, no ___ quiero.", options: ["las", "los", "la", "lo"], answer: 0 },
        { type: "fill", es: "Es el vestido más bonito ___ la tienda.", options: ["de", "que", "en", "como"], answer: 0 },
        { type: "meaning", es: "Me queda pequeño.", options: ["Je mi to malé.", "Zostalo mi to.", "Je to pre malých.", "Mám to rád."], answer: 0 },
        { type: "meaning", es: "Quiero devolver estos pantalones.", options: ["Chcem vrátiť tieto nohavice.", "Chcem si kúpiť tieto nohavice.", "Chcem vyskúšať tieto nohavice.", "Tieto nohavice sú drahé."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Môžem si to vyskúšať?“" }, options: ["¿Puedo probármelo?", "¿Puedo comprarlo?", "¿Me lo envuelve?", "¿Cuánto cuesta?"], answer: 0 },
        { type: "listen", es: "Es carísimo.", options: ["Je to veľmi drahé.", "Je to veľmi lacné.", "Je to drahšie.", "Je to veľké."], answer: 0 }
      ]
    },

    // ===== Unit 6: imperative =====
    {
      id: "es-a2-6",
      level: "A2",
      number: 6,
      title: { es: "Instrucciones y consejos", sk: "Pokyny a rady" },
      intro: {
        sk: "Rozkazovací spôsob (imperativo) slúži na pokyny, recepty, cestu a rady. Pre „tú“ má pravidelné sloveso tvar ako 3. osoba prítomného času (habla, come); pre „usted“ sa samohláska vymení (hable, coma)."
      },
      phrases: [
        { es: "Sigue derecho y gira a la derecha.", sk: "Choď rovno a zaboč doprava." },
        { es: "Siga derecho y gire a la izquierda.", sk: "Choďte rovno a zabočte doľava." },
        { es: "Toma el metro en la línea dos.", sk: "Choď metrom, linkou dva." },
        { es: "Corta la cebolla en trozos pequeños.", sk: "Nakrájaj cibuľu na malé kúsky." },
        { es: "Pon el agua a hervir.", sk: "Daj variť vodu." },
        { es: "Añade sal y pimienta.", sk: "Pridaj soľ a korenie." },
        { es: "Ven a mi casa a las ocho.", sk: "Príď ku mne o ôsmej." },
        { es: "Haz la tarea primero.", sk: "Najprv si urob úlohu." },
        { es: "Dime la verdad.", sk: "Povedz mi pravdu." },
        { es: "Pase, por favor. Siéntese.", sk: "Poďte ďalej, prosím. Sadnite si." },
        { es: "Bebe mucha agua y descansa.", sk: "Pi veľa vody a oddychuj." },
        { es: "Llámame mañana.", sk: "Zavolaj mi zajtra." },
        { es: "Escríbanos un correo.", sk: "Napíšte nám e-mail." },
        { es: "Ten cuidado con el perro.", sk: "Daj si pozor na psa." }
      ],
      grammar: {
        title: { sk: "Rozkazovací spôsob: tú · usted" },
        rows: [
          { es: "hablar: habla · hable", sk: "hovor · hovorte" },
          { es: "comer: come · coma", sk: "jedz · jedzte" },
          { es: "escribir: escribe · escriba", sk: "píš · píšte" },
          { es: "poner: pon · ponga", sk: "polož · položte" },
          { es: "hacer: haz · haga", sk: "urob · urobte" },
          { es: "venir: ven · venga", sk: "príď · príďte" },
          { es: "tener: ten · tenga", sk: "maj · majte" },
          { es: "decir: di · diga · ir: ve · vaya", sk: "povedz · povedzte · choď · choďte" },
          { es: "llámame · siéntese", sk: "zámeno sa pripája na koniec (zavolaj mi · sadnite si)" }
        ]
      },
      note: {
        sk: "Krátke nepravidelné tvary pre „tú“: pon, haz, ven, ten, di, ve, sal (choď von), sé (buď). Keď sa pripojí zámeno, často treba pridať prízvuk, aby zostal na tej istej slabike: llama → llámame, siente → siéntese. Pre viac ľudí (ustedes) sa pridá -n k tvaru pre usted: hablen, coman, vengan."
      },
      exercises: [
        { type: "fill", es: "___ la cebolla en trozos pequeños. (cortar, tú)", options: ["Corta", "Corte", "Cortas", "Cortar"], answer: 0 },
        { type: "fill", es: "___ derecho, por favor. (seguir, usted)", options: ["Siga", "Sigue", "Sigas", "Seguí"], answer: 0 },
        { type: "fill", es: "___ el agua a hervir. (poner, tú)", options: ["Pon", "Pone", "Ponga", "Pones"], answer: 0 },
        { type: "fill", es: "___ a mi casa a las ocho. (venir, tú)", options: ["Ven", "Viene", "Venga", "Vienes"], answer: 0 },
        { type: "fill", es: "___ la tarea primero. (hacer, tú)", options: ["Haz", "Hace", "Haga", "Hazla"], answer: 0 },
        { type: "fill", es: "Pase, por favor. ___. (sentarse, usted)", options: ["Siéntese", "Siéntate", "Se siente", "Siéntase"], answer: 0 },
        { type: "meaning", es: "Ten cuidado con el perro.", options: ["Daj si pozor na psa.", "Máš psa?", "Postaraj sa o psa.", "Pes je opatrný."], answer: 0 },
        { type: "meaning", es: "Dime la verdad.", options: ["Povedz mi pravdu.", "Povedal mi pravdu.", "Chcem vedieť pravdu.", "Je to pravda?"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete kamarátovi „Zavolaj mi zajtra.“?" }, options: ["Llámame mañana.", "Me llama mañana.", "Llámeme mañana.", "Me llamas mañana."], answer: 0 },
        { type: "listen", es: "Gire a la izquierda.", options: ["Zabočte doľava.", "Choďte rovno.", "Zabočte doprava.", "Vráťte sa."], answer: 0 }
      ]
    },

    // ===== Unit 7: future =====
    {
      id: "es-a2-7",
      level: "A2",
      number: 7,
      title: { es: "Planes para el futuro", sk: "Plány do budúcnosti" },
      intro: {
        sk: "Budúci čas (futuro simple) sa tvorí z celého neurčitku a koncoviek -é, -ás, -á, -emos, -án. Slúži na predpovede a sľuby; o pevných plánoch sa častejšie hovorí s „ir a + neurčitok“ z lekcie A1."
      },
      phrases: [
        { es: "El año que viene viajaré a Argentina.", sk: "Budúci rok pocestujem do Argentíny." },
        { es: "Mañana lloverá en el sur.", sk: "Zajtra bude pršať na juhu." },
        { es: "¿Qué harás después de la universidad?", sk: "Čo budeš robiť po univerzite?" },
        { es: "Tendré más tiempo en julio.", sk: "V júli budem mať viac času." },
        { es: "Te llamaré esta noche, te lo prometo.", sk: "Zavolám ti dnes večer, sľubujem." },
        { es: "Si tengo dinero, compraré una casa.", sk: "Ak budem mať peniaze, kúpim si dom." },
        { es: "Si llueve, no saldremos.", sk: "Ak bude pršať, nepôjdeme von." },
        { es: "En el futuro, todos trabajaremos desde casa.", sk: "V budúcnosti budeme všetci pracovať z domu." },
        { es: "Podré ayudarte el viernes.", sk: "V piatok ti budem môcť pomôcť." },
        { es: "¿Vendrás a mi fiesta?", sk: "Prídeš na moju oslavu?" },
        { es: "No sé si podré ir.", sk: "Neviem, či budem môcť ísť." },
        { es: "Este verano voy a aprender a nadar.", sk: "Toto leto sa idem naučiť plávať." },
        { es: "Pronto sabremos los resultados.", sk: "Čoskoro budeme vedieť výsledky." },
        { es: "¿Qué dirá tu madre?", sk: "Čo povie tvoja mama?" }
      ],
      grammar: {
        title: { sk: "Budúci čas: neurčitok + koncovka" },
        rows: [
          { es: "hablaré · comeré · viviré", sk: "ja" },
          { es: "hablarás · comerás · vivirás", sk: "ty" },
          { es: "hablará · comerá · vivirá", sk: "on, ona, vy (zdvorilo)" },
          { es: "hablaremos · comeremos · viviremos", sk: "my" },
          { es: "hablarán · comerán · vivirán", sk: "oni, ony, vy" },
          { es: "tener → tendré · poder → podré · salir → saldré", sk: "nepravidelný kmeň: budem mať · budem môcť · vyjdem" },
          { es: "hacer → haré · decir → diré · venir → vendré", sk: "nepravidelný kmeň: urobím · poviem · prídem" },
          { es: "si + presente, futuro", sk: "ak + prítomný čas, budúci čas (Si llueve, no saldremos. = Ak bude pršať, nepôjdeme von.)" }
        ]
      },
      note: {
        sk: "Po „si“ (ak) sa v španielčine nepoužíva budúci čas: „Si tengo tiempo, te llamaré.“ (nie „si tendré“). Koncovky sú pre všetky slovesá rovnaké, nepravidelný je len kmeň. Všetky tvary okrem „nosotros“ majú prízvuk na poslednej slabike: hablaré, hablarán."
      },
      exercises: [
        { type: "fill", es: "El año que viene ___ a Argentina. (viajar, yo)", options: ["viajaré", "viajé", "viajo", "viajará"], answer: 0 },
        { type: "fill", es: "En julio ___ más tiempo. (tener, yo)", options: ["tendré", "teneré", "tuve", "tendrá"], answer: 0 },
        { type: "fill", es: "¿Qué ___ después de la universidad? (hacer, tú)", options: ["harás", "hacerás", "hiciste", "haces"], answer: 0 },
        { type: "fill", es: "Si llueve, no ___. (salir, nosotros)", options: ["saldremos", "saliremos", "salimos", "saldrán"], answer: 0 },
        { type: "fill", es: "Si ___ dinero, compraré una casa. (tener, yo)", options: ["tengo", "tendré", "tuve", "tenga"], answer: 0 },
        { type: "fill", es: "¿___ a mi fiesta? (venir, tú)", options: ["Vendrás", "Venirás", "Vienes", "Viniste"], answer: 0 },
        { type: "meaning", es: "Te llamaré esta noche.", options: ["Zavolám ti dnes večer.", "Volal som ti včera večer.", "Voláš mi dnes večer?", "Zavolaj mi večer."], answer: 0 },
        { type: "meaning", es: "No sé si podré ir.", options: ["Neviem, či budem môcť ísť.", "Nemohol som ísť.", "Nechcem ísť.", "Viem, že pôjdem."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Zajtra bude pršať.“?" }, options: ["Mañana lloverá.", "Mañana llovió.", "Mañana llueve mucho ayer.", "Mañana lloviera."], answer: 0 },
        { type: "listen", es: "Pronto sabremos los resultados.", options: ["Čoskoro budeme vedieť výsledky.", "Už poznáme výsledky.", "Nevieme výsledky.", "Výsledky budú zlé."], answer: 0 }
      ]
    },

    // ===== Unit 8: estar + gerund, reflexive verbs, doler =====
    {
      id: "es-a2-8",
      level: "A2",
      number: 8,
      title: { es: "Rutina y salud", sk: "Denný režim a zdravie" },
      intro: {
        sk: "Tri bežné konštrukcie: estar + gerundium (čo práve robím), zvratné slovesá ako levantarse (vstávať) a sloveso doler (bolieť), ktoré funguje ako gustar: „Me duele la cabeza.“ (Bolí ma hlava.)"
      },
      phrases: [
        { es: "¿Qué estás haciendo?", sk: "Čo práve robíš?" },
        { es: "Estoy cocinando la cena.", sk: "Práve varím večeru." },
        { es: "Los niños están durmiendo.", sk: "Deti práve spia." },
        { es: "Me levanto a las siete.", sk: "Vstávam o siedmej." },
        { es: "Me ducho y me visto rápido.", sk: "Osprchujem sa a rýchlo sa oblečiem." },
        { es: "¿A qué hora te acuestas?", sk: "O koľkej chodíš spať?" },
        { es: "Mi hijo se llama Mateo.", sk: "Môj syn sa volá Mateo." },
        { es: "Me duele la espalda.", sk: "Bolí ma chrbát." },
        { es: "Me duelen los pies.", sk: "Bolia ma nohy." },
        { es: "¿Qué le pasa?", sk: "Čo vám je?" },
        { es: "Tengo que ir al médico.", sk: "Musím ísť k lekárovi." },
        { es: "Hay que descansar más.", sk: "Treba viac oddychovať." },
        { es: "Me siento mejor, gracias.", sk: "Cítim sa lepšie, ďakujem." },
        { es: "Estoy aprendiendo español.", sk: "Učím sa po španielsky (teraz, v tomto období)." }
      ],
      grammar: {
        title: { sk: "estar + gerundium, zvratné slovesá a doler" },
        rows: [
          { es: "hablar → hablando · comer → comiendo · vivir → viviendo", sk: "gerundium (-ando, -iendo)" },
          { es: "leer → leyendo · dormir → durmiendo", sk: "nepravidelné gerundium" },
          { es: "estoy / estás / está + gerundio", sk: "práve robím / robíš / robí" },
          { es: "me levanto · te levantas · se levanta", sk: "vstávam · vstávaš · vstáva" },
          { es: "nos levantamos · se levantan", sk: "vstávame · vstávajú" },
          { es: "me duele la cabeza · me duelen los ojos", sk: "bolí ma hlava · bolia ma oči" },
          { es: "tener que + infinitivo · hay que + infinitivo", sk: "musieť niečo urobiť · treba niečo urobiť (všeobecne)" }
        ]
      },
      note: {
        sk: "Doler sa riadi tým, čo bolí: jedna vec „duele“, viac vecí „duelen“. Telo sa v španielčine označuje členom, nie privlastňovacím zámenom: „Me duele la cabeza“, nie „mi cabeza“. Zvratné zámeno ide pred časované sloveso (me levanto), ale k neurčitku sa pripája (tengo que levantarme)."
      },
      exercises: [
        { type: "fill", es: "Ahora estoy ___ la cena. (cocinar)", options: ["cocinando", "cocinado", "cocino", "cocinar"], answer: 0 },
        { type: "fill", es: "Los niños están ___. (dormir)", options: ["durmiendo", "dormiendo", "dormido", "duermen"], answer: 0 },
        { type: "fill", es: "Yo ___ levanto a las siete.", options: ["me", "te", "se", "nos"], answer: 0 },
        { type: "fill", es: "¿A qué hora ___ acuestas?", options: ["te", "se", "me", "tú"], answer: 0 },
        { type: "fill", es: "Me ___ los pies.", options: ["duelen", "duele", "dolen", "duelo"], answer: 0 },
        { type: "fill", es: "Me duele ___ cabeza.", options: ["la", "mi", "su", "una"], answer: 0 },
        { type: "meaning", es: "¿Qué le pasa?", options: ["Čo vám je?", "Čo sa stalo včera?", "Kam idete?", "Čo robíte?"], answer: 0 },
        { type: "meaning", es: "Hay que descansar más.", options: ["Treba viac oddychovať.", "Musím viac pracovať.", "Oddychujem veľa.", "Je tu viac miesta."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Bolí ma chrbát.“?" }, options: ["Me duele la espalda.", "Me duelen la espalda.", "Mi espalda duele a mí.", "Tengo dolor mi espalda."], answer: 0 },
        { type: "listen", es: "Estoy aprendiendo español.", options: ["Učím sa po španielsky.", "Naučil som sa po španielsky.", "Učím po španielsky.", "Hovorím po španielsky."], answer: 0 }
      ]
    }
  ];

  window.AppData.spanish = window.AppData.spanish || {};
  window.AppData.spanish.UNITS = (window.AppData.spanish.UNITS || []).concat(UNITS_A2);
})();
