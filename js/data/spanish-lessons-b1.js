/*
 * data/spanish-lessons-b1.js — Spanish B1 lessons for Slovak speakers
 * (module "spanish", version 0.14.0).
 *
 * What it holds: 8 more units, added to AppData.spanish.UNITS after the A1
 * and A2 ones (so this file must load after data/spanish-lessons-a2.js).
 * Each unit has exactly the same fields as an A1 unit (see
 * data/spanish-lessons-a1.js): id, level "B1", number, title, intro,
 * phrases, grammar, note and exercises.
 *
 * Topics: the B1 grammar of the Plan curricular del Instituto Cervantes that
 * A1 and A2 do not cover, mostly the present subjunctive and how to tell and
 * argue:
 *   1 present subjunctive for wishes and feelings (quiero que, ojalá)
 *   2 subjunctive to give an opinion, doubt and judge (no creo que, es importante que)
 *   3 pretérito pluscuamperfecto (what had happened before)
 *   4 the past tenses together when telling a story
 *   5 conditional: advice, politeness and hypotheses (yo que tú, me gustaría)
 *   6 reported speech (dijo que estaba…, me preguntó si…)
 *   7 cuando / para que / antes de que / hasta que + subjunctive
 *   8 relative words and connectors to argue (que, donde, lo que; sin embargo, aunque)
 *
 * Same Spanish as A1 and A2: neutral Latin American ("tú" and "ustedes", no
 * "vosotros", no "vos"). Spanish text in fields called `es`, Slovak in `sk`.
 * Exercises per unit: 5 "fill", 2 "meaning", 2 "say", 1 "listen"; the right
 * option is always the first one (`answer: 0`) and the quiz shuffles them.
 *
 * Depends on: data/spanish-lessons-a1.js (creates UNITS). Used by
 * js/screens-spanish.js and js/exercise-marks.js.
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  const UNITS_B1 = [
    // ===== Unit 1: present subjunctive, wishes and feelings =====
    {
      id: "es-b1-1",
      level: "B1",
      number: 1,
      title: { es: "Espero que te guste", sk: "Dúfam, že sa ti to bude páčiť" },
      intro: {
        sk: "Konjunktív prítomného času (presente de subjuntivo) sa používa po slovách, ktoré vyjadrujú želanie alebo pocit: quiero que, espero que, ojalá, me alegra que. Ak majú obe časti vety iný podmet, druhé sloveso je v konjunktíve: „Quiero que vengas.“ (Chcem, aby si prišiel.)"
      },
      phrases: [
        { es: "Espero que te guste el regalo.", sk: "Dúfam, že sa ti darček bude páčiť." },
        { es: "Quiero que vengas a mi fiesta.", sk: "Chcem, aby si prišiel / prišla na moju oslavu." },
        { es: "Ojalá haga buen tiempo el sábado.", sk: "Kiežby bolo v sobotu pekné počasie." },
        { es: "Me alegra que estés aquí.", sk: "Teší ma, že si tu." },
        { es: "Mis padres quieren que estudie medicina.", sk: "Moji rodičia chcú, aby som študoval(a) medicínu." },
        { es: "Espero que tengas un buen viaje.", sk: "Dúfam, že budeš mať dobrú cestu." },
        { es: "Que te mejores pronto.", sk: "Nech sa ti čoskoro polepší." },
        { es: "Te pido que me llames mañana.", sk: "Prosím ťa, aby si mi zajtra zavolal(a)." },
        { es: "Me molesta que hablen tan alto.", sk: "Prekáža mi, že hovoria tak nahlas." },
        { es: "Ojalá podamos vernos pronto.", sk: "Kiežby sme sa mohli čoskoro vidieť." },
        { es: "Necesito que me ayudes.", sk: "Potrebujem, aby si mi pomohol / pomohla." },
        { es: "¡Que tengas un buen día!", sk: "Pekný deň!" },
        { es: "Siento que no puedas venir.", sk: "Mrzí ma, že nemôžeš prísť." },
        { es: "Prefiero que vayamos en tren.", sk: "Bol(a) by som radšej, keby sme išli vlakom." }
      ],
      grammar: {
        title: { sk: "Tvary: hablar → hable, comer → coma, vivir → viva" },
        rows: [
          { es: "hable · hables · hable", sk: "ja · ty · on, ona, vy (zdvorilo) — slovesá na -ar dostanú -e" },
          { es: "hablemos · hablen", sk: "my · oni, vy" },
          { es: "coma · comas · comamos · coman", sk: "slovesá na -er a -ir dostanú -a" },
          { es: "viva · vivas · vivamos · vivan", sk: "žiť" },
          { es: "tener → tenga · hacer → haga · decir → diga", sk: "kmeň z 1. osoby prítomného času (tengo, hago, digo)" },
          { es: "ser → sea · ir → vaya · estar → esté · haber → haya", sk: "nepravidelné" },
          { es: "Quiero que vengas.", sk: "Chcem, aby si prišiel / prišla." },
          { es: "Ojalá llueva mañana.", sk: "Kiežby zajtra pršalo." }
        ]
      },
      note: {
        sk: "Ak je podmet ten istý, nepoužíva sa konjunktív, ale neurčitok: „Quiero ir.“ (Chcem ísť.), ale „Quiero que vayas.“ (Chcem, aby si išiel.) Po „ojalá“ ide vždy konjunktív. Aj „espero que“ (dúfam, že) vyžaduje konjunktív, hoci slovenčina tu má oznamovací spôsob."
      },
      exercises: [
        { type: "fill", es: "Quiero que tú ___ conmigo. (venir)", options: ["vengas", "vienes", "vengues", "venías"], answer: 0 },
        { type: "fill", es: "Ojalá ___ sol mañana. (hacer)", options: ["haga", "hace", "hago", "hacía"], answer: 0 },
        { type: "fill", es: "Espero que ustedes ___ bien. (estar)", options: ["estén", "están", "esten", "sean"], answer: 0 },
        { type: "fill", es: "Me alegra que tú ___ aquí. (estar)", options: ["estés", "estás", "estes", "eres"], answer: 0 },
        { type: "fill", es: "Quiero ___ al cine esta noche. (ir, yo)", options: ["ir", "vaya", "que vaya", "voy"], answer: 0 },
        { type: "meaning", es: "Ojalá podamos vernos pronto.", options: ["Kiežby sme sa mohli čoskoro vidieť.", "Určite sa čoskoro uvidíme.", "Nedávno sme sa videli.", "Nemôžeme sa stretnúť."], answer: 0 },
        { type: "meaning", es: "Necesito que me ayudes.", options: ["Potrebujem, aby si mi pomohol.", "Potrebujem ti pomôcť.", "Pomohol si mi.", "Nepotrebujem pomoc."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poprajete kamarátovi pekný deň?" }, options: ["¡Que tengas un buen día!", "¡Que tienes un buen día!", "¡Tengas un buen día que!", "¡Que tener un buen día!"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Dúfam, že sa ti darček bude páčiť.“?" }, options: ["Espero que te guste el regalo.", "Espero que te gusta el regalo.", "Espero que te gustar el regalo.", "Espero que te gustó el regalo mañana."], answer: 0 },
        { type: "listen", es: "Me alegra que estés aquí.", options: ["Teší ma, že si tu.", "Teší ma, že prídeš.", "Mrzí ma, že tu nie si.", "Si tu?"], answer: 0 }
      ]
    },

    // ===== Unit 2: subjunctive to give an opinion, doubt and judge =====
    {
      id: "es-b1-2",
      level: "B1",
      number: 2,
      title: { es: "No creo que sea verdad", sk: "Nemyslím si, že je to pravda" },
      intro: {
        sk: "Pri názore v kladnej vete („creo que“, „pienso que“) ide oznamovací spôsob (indikatív), v zápornej („no creo que“) konjunktív. Konjunktív ide aj po výrazoch „es importante que“, „es mejor que“, „es posible que“ a „dudo que“."
      },
      phrases: [
        { es: "Creo que tienes razón.", sk: "Myslím si, že máš pravdu." },
        { es: "No creo que llegue a tiempo.", sk: "Nemyslím si, že príde načas." },
        { es: "Dudo que el restaurante esté abierto.", sk: "Pochybujem, že je reštaurácia otvorená." },
        { es: "Es importante que duermas bien.", sk: "Je dôležité, aby si dobre spal(a)." },
        { es: "Es mejor que lo hablemos mañana.", sk: "Bude lepšie, keď sa o tom porozprávame zajtra." },
        { es: "Es posible que haya tráfico.", sk: "Je možné, že bude dopravná zápcha." },
        { es: "Está claro que necesitamos más tiempo.", sk: "Je jasné, že potrebujeme viac času." },
        { es: "No es verdad que el español sea fácil.", sk: "Nie je pravda, že španielčina je ľahká." },
        { es: "Me parece que es una buena idea.", sk: "Zdá sa mi, že je to dobrý nápad." },
        { es: "No me parece que sea caro.", sk: "Nezdá sa mi, že je to drahé." },
        { es: "Es normal que estés nervioso.", sk: "Je normálne, že si nervózny." },
        { es: "Tal vez tengas razón.", sk: "Možno máš pravdu." },
        { es: "Es una pena que no puedas venir.", sk: "Je škoda, že nemôžeš prísť." },
        { es: "En mi opinión, deberíamos esperar.", sk: "Podľa mňa by sme mali počkať." }
      ],
      grammar: {
        title: { sk: "Názor, pochybnosť a hodnotenie" },
        rows: [
          { es: "Creo que es verdad.", sk: "Myslím si, že je to pravda. (indikatív)" },
          { es: "No creo que sea verdad.", sk: "Nemyslím si, že je to pravda. (konjunktív)" },
          { es: "Pienso que tienes razón.", sk: "Myslím si, že máš pravdu." },
          { es: "No pienso que tengas razón.", sk: "Nemyslím si, že máš pravdu." },
          { es: "Dudo que venga.", sk: "Pochybujem, že príde." },
          { es: "Es importante que descanses.", sk: "Je dôležité, aby si si oddýchol / oddýchla." },
          { es: "Es mejor que vayamos temprano.", sk: "Je lepšie, aby sme išli skoro." },
          { es: "Es posible que llueva.", sk: "Je možné, že bude pršať." },
          { es: "Es verdad que… · Está claro que… + indicativo", sk: "Je pravda, že… · Je jasné, že… + indikatív" }
        ]
      },
      note: {
        sk: "Pravidlo na zapamätanie: keď hovoríte, že niečo je pravda alebo isté („creo que“, „es verdad que“, „está claro que“), použite indikatív; keď o tom pochybujete, popierate to alebo to hodnotíte („no creo que“, „dudo que“, „es importante que“), použite konjunktív. Po „quizás“ a „tal vez“ (možno) môže ísť oboje."
      },
      exercises: [
        { type: "fill", es: "No creo que ___ tan difícil. (ser)", options: ["sea", "es", "será", "era"], answer: 0 },
        { type: "fill", es: "Creo que tú ___ razón. (tener)", options: ["tienes", "tengas", "tengo", "tener"], answer: 0 },
        { type: "fill", es: "Es importante que ustedes ___ temprano. (llegar)", options: ["lleguen", "llegan", "lleguan", "llegarán"], answer: 0 },
        { type: "fill", es: "Dudo que Pedro ___ la verdad. (saber)", options: ["sepa", "sabe", "sabrá", "supo"], answer: 0 },
        { type: "fill", es: "Está claro que ___ más tiempo. (necesitar, nosotros)", options: ["necesitamos", "necesitemos", "necesitáramos", "necesitar"], answer: 0 },
        { type: "meaning", es: "Es una pena que no puedas venir.", options: ["Je škoda, že nemôžeš prísť.", "Je dobre, že prídeš.", "Nemôžem prísť.", "Prídeš určite?"], answer: 0 },
        { type: "meaning", es: "Tal vez tengas razón.", options: ["Možno máš pravdu.", "Určite máš pravdu.", "Nikdy nemáš pravdu.", "Mal si pravdu."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Nemyslím si, že je to drahé.“?" }, options: ["No creo que sea caro.", "No creo que es caro.", "Creo que no sea caro.", "No creo sea caro."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Je dôležité, aby si dobre spal.“?" }, options: ["Es importante que duermas bien.", "Es importante que duermes bien.", "Es importante que dormir bien.", "Es importante dormes bien."], answer: 0 },
        { type: "listen", es: "Es posible que haya tráfico.", options: ["Je možné, že bude dopravná zápcha.", "Určite bude zápcha.", "Dnes nie je žiadna premávka.", "Kde je autobus?"], answer: 0 }
      ]
    },

    // ===== Unit 3: pretérito pluscuamperfecto =====
    {
      id: "es-b1-3",
      level: "B1",
      number: 3,
      title: { es: "Cuando llegué, ya se había ido", sk: "Keď som prišiel, už odišla" },
      intro: {
        sk: "Predminulý čas (pretérito pluscuamperfecto) hovorí o tom, čo sa stalo ešte pred inou udalosťou v minulosti: „Cuando llegué a la estación, el tren ya había salido.“ (Keď som prišiel na stanicu, vlak už odišiel.) Tvorí sa z imperfekta slovesa haber a príčastia."
      },
      phrases: [
        { es: "Cuando llegué, la película ya había empezado.", sk: "Keď som prišiel / prišla, film sa už začal." },
        { es: "Nunca había visto el mar antes.", sk: "Nikdy predtým som nevidel(a) more." },
        { es: "Ya habíamos cenado cuando llamaste.", sk: "Keď si zavolal(a), už sme mali po večeri." },
        { es: "Me dijo que había perdido el tren.", sk: "Povedal mi, že zmeškal vlak." },
        { es: "No sabía que te habías mudado.", sk: "Nevedel(a) som, že si sa presťahoval(a)." },
        { es: "Ella ya se había ido.", sk: "Ona už odišla." },
        { es: "¿Habías estado aquí antes?", sk: "Bol(a) si tu už predtým?" },
        { es: "Cuando volvimos, alguien había abierto la puerta.", sk: "Keď sme sa vrátili, niekto už otvoril dvere." },
        { es: "Había estudiado mucho, pero no aprobé.", sk: "Veľa som sa učil(a), ale neprešiel / neprešla som." },
        { es: "Nunca habían comido comida peruana.", sk: "Nikdy predtým nejedli peruánske jedlo." },
        { es: "Todavía no había terminado cuando sonó el teléfono.", sk: "Ešte som nebol(a) hotový / hotová, keď zazvonil telefón." },
        { es: "Pensé que ya lo habías hecho.", sk: "Myslel(a) som, že si to už urobil(a)." },
        { es: "Al día siguiente supe que había ganado el premio.", sk: "Na druhý deň som sa dozvedel(a), že som vyhral(a) cenu." },
        { es: "Le había prometido que vendría.", sk: "Sľúbil(a) som mu, že prídem." }
      ],
      grammar: {
        title: { sk: "había + príčastie" },
        rows: [
          { es: "yo había hablado", sk: "ja som (už predtým) hovoril(a)" },
          { es: "tú habías comido", sk: "ty si (už predtým) jedol / jedla" },
          { es: "él / ella había salido", sk: "on / ona (už predtým) odišiel / odišla" },
          { es: "nosotros habíamos visto", sk: "my sme (už predtým) videli" },
          { es: "ellos / ustedes habían vuelto", sk: "oni sa (už predtým) vrátili, vy ste sa vrátili" },
          { es: "ya había… cuando…", sk: "už… keď…" },
          { es: "nunca había… antes", sk: "nikdy predtým som…" }
        ]
      },
      note: {
        sk: "Slovenčina predminulý čas takmer nepoužíva, stačí slovo „už“ alebo „predtým“: „Ya había comido.“ = Už som (predtým) jedol. Príčastia sú tie isté ako pri pretérito perfecto: hecho, dicho, visto, vuelto. Častá veta na skúške: „Nunca había visto algo así.“ (Nikdy predtým som nič také nevidel.)"
      },
      exercises: [
        { type: "fill", es: "Cuando llegué, el tren ya ___. (salir)", options: ["había salido", "ha salido", "salía", "sale"], answer: 0 },
        { type: "fill", es: "Nunca ___ el mar antes. (ver, yo)", options: ["había visto", "había vido", "habían visto", "haber visto"], answer: 0 },
        { type: "fill", es: "Ya ___ cuando llamaste. (cenar, nosotros)", options: ["habíamos cenado", "habíamos cenamos", "habíamos cenando", "cenaremos"], answer: 0 },
        { type: "fill", es: "No sabía que tú te ___. (mudar)", options: ["habías mudado", "había mudado", "habías mudando", "habías mudar"], answer: 0 },
        { type: "fill", es: "Pensé que ellos ya lo ___. (hacer)", options: ["habían hecho", "habían hacido", "habían haciendo", "hacían hecho"], answer: 0 },
        { type: "meaning", es: "Nunca habían comido comida peruana.", options: ["Nikdy predtým nejedli peruánske jedlo.", "Nikdy nebudú jesť peruánske jedlo.", "Práve jedia peruánske jedlo.", "Varili peruánske jedlo."], answer: 0 },
        { type: "meaning", es: "Me dijo que había perdido el tren.", options: ["Povedal mi, že zmeškal vlak.", "Povedal mi, že vlak mešká.", "Povedal mi, že ide vlakom.", "Povedal mi, aby som išiel vlakom."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Keď som prišiel, film sa už začal.“?" }, options: ["Cuando llegué, la película ya había empezado.", "Cuando llegué, la película ya ha empezado.", "Cuando llegué, la película ya había empieza.", "Cuando llegué, la película ya habían empezado."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Bol si tu už predtým?“" }, options: ["¿Habías estado aquí antes?", "¿Habías sido aquí antes?", "¿Habías estando aquí antes?", "¿Había estado tú aquí antes?"], answer: 0 },
        { type: "listen", es: "Pensé que ya lo habías hecho.", options: ["Myslel som, že si to už urobil.", "Myslím, že to urobíš.", "Urobil som to sám.", "Nevedel som, čo robíš."], answer: 0 }
      ]
    },

    // ===== Unit 4: the past tenses together =====
    {
      id: "es-b1-4",
      level: "B1",
      number: 4,
      title: { es: "¿Qué te pasó?", sk: "Čo sa ti stalo?" },
      intro: {
        sk: "Pri rozprávaní príbehu si minulé časy delia prácu: imperfecto opisuje okolnosti (kde sme boli, aké bolo počasie, čo sa práve dialo), indefinido rozpráva udalosti, ktoré posúvajú príbeh dopredu, a pluscuamperfecto to, čo sa stalo ešte predtým. Typický príbeh: „Estaba en el parque cuando de repente empezó a llover.“"
      },
      phrases: [
        { es: "¿Qué te pasó?", sk: "Čo sa ti stalo?" },
        { es: "Estaba en el parque cuando empezó a llover.", sk: "Bol(a) som v parku, keď začalo pršať." },
        { es: "Era tarde y no había nadie en la calle.", sk: "Bolo neskoro a na ulici nikto nebol." },
        { es: "De repente, se apagaron las luces.", sk: "Zrazu zhasli svetlá." },
        { es: "Mientras cocinaba, escuchaba la radio.", sk: "Kým som varil(a), počúval(a) som rádio." },
        { es: "Estaba durmiendo cuando sonó el teléfono.", sk: "Spal(a) som, keď zazvonil telefón." },
        { es: "Al final, todo salió bien.", sk: "Nakoniec všetko dobre dopadlo." },
        { es: "Hacía mucho calor, así que fuimos a la playa.", sk: "Bolo veľmi teplo, tak sme išli na pláž." },
        { es: "Cuando era estudiante, conocí a mi mejor amiga.", sk: "Keď som bol študent / bola študentka, spoznal(a) som svoju najlepšiu kamarátku." },
        { es: "Perdí el avión porque había mucho tráfico.", sk: "Zmeškal(a) som lietadlo, lebo boli veľké zápchy." },
        { es: "No fui a la fiesta porque estaba cansado.", sk: "Nešiel som na oslavu, lebo som bol unavený." },
        { es: "Primero desayunamos y luego salimos.", sk: "Najprv sme sa naraňajkovali a potom sme vyšli von." },
        { es: "¿Qué hacías cuando te llamé?", sk: "Čo si robil(a), keď som ti volal(a)?" },
        { es: "Te cuento lo que me pasó ayer.", sk: "Porozprávam ti, čo sa mi stalo včera." }
      ],
      grammar: {
        title: { sk: "Okolnosti, udalosti a to, čo bolo predtým" },
        rows: [
          { es: "Hacía sol y paseábamos por el centro.", sk: "Svietilo slnko a prechádzali sme sa po centre. (okolnosti: imperfecto)" },
          { es: "De repente, empezó a llover.", sk: "Zrazu začalo pršať. (udalosť: indefinido)" },
          { es: "Estaba cocinando cuando sonó el teléfono.", sk: "Práve som varil(a), keď zazvonil telefón." },
          { es: "Mientras yo leía, él dormía.", sk: "Kým som čítal(a), on spal." },
          { es: "Ya había anochecido.", sk: "Už sa zotmelo. (predtým: pluscuamperfecto)" },
          { es: "de repente · en ese momento · al final", sk: "zrazu · v tej chvíli · nakoniec" },
          { es: "primero · luego · después · al día siguiente", sk: "najprv · potom · neskôr · na druhý deň" }
        ]
      },
      note: {
        sk: "Otázka „Čo sa dialo?“ → imperfecto; „Čo sa stalo?“ → indefinido. „Estaba + gerundium“ opisuje dej, ktorý práve prebiehal, keď ho niečo prerušilo: „Estaba duchándome cuando llegaste.“ (Práve som sa sprchoval, keď si prišiel.) Pri rozprávaní pomáhajú slová „de repente“, „entonces“ a „al final“."
      },
      exercises: [
        { type: "fill", es: "Estaba en el parque cuando ___ a llover. (empezar)", options: ["empezó", "empezaba", "empieza", "empezaría"], answer: 0 },
        { type: "fill", es: "Mientras yo ___, él dormía. (leer)", options: ["leía", "leí", "leo", "leyó"], answer: 0 },
        { type: "fill", es: "Estaba ___ cuando sonó el teléfono. (dormir)", options: ["durmiendo", "dormiendo", "dormido", "dormía"], answer: 0 },
        { type: "fill", es: "Al final, todo ___ bien. (salir)", options: ["salió", "salía", "sale", "saldría"], answer: 0 },
        { type: "fill", es: "Era tarde y no ___ nadie en la calle. (haber)", options: ["había", "hubo", "hay", "habían"], answer: 0 },
        { type: "meaning", es: "De repente, se apagaron las luces.", options: ["Zrazu zhasli svetlá.", "Svetlá boli stále zapnuté.", "Pomaly sa rozsvietilo.", "Zhasni svetlo."], answer: 0 },
        { type: "meaning", es: "Mientras cocinaba, escuchaba la radio.", options: ["Kým som varil, počúval som rádio.", "Keď som navaril, zapol som rádio.", "Budem variť a počúvať rádio.", "Rádio hovorilo o varení."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Čo sa ti stalo?“" }, options: ["¿Qué te pasó?", "¿Qué pasaste?", "¿Qué te ha pasado ayer?", "¿Qué te pasado?"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Spal som, keď zazvonil telefón.“?" }, options: ["Estaba durmiendo cuando sonó el teléfono.", "Estaba dormiendo cuando sonó el teléfono.", "Dormí cuando sonaba el teléfono.", "Estuve dormido cuando sonaba el teléfono."], answer: 0 },
        { type: "listen", es: "Al final, todo salió bien.", options: ["Nakoniec všetko dobre dopadlo.", "Na začiatku bolo všetko zlé.", "Všetci odišli preč.", "Nakoniec sme odišli."], answer: 0 }
      ]
    },

    // ===== Unit 5: conditional =====
    {
      id: "es-b1-5",
      level: "B1",
      number: 5,
      title: { es: "Yo que tú, iría", sk: "Na tvojom mieste by som išiel" },
      intro: {
        sk: "Podmieňovací spôsob (condicional) sa tvorí z celého neurčitku a koncoviek -ía, -ías, -ía, -íamos, -ían: hablaría, comería, viviría. Slúži na rady („Yo que tú, iría al médico.“), zdvorilé prosby („¿Podría ayudarme?“) a želania („Me gustaría viajar.“)."
      },
      phrases: [
        { es: "Yo que tú, iría al médico.", sk: "Na tvojom mieste by som išiel / išla k lekárovi." },
        { es: "Deberías descansar más.", sk: "Mal(a) by si viac odpočívať." },
        { es: "¿Podría ayudarme, por favor?", sk: "Mohli by ste mi pomôcť, prosím?" },
        { es: "Me gustaría viajar a Japón.", sk: "Rád / rada by som cestoval(a) do Japonska." },
        { es: "¿Te importaría cerrar la ventana?", sk: "Nevadilo by ti zavrieť okno?" },
        { es: "Con más dinero, compraría una casa.", sk: "Keby som mal(a) viac peňazí, kúpil(a) by som si dom." },
        { es: "¿Qué harías en mi lugar?", sk: "Čo by si robil(a) na mojom mieste?" },
        { es: "Sería mejor salir temprano.", sk: "Bolo by lepšie vyraziť skoro." },
        { es: "No sabría qué decir.", sk: "Nevedel(a) by som, čo povedať." },
        { es: "¿Tendría una mesa para dos?", sk: "Mali by ste stôl pre dvoch?" },
        { es: "Nosotros preferiríamos ir en tren.", sk: "My by sme radšej išli vlakom." },
        { es: "Él dijo que vendría.", sk: "Povedal, že príde." },
        { es: "Podríamos ir al cine esta noche.", sk: "Mohli by sme ísť dnes večer do kina." },
        { es: "¿Me dirías la verdad?", sk: "Povedal(a) by si mi pravdu?" }
      ],
      grammar: {
        title: { sk: "Neurčitok + -ía, -ías, -ía, -íamos, -ían" },
        rows: [
          { es: "hablaría · comería · viviría", sk: "ja by som hovoril(a) · jedol / jedla · žil(a); aj on, ona, vy (zdvorilo)" },
          { es: "hablarías", sk: "ty by si hovoril(a)" },
          { es: "hablaríamos", sk: "my by sme hovorili" },
          { es: "hablarían", sk: "oni by hovorili, vy by ste hovorili" },
          { es: "tener → tendría · poder → podría · hacer → haría", sk: "nepravidelný kmeň ako v budúcom čase" },
          { es: "decir → diría · salir → saldría · querer → querría", sk: "povedal(a) by · vyšiel / vyšla by · chcel(a) by" },
          { es: "Yo que tú, + condicional", sk: "Na tvojom mieste by som…" },
          { es: "Deberías + infinitivo", sk: "Mal(a) by si…" }
        ]
      },
      note: {
        sk: "Nepravidelné kmene sú tie isté ako v budúcom čase (tendré → tendría, haré → haría). „Me gustaría“ znie zdvorilejšie ako „quiero“: v obchode alebo v reštaurácii je lepšie povedať „Me gustaría…“ alebo „Quería…“. Pozor na prízvuk: všetky tvary majú „í“."
      },
      exercises: [
        { type: "fill", es: "Yo que tú, ___ al médico. (ir)", options: ["iría", "iré", "fui", "vaya"], answer: 0 },
        { type: "fill", es: "¿___ ayudarme, por favor? (poder, usted)", options: ["Podría", "Podería", "Podríe", "Poderá"], answer: 0 },
        { type: "fill", es: "Me ___ viajar a Japón. (gustar)", options: ["gustaría", "gustarías", "gustaré", "gusto"], answer: 0 },
        { type: "fill", es: "¿Qué ___ tú en mi lugar? (hacer)", options: ["harías", "hacerías", "harás", "hacías"], answer: 0 },
        { type: "fill", es: "Con más tiempo libre, ellos ___ más. (salir)", options: ["saldrían", "salirían", "saldríamos", "salieran"], answer: 0 },
        { type: "meaning", es: "¿Te importaría cerrar la ventana?", options: ["Nevadilo by ti zavrieť okno?", "Prečo si zavrel okno?", "Zavri okno!", "Okno je zatvorené."], answer: 0 },
        { type: "meaning", es: "Sería mejor salir temprano.", options: ["Bolo by lepšie vyraziť skoro.", "Vyrazili sme skoro.", "Je neskoro vyraziť.", "Vyrazíme zajtra."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poradíte kamarátovi „Mal by si viac odpočívať.“?" }, options: ["Deberías descansar más.", "Deberías descansas más.", "Deberías a descansar más.", "Deberías descansado más."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate v reštaurácii „Mali by ste stôl pre dvoch?“" }, options: ["¿Tendría una mesa para dos?", "¿Tenería una mesa para dos?", "¿Tendría una mesa por dos?", "¿Tendrías una mesa por dos?"], answer: 0 },
        { type: "listen", es: "Me gustaría viajar a Japón.", options: ["Rád by som cestoval do Japonska.", "Cestoval som do Japonska.", "Nechcem cestovať do Japonska.", "Japonsko je ďaleko."], answer: 0 }
      ]
    },

    // ===== Unit 6: reported speech =====
    {
      id: "es-b1-6",
      level: "B1",
      number: 6,
      title: { es: "Me dijo que vendría", sk: "Povedal mi, že príde" },
      intro: {
        sk: "Nepriama reč (estilo indirecto) prerozpráva, čo niekto povedal. Ak je úvodné sloveso v prítomnom čase („dice que“), časy sa nemenia. Ak je v minulom čase („dijo que“), časy sa posúvajú: „Estoy cansado.“ → „Dijo que estaba cansado.“; „Iré mañana.“ → „Dijo que iría al día siguiente.“"
      },
      phrases: [
        { es: "Me dijo que vendría a las ocho.", sk: "Povedal(a) mi, že príde o ôsmej." },
        { es: "Dice que está cansada.", sk: "Hovorí, že je unavená." },
        { es: "Ana dijo que estaba enferma.", sk: "Ana povedala, že je chorá." },
        { es: "Me preguntó si quería un café.", sk: "Opýtal(a) sa ma, či chcem kávu." },
        { es: "Le pregunté dónde vivía.", sk: "Opýtal(a) som sa ho / jej, kde býva." },
        { es: "Nos dijeron que habían perdido el tren.", sk: "Povedali nám, že zmeškali vlak." },
        { es: "El médico dice que tengo que descansar.", sk: "Lekár hovorí, že musím odpočívať." },
        { es: "Me pide que la llame mañana.", sk: "Prosí ma, aby som jej zajtra zavolal(a)." },
        { es: "¿Qué te dijo?", sk: "Čo ti povedal(a)?" },
        { es: "Me contó que se iba a casar.", sk: "Povedal(a) mi, že sa bude ženiť / vydávať." },
        { es: "Dijo que lo haría al día siguiente.", sk: "Povedal(a), že to urobí na druhý deň." },
        { es: "Te repito que no es posible.", sk: "Opakujem ti, že to nie je možné." },
        { es: "Juan comentó que el examen había sido difícil.", sk: "Juan poznamenal, že skúška bola ťažká." },
        { es: "Me explicó que no podía venir.", sk: "Vysvetlil(a) mi, že nemôže prísť." }
      ],
      grammar: {
        title: { sk: "Posun časov po „dijo que“" },
        rows: [
          { es: "«Estoy cansado.» → Dijo que estaba cansado.", sk: "prítomný čas → imperfecto" },
          { es: "«Fui al cine.» → Dijo que había ido al cine.", sk: "indefinido → pluscuamperfecto" },
          { es: "«He terminado.» → Dijo que había terminado.", sk: "perfecto → pluscuamperfecto" },
          { es: "«Iré mañana.» → Dijo que iría al día siguiente.", sk: "budúci čas → condicional" },
          { es: "«¿Vienes?» → Me preguntó si venía.", sk: "otázka áno / nie → si (či)" },
          { es: "«¿Dónde vives?» → Me preguntó dónde vivía.", sk: "otázka s opytovacím slovom → to isté slovo" },
          { es: "«Llámame.» → Me pide que lo llame.", sk: "prosba alebo rozkaz → pedir que + konjunktív" },
          { es: "hoy → ese día · mañana → al día siguiente · aquí → allí", sk: "dnes → v ten deň · zajtra → na druhý deň · tu → tam" }
        ]
      },
      note: {
        sk: "V slovenčine sa čas v nepriamej reči nemení („Povedal, že je unavený.“), v španielčine sa po minulom čase posúva („Dijo que estaba cansado.“). Ak je úvodné sloveso v prítomnom čase alebo ak vec stále platí, posun nie je povinný: „Dice que viene mañana.“ (Hovorí, že príde zajtra.)"
      },
      exercises: [
        { type: "fill", es: "«Iré mañana.» → Dijo que ___ al día siguiente.", options: ["iría", "iré", "irá", "fuera"], answer: 0 },
        { type: "fill", es: "«Fui al cine.» → Me contó que ___ al cine.", options: ["había ido", "ha ido", "irá", "va"], answer: 0 },
        { type: "fill", es: "«¿Quieres un café?» → Me preguntó ___ quería un café.", options: ["si", "que", "qué", "cuando"], answer: 0 },
        { type: "fill", es: "«¿Dónde vives?» → Le pregunté dónde ___. (vivir, él)", options: ["vivía", "viva", "viviría", "vivió"], answer: 0 },
        { type: "fill", es: "«Llámame.» → Me pide que la ___. (llamar)", options: ["llame", "llamo", "llama", "llamaré"], answer: 0 },
        { type: "meaning", es: "Me explicó que no podía venir.", options: ["Vysvetlil mi, že nemôže prísť.", "Vysvetlil mi, ako prísť.", "Povedal, že príde.", "Nemôžem mu to vysvetliť."], answer: 0 },
        { type: "meaning", es: "Nos dijeron que habían perdido el tren.", options: ["Povedali nám, že zmeškali vlak.", "Povedali nám, že idú vlakom.", "Vlak nám ušiel.", "Opýtali sa nás na vlak."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate kamaráta „Čo ti povedal?“" }, options: ["¿Qué te dijo?", "¿Qué te dice ayer?", "¿Qué dijo te?", "¿Qué te dició?"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Opýtal som sa jej, kde býva.“?" }, options: ["Le pregunté dónde vivía.", "Le pregunté dónde viva.", "La pregunté dónde vivía ayer.", "Le pregunté si dónde vivía."], answer: 0 },
        { type: "listen", es: "Me dijo que vendría a las ocho.", options: ["Povedal mi, že príde o ôsmej.", "Prišiel o ôsmej.", "Povedal mi, aby som prišiel o ôsmej.", "Opýtal sa, o koľkej prídem."], answer: 0 }
      ]
    },

    // ===== Unit 7: cuando / para que + subjunctive =====
    {
      id: "es-b1-7",
      level: "B1",
      number: 7,
      title: { es: "Cuando tenga tiempo", sk: "Keď budem mať čas" },
      intro: {
        sk: "Keď „cuando“ hovorí o budúcnosti, nasleduje konjunktív, nie budúci čas: „Cuando tenga tiempo, te llamaré.“ (Keď budem mať čas, zavolám ti.) Konjunktív ide aj po „para que“ (aby), „antes de que“ (skôr ako) a „hasta que“ (kým), keď hovoria o budúcnosti."
      },
      phrases: [
        { es: "Cuando tenga tiempo, te llamaré.", sk: "Keď budem mať čas, zavolám ti." },
        { es: "Cuando termine la universidad, quiero viajar.", sk: "Keď skončím univerzitu, chcem cestovať." },
        { es: "Te aviso cuando llegue.", sk: "Dám ti vedieť, keď prídem." },
        { es: "Te lo digo para que lo sepas.", sk: "Hovorím ti to, aby si to vedel(a)." },
        { es: "Ahorro para comprarme un auto.", sk: "Šetrím, aby som si kúpil(a) auto." },
        { es: "Llámame antes de que salgas.", sk: "Zavolaj mi skôr, ako odídeš." },
        { es: "Espera aquí hasta que vuelva.", sk: "Počkaj tu, kým sa vrátim." },
        { es: "En cuanto sepa algo, te escribo.", sk: "Hneď ako sa niečo dozviem, napíšem ti." },
        { es: "Cuando era joven, vivía en Lima.", sk: "Keď som bol mladý / bola mladá, býval(a) som v Lime." },
        { es: "Habla más despacio para que te entiendan.", sk: "Hovor pomalšie, aby ti rozumeli." },
        { es: "Cuando seas mayor, lo entenderás.", sk: "Keď budeš starší / staršia, pochopíš to." },
        { es: "No me voy hasta que me pagues.", sk: "Neodídem, kým mi nezaplatíš." },
        { es: "Siempre ceno cuando llego a casa.", sk: "Vždy sa navečeriam, keď prídem domov." },
        { es: "Te dejo las llaves para que puedas entrar.", sk: "Nechám ti kľúče, aby si mohol / mohla vojsť." }
      ],
      grammar: {
        title: { sk: "cuando, para que, antes de que + konjunktív" },
        rows: [
          { es: "Cuando llegue a casa, te escribo.", sk: "Keď prídem domov, napíšem ti." },
          { es: "Cuando llego a casa, siempre ceno.", sk: "Keď prídem domov, vždy sa navečeriam. (zvyk: indikatív)" },
          { es: "Te lo explico para que lo entiendas.", sk: "Vysvetlím ti to, aby si to pochopil(a)." },
          { es: "Estudio para aprobar.", sk: "Učím sa, aby som prešiel / prešla. (ten istý podmet: neurčitok)" },
          { es: "Llámame antes de que salgas.", sk: "Zavolaj mi skôr, ako odídeš." },
          { es: "Espera aquí hasta que vuelva.", sk: "Počkaj tu, kým sa vrátim." },
          { es: "En cuanto sepa algo, te aviso.", sk: "Hneď ako sa niečo dozviem, dám ti vedieť." }
        ]
      },
      note: {
        sk: "Slovenčina tu používa budúci čas („keď budem mať“), španielčina konjunktív: nikdy nie „cuando tendré“. Ak „cuando“ hovorí o zvyku alebo o minulosti, ide indikatív: „Cuando era niño…“, „Cuando llego, ceno.“ Pri „para“ s tým istým podmetom stačí neurčitok: „Ahorro para viajar.“"
      },
      exercises: [
        { type: "fill", es: "Cuando ___ tiempo, te llamaré. (tener, yo)", options: ["tenga", "tendré", "tengo", "tenía"], answer: 0 },
        { type: "fill", es: "Te lo explico para que lo ___. (entender, tú)", options: ["entiendas", "entiendes", "entenderás", "entender"], answer: 0 },
        { type: "fill", es: "Ahorro para ___ un auto. (comprarse, yo)", options: ["comprarme", "que me compre", "me compro", "comprarse"], answer: 0 },
        { type: "fill", es: "Espera aquí hasta que ___. (volver, yo)", options: ["vuelva", "vuelvo", "volveré", "volví"], answer: 0 },
        { type: "fill", es: "Cuando ___ niño, vivía en Lima. (ser, yo)", options: ["era", "sea", "seré", "fuera"], answer: 0 },
        { type: "meaning", es: "En cuanto sepa algo, te escribo.", options: ["Hneď ako sa niečo dozviem, napíšem ti.", "Neviem nič, preto ti nepíšem.", "Napísal som ti všetko, čo viem.", "Vieš niečo nové?"], answer: 0 },
        { type: "meaning", es: "No me voy hasta que me pagues.", options: ["Neodídem, kým mi nezaplatíš.", "Odchádzam, lebo si mi zaplatil.", "Zaplatím ti, keď odídeš.", "Už odchádzam."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Dám ti vedieť, keď prídem.“?" }, options: ["Te aviso cuando llegue.", "Te aviso cuando llegaré.", "Te aviso cuando llegar.", "Te aviso cuando llegues yo."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Zavolaj mi skôr, ako odídeš.“?" }, options: ["Llámame antes de que salgas.", "Llámame antes de que sales.", "Llámame antes de salgas.", "Llámame antes que saldrás."], answer: 0 },
        { type: "listen", es: "Cuando seas mayor, lo entenderás.", options: ["Keď budeš starší, pochopíš to.", "Keď si bol mladší, nerozumel si.", "Si už dosť starý.", "Rozumieš mi?"], answer: 0 }
      ]
    },

    // ===== Unit 8: relative words and connectors to argue =====
    {
      id: "es-b1-8",
      level: "B1",
      number: 8,
      title: { es: "Por un lado…, por otro…", sk: "Na jednej strane…, na druhej strane…" },
      intro: {
        sk: "Na úrovni B1 treba vedieť vyjadriť názor a zdôvodniť ho: spájať vety vzťažnými slovami (que, donde, quien, lo que) a usporiadať argumenty spojkami (además, sin embargo, por eso, aunque). Tieto slová sa hodia do písomnej aj ústnej časti skúšky."
      },
      phrases: [
        { es: "Es el libro que te recomendé.", sk: "To je kniha, ktorú som ti odporučil(a)." },
        { es: "Esa es la ciudad donde nací.", sk: "To je mesto, kde som sa narodil(a)." },
        { es: "Lo que más me gusta es viajar.", sk: "To, čo mám najradšej, je cestovanie." },
        { es: "Es la persona con quien trabajo.", sk: "To je človek, s ktorým pracujem." },
        { es: "Por un lado, es caro; por otro, es muy cómodo.", sk: "Na jednej strane je to drahé, na druhej strane veľmi pohodlné." },
        { es: "Además, el transporte público es barato.", sk: "Okrem toho je verejná doprava lacná." },
        { es: "Sin embargo, hay algunos problemas.", sk: "Sú tu však niektoré problémy." },
        { es: "Aunque llueve, vamos a salir.", sk: "Hoci prší, pôjdeme von." },
        { es: "Estaba cansado, por eso me quedé en casa.", sk: "Bol som unavený, preto som zostal doma." },
        { es: "No tenía dinero, así que no fui.", sk: "Nemal(a) som peniaze, takže som nešiel / nešla." },
        { es: "En mi opinión, trabajar desde casa tiene ventajas.", sk: "Podľa mňa má práca z domu výhody." },
        { es: "Estoy de acuerdo contigo.", sk: "Súhlasím s tebou." },
        { es: "No estoy de acuerdo con esa idea.", sk: "Nesúhlasím s tou myšlienkou." },
        { es: "En resumen, creo que es una buena decisión.", sk: "Skrátka, myslím si, že je to dobré rozhodnutie." }
      ],
      grammar: {
        title: { sk: "Vzťažné slová a spojky" },
        rows: [
          { es: "el libro que leí", sk: "kniha, ktorú som čítal(a)" },
          { es: "la ciudad donde nací", sk: "mesto, kde som sa narodil(a)" },
          { es: "la persona con quien hablé", sk: "človek, s ktorým som hovoril(a)" },
          { es: "Lo que más me gusta es…", sk: "To, čo sa mi páči najviac, je…" },
          { es: "además · también", sk: "okrem toho · tiež" },
          { es: "sin embargo · aunque", sk: "avšak · hoci" },
          { es: "por eso · así que", sk: "preto · takže" },
          { es: "por un lado… por otro (lado)…", sk: "na jednej strane… na druhej strane…" },
          { es: "en resumen · en conclusión", sk: "skrátka · na záver" }
        ]
      },
      note: {
        sk: "„Que“ je najčastejšie vzťažné slovo pre ľudí aj veci („el chico que vino“, „la casa que compré“). Po predložke sa pri ľuďoch používa „quien“ alebo „el / la que“: „la amiga con quien viajé“. „Aunque“ s indikatívom znamená „hoci“ pri známej skutočnosti: „Aunque llueve, salgo.“ (Hoci prší, idem von.)"
      },
      exercises: [
        { type: "fill", es: "Es la ciudad ___ nací.", options: ["donde", "que", "quien", "cual"], answer: 0 },
        { type: "fill", es: "Lo ___ más me gusta es viajar.", options: ["que", "cual", "quien", "donde"], answer: 0 },
        { type: "fill", es: "Es la amiga con ___ viajé a Perú.", options: ["quien", "que", "donde", "cual"], answer: 0 },
        { type: "fill", es: "Estaba cansado, ___ me quedé en casa.", options: ["por eso", "sin embargo", "aunque", "además"], answer: 0 },
        { type: "fill", es: "___ llueve, vamos a salir.", options: ["Aunque", "Por eso", "Así que", "Además"], answer: 0 },
        { type: "meaning", es: "Sin embargo, hay algunos problemas.", options: ["Sú tu však niektoré problémy.", "Preto nie sú žiadne problémy.", "Okrem toho je všetko v poriadku.", "Máme veľa riešení."], answer: 0 },
        { type: "meaning", es: "Estoy de acuerdo contigo.", options: ["Súhlasím s tebou.", "Nesúhlasím s tebou.", "Mám s tebou stretnutie.", "Som s tebou doma."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Na jednej strane je to drahé, na druhej strane je to pohodlné.“?" }, options: ["Por un lado, es caro; por otro, es cómodo.", "Por un lado, es caro; por otra lado, es cómodo.", "De un lado, es caro; del otro, es cómodo.", "Por un lado es caro, por el otro que es cómodo."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „To, čo mám najradšej, je cestovanie.“?" }, options: ["Lo que más me gusta es viajar.", "El que más me gusta es viajar.", "Lo cual más me gusta es viajar.", "Que más me gusta es viajar."], answer: 0 },
        { type: "listen", es: "No tenía dinero, así que no fui.", options: ["Nemal som peniaze, takže som nešiel.", "Mal som peniaze, tak som išiel.", "Nemám peniaze, nepôjdem.", "Peniaze nie sú problém."], answer: 0 }
      ]
    }
  ];

  window.AppData.spanish = window.AppData.spanish || {};
  window.AppData.spanish.UNITS = (window.AppData.spanish.UNITS || []).concat(UNITS_B1);
})();
