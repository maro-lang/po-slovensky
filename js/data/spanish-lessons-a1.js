/*
 * data/spanish-lessons-a1.js — Spanish A1 lessons for Slovak speakers
 * (module "spanish", version 0.10.0).
 *
 * What it holds: AppData.spanish.UNITS, a list of 8 units. Each unit has:
 *   id / level / number  -> "es-a1-1", "A1", 1
 *   title                -> { es, sk } name of the unit
 *   intro                -> { sk } short explanation, in Slovak
 *   phrases              -> { es, sk } useful phrases; tapping one in the
 *                           app reads the Spanish aloud
 *   grammar              -> { title: { sk }, rows: [ { es, sk } ] } a small table
 *   note                 -> { sk } a tip shown under the grammar
 *   exercises            -> multiple-choice questions:
 *        type "meaning" : show a Spanish phrase, choose its Slovak meaning
 *        type "say"     : show a Slovak prompt, choose the Spanish phrase
 *        type "fill"    : complete a Spanish sentence ("___" marks the gap)
 *        type "listen"  : hear a Spanish word or phrase, choose what it is
 *     `answer` is the index of the right option (the app shuffles the options).
 *
 * The Spanish taught here is neutral Latin American Spanish: "tú" and
 * "ustedes", no "vosotros" and no "vos". Where Spain uses another word, it is
 * given in brackets with "Šp." (Španielsko), for example "el celular (Šp. el móvil)".
 *
 * Conventions: Spanish text is in fields called `es`, Slovak text in fields
 * called `sk`, so the quality-check scripts can find each language.
 *
 * Depends on: nothing. Used by js/screens-spanish.js and js/exercise-marks.js.
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  const UNITS = [
    // ===== Unit 1: greetings =====
    {
      id: "es-a1-1",
      level: "A1",
      number: 1,
      title: { es: "Saludos", sk: "Pozdravy" },
      intro: {
        sk: "Ako pozdraviť, rozlúčiť sa a poďakovať. Ako v slovenčine, aj v španielčine je neformálne oslovenie (tú = ty) a zdvorilé (usted = vy)."
      },
      phrases: [
        { es: "¡Hola!", sk: "Ahoj! / Dobrý deň! (pri stretnutí)" },
        { es: "Buenos días.", sk: "Dobré ráno. / Dobrý deň. (do obeda)" },
        { es: "Buenas tardes.", sk: "Dobrý deň. (popoludní)" },
        { es: "Buenas noches.", sk: "Dobrý večer. / Dobrú noc." },
        { es: "Adiós.", sk: "Dovidenia. / Zbohom." },
        { es: "Hasta luego.", sk: "Uvidíme sa. / Zatiaľ ahoj." },
        { es: "Hasta mañana.", sk: "Do zajtra." },
        { es: "Gracias.", sk: "Ďakujem." },
        { es: "Muchas gracias.", sk: "Ďakujem pekne." },
        { es: "De nada.", sk: "Nemáte / Nemáš za čo." },
        { es: "Por favor.", sk: "Prosím. (keď o niečo žiadam)" },
        { es: "Perdón. / Disculpe.", sk: "Prepáčte." },
        { es: "Sí. / No.", sk: "Áno. / Nie." },
        { es: "¿Cómo estás?", sk: "Ako sa máš?" },
        { es: "¿Cómo está usted?", sk: "Ako sa máte?" },
        { es: "Bien, gracias. ¿Y tú?", sk: "Dobre, ďakujem. A ty?" }
      ],
      grammar: {
        title: { sk: "Ako osloviť: tú, usted, ustedes" },
        rows: [
          { es: "tú", sk: "ty — priatelia, rodina, mladí ľudia" },
          { es: "usted", sk: "vy — jeden človek, zdvorilo (úrad, starší človek)" },
          { es: "ustedes", sk: "vy — viac ľudí, zdvorilo aj neformálne" }
        ]
      },
      note: {
        sk: "V Latinskej Amerike sa „ustedes“ používa pre každú skupinu ľudí, aj pre kamarátov. V Španielsku sa kamarátom hovorí „vosotros“, ale tento kurz ho neučí. Otázka a zvolanie sa v španielčine píšu aj s obráteným znamienkom na začiatku: ¿Cómo estás? ¡Hola!"
      },
      exercises: [
        { type: "say", prompt: { sk: "Ako sa povie „ďakujem“?" }, options: ["Gracias.", "Por favor.", "De nada.", "Perdón."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa povie „do zajtra“?" }, options: ["Hasta mañana.", "Hasta luego.", "Buenas noches.", "Buenos días."], answer: 0 },
        { type: "meaning", es: "De nada.", options: ["Nemáš za čo.", "Nič.", "Prepáčte.", "Prosím, podajte mi to."], answer: 0 },
        { type: "meaning", es: "¿Cómo está usted?", options: ["Ako sa máte?", "Ako sa voláte?", "Odkiaľ ste?", "Kde ste?"], answer: 0 },
        { type: "fill", es: "Bien, gracias. ¿Y ___?", options: ["tú", "yo", "usted es", "sí"], answer: 0 },
        { type: "say", prompt: { sk: "Je 15:00 a vchádzate do obchodu. Čo poviete?" }, options: ["Buenas tardes.", "Buenos días.", "Buenas noches.", "Hasta mañana."], answer: 0 },
        { type: "listen", es: "Hasta luego.", options: ["Uvidíme sa.", "Dobrý deň.", "Ďakujem.", "Ako sa máš?"], answer: 0 },
        { type: "say", prompt: { sk: "Oslovujete pani na úrade. Ako sa jej opýtate, ako sa má?" }, options: ["¿Cómo está usted?", "¿Cómo estás?", "¿Y tú?", "¿Cómo están ustedes?"], answer: 0 }
      ]
    },

    // ===== Unit 2: introducing yourself (ser) =====
    {
      id: "es-a1-2",
      level: "A1",
      number: 2,
      title: { es: "Presentarse", sk: "Predstavenie" },
      intro: {
        sk: "Ako povedať, ako sa voláte, odkiaľ ste a akým jazykom hovoríte. Pomôže vám sloveso ser (byť)."
      },
      phrases: [
        { es: "¿Cómo te llamas?", sk: "Ako sa voláš?" },
        { es: "¿Cómo se llama usted?", sk: "Ako sa voláte?" },
        { es: "Me llamo Ana.", sk: "Volám sa Ana." },
        { es: "Mucho gusto.", sk: "Teší ma." },
        { es: "Encantado. / Encantada.", sk: "Teší ma. (hovorí muž / žena)" },
        { es: "¿De dónde eres?", sk: "Odkiaľ si?" },
        { es: "Soy de Eslovaquia.", sk: "Som zo Slovenska." },
        { es: "Soy eslovaco. / Soy eslovaca.", sk: "Som Slovák. / Som Slovenka." },
        { es: "Vivo en Bratislava.", sk: "Bývam v Bratislave." },
        { es: "Hablo un poco de español.", sk: "Hovorím trochu po španielsky." },
        { es: "No entiendo.", sk: "Nerozumiem." },
        { es: "¿Puedes repetir, por favor?", sk: "Môžeš to zopakovať, prosím?" },
        { es: "Más despacio, por favor.", sk: "Pomalšie, prosím." },
        { es: "¿Hablas inglés?", sk: "Hovoríš po anglicky?" }
      ],
      grammar: {
        title: { sk: "Sloveso ser (byť) — kto som, odkiaľ som" },
        rows: [
          { es: "yo soy", sk: "ja som" },
          { es: "tú eres", sk: "ty si" },
          { es: "él / ella / usted es", sk: "on / ona je, vy ste (zdvorilo)" },
          { es: "nosotros / nosotras somos", sk: "my sme" },
          { es: "ellos / ellas / ustedes son", sk: "oni / ony sú, vy ste" }
        ]
      },
      note: {
        sk: "Ako v slovenčine, aj v španielčine sa osobné zámeno často vynecháva: „Soy de Eslovaquia“ = „Som zo Slovenska“. Prídavné mená národnosti majú mužský tvar na -o a ženský na -a: eslovaco, eslovaca. Národnosti a jazyky sa píšu s malým písmenom: español, inglés."
      },
      exercises: [
        { type: "fill", es: "Yo ___ de Eslovaquia.", options: ["soy", "eres", "es", "son"], answer: 0 },
        { type: "fill", es: "¿De dónde ___ tú?", options: ["eres", "soy", "es", "somos"], answer: 0 },
        { type: "fill", es: "Nosotros ___ eslovacos.", options: ["somos", "son", "soy", "es"], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa povie „Ako sa voláš?“" }, options: ["¿Cómo te llamas?", "¿Cómo estás?", "¿De dónde eres?", "¿Hablas inglés?"], answer: 0 },
        { type: "say", prompt: { sk: "Žena hovorí: „Som Slovenka.“" }, options: ["Soy eslovaca.", "Soy eslovaco.", "Es eslovaca.", "Soy Eslovaquia."], answer: 0 },
        { type: "meaning", es: "No entiendo.", options: ["Nerozumiem.", "Neviem.", "Nepočujem.", "Nemám čas."], answer: 0 },
        { type: "meaning", es: "Más despacio, por favor.", options: ["Pomalšie, prosím.", "Ešte raz, prosím.", "Hlasnejšie, prosím.", "Viac, prosím."], answer: 0 },
        { type: "listen", es: "Mucho gusto.", options: ["Teší ma.", "Ďakujem pekne.", "Veľa šťastia.", "Dobrú chuť."], answer: 0 },
        { type: "fill", es: "Ella ___ de México.", options: ["es", "eres", "soy", "son"], answer: 0 }
      ]
    },

    // ===== Unit 3: numbers and age (tener) =====
    {
      id: "es-a1-3",
      level: "A1",
      number: 3,
      title: { es: "Números y edad", sk: "Čísla a vek" },
      intro: {
        sk: "Čísla od 0 do 20 a ako povedať, koľko máte rokov a aké máte telefónne číslo. Vek sa hovorí so slovesom tener (mať), presne ako po slovensky."
      },
      phrases: [
        { es: "cero, uno, dos, tres", sk: "0, 1, 2, 3" },
        { es: "cuatro, cinco, seis", sk: "4, 5, 6" },
        { es: "siete, ocho, nueve, diez", sk: "7, 8, 9, 10" },
        { es: "once, doce, trece, catorce, quince", sk: "11, 12, 13, 14, 15" },
        { es: "dieciséis, diecisiete, dieciocho", sk: "16, 17, 18" },
        { es: "diecinueve, veinte", sk: "19, 20" },
        { es: "¿Cuántos años tienes?", sk: "Koľko máš rokov?" },
        { es: "Tengo treinta años.", sk: "Mám tridsať rokov." },
        { es: "Mi hermana tiene doce años.", sk: "Moja sestra má dvanásť rokov." },
        { es: "¿Cuál es tu número de teléfono?", sk: "Aké je tvoje telefónne číslo?" },
        { es: "Mi número es el nueve, cero, cinco…", sk: "Moje číslo je deväť, nula, päť…" },
        { es: "¿Tienes tiempo?", sk: "Máš čas?" },
        { es: "No tengo tiempo.", sk: "Nemám čas." }
      ],
      grammar: {
        title: { sk: "Sloveso tener (mať)" },
        rows: [
          { es: "yo tengo", sk: "ja mám" },
          { es: "tú tienes", sk: "ty máš" },
          { es: "él / ella / usted tiene", sk: "on / ona má, vy máte (zdvorilo)" },
          { es: "nosotros / nosotras tenemos", sk: "my máme" },
          { es: "ellos / ellas / ustedes tienen", sk: "oni / ony majú, vy máte" }
        ]
      },
      note: {
        sk: "„Uno“ sa pred podstatným menom skracuje: un año (jeden rok), una hermana (jedna sestra). Telefónne čísla sa často čítajú po jednej alebo po dvoch číslach. Pozor na „siete“ (7) a „diez“ (10): v španielčine sa „z“ v Latinskej Amerike vyslovuje ako „s“."
      },
      exercises: [
        { type: "listen", es: "siete", options: ["7", "6", "17", "70"], answer: 0 },
        { type: "listen", es: "quince", options: ["15", "5", "50", "14"], answer: 0 },
        { type: "listen", es: "doce", options: ["12", "2", "20", "10"], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa povie „Mám dvadsať rokov.“?" }, options: ["Tengo veinte años.", "Soy veinte años.", "Tengo doce años.", "Tienes veinte años."], answer: 0 },
        { type: "fill", es: "¿Cuántos años ___ tú?", options: ["tienes", "tengo", "tiene", "eres"], answer: 0 },
        { type: "fill", es: "Mis padres ___ dos autos.", options: ["tienen", "tiene", "tenemos", "son"], answer: 0 },
        { type: "meaning", es: "No tengo tiempo.", options: ["Nemám čas.", "Nemám rád počasie.", "Nemám peniaze.", "Neviem, koľko je hodín."], answer: 0 },
        { type: "say", prompt: { sk: "Ktoré číslo je 9?" }, options: ["nueve", "nuevo", "noche", "diez"], answer: 0 }
      ]
    },

    // ===== Unit 4: family (articles, gender, possessives) =====
    {
      id: "es-a1-4",
      level: "A1",
      number: 4,
      title: { es: "La familia", sk: "Rodina" },
      intro: {
        sk: "Členovia rodiny a prvé kroky so členmi: španielčina má pred podstatnými menami člen (el, la, un, una), ktorý slovenčina nemá."
      },
      phrases: [
        { es: "el padre / la madre", sk: "otec / matka" },
        { es: "los padres", sk: "rodičia" },
        { es: "el hermano / la hermana", sk: "brat / sestra" },
        { es: "el hijo / la hija", sk: "syn / dcéra" },
        { es: "el esposo / la esposa", sk: "manžel / manželka" },
        { es: "el abuelo / la abuela", sk: "starý otec / stará mama" },
        { es: "el novio / la novia", sk: "priateľ / priateľka (partner)" },
        { es: "Tengo dos hermanos.", sk: "Mám dvoch súrodencov. / Mám dvoch bratov." },
        { es: "Mi madre se llama Eva.", sk: "Moja mama sa volá Eva." },
        { es: "¿Tienes hijos?", sk: "Máš deti?" },
        { es: "No, no tengo hijos.", sk: "Nie, nemám deti." },
        { es: "Mis abuelos viven en Košice.", sk: "Moji starí rodičia bývajú v Košiciach." },
        { es: "Es mi hermana menor.", sk: "To je moja mladšia sestra." }
      ],
      grammar: {
        title: { sk: "Členy a privlastňovacie zámená" },
        rows: [
          { es: "el hermano · los hermanos", sk: "mužský rod: určitý člen (ten brat, tí bratia)" },
          { es: "la hermana · las hermanas", sk: "ženský rod: určitý člen (tá sestra, tie sestry)" },
          { es: "un hermano · una hermana", sk: "neurčitý člen (nejaký brat, nejaká sestra)" },
          { es: "mi / mis", sk: "môj, moja, moje / moji, moje" },
          { es: "tu / tus", sk: "tvoj, tvoja, tvoje / tvoji, tvoje" },
          { es: "su / sus", sk: "jeho, jej, váš (zdvorilo), ich" }
        ]
      },
      note: {
        sk: "Slová na -o sú väčšinou mužského rodu (el libro), slová na -a ženského (la casa). Množné číslo sa tvorí pridaním -s alebo -es: el hijo → los hijos, el país → los países. Mužský tvar v množnom čísle môže znamenať aj zmiešanú skupinu: los hermanos = bratia alebo súrodenci, los padres = rodičia."
      },
      exercises: [
        { type: "fill", es: "___ madre se llama Eva.", options: ["Mi", "Mis", "Me", "Yo"], answer: 0 },
        { type: "fill", es: "Tengo ___ hermana.", options: ["una", "un", "el", "los"], answer: 0 },
        { type: "fill", es: "___ abuelos viven en Košice.", options: ["Mis", "Mi", "La", "El"], answer: 0 },
        { type: "meaning", es: "los padres", options: ["rodičia", "otcovia a synovia", "starí rodičia", "bratia"], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa povie „dcéra“?" }, options: ["la hija", "el hijo", "la hermana", "la abuela"], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Máš deti?“" }, options: ["¿Tienes hijos?", "¿Eres hijo?", "¿Tienes padres?", "¿Cómo te llamas?"], answer: 0 },
        { type: "listen", es: "la abuela", options: ["stará mama", "starý otec", "sestra", "matka"], answer: 0 },
        { type: "fill", es: "¿Cómo se llama ___ hermano?", options: ["tu", "tus", "tú", "te"], answer: 0 }
      ]
    },

    // ===== Unit 5: in the city (estar, hay) =====
    {
      id: "es-a1-5",
      level: "A1",
      number: 5,
      title: { es: "En la ciudad", sk: "V meste" },
      intro: {
        sk: "Ako sa opýtať na cestu a povedať, kde niečo je. Na miesto sa používa sloveso estar (byť niekde) a na to, či niečo existuje, slovo hay (je, sú, nachádza sa)."
      },
      phrases: [
        { es: "¿Dónde está la estación?", sk: "Kde je stanica?" },
        { es: "Está cerca.", sk: "Je to blízko." },
        { es: "Está lejos.", sk: "Je to ďaleko." },
        { es: "a la derecha / a la izquierda", sk: "doprava / doľava" },
        { es: "Siga derecho. (Šp. todo recto)", sk: "Choďte rovno." },
        { es: "¿Hay un supermercado cerca?", sk: "Je tu blízko nejaký supermarket?" },
        { es: "Hay una farmacia en la esquina.", sk: "Na rohu je lekáreň." },
        { es: "El museo está al lado del parque.", sk: "Múzeum je vedľa parku." },
        { es: "¿Cómo llego al centro?", sk: "Ako sa dostanem do centra?" },
        { es: "Tome el autobús número cinco.", sk: "Choďte autobusom číslo päť." },
        { es: "¿Dónde está el baño?", sk: "Kde je toaleta?" },
        { es: "Estoy en el hotel.", sk: "Som v hoteli." },
        { es: "¿Estás en casa?", sk: "Si doma?" }
      ],
      grammar: {
        title: { sk: "Sloveso estar (byť niekde, byť nejaký) a hay" },
        rows: [
          { es: "yo estoy", sk: "ja som" },
          { es: "tú estás", sk: "ty si" },
          { es: "él / ella / usted está", sk: "on / ona je, vy ste (zdvorilo)" },
          { es: "nosotros / nosotras estamos", sk: "my sme" },
          { es: "ellos / ellas / ustedes están", sk: "oni / ony sú, vy ste" },
          { es: "hay", sk: "je, sú, nachádza sa (rovnaký tvar pre jedno aj viac)" }
        ]
      },
      note: {
        sk: "Španielčina má dve slovesá „byť“. Ser hovorí, kto alebo čo niečo je (Soy Ana. Es un museo.). Estar hovorí, kde niečo je a ako sa niekto má (Está cerca. Estoy bien.). Hay hovorí, že niečo existuje: Hay un banco. = Je tu banka. Na vec, ktorú poznáme, sa pýtame s estar: ¿Dónde está el banco?"
      },
      exercises: [
        { type: "fill", es: "¿Dónde ___ la estación?", options: ["está", "es", "hay", "estoy"], answer: 0 },
        { type: "fill", es: "___ una farmacia en la esquina.", options: ["Hay", "Está", "Es", "Son"], answer: 0 },
        { type: "fill", es: "Nosotros ___ en el hotel.", options: ["estamos", "somos", "están", "hay"], answer: 0 },
        { type: "fill", es: "Yo ___ Ana. Soy de Eslovaquia.", options: ["soy", "estoy", "hay", "es"], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa povie „doľava“?" }, options: ["a la izquierda", "a la derecha", "derecho", "cerca"], answer: 0 },
        { type: "meaning", es: "Está lejos.", options: ["Je to ďaleko.", "Je to blízko.", "Je to vľavo.", "Je to zatvorené."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate, kde je toaleta?" }, options: ["¿Dónde está el baño?", "¿Hay un baño?", "¿Cómo llego al centro?", "¿Dónde estás?"], answer: 0 },
        { type: "listen", es: "¿Cómo llego al centro?", options: ["Ako sa dostanem do centra?", "Kde je stanica?", "Je centrum ďaleko?", "Máte mapu centra?"], answer: 0 }
      ]
    },

    // ===== Unit 6: at the café (querer) =====
    {
      id: "es-a1-6",
      level: "A1",
      number: 6,
      title: { es: "En el café", sk: "V kaviarni" },
      intro: {
        sk: "Ako si objednať jedlo a pitie, opýtať sa na cenu a zaplatiť. Pomôže vám sloveso querer (chcieť) a zdvorilé „quisiera“ (chcel by som)."
      },
      phrases: [
        { es: "Un café, por favor.", sk: "Jednu kávu, prosím." },
        { es: "Quisiera un agua sin gas.", sk: "Chcel(a) by som neperlivú vodu." },
        { es: "¿Qué quieres tomar?", sk: "Čo si dáš na pitie?" },
        { es: "Para mí, una ensalada.", sk: "Pre mňa šalát." },
        { es: "Un té con leche, sin azúcar.", sk: "Čaj s mliekom, bez cukru." },
        { es: "¿Cuánto cuesta?", sk: "Koľko to stojí?" },
        { es: "Cuesta tres euros.", sk: "Stojí to tri eurá." },
        { es: "La cuenta, por favor.", sk: "Účet, prosím." },
        { es: "¿Puedo pagar con tarjeta?", sk: "Môžem platiť kartou?" },
        { es: "¿Tienen menú del día?", sk: "Máte denné menu?" },
        { es: "Está muy rico.", sk: "Je to veľmi chutné." },
        { es: "Tengo hambre. / Tengo sed.", sk: "Som hladný. / Som smädný." }
      ],
      grammar: {
        title: { sk: "Sloveso querer (chcieť)" },
        rows: [
          { es: "yo quiero", sk: "ja chcem" },
          { es: "tú quieres", sk: "ty chceš" },
          { es: "él / ella / usted quiere", sk: "on / ona chce, vy chcete (zdvorilo)" },
          { es: "nosotros / nosotras queremos", sk: "my chceme" },
          { es: "ellos / ellas / ustedes quieren", sk: "oni / ony chcú, vy chcete" },
          { es: "yo quisiera", sk: "chcel(a) by som — zdvorilejšie" }
        ]
      },
      note: {
        sk: "V slovese querer sa v prízvučnej slabike mení „e“ na „ie“: quiero, quieres, ale queremos. Hlad a smäd sa hovoria so slovesom tener: tengo hambre = doslova „mám hlad“. Slovom „la cuenta“ si pýtate účet; čašník ho zvyčajne neprinesie, kým oň nepožiadate."
      },
      exercises: [
        { type: "fill", es: "Yo ___ un café, por favor.", options: ["quiero", "quiere", "queremos", "quieren"], answer: 0 },
        { type: "fill", es: "¿Qué ___ tomar tú?", options: ["quieres", "quiero", "queremos", "quiere"], answer: 0 },
        { type: "fill", es: "Nosotros ___ el menú del día.", options: ["queremos", "quieren", "quiero", "quieres"], answer: 0 },
        { type: "say", prompt: { sk: "Ako si vypýtate účet?" }, options: ["La cuenta, por favor.", "La carta, por favor.", "¿Cuánto cuesta?", "Para mí, un café."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Som smädný.“?" }, options: ["Tengo sed.", "Tengo hambre.", "Soy sed.", "Estoy sed."], answer: 0 },
        { type: "meaning", es: "¿Puedo pagar con tarjeta?", options: ["Môžem platiť kartou?", "Môžem platiť v hotovosti?", "Máte kartu?", "Kde je bankomat?"], answer: 0 },
        { type: "meaning", es: "sin azúcar", options: ["bez cukru", "s cukrom", "bez mlieka", "málo soli"], answer: 0 },
        { type: "listen", es: "Cuesta tres euros.", options: ["Stojí to tri eurá.", "Stojí to trinásť eur.", "Stojí to tridsať eur.", "Stojí to dve eurá."], answer: 0 }
      ]
    },

    // ===== Unit 7: my day (regular present, time) =====
    {
      id: "es-a1-7",
      level: "A1",
      number: 7,
      title: { es: "Mi día", sk: "Môj deň" },
      intro: {
        sk: "Ako rozprávať o bežnom dni a o čase. Pravidelné slovesá v prítomnom čase majú tri skupiny podľa koncovky: -ar, -er, -ir."
      },
      phrases: [
        { es: "¿Qué hora es?", sk: "Koľko je hodín?" },
        { es: "Es la una.", sk: "Je jedna hodina." },
        { es: "Son las tres y media.", sk: "Je pol štvrtej." },
        { es: "Me levanto a las siete.", sk: "Vstávam o siedmej." },
        { es: "Trabajo en una oficina.", sk: "Pracujem v kancelárii." },
        { es: "Como a la una.", sk: "Obedujem o jednej." },
        { es: "Estudio español por la tarde.", sk: "Popoludní sa učím po španielsky." },
        { es: "Ceno con mi familia.", sk: "Večeriam s rodinou." },
        { es: "Hoy es lunes.", sk: "Dnes je pondelok." },
        { es: "Los sábados no trabajo.", sk: "V sobotu nepracujem." },
        { es: "lunes, martes, miércoles, jueves", sk: "pondelok, utorok, streda, štvrtok" },
        { es: "viernes, sábado, domingo", sk: "piatok, sobota, nedeľa" }
      ],
      grammar: {
        title: { sk: "Pravidelné slovesá: hablar (hovoriť), comer (jesť), vivir (bývať)" },
        rows: [
          { es: "hablo · como · vivo", sk: "ja" },
          { es: "hablas · comes · vives", sk: "ty" },
          { es: "habla · come · vive", sk: "on, ona, vy (zdvorilo)" },
          { es: "hablamos · comemos · vivimos", sk: "my" },
          { es: "hablan · comen · viven", sk: "oni, ony, vy" }
        ]
      },
      note: {
        sk: "Dni a mesiace sa píšu s malým písmenom: lunes, enero. „V pondelok“ sa povie „el lunes“, „každý pondelok“ zas „los lunes“. Pri čase: „Es la una“ (jedna hodina), ale „Son las dos, las tres…“ (od dvoch ďalej množné číslo)."
      },
      exercises: [
        { type: "fill", es: "Yo ___ en una oficina.", options: ["trabajo", "trabaja", "trabajas", "trabajan"], answer: 0 },
        { type: "fill", es: "¿Dónde ___ tú?", options: ["vives", "vivo", "vive", "vivimos"], answer: 0 },
        { type: "fill", es: "Nosotros ___ a la una.", options: ["comemos", "comen", "como", "comes"], answer: 0 },
        { type: "fill", es: "___ las cuatro.", options: ["Son", "Es", "Está", "Hay"], answer: 0 },
        { type: "meaning", es: "Hoy es miércoles.", options: ["Dnes je streda.", "Dnes je štvrtok.", "Dnes je utorok.", "Zajtra je streda."], answer: 0 },
        { type: "say", prompt: { sk: "Ako sa opýtate „Koľko je hodín?“" }, options: ["¿Qué hora es?", "¿Cuántas horas?", "¿Qué día es hoy?", "¿A qué hora?"], answer: 0 },
        { type: "listen", es: "viernes", options: ["piatok", "štvrtok", "sobota", "nedeľa"], answer: 0 },
        { type: "fill", es: "Ellos ___ español.", options: ["hablan", "habla", "hablamos", "hablas"], answer: 0 }
      ]
    },

    // ===== Unit 8: free time (gustar, ir) =====
    {
      id: "es-a1-8",
      level: "A1",
      number: 8,
      title: { es: "Tiempo libre", sk: "Voľný čas" },
      intro: {
        sk: "Ako povedať, čo máte radi, a ako sa dohodnúť na programe. Sloveso gustar funguje rovnako ako slovenské „páčiť sa“."
      },
      phrases: [
        { es: "Me gusta leer.", sk: "Rád / Rada čítam." },
        { es: "Me gustan los gatos.", sk: "Páčia sa mi mačky. / Mám rád mačky." },
        { es: "No me gusta el fútbol.", sk: "Nemám rád futbal." },
        { es: "¿Te gusta bailar?", sk: "Rád / Rada tancuješ?" },
        { es: "Escucho música.", sk: "Počúvam hudbu." },
        { es: "Juego al tenis.", sk: "Hrám tenis." },
        { es: "¿Qué haces el fin de semana?", sk: "Čo robíš cez víkend?" },
        { es: "Voy al cine.", sk: "Idem do kina." },
        { es: "Vamos a la playa el sábado.", sk: "V sobotu ideme na pláž." },
        { es: "Voy a cocinar.", sk: "Idem variť. / Budem variť." },
        { es: "¿Quieres ir al parque?", sk: "Chceš ísť do parku?" },
        { es: "¡Claro! / ¡Qué bien!", sk: "Jasné! / To je super!" }
      ],
      grammar: {
        title: { sk: "Gustar (páčiť sa) a ir (ísť)" },
        rows: [
          { es: "me gusta el café · me gustan los gatos", sk: "páči sa mi káva · páčia sa mi mačky" },
          { es: "te gusta · le gusta", sk: "páči sa ti · páči sa mu, jej, vám (zdvorilo)" },
          { es: "nos gusta · les gusta", sk: "páči sa nám · páči sa im, vám" },
          { es: "voy · vas · va", sk: "idem · ideš · ide" },
          { es: "vamos · van", sk: "ideme · idú, idete" },
          { es: "voy a + infinitivo", sk: "chystám sa niečo urobiť (blízka budúcnosť); infinitivo = neurčitok" }
        ]
      },
      note: {
        sk: "Pri gustar je podmetom vec, ktorá sa páči, ako v slovenčine: Me gusta el libro = Páči sa mi kniha; Me gustan los libros = Páčia sa mi knihy. „A“ + „el“ sa spája do „al“: voy al cine, ale voy a la playa. „Voy a + sloveso“ je najjednoduchší spôsob, ako hovoriť o budúcnosti."
      },
      exercises: [
        { type: "fill", es: "Me ___ los gatos.", options: ["gustan", "gusta", "gusto", "gustas"], answer: 0 },
        { type: "fill", es: "¿Te ___ bailar?", options: ["gusta", "gustan", "gustas", "gusto"], answer: 0 },
        { type: "fill", es: "Voy ___ cine.", options: ["al", "a el", "a la", "en"], answer: 0 },
        { type: "fill", es: "Nosotros ___ a la playa.", options: ["vamos", "van", "voy", "va"], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Nemám rád futbal.“?" }, options: ["No me gusta el fútbol.", "No gusto el fútbol.", "No me gustan el fútbol.", "Me no gusta el fútbol."], answer: 0 },
        { type: "say", prompt: { sk: "Ako poviete „Budem variť.“ (chystám sa)?" }, options: ["Voy a cocinar.", "Voy cocinar.", "Cocino mañana.", "Vamos a la cocina."], answer: 0 },
        { type: "meaning", es: "¿Qué haces el fin de semana?", options: ["Čo robíš cez víkend?", "Kde si bol cez víkend?", "Kedy je víkend?", "Čo budeš robiť zajtra?"], answer: 0 },
        { type: "listen", es: "¿Quieres ir al parque?", options: ["Chceš ísť do parku?", "Si v parku?", "Páči sa ti park?", "Kde je park?"], answer: 0 }
      ]
    }
  ];

  window.AppData.spanish = window.AppData.spanish || {};
  window.AppData.spanish.UNITS = UNITS;
})();
