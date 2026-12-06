/*
 * data/spanish-vocabulary-a1.js — A1 vocabulary of the Spanish course for
 * Slovak speakers (version 0.10.1). GENERATED FILE: do not edit by hand;
 * change herramientas/vocabulario/espanol-a1.txt and run build_spanish_vocab.py.
 *
 * What it holds: AppData.spanish.DECKS, the Slovak A1 decks turned round:
 *   { id: "es-food", level: "A1", icon, title: { sk, es },
 *     cards: [ { sk: "chlieb", es: "el pan", icon: "🍞",
 *                ex: [ { es, sk }, { es, sk }, { es, sk } ] } ] }
 * The learner sees `sk` and recalls `es`. Pictures and examples are the ones
 * of the Slovak decks. Card review state is saved under "<deck id>:<sk>"
 * (see srs.js), so it never mixes with the Slovak decks.
 *
 * Depends on: nothing. Used by js/screens-spanish-vocab.js.
 */

window.AppData = window.AppData || {};
window.AppData.spanish = window.AppData.spanish || {};
window.AppData.spanish.DECKS = [
 {
  "id": "es-food",
  "level": "A1",
  "icon": "🍽️",
  "title": {
   "sk": "Jedlo a pitie",
   "es": "Comida y bebida"
  },
  "cards": [
   {
    "sk": "chlieb",
    "es": "el pan",
    "ex": [
     {
      "es": "Compraré pan.",
      "sk": "Kúpim chlieb."
     },
     {
      "es": "El pan todavía está caliente.",
      "sk": "Chlieb je ešte teplý."
     },
     {
      "es": "¿Quiere pan con la sopa?",
      "sk": "Dáte si chlieb k polievke?"
     }
    ],
    "icon": "🍞"
   },
   {
    "sk": "mlieko",
    "es": "la leche",
    "ex": [
     {
      "es": "Tomo leche.",
      "sk": "Pijem mlieko."
     },
     {
      "es": "La leche está en el refrigerador.",
      "sk": "Mlieko je v chladničke."
     },
     {
      "es": "Un café con leche, por favor.",
      "sk": "Kávu s mliekom, prosím."
     }
    ],
    "icon": "🥛"
   },
   {
    "sk": "voda",
    "es": "el agua",
    "ex": [
     {
      "es": "Agua, por favor.",
      "sk": "Prosím si vodu."
     },
     {
      "es": "¿Es agua potable?",
      "sk": "Je to pitná voda?"
     },
     {
      "es": "El agua del lago está fría.",
      "sk": "Voda v jazere je studená."
     }
    ],
    "icon": "💧"
   },
   {
    "sk": "káva",
    "es": "el café",
    "ex": [
     {
      "es": "¿Quieres un café?",
      "sk": "Dáš si kávu?"
     },
     {
      "es": "Por la mañana tomo café sin azúcar.",
      "sk": "Ráno pijem kávu bez cukru."
     },
     {
      "es": "El café de esta cafetería es excelente.",
      "sk": "Káva v tejto kaviarni je výborná."
     }
    ],
    "icon": "☕"
   },
   {
    "sk": "čaj",
    "es": "el té",
    "ex": [
     {
      "es": "Tomo té con limón.",
      "sk": "Pijem čaj s citrónom."
     },
     {
      "es": "Cuando estoy enfermo, tomo té.",
      "sk": "Keď som chorý, pijem čaj."
     },
     {
      "es": "¿Tienen té verde?",
      "sk": "Máte zelený čaj?"
     }
    ],
    "icon": "🍵"
   },
   {
    "sk": "pivo",
    "es": "la cerveza",
    "ex": [
     {
      "es": "Una cerveza, por favor.",
      "sk": "Jedno pivo, prosím."
     },
     {
      "es": "La cerveza eslovaca es muy buena.",
      "sk": "Slovenské pivo je veľmi dobré."
     },
     {
      "es": "No tomo cerveza, manejo.",
      "sk": "Nepijem pivo, šoférujem."
     }
    ],
    "icon": "🍺"
   },
   {
    "sk": "víno",
    "es": "el vino",
    "ex": [
     {
      "es": "El vino tinto es bueno.",
      "sk": "Červené víno je dobré."
     },
     {
      "es": "Compraré una botella de vino para la cena.",
      "sk": "Kúpim fľašu vína na večeru."
     },
     {
      "es": "El vino blanco está frío.",
      "sk": "Biele víno je vychladené."
     }
    ],
    "icon": "🍷"
   },
   {
    "sk": "syr",
    "es": "el queso",
    "ex": [
     {
      "es": "Este queso es excelente.",
      "sk": "Tento syr je výborný."
     },
     {
      "es": "Quiero un sándwich de queso.",
      "sk": "Chcem sendvič so syrom."
     },
     {
      "es": "Compraré el queso en el mercado.",
      "sk": "Syr kúpim na trhu."
     }
    ],
    "icon": "🧀"
   },
   {
    "sk": "mäso",
    "es": "la carne",
    "ex": [
     {
      "es": "No como carne.",
      "sk": "Nejem mäso."
     },
     {
      "es": "La carne todavía está cruda.",
      "sk": "Mäso je ešte surové."
     },
     {
      "es": "¿Cuánto cuesta un kilo de carne?",
      "sk": "Koľko stojí kilo mäsa?"
     }
    ],
    "icon": "🥩"
   },
   {
    "sk": "jablko",
    "es": "la manzana",
    "ex": [
     {
      "es": "La manzana es sana.",
      "sk": "Jablko je zdravé."
     },
     {
      "es": "De media mañana como una manzana.",
      "sk": "Na desiatu mám jablko."
     },
     {
      "es": "Un kilo de manzanas, por favor.",
      "sk": "Kilo jabĺk, prosím."
     }
    ],
    "icon": "🍎"
   },
   {
    "sk": "polievka",
    "es": "la sopa",
    "ex": [
     {
      "es": "La sopa está caliente.",
      "sk": "Polievka je horúca."
     },
     {
      "es": "Hoy de almuerzo hay sopa de frijoles.",
      "sk": "Dnes je na obed fazuľová polievka."
     },
     {
      "es": "La sopa está un poco salada.",
      "sk": "Polievka je trochu slaná."
     }
    ],
    "icon": "🍲"
   },
   {
    "sk": "raňajky",
    "es": "el desayuno",
    "ex": [
     {
      "es": "El desayuno es a las siete.",
      "sk": "Raňajky sú o siedmej."
     },
     {
      "es": "En el desayuno como pan con mantequilla.",
      "sk": "Na raňajky jem chlieb s maslom."
     },
     {
      "es": "¿El desayuno está incluido en la habitación?",
      "sk": "Sú raňajky v cene izby?"
     }
    ],
    "icon": "🍳"
   }
  ]
 },
 {
  "id": "es-transport",
  "level": "A1",
  "icon": "🚋",
  "title": {
   "sk": "Doprava",
   "es": "Transporte"
  },
  "cards": [
   {
    "sk": "električka",
    "es": "el tranvía",
    "ex": [
     {
      "es": "Voy en tranvía.",
      "sk": "Idem električkou."
     },
     {
      "es": "El tranvía número cuatro va al centro.",
      "sk": "Električka číslo štyri ide do centra."
     },
     {
      "es": "El tranvía está lleno hoy.",
      "sk": "Električka je dnes plná."
     }
    ],
    "icon": "🚋"
   },
   {
    "sk": "autobus",
    "es": "el autobús",
    "ex": [
     {
      "es": "El autobús viene con retraso.",
      "sk": "Autobus mešká."
     },
     {
      "es": "Al aeropuerto va el autobús sesenta y uno.",
      "sk": "Na letisko ide autobus číslo šesťdesiatjeden."
     },
     {
      "es": "El último autobús sale a medianoche.",
      "sk": "Posledný autobus ide o polnoci."
     }
    ],
    "icon": "🚌"
   },
   {
    "sk": "vlak",
    "es": "el tren",
    "ex": [
     {
      "es": "El tren va a Viena.",
      "sk": "Vlak ide do Viedne."
     },
     {
      "es": "El tren a Košice sale a las nueve.",
      "sk": "Vlak do Košíc odchádza o deviatej."
     },
     {
      "es": "En el tren se lee bien.",
      "sk": "Vo vlaku sa dobre číta."
     }
    ],
    "icon": "🚆"
   },
   {
    "sk": "auto",
    "es": "el auto (Šp. el coche)",
    "ex": [
     {
      "es": "No tengo auto.",
      "sk": "Nemám auto."
     },
     {
      "es": "¿Dónde puedo estacionar el auto?",
      "sk": "Kde môžem zaparkovať auto?"
     },
     {
      "es": "Nuestro auto está en el taller.",
      "sk": "Naše auto je v servise."
     }
    ],
    "icon": "🚗"
   },
   {
    "sk": "bicykel",
    "es": "la bicicleta",
    "ex": [
     {
      "es": "Voy al trabajo en bicicleta.",
      "sk": "Chodím do práce na bicykli."
     },
     {
      "es": "Mi bicicleta tiene una rueda pinchada.",
      "sk": "Môj bicykel má defekt."
     },
     {
      "es": "En verano ando en bicicleta junto al Danubio.",
      "sk": "V lete jazdím na bicykli pri Dunaji."
     }
    ],
    "icon": "🚲"
   },
   {
    "sk": "lietadlo",
    "es": "el avión",
    "ex": [
     {
      "es": "El avión viene con retraso.",
      "sk": "Lietadlo mešká."
     },
     {
      "es": "El avión aterriza a las diez.",
      "sk": "Lietadlo pristane o desiatej."
     },
     {
      "es": "En el avión no dormí.",
      "sk": "V lietadle som nespal."
     }
    ],
    "icon": "✈️"
   },
   {
    "sk": "stanica",
    "es": "la estación",
    "ex": [
     {
      "es": "¿Dónde está la estación?",
      "sk": "Kde je stanica?"
     },
     {
      "es": "La estación central está cerca del centro.",
      "sk": "Hlavná stanica je kúsok od centra."
     },
     {
      "es": "Te espero en la estación.",
      "sk": "Počkám ťa na stanici."
     }
    ],
    "icon": "🚉"
   },
   {
    "sk": "zastávka",
    "es": "la parada",
    "ex": [
     {
      "es": "Me bajo en la próxima parada.",
      "sk": "Vystúpim na ďalšej zastávke."
     },
     {
      "es": "La parada está justo a la vuelta de la esquina.",
      "sk": "Zastávka je hneď za rohom."
     },
     {
      "es": "En esta parada también para el autobús.",
      "sk": "Na tejto zastávke stojí aj autobus."
     }
    ],
    "icon": "🚏"
   },
   {
    "sk": "lístok",
    "es": "el boleto (Šp. el billete)",
    "ex": [
     {
      "es": "¿Dónde puedo comprar un boleto?",
      "sk": "Kde si môžem kúpiť lístok?"
     },
     {
      "es": "Hay que validar el boleto.",
      "sk": "Lístok si treba označiť."
     },
     {
      "es": "Compré el boleto con la aplicación.",
      "sk": "Kúpil som si lístok cez aplikáciu."
     }
    ],
    "icon": "🎫"
   },
   {
    "sk": "taxík",
    "es": "el taxi",
    "ex": [
     {
      "es": "Voy a pedir un taxi.",
      "sk": "Zavolám taxík."
     },
     {
      "es": "El taxi espera delante del hotel.",
      "sk": "Taxík čaká pred hotelom."
     },
     {
      "es": "¿Cuánto cuesta un taxi al aeropuerto?",
      "sk": "Koľko stojí taxík na letisko?"
     }
    ],
    "icon": "🚕"
   },
   {
    "sk": "letisko",
    "es": "el aeropuerto",
    "ex": [
     {
      "es": "Voy al aeropuerto.",
      "sk": "Idem na letisko."
     },
     {
      "es": "El aeropuerto de Bratislava es pequeño.",
      "sk": "Letisko v Bratislave je malé."
     },
     {
      "es": "En el aeropuerto esperé dos horas.",
      "sk": "Na letisku som čakal dve hodiny."
     }
    ],
    "icon": "🛫"
   },
   {
    "sk": "mapa",
    "es": "el mapa",
    "ex": [
     {
      "es": "¿Tienes un mapa?",
      "sk": "Máš mapu?"
     },
     {
      "es": "Mira el mapa en el teléfono.",
      "sk": "Pozri sa na mapu v telefóne."
     },
     {
      "es": "En el mapa se ve cerca.",
      "sk": "Na mape je to blízko."
     }
    ],
    "icon": "🗺️"
   }
  ]
 },
 {
  "id": "es-home",
  "level": "A1",
  "icon": "🏠",
  "title": {
   "sk": "Bývanie",
   "es": "La casa"
  },
  "cards": [
   {
    "sk": "dom",
    "es": "la casa",
    "ex": [
     {
      "es": "Nuestra casa es pequeña.",
      "sk": "Náš dom je malý."
     },
     {
      "es": "Vivimos en una casa vieja.",
      "sk": "Bývame v starom dome."
     },
     {
      "es": "Delante de la casa hay un jardín.",
      "sk": "Pred domom je záhrada."
     }
    ],
    "icon": "🏠"
   },
   {
    "sk": "byt",
    "es": "el departamento (Šp. el piso)",
    "ex": [
     {
      "es": "Busco un departamento nuevo.",
      "sk": "Hľadám nový byt."
     },
     {
      "es": "El departamento tiene dos habitaciones y balcón.",
      "sk": "Byt má dve izby a balkón."
     },
     {
      "es": "Mi departamento está en el tercer piso.",
      "sk": "Môj byt je na treťom poschodí."
     }
    ],
    "icon": "🏢"
   },
   {
    "sk": "izba",
    "es": "la habitación",
    "ex": [
     {
      "es": "Mi habitación es grande.",
      "sk": "Moja izba je veľká."
     },
     {
      "es": "La habitación tiene una ventana grande.",
      "sk": "Izba má veľké okno."
     },
     {
      "es": "¿Tienen una habitación libre para dos noches?",
      "sk": "Máte voľnú izbu na dve noci?"
     }
    ],
    "icon": "🛋️"
   },
   {
    "sk": "kuchyňa",
    "es": "la cocina",
    "ex": [
     {
      "es": "Cocino en la cocina.",
      "sk": "Varím v kuchyni."
     },
     {
      "es": "La cocina es pequeña, pero práctica.",
      "sk": "Kuchyňa je malá, ale praktická."
     },
     {
      "es": "Por la noche nos sentamos en la cocina a conversar.",
      "sk": "Večer sedíme v kuchyni a rozprávame sa."
     }
    ],
    "icon": "🍳"
   },
   {
    "sk": "kúpeľňa",
    "es": "el baño",
    "ex": [
     {
      "es": "El baño está a la izquierda.",
      "sk": "Kúpeľňa je vľavo."
     },
     {
      "es": "En el baño también está la lavadora.",
      "sk": "V kúpeľni je aj práčka."
     },
     {
      "es": "El baño está ocupado.",
      "sk": "Kúpeľňa je obsadená."
     }
    ],
    "icon": "🛁"
   },
   {
    "sk": "posteľ",
    "es": "la cama",
    "ex": [
     {
      "es": "La cama es cómoda.",
      "sk": "Posteľ je pohodlná."
     },
     {
      "es": "Los niños ya están en la cama.",
      "sk": "Deti už sú v posteli."
     },
     {
      "es": "Compramos una cama nueva.",
      "sk": "Kúpili sme novú posteľ."
     }
    ],
    "icon": "🛏️"
   },
   {
    "sk": "stolička",
    "es": "la silla",
    "ex": [
     {
      "es": "Siéntate en la silla.",
      "sk": "Sadni si na stoličku."
     },
     {
      "es": "Necesitamos una silla más.",
      "sk": "Potrebujeme ešte jednu stoličku."
     },
     {
      "es": "Esa silla está rota.",
      "sk": "Tá stolička je rozbitá."
     }
    ],
    "icon": "🪑"
   },
   {
    "sk": "okno",
    "es": "la ventana",
    "ex": [
     {
      "es": "Abre la ventana, por favor.",
      "sk": "Otvor okno, prosím."
     },
     {
      "es": "La ventana está abierta toda la noche.",
      "sk": "Okno je otvorené celú noc."
     },
     {
      "es": "Desde la ventana veo el castillo.",
      "sk": "Z okna vidím hrad."
     }
    ],
    "icon": "🪟"
   },
   {
    "sk": "dvere",
    "es": "la puerta",
    "ex": [
     {
      "es": "Cierra la puerta.",
      "sk": "Zatvor dvere."
     },
     {
      "es": "Alguien llama a la puerta.",
      "sk": "Niekto klope na dvere."
     },
     {
      "es": "La puerta está cerrada con llave.",
      "sk": "Dvere sú zamknuté."
     }
    ],
    "icon": "🚪"
   },
   {
    "sk": "kľúč",
    "es": "la llave",
    "ex": [
     {
      "es": "No encuentro la llave.",
      "sk": "Nemôžem nájsť kľúč."
     },
     {
      "es": "La llave está debajo del felpudo.",
      "sk": "Kľúč je pod rohožkou."
     },
     {
      "es": "Te doy una llave de repuesto.",
      "sk": "Dám ti náhradný kľúč."
     }
    ],
    "icon": "🔑"
   },
   {
    "sk": "nájom",
    "es": "el alquiler",
    "ex": [
     {
      "es": "El alquiler es alto.",
      "sk": "Nájom je vysoký."
     },
     {
      "es": "Pago el alquiler siempre a principio de mes.",
      "sk": "Nájom platím vždy na začiatku mesiaca."
     },
     {
      "es": "¿Los servicios están incluidos en el alquiler?",
      "sk": "Sú energie zahrnuté v nájme?"
     }
    ],
    "icon": "💶"
   },
   {
    "sk": "sused",
    "es": "el vecino / la vecina",
    "ex": [
     {
      "es": "Mi vecino es amable.",
      "sk": "Môj sused je milý."
     },
     {
      "es": "El vecino nos riega las flores.",
      "sk": "Sused nám poleje kvety."
     },
     {
      "es": "Nuestros vecinos tienen un perro.",
      "sk": "Naši susedia majú psa."
     }
    ],
    "icon": "🏘️"
   }
  ]
 },
 {
  "id": "es-family",
  "level": "A1",
  "icon": "👪",
  "title": {
   "sk": "Rodina",
   "es": "Familia"
  },
  "cards": [
   {
    "sk": "rodina",
    "es": "la familia",
    "ex": [
     {
      "es": "Tengo una familia grande.",
      "sk": "Mám veľkú rodinu."
     },
     {
      "es": "En Navidad está toda la familia junta.",
      "sk": "Na Vianoce je celá rodina spolu."
     },
     {
      "es": "Mi familia vive en Argentina.",
      "sk": "Moja rodina žije v Argentíne."
     }
    ],
    "icon": "👪"
   },
   {
    "sk": "mama",
    "es": "la mamá",
    "ex": [
     {
      "es": "Mi mamá cocina bien.",
      "sk": "Moja mama varí dobre."
     },
     {
      "es": "Llamo a mi mamá todos los domingos.",
      "sk": "Volám mame každú nedeľu."
     },
     {
      "es": "Mi mamá viene de visita en mayo.",
      "sk": "Mama príde na návštevu v máji."
     }
    ],
    "icon": "👩"
   },
   {
    "sk": "otec",
    "es": "el padre",
    "ex": [
     {
      "es": "Mi padre trabaja en un banco.",
      "sk": "Môj otec pracuje v banke."
     },
     {
      "es": "Mi padre me enseñó a nadar.",
      "sk": "Otec ma naučil plávať."
     },
     {
      "es": "Su padre está jubilado.",
      "sk": "Jeho otec je na dôchodku."
     }
    ],
    "icon": "👨"
   },
   {
    "sk": "brat",
    "es": "el hermano",
    "ex": [
     {
      "es": "Tengo un hermano.",
      "sk": "Mám jedného brata."
     },
     {
      "es": "Mi hermano es mayor que yo.",
      "sk": "Môj brat je starší ako ja."
     },
     {
      "es": "Con mi hermano jugamos al fútbol.",
      "sk": "S bratom hráme futbal."
     }
    ],
    "icon": "👦"
   },
   {
    "sk": "sestra",
    "es": "la hermana",
    "ex": [
     {
      "es": "Mi hermana estudia.",
      "sk": "Moja sestra študuje."
     },
     {
      "es": "Mi hermana me ayudó con la traducción.",
      "sk": "Sestra mi pomohla s prekladom."
     },
     {
      "es": "Mi hermana menor tiene dos hijos.",
      "sk": "Moja mladšia sestra má dve deti."
     }
    ],
    "icon": "👧"
   },
   {
    "sk": "dieťa",
    "es": "el niño / la niña",
    "ex": [
     {
      "es": "El bebé duerme.",
      "sk": "Dieťa spí."
     },
     {
      "es": "El niño juega en el parque infantil.",
      "sk": "Dieťa sa hrá na ihrisku."
     },
     {
      "es": "¿Tiene hijos?",
      "sk": "Máte dieťa?"
     }
    ],
    "icon": "👶"
   },
   {
    "sk": "manžel",
    "es": "el esposo",
    "ex": [
     {
      "es": "Su esposo está en casa.",
      "sk": "Jej manžel je doma."
     },
     {
      "es": "Hoy mi esposo cocina la cena.",
      "sk": "Manžel dnes varí večeru."
     },
     {
      "es": "Este es mi esposo, Peter.",
      "sk": "Toto je môj manžel Peter."
     }
    ],
    "icon": "🤵"
   },
   {
    "sk": "manželka",
    "es": "la esposa",
    "ex": [
     {
      "es": "Su esposa es médica.",
      "sk": "Jeho manželka je lekárka."
     },
     {
      "es": "Mi esposa es de Košice.",
      "sk": "Moja manželka je z Košíc."
     },
     {
      "es": "Vino con su esposa y sus hijos.",
      "sk": "Prišiel s manželkou a deťmi."
     }
    ],
    "icon": "👰"
   },
   {
    "sk": "priateľ",
    "es": "el amigo; el novio",
    "ex": [
     {
      "es": "Este es mi amigo.",
      "sk": "Toto je môj priateľ."
     },
     {
      "es": "Mi novio vive en Trnava.",
      "sk": "Môj priateľ býva v Trnave."
     },
     {
      "es": "Voy al cine con un amigo.",
      "sk": "Idem do kina s priateľom."
     }
    ],
    "icon": "🧑‍🤝‍🧑"
   },
   {
    "sk": "priateľka",
    "es": "la amiga; la novia",
    "ex": [
     {
      "es": "Mi novia es de Eslovaquia.",
      "sk": "Moja priateľka je zo Slovenska."
     },
     {
      "es": "Mi novia me hizo un regalo.",
      "sk": "Priateľka mi dala darček."
     },
     {
      "es": "Es mi mejor amiga.",
      "sk": "Je to moja najlepšia priateľka."
     }
    ],
    "icon": "💑"
   },
   {
    "sk": "babka",
    "es": "la abuela",
    "ex": [
     {
      "es": "La abuela hornea un pastel.",
      "sk": "Babka pečie koláč."
     },
     {
      "es": "Mi abuela tiene ochenta años.",
      "sk": "Babka má osemdesiat rokov."
     },
     {
      "es": "En verano estuve en casa de mi abuela.",
      "sk": "Cez leto som bol u babky."
     }
    ],
    "icon": "👵"
   },
   {
    "sk": "dedko",
    "es": "el abuelo",
    "ex": [
     {
      "es": "El abuelo vive en el pueblo.",
      "sk": "Dedko býva na dedine."
     },
     {
      "es": "Al abuelo le gusta contar historias.",
      "sk": "Dedko rád rozpráva príbehy."
     },
     {
      "es": "El abuelo tiene abejas en el jardín.",
      "sk": "Dedko má v záhrade včely."
     }
    ],
    "icon": "👴"
   }
  ]
 },
 {
  "id": "es-shopping",
  "level": "A1",
  "icon": "🛒",
  "title": {
   "sk": "Nákupy",
   "es": "Compras"
  },
  "cards": [
   {
    "sk": "obchod",
    "es": "la tienda",
    "ex": [
     {
      "es": "La tienda está cerrada.",
      "sk": "Obchod je zatvorený."
     },
     {
      "es": "Esa tienda abre también los domingos.",
      "sk": "Ten obchod je otvorený aj v nedeľu."
     },
     {
      "es": "En la tienda de la esquina tienen pan fresco.",
      "sk": "V obchode na rohu majú čerstvý chlieb."
     }
    ],
    "icon": "🏪"
   },
   {
    "sk": "potraviny",
    "es": "el supermercado; la tienda de comestibles",
    "ex": [
     {
      "es": "Voy al almacén.",
      "sk": "Idem do potravín."
     },
     {
      "es": "El supermercado está justo al lado.",
      "sk": "Potraviny sú hneď vedľa."
     },
     {
      "es": "Los precios de los alimentos no paran de subir.",
      "sk": "Ceny potravín stále rastú."
     }
    ],
    "icon": "🛒"
   },
   {
    "sk": "peniaze",
    "es": "el dinero",
    "ex": [
     {
      "es": "No tengo dinero.",
      "sk": "Nemám peniaze."
     },
     {
      "es": "Me transfiero el dinero a la cuenta.",
      "sk": "Peniaze si pošlem na účet."
     },
     {
      "es": "Ahorraré dinero para las vacaciones.",
      "sk": "Ušetrím peniaze na dovolenku."
     }
    ],
    "icon": "💵"
   },
   {
    "sk": "cena",
    "es": "el precio",
    "ex": [
     {
      "es": "¿Cuál es el precio?",
      "sk": "Aká je cena?"
     },
     {
      "es": "El precio está en la etiqueta.",
      "sk": "Cena je na etikete."
     },
     {
      "es": "Es un buen precio.",
      "sk": "Je to dobrá cena."
     }
    ],
    "icon": "🏷️"
   },
   {
    "sk": "karta",
    "es": "la tarjeta",
    "ex": [
     {
      "es": "¿Puedo pagar con tarjeta?",
      "sk": "Môžem platiť kartou?"
     },
     {
      "es": "Mi tarjeta no funciona.",
      "sk": "Moja karta nefunguje."
     },
     {
      "es": "Olvidé la tarjeta en casa.",
      "sk": "Zabudol som kartu doma."
     }
    ],
    "icon": "💳"
   },
   {
    "sk": "hotovosť",
    "es": "el efectivo",
    "ex": [
     {
      "es": "Pago en efectivo.",
      "sk": "Platím v hotovosti."
     },
     {
      "es": "Tengo poco efectivo.",
      "sk": "Mám málo hotovosti."
     },
     {
      "es": "En el mercado solo se paga en efectivo.",
      "sk": "Na trhu platia len v hotovosti."
     }
    ],
    "icon": "💶"
   },
   {
    "sk": "taška",
    "es": "la bolsa",
    "ex": [
     {
      "es": "¿Necesita una bolsa?",
      "sk": "Potrebujete tašku?"
     },
     {
      "es": "Tengo mi propia bolsa.",
      "sk": "Mám vlastnú tašku."
     },
     {
      "es": "La bolsa pesa demasiado.",
      "sk": "Taška je príliš ťažká."
     }
    ],
    "icon": "🛍️"
   },
   {
    "sk": "účet",
    "es": "la cuenta; el recibo",
    "ex": [
     {
      "es": "La cuenta, por favor.",
      "sk": "Účet, prosím."
     },
     {
      "es": "¿Me da el recibo?",
      "sk": "Môžem dostať účet?"
     },
     {
      "es": "Pagamos la cuenta por separado.",
      "sk": "Zaplatíme účet každý zvlášť."
     }
    ],
    "icon": "🧾"
   },
   {
    "sk": "drahý",
    "es": "caro, cara",
    "ex": [
     {
      "es": "Eso es demasiado caro.",
      "sk": "To je príliš drahé."
     },
     {
      "es": "Los departamentos en el centro son caros.",
      "sk": "Byty v centre sú drahé."
     },
     {
      "es": "No me voy a comprar ese teléfono caro.",
      "sk": "Ten drahý telefón si nekúpim."
     }
    ],
    "icon": "💎"
   },
   {
    "sk": "lacný",
    "es": "barato, barata",
    "ex": [
     {
      "es": "Esta tienda es barata.",
      "sk": "Tento obchod je lacný."
     },
     {
      "es": "Compré una maleta barata.",
      "sk": "Kúpil som lacný kufor."
     },
     {
      "es": "El almuerzo en el comedor es barato.",
      "sk": "Obed v jedálni je lacný."
     }
    ],
    "icon": "🪙"
   },
   {
    "sk": "veľkosť",
    "es": "la talla; el tamaño",
    "ex": [
     {
      "es": "¿Qué talla necesita?",
      "sk": "Akú veľkosť potrebujete?"
     },
     {
      "es": "Esta talla me queda chica.",
      "sk": "Táto veľkosť mi je malá."
     },
     {
      "es": "¿Lo tienen también en una talla más grande?",
      "sk": "Máte to aj vo väčšej veľkosti?"
     }
    ],
    "icon": "📏"
   },
   {
    "sk": "zľava",
    "es": "el descuento",
    "ex": [
     {
      "es": "¿Tiene descuento?",
      "sk": "Je na to zľava?"
     },
     {
      "es": "En enero hay grandes descuentos.",
      "sk": "V januári sú veľké zľavy."
     },
     {
      "es": "Los estudiantes tienen un diez por ciento de descuento.",
      "sk": "Študenti majú zľavu desať percent."
     }
    ],
    "icon": "🏷️"
   }
  ]
 },
 {
  "id": "es-free-time",
  "level": "A1",
  "icon": "🎉",
  "title": {
   "sk": "Voľný čas",
   "es": "Salir y tiempo libre"
  },
  "cards": [
   {
    "sk": "kino",
    "es": "el cine",
    "ex": [
     {
      "es": "¿Vamos al cine?",
      "sk": "Ideme do kina?"
     },
     {
      "es": "El cine está en el centro comercial.",
      "sk": "Kino je v nákupnom centre."
     },
     {
      "es": "En el cine había mucha gente.",
      "sk": "V kine bolo veľa ľudí."
     }
    ],
    "icon": "🎬"
   },
   {
    "sk": "divadlo",
    "es": "el teatro",
    "ex": [
     {
      "es": "Esta noche vamos al teatro.",
      "sk": "Večer ideme do divadla."
     },
     {
      "es": "El Teatro Nacional está junto al Danubio.",
      "sk": "Národné divadlo je pri Dunaji."
     },
     {
      "es": "Las entradas para el teatro están agotadas.",
      "sk": "Lístky do divadla sú vypredané."
     }
    ],
    "icon": "🎭"
   },
   {
    "sk": "reštaurácia",
    "es": "el restaurante",
    "ex": [
     {
      "es": "¿Conoces un buen restaurante?",
      "sk": "Poznáš dobrú reštauráciu?"
     },
     {
      "es": "El restaurante cierra los domingos.",
      "sk": "Reštaurácia je v nedeľu zatvorená."
     },
     {
      "es": "Reservé una mesa en el restaurante.",
      "sk": "Rezervoval som stôl v reštaurácii."
     }
    ],
    "icon": "🍝"
   },
   {
    "sk": "kaviareň",
    "es": "la cafetería",
    "ex": [
     {
      "es": "Nos vemos en el café.",
      "sk": "Stretneme sa v kaviarni."
     },
     {
      "es": "Esa cafetería tiene los mejores pasteles.",
      "sk": "Tá kaviareň má najlepšie koláče."
     },
     {
      "es": "En la cafetería trabajo con la laptop.",
      "sk": "V kaviarni pracujem s notebookom."
     }
    ],
    "icon": "🥐"
   },
   {
    "sk": "koncert",
    "es": "el concierto",
    "ex": [
     {
      "es": "El concierto empieza a las ocho.",
      "sk": "Koncert začína o ôsmej."
     },
     {
      "es": "El concierto fue excelente.",
      "sk": "Koncert bol vynikajúci."
     },
     {
      "es": "¿Tienes entradas para el concierto?",
      "sk": "Máš lístky na koncert?"
     }
    ],
    "icon": "🎵"
   },
   {
    "sk": "výlet",
    "es": "la excursión",
    "ex": [
     {
      "es": "El fin de semana vamos de excursión.",
      "sk": "Cez víkend ideme na výlet."
     },
     {
      "es": "La excursión a Devín dura medio día.",
      "sk": "Výlet na Devín trvá pol dňa."
     },
     {
      "es": "Lleva agua para la excursión.",
      "sk": "Na výlet si zober vodu."
     }
    ],
    "icon": "🥾"
   },
   {
    "sk": "víkend",
    "es": "el fin de semana",
    "ex": [
     {
      "es": "¿Qué haces el fin de semana?",
      "sk": "Čo robíš cez víkend?"
     },
     {
      "es": "El fin de semana duermo hasta tarde.",
      "sk": "Cez víkend spím dlho."
     },
     {
      "es": "¡Buen fin de semana!",
      "sk": "Pekný víkend!"
     }
    ],
    "icon": "📆"
   },
   {
    "sk": "stretnutie",
    "es": "la reunión; el encuentro",
    "ex": [
     {
      "es": "Tengo ganas de que nos veamos.",
      "sk": "Teším sa na stretnutie."
     },
     {
      "es": "La reunión es a las tres.",
      "sk": "Stretnutie je o tretej."
     },
     {
      "es": "Tengo que cancelar la reunión.",
      "sk": "Musím zrušiť stretnutie."
     }
    ],
    "icon": "🤝"
   },
   {
    "sk": "rande",
    "es": "la cita",
    "ex": [
     {
      "es": "Tengo una cita el viernes.",
      "sk": "Mám rande v piatok."
     },
     {
      "es": "¿Adónde vamos en la cita?",
      "sk": "Kam pôjdeme na rande?"
     },
     {
      "es": "La primera cita fue en una cafetería.",
      "sk": "Prvé rande bolo v kaviarni."
     }
    ],
    "icon": "💐"
   },
   {
    "sk": "park",
    "es": "el parque",
    "ex": [
     {
      "es": "Paseamos por el parque.",
      "sk": "Prechádzame sa v parku."
     },
     {
      "es": "El parque está lleno de gente.",
      "sk": "Park je plný ľudí."
     },
     {
      "es": "Voy al parque con el perro.",
      "sk": "So psom chodím do parku."
     }
    ],
    "icon": "🌳"
   },
   {
    "sk": "šport",
    "es": "el deporte",
    "ex": [
     {
      "es": "¿Qué deporte te gusta?",
      "sk": "Aký šport máš rád?"
     },
     {
      "es": "El deporte me ayuda contra el estrés.",
      "sk": "Šport mi pomáha proti stresu."
     },
     {
      "es": "En la tele siempre pasan deporte.",
      "sk": "V televízii stále dávajú šport."
     }
    ],
    "icon": "⚽"
   },
   {
    "sk": "hudba",
    "es": "la música",
    "ex": [
     {
      "es": "Escucho música.",
      "sk": "Počúvam hudbu."
     },
     {
      "es": "La música está demasiado fuerte.",
      "sk": "Hudba je príliš hlasná."
     },
     {
      "es": "¿Qué música escuchas?",
      "sk": "Akú hudbu počúvaš?"
     }
    ],
    "icon": "🎶"
   }
  ]
 },
 {
  "id": "es-greetings",
  "level": "A1",
  "icon": "🙋",
  "title": {
   "sk": "Pozdravy a zdvorilosť",
   "es": "Saludos y cortesía"
  },
  "cards": [
   {
    "sk": "ahoj",
    "es": "hola; chao",
    "ex": [
     {
      "es": "Hola, ¿cómo estás?",
      "sk": "Ahoj, ako sa máš?"
     },
     {
      "es": "Hola, soy Maro.",
      "sk": "Ahoj, ja som Maro."
     },
     {
      "es": "Bueno, chao, ¡nos vemos!",
      "sk": "Tak ahoj, vidíme sa!"
     }
    ],
    "icon": "👋"
   },
   {
    "sk": "dobrý deň",
    "es": "buenos días; buenas tardes",
    "ex": [
     {
      "es": "Buenos días, señora Nováková.",
      "sk": "Dobrý deň, pani Nováková."
     },
     {
      "es": "Buenos días, tengo una reserva.",
      "sk": "Dobrý deň, mám rezerváciu."
     },
     {
      "es": "Buenos días, quisiera un boleto a Viena.",
      "sk": "Dobrý deň, chcel by som lístok do Viedne."
     }
    ],
    "icon": "🌞"
   },
   {
    "sk": "dobré ráno",
    "es": "buenos días",
    "ex": [
     {
      "es": "Buenos días, ¿cómo durmió?",
      "sk": "Dobré ráno, ako ste sa vyspali?"
     },
     {
      "es": "Buenos días, ¿tienes café recién hecho?",
      "sk": "Dobré ráno, máš čerstvú kávu?"
     },
     {
      "es": "¡Buenos días a todos!",
      "sk": "Dobré ráno všetkým!"
     }
    ],
    "icon": "🌅"
   },
   {
    "sk": "dobrý večer",
    "es": "buenas noches",
    "ex": [
     {
      "es": "Buenas noches, ¿tienen una mesa libre?",
      "sk": "Dobrý večer, máte voľný stôl?"
     },
     {
      "es": "Buenas noches, bienvenidos a nuestro restaurante.",
      "sk": "Dobrý večer, vitajte v našej reštaurácii."
     },
     {
      "es": "Buenas noches, señor vecino.",
      "sk": "Dobrý večer, pán sused."
     }
    ],
    "icon": "🌆"
   },
   {
    "sk": "dobrú noc",
    "es": "buenas noches",
    "ex": [
     {
      "es": "Buenas noches, nos vemos mañana.",
      "sk": "Dobrú noc, vidíme sa zajtra."
     },
     {
      "es": "Buenas noches, que duermas bien.",
      "sk": "Dobrú noc, spi sladko."
     },
     {
      "es": "Ya me voy a dormir, buenas noches.",
      "sk": "Už idem spať, dobrú noc."
     }
    ],
    "icon": "🌙"
   },
   {
    "sk": "dovidenia",
    "es": "adiós",
    "ex": [
     {
      "es": "¡Adiós y que tenga un buen día!",
      "sk": "Dovidenia a pekný deň!"
     },
     {
      "es": "Adiós, doctora.",
      "sk": "Dovidenia, pani doktorka."
     },
     {
      "es": "Gracias y adiós.",
      "sk": "Ďakujem a dovidenia."
     }
    ],
    "icon": "👋",
    "icon2": "🚪"
   },
   {
    "sk": "ďakujem",
    "es": "gracias",
    "ex": [
     {
      "es": "Gracias por la ayuda.",
      "sk": "Ďakujem za pomoc."
     },
     {
      "es": "Gracias, eso es todo.",
      "sk": "Ďakujem, to je všetko."
     },
     {
      "es": "Muchas gracias por el regalo.",
      "sk": "Ďakujem veľmi pekne za darček."
     }
    ],
    "icon": "🙏"
   },
   {
    "sk": "prosím",
    "es": "por favor; de nada",
    "ex": [
     {
      "es": "Un café, por favor.",
      "sk": "Kávu, prosím."
     },
     {
      "es": "¿Perdón? No entiendo.",
      "sk": "Prosím? Nerozumiem."
     },
     {
      "es": "Gracias. – De nada.",
      "sk": "Ďakujem. – Prosím."
     }
    ],
    "icon": "🤲"
   },
   {
    "sk": "prepáčte",
    "es": "disculpe",
    "ex": [
     {
      "es": "Perdón, ¿dónde está la estación?",
      "sk": "Prepáčte, kde je stanica?"
     },
     {
      "es": "Perdón, ¿está libre este asiento?",
      "sk": "Prepáčte, je toto miesto voľné?"
     },
     {
      "es": "Perdón, no hablo bien eslovaco.",
      "sk": "Prepáčte, nehovorím dobre po slovensky."
     }
    ],
    "icon": "😅"
   },
   {
    "sk": "prepáč",
    "es": "perdón; disculpa",
    "ex": [
     {
      "es": "Perdón, llego tarde.",
      "sk": "Prepáč, meškám."
     },
     {
      "es": "Perdón, me olvidé.",
      "sk": "Prepáč, zabudol som."
     },
     {
      "es": "Perdón, ¿lo puedes repetir?",
      "sk": "Prepáč, môžeš to zopakovať?"
     }
    ],
    "icon": "😔"
   },
   {
    "sk": "áno",
    "es": "sí",
    "ex": [
     {
      "es": "Sí, entiendo.",
      "sk": "Áno, rozumiem."
     },
     {
      "es": "Sí, tengo tiempo.",
      "sk": "Áno, mám čas."
     },
     {
      "es": "Sí, hablo inglés.",
      "sk": "Áno, hovorím po anglicky."
     }
    ],
    "icon": "👍"
   },
   {
    "sk": "nie",
    "es": "no",
    "ex": [
     {
      "es": "No, gracias.",
      "sk": "Nie, ďakujem."
     },
     {
      "es": "No, eso no es mío.",
      "sk": "Nie, to nie je moje."
     },
     {
      "es": "No, hoy no puedo.",
      "sk": "Nie, dnes nemôžem."
     }
    ],
    "icon": "👎"
   },
   {
    "sk": "vitajte",
    "es": "bienvenidos",
    "ex": [
     {
      "es": "¡Bienvenidos a Bratislava!",
      "sk": "Vitajte v Bratislave!"
     },
     {
      "es": "¡Bienvenidos a nuestra casa!",
      "sk": "Vitajte u nás doma!"
     },
     {
      "es": "Bienvenidos a bordo.",
      "sk": "Vitajte na palube."
     }
    ],
    "icon": "🤗"
   },
   {
    "sk": "na zdravie",
    "es": "¡salud!",
    "ex": [
     {
      "es": "¡Salud!",
      "sk": "Na zdravie!"
     },
     {
      "es": "¡Brindemos! ¡Salud!",
      "sk": "Pripime si! Na zdravie!"
     },
     {
      "es": "¿Estornudaste? ¡Salud!",
      "sk": "Kýchol si? Na zdravie!"
     }
    ],
    "icon": "🥂"
   },
   {
    "sk": "dobrú chuť",
    "es": "buen provecho",
    "ex": [
     {
      "es": "¡Buen provecho!",
      "sk": "Dobrú chuť!"
     },
     {
      "es": "La cena está en la mesa, ¡buen provecho!",
      "sk": "Večera je na stole, dobrú chuť!"
     },
     {
      "es": "Gracias, buen provecho para usted también.",
      "sk": "Ďakujem, aj vám dobrú chuť."
     }
    ],
    "icon": "🍽️",
    "icon2": "😋"
   },
   {
    "sk": "nech sa páči",
    "es": "aquí tiene; adelante",
    "ex": [
     {
      "es": "Aquí tiene, su café.",
      "sk": "Nech sa páči, vaša káva."
     },
     {
      "es": "Adelante, pase.",
      "sk": "Nech sa páči, poďte ďalej."
     },
     {
      "es": "Aquí tiene su boleto.",
      "sk": "Nech sa páči, tu je váš lístok."
     }
    ],
    "icon": "🫴"
   },
   {
    "sk": "všetko najlepšie",
    "es": "felicidades",
    "ex": [
     {
      "es": "¡Feliz cumpleaños!",
      "sk": "Všetko najlepšie k narodeninám!"
     },
     {
      "es": "¡Feliz año nuevo!",
      "sk": "Všetko najlepšie do nového roka!"
     },
     {
      "es": "¡Feliz día de tu santo!",
      "sk": "Všetko najlepšie k meninám!"
     }
    ],
    "icon": "🎂"
   },
   {
    "sk": "pán",
    "es": "el señor",
    "ex": [
     {
      "es": "El señor Horváth está en casa.",
      "sk": "Pán Horváth je doma."
     },
     {
      "es": "El señor jefe está en una reunión.",
      "sk": "Pán vedúci je na porade."
     },
     {
      "es": "Perdón, señor, se olvidó el paraguas.",
      "sk": "Prepáčte, pane, zabudli ste dáždnik."
     }
    ],
    "icon": "👨",
    "icon2": "🎩"
   },
   {
    "sk": "pani",
    "es": "la señora",
    "ex": [
     {
      "es": "La maestra es amable.",
      "sk": "Pani učiteľka je milá."
     },
     {
      "es": "La vendedora fue muy amable.",
      "sk": "Pani predavačka bola veľmi milá."
     },
     {
      "es": "La señora Kováčová vive en la planta baja.",
      "sk": "Pani Kováčová býva na prízemí."
     }
    ],
    "icon": "👩",
    "icon2": "👜"
   }
  ]
 },
 {
  "id": "es-numbers",
  "level": "A1",
  "icon": "🔢",
  "title": {
   "sk": "Čísla",
   "es": "Números"
  },
  "cards": [
   {
    "sk": "nula",
    "es": "cero",
    "ex": [
     {
      "es": "Afuera hace cero grados.",
      "sk": "Vonku je nula stupňov."
     },
     {
      "es": "La batería está en cero.",
      "sk": "Batéria je na nule."
     },
     {
      "es": "Mi número empieza con cero.",
      "sk": "Moje číslo začína nulou."
     }
    ],
    "icon": "0️⃣"
   },
   {
    "sk": "jeden",
    "es": "uno",
    "ex": [
     {
      "es": "Tengo un boleto.",
      "sk": "Mám jeden lístok."
     },
     {
      "es": "Un momento, por favor.",
      "sk": "Jeden moment, prosím."
     },
     {
      "es": "Solo tengo un hermano.",
      "sk": "Mám len jedného brata."
     }
    ],
    "icon": "1️⃣"
   },
   {
    "sk": "dva",
    "es": "dos",
    "ex": [
     {
      "es": "Dos boletos, por favor.",
      "sk": "Dva lístky, prosím."
     },
     {
      "es": "Tengo dos perros.",
      "sk": "Mám dva psy."
     },
     {
      "es": "Llego en dos días.",
      "sk": "Prídem o dva dni."
     }
    ],
    "icon": "2️⃣"
   },
   {
    "sk": "tri",
    "es": "tres",
    "ex": [
     {
      "es": "Tengo tres hermanas.",
      "sk": "Mám tri sestry."
     },
     {
      "es": "Ya hace tres horas que espero.",
      "sk": "Čakám už tri hodiny."
     },
     {
      "es": "Tres panecillos, por favor.",
      "sk": "Tri rožky, prosím."
     }
    ],
    "icon": "3️⃣"
   },
   {
    "sk": "štyri",
    "es": "cuatro",
    "ex": [
     {
      "es": "Cuatro cafés, por favor.",
      "sk": "Štyri kávy, prosím."
     },
     {
      "es": "El departamento tiene cuatro habitaciones.",
      "sk": "Byt má štyri izby."
     },
     {
      "es": "El año tiene cuatro estaciones.",
      "sk": "Rok má štyri ročné obdobia."
     }
    ],
    "icon": "4️⃣"
   },
   {
    "sk": "päť",
    "es": "cinco",
    "ex": [
     {
      "es": "Son las cinco.",
      "sk": "Je päť hodín."
     },
     {
      "es": "Tengo cinco minutos.",
      "sk": "Mám päť minút."
     },
     {
      "es": "Trabajo cinco días a la semana.",
      "sk": "Pracujem päť dní v týždni."
     }
    ],
    "icon": "5️⃣"
   },
   {
    "sk": "šesť",
    "es": "seis",
    "ex": [
     {
      "es": "Trabajo seis horas al día.",
      "sk": "Pracujem šesť hodín denne."
     },
     {
      "es": "La cena es a las seis.",
      "sk": "Večera je o šiestej."
     },
     {
      "es": "Vivo aquí desde hace seis años.",
      "sk": "Žijem tu šesť rokov."
     }
    ],
    "icon": "6️⃣"
   },
   {
    "sk": "sedem",
    "es": "siete",
    "ex": [
     {
      "es": "La semana tiene siete días.",
      "sk": "Týždeň má sedem dní."
     },
     {
      "es": "Me levanto a las siete.",
      "sk": "Vstávam o siedmej."
     },
     {
      "es": "Siete euros por un boleto es mucho.",
      "sk": "Sedem eur za lístok je veľa."
     }
    ],
    "icon": "7️⃣"
   },
   {
    "sk": "osem",
    "es": "ocho",
    "ex": [
     {
      "es": "El autobús sale en ocho minutos.",
      "sk": "Autobus ide o osem minút."
     },
     {
      "es": "La tienda abre a las ocho.",
      "sk": "Obchod otvára o ôsmej."
     },
     {
      "es": "Duermo ocho horas.",
      "sk": "Spím osem hodín."
     }
    ],
    "icon": "8️⃣"
   },
   {
    "sk": "deväť",
    "es": "nueve",
    "ex": [
     {
      "es": "Tengo nueve euros.",
      "sk": "Mám deväť eur."
     },
     {
      "es": "Vivo en el noveno piso.",
      "sk": "Bývam na deviatom poschodí."
     },
     {
      "es": "La película empieza a las nueve.",
      "sk": "Film začína o deviatej."
     }
    ],
    "icon": "9️⃣"
   },
   {
    "sk": "desať",
    "es": "diez",
    "ex": [
     {
      "es": "Cuesta diez euros.",
      "sk": "Stojí to desať eur."
     },
     {
      "es": "Llego en diez minutos.",
      "sk": "Prídem o desať minút."
     },
     {
      "es": "En la clase hay diez estudiantes.",
      "sk": "V triede je desať študentov."
     }
    ],
    "icon": "🔟"
   },
   {
    "sk": "dvadsať",
    "es": "veinte",
    "ex": [
     {
      "es": "Tengo veinte años.",
      "sk": "Mám dvadsať rokov."
     },
     {
      "es": "La temperatura es de veinte grados.",
      "sk": "Teplota je dvadsať stupňov."
     },
     {
      "es": "Esperé veinte minutos.",
      "sk": "Čakal som dvadsať minút."
     }
    ],
    "icon": "🔟",
    "icon2": "2️⃣"
   },
   {
    "sk": "tridsať",
    "es": "treinta",
    "ex": [
     {
      "es": "El viaje dura treinta minutos.",
      "sk": "Cesta trvá tridsať minút."
     },
     {
      "es": "Mi hermano tiene treinta años.",
      "sk": "Môj brat má tridsať rokov."
     },
     {
      "es": "El abono mensual cuesta treinta euros.",
      "sk": "Lístok na mesiac stojí tridsať eur."
     }
    ],
    "icon": "🔟",
    "icon2": "3️⃣"
   },
   {
    "sk": "sto",
    "es": "cien",
    "ex": [
     {
      "es": "Cuesta cien euros.",
      "sk": "Stojí to sto eur."
     },
     {
      "es": "En el concierto había cien personas.",
      "sk": "Na koncerte bolo sto ľudí."
     },
     {
      "es": "A Trenčín hay más de cien kilómetros.",
      "sk": "Do Trenčína je to vyše sto kilometrov."
     }
    ],
    "icon": "💯"
   },
   {
    "sk": "tisíc",
    "es": "mil",
    "ex": [
     {
      "es": "El departamento cuesta mil euros al mes.",
      "sk": "Byt stojí tisíc eur mesačne."
     },
     {
      "es": "¡Mil gracias!",
      "sk": "Tisíckrát ďakujem!"
     },
     {
      "es": "Nuestra ciudad tiene veinte mil habitantes.",
      "sk": "Naše mesto má dvadsať tisíc obyvateľov."
     }
    ],
    "icon": "💯",
    "icon2": "🔟"
   },
   {
    "sk": "prvý",
    "es": "primero, primera",
    "ex": [
     {
      "es": "Este es mi primer día.",
      "sk": "Toto je môj prvý deň."
     },
     {
      "es": "El primer autobús sale a las cinco.",
      "sk": "Prvý autobus ide o piatej."
     },
     {
      "es": "Es la primera vez que estoy aquí.",
      "sk": "Som tu prvýkrát."
     }
    ],
    "icon": "🥇"
   },
   {
    "sk": "druhý",
    "es": "segundo, segunda",
    "ex": [
     {
      "es": "Vivo en el segundo piso.",
      "sk": "Bývam na druhom poschodí."
     },
     {
      "es": "Al día siguiente fuimos al castillo.",
      "sk": "Druhý deň sme išli na hrad."
     },
     {
      "es": "Es mi segunda lengua.",
      "sk": "Je to môj druhý jazyk."
     }
    ],
    "icon": "🥈"
   },
   {
    "sk": "tretí",
    "es": "tercero, tercera",
    "ex": [
     {
      "es": "El tercer tren va a Viena.",
      "sk": "Tretí vlak ide do Viedne."
     },
     {
      "es": "La tercera semana del mes tengo vacaciones.",
      "sk": "Tretí týždeň v mesiaci mám dovolenku."
     },
     {
      "es": "Este es mi tercer café de hoy.",
      "sk": "Toto je moja tretia káva dnes."
     }
    ],
    "icon": "🥉"
   },
   {
    "sk": "polovica",
    "es": "la mitad",
    "ex": [
     {
      "es": "Me comí la mitad del pastel.",
      "sk": "Zjedol som polovicu koláča."
     },
     {
      "es": "La mitad de la clase está enferma.",
      "sk": "Polovica triedy je chorá."
     },
     {
      "es": "Dame la mitad, por favor.",
      "sk": "Daj mi polovicu, prosím."
     }
    ],
    "icon": "🌗"
   },
   {
    "sk": "číslo",
    "es": "el número",
    "ex": [
     {
      "es": "¿Cuál es tu número de teléfono?",
      "sk": "Aké je tvoje telefónne číslo?"
     },
     {
      "es": "¿Qué número de zapatos usa?",
      "sk": "Aké číslo topánok nosíte?"
     },
     {
      "es": "Vivo en la calle Obchodná, número diez.",
      "sk": "Bývam na Obchodnej, číslo desať."
     }
    ],
    "icon": "🔢"
   }
  ]
 },
 {
  "id": "es-colours",
  "level": "A1",
  "icon": "🎨",
  "title": {
   "sk": "Farby",
   "es": "Colores"
  },
  "cards": [
   {
    "sk": "farba",
    "es": "el color",
    "ex": [
     {
      "es": "¿Cuál es tu color favorito?",
      "sk": "Aká je tvoja obľúbená farba?"
     },
     {
      "es": "Este color te queda bien.",
      "sk": "Táto farba ti pristane."
     },
     {
      "es": "La pared tiene un color bonito.",
      "sk": "Stena má peknú farbu."
     }
    ],
    "icon": "🎨"
   },
   {
    "sk": "červený",
    "es": "rojo, roja",
    "ex": [
     {
      "es": "Tengo un auto rojo.",
      "sk": "Mám červené auto."
     },
     {
      "es": "El semáforo está en rojo.",
      "sk": "Na semafore svieti červená."
     },
     {
      "es": "Compré vino tinto.",
      "sk": "Kúpil som červené víno."
     }
    ],
    "icon": "🟥"
   },
   {
    "sk": "modrý",
    "es": "azul",
    "ex": [
     {
      "es": "Tengo una camiseta azul.",
      "sk": "Mám modré tričko."
     },
     {
      "es": "El Danubio no es azul.",
      "sk": "Dunaj nie je modrý."
     },
     {
      "es": "Hoy el cielo está azul.",
      "sk": "Obloha je dnes modrá."
     }
    ],
    "icon": "🟦"
   },
   {
    "sk": "zelený",
    "es": "verde",
    "ex": [
     {
      "es": "El césped es verde.",
      "sk": "Tráva je zelená."
     },
     {
      "es": "La manzana todavía está verde.",
      "sk": "Jablko je ešte zelené."
     },
     {
      "es": "Puedes pasar, está en verde.",
      "sk": "Môžeš ísť, je zelená."
     }
    ],
    "icon": "🟩"
   },
   {
    "sk": "žltý",
    "es": "amarillo, amarilla",
    "ex": [
     {
      "es": "El plátano es amarillo.",
      "sk": "Banán je žltý."
     },
     {
      "es": "La camiseta amarilla está en la lavadora.",
      "sk": "Žlté tričko je v práčke."
     },
     {
      "es": "Tengo un impermeable amarillo.",
      "sk": "Mám žltú pláštenku."
     }
    ],
    "icon": "🟨"
   },
   {
    "sk": "čierny",
    "es": "negro, negra",
    "ex": [
     {
      "es": "Tomo café negro.",
      "sk": "Pijem čiernu kávu."
     },
     {
      "es": "Busco zapatos negros.",
      "sk": "Hľadám čierne topánky."
     },
     {
      "es": "El gato es todo negro.",
      "sk": "Mačka je celá čierna."
     }
    ],
    "icon": "⬛"
   },
   {
    "sk": "biely",
    "es": "blanco, blanca",
    "ex": [
     {
      "es": "La nieve es blanca.",
      "sk": "Sneh je biely."
     },
     {
      "es": "Me gusta el vino blanco.",
      "sk": "Mám rád biele víno."
     },
     {
      "es": "La pared de la cocina es blanca.",
      "sk": "Stena v kuchyni je biela."
     }
    ],
    "icon": "⬜"
   },
   {
    "sk": "sivý",
    "es": "gris",
    "ex": [
     {
      "es": "Tengo una chaqueta gris.",
      "sk": "Mám sivú bundu."
     },
     {
      "es": "Hoy es un día gris.",
      "sk": "Dnes je sivý deň."
     },
     {
      "es": "El abuelo tiene el pelo gris.",
      "sk": "Dedko má sivé vlasy."
     }
    ],
    "icon": "🩶"
   },
   {
    "sk": "hnedý",
    "es": "café; marrón",
    "ex": [
     {
      "es": "Tengo los ojos marrones.",
      "sk": "Mám hnedé oči."
     },
     {
      "es": "El perro tiene las orejas marrones.",
      "sk": "Pes má hnedé uši."
     },
     {
      "es": "Me compré una bolsa marrón.",
      "sk": "Kúpila som si hnedú tašku."
     }
    ],
    "icon": "🟫"
   },
   {
    "sk": "oranžový",
    "es": "anaranjado; naranja",
    "ex": [
     {
      "es": "La naranja es de color naranja.",
      "sk": "Pomaranč je oranžový."
     },
     {
      "es": "Tengo una chaqueta naranja.",
      "sk": "Mám oranžovú bundu."
     },
     {
      "es": "En otoño los árboles están naranjas.",
      "sk": "Na jeseň sú stromy oranžové."
     }
    ],
    "icon": "🟧"
   },
   {
    "sk": "ružový",
    "es": "rosado; rosa",
    "ex": [
     {
      "es": "Compré un vestido rosa.",
      "sk": "Kúpila som ružové šaty."
     },
     {
      "es": "La niña tiene una bicicleta rosa.",
      "sk": "Dievčatko má ružový bicykel."
     },
     {
      "es": "Por la mañana el cielo está rosado.",
      "sk": "Nebo je ráno ružové."
     }
    ],
    "icon": "🩷"
   },
   {
    "sk": "fialový",
    "es": "morado, morada",
    "ex": [
     {
      "es": "El morado es un color bonito.",
      "sk": "Fialová je pekná farba."
     },
     {
      "es": "En el prado hay flores moradas.",
      "sk": "Na lúke sú fialové kvety."
     },
     {
      "es": "Llevo una bufanda violeta.",
      "sk": "Nosím fialový šál."
     }
    ],
    "icon": "🟪"
   },
   {
    "sk": "svetlý",
    "es": "claro, clara",
    "ex": [
     {
      "es": "La habitación es grande y luminosa.",
      "sk": "Izba je veľká a svetlá."
     },
     {
      "es": "Me gustan los colores claros.",
      "sk": "Mám rada svetlé farby."
     },
     {
      "es": "La cocina es luminosa y limpia.",
      "sk": "Kuchyňa je svetlá a čistá."
     }
    ],
    "icon": "💡"
   },
   {
    "sk": "tmavý",
    "es": "oscuro, oscura",
    "ex": [
     {
      "es": "Tiene el pelo oscuro.",
      "sk": "Má tmavé vlasy."
     },
     {
      "es": "En invierno las mañanas son oscuras.",
      "sk": "V zime je ráno tmavé."
     },
     {
      "es": "Compré un traje oscuro.",
      "sk": "Kúpil som tmavý oblek."
     }
    ],
    "icon": "🌑"
   }
  ]
 },
 {
  "id": "es-days-months",
  "level": "A1",
  "icon": "📅",
  "title": {
   "sk": "Dni a mesiace",
   "es": "Días y meses"
  },
  "cards": [
   {
    "sk": "pondelok",
    "es": "el lunes",
    "ex": [
     {
      "es": "El lunes voy al trabajo.",
      "sk": "V pondelok idem do práce."
     },
     {
      "es": "El lunes es un día difícil.",
      "sk": "Pondelok je ťažký deň."
     },
     {
      "es": "Desde el lunes empiezo a hacer ejercicio.",
      "sk": "Od pondelka začínam cvičiť."
     }
    ],
    "icon": "📅",
    "icon2": "1️⃣"
   },
   {
    "sk": "utorok",
    "es": "el martes",
    "ex": [
     {
      "es": "El martes tengo curso.",
      "sk": "V utorok mám kurz."
     },
     {
      "es": "El martes lo tengo libre.",
      "sk": "Utorok mám voľný."
     },
     {
      "es": "Tengo que terminarlo para el martes.",
      "sk": "Do utorka to musím dokončiť."
     }
    ],
    "icon": "📅",
    "icon2": "2️⃣"
   },
   {
    "sk": "streda",
    "es": "el miércoles",
    "ex": [
     {
      "es": "Nos vemos el miércoles.",
      "sk": "V stredu sa stretneme."
     },
     {
      "es": "El miércoles hay mercado en la plaza.",
      "sk": "V stredu je trh na námestí."
     },
     {
      "es": "El miércoles es la mitad de la semana.",
      "sk": "Streda je stred týždňa."
     }
    ],
    "icon": "📅",
    "icon2": "3️⃣"
   },
   {
    "sk": "štvrtok",
    "es": "el jueves",
    "ex": [
     {
      "es": "El jueves cocino yo.",
      "sk": "Vo štvrtok varím ja."
     },
     {
      "es": "El jueves tengo clase de eslovaco.",
      "sk": "Vo štvrtok mám kurz slovenčiny."
     },
     {
      "es": "El médico atiende también el jueves por la tarde.",
      "sk": "Lekár ordinuje aj vo štvrtok popoludní."
     }
    ],
    "icon": "📅",
    "icon2": "4️⃣"
   },
   {
    "sk": "piatok",
    "es": "el viernes",
    "ex": [
     {
      "es": "El viernes salimos.",
      "sk": "V piatok ideme von."
     },
     {
      "es": "El viernes es mi día favorito.",
      "sk": "Piatok je môj obľúbený deň."
     },
     {
      "es": "Los viernes trabajo desde casa.",
      "sk": "V piatok pracujem z domu."
     }
    ],
    "icon": "📅",
    "icon2": "5️⃣"
   },
   {
    "sk": "sobota",
    "es": "el sábado",
    "ex": [
     {
      "es": "El sábado duermo hasta tarde.",
      "sk": "V sobotu spím dlho."
     },
     {
      "es": "El sábado por la mañana hago las compras.",
      "sk": "V sobotu ráno nakupujem."
     },
     {
      "es": "El sábado es día de limpieza.",
      "sk": "Sobota je deň na upratovanie."
     }
    ],
    "icon": "📅",
    "icon2": "6️⃣"
   },
   {
    "sk": "nedeľa",
    "es": "el domingo",
    "ex": [
     {
      "es": "El domingo la tienda está cerrada.",
      "sk": "V nedeľu je obchod zatvorený."
     },
     {
      "es": "El domingo almorzamos en casa de mis padres.",
      "sk": "V nedeľu obedujeme u rodičov."
     },
     {
      "es": "El domingo pasó muy rápido.",
      "sk": "Nedeľa ubehla veľmi rýchlo."
     }
    ],
    "icon": "📅",
    "icon2": "7️⃣"
   },
   {
    "sk": "január",
    "es": "enero",
    "ex": [
     {
      "es": "En enero hace frío.",
      "sk": "V januári je zima."
     },
     {
      "es": "Enero es el mes más frío.",
      "sk": "Január je najchladnejší mesiac."
     },
     {
      "es": "Vengo en enero.",
      "sk": "Prídem v januári."
     }
    ],
    "icon": "🎿"
   },
   {
    "sk": "február",
    "es": "febrero",
    "ex": [
     {
      "es": "Febrero es un mes corto.",
      "sk": "Február je krátky mesiac."
     },
     {
      "es": "En febrero esquiamos en los Tatras.",
      "sk": "Vo februári lyžujeme v Tatrách."
     },
     {
      "es": "Nací en febrero.",
      "sk": "Narodila som sa vo februári."
     }
    ],
    "icon": "💘"
   },
   {
    "sk": "marec",
    "es": "marzo",
    "ex": [
     {
      "es": "En marzo empieza la primavera.",
      "sk": "V marci začína jar."
     },
     {
      "es": "En marzo todavía hace frío.",
      "sk": "V marci je ešte chladno."
     },
     {
      "es": "El curso empieza en marzo.",
      "sk": "Kurz začína v marci."
     }
    ],
    "icon": "🌱"
   },
   {
    "sk": "apríl",
    "es": "abril",
    "ex": [
     {
      "es": "En abril llueve a menudo.",
      "sk": "V apríli často prší."
     },
     {
      "es": "El primero de abril nos hacemos bromas.",
      "sk": "Prvého apríla si robíme žarty."
     },
     {
      "es": "En abril florecen los árboles.",
      "sk": "V apríli kvitnú stromy."
     }
    ],
    "icon": "☔"
   },
   {
    "sk": "máj",
    "es": "mayo",
    "ex": [
     {
      "es": "Mayo es mi mes favorito.",
      "sk": "Máj je môj obľúbený mesiac."
     },
     {
      "es": "El primero de mayo es día festivo.",
      "sk": "Prvý máj je sviatok."
     },
     {
      "es": "En mayo todo está verde.",
      "sk": "V máji je všetko zelené."
     }
    ],
    "icon": "🌸"
   },
   {
    "sk": "jún",
    "es": "junio",
    "ex": [
     {
      "es": "En junio termina la escuela.",
      "sk": "V júni končí škola."
     },
     {
      "es": "En junio los días son largos.",
      "sk": "V júni sú dlhé dni."
     },
     {
      "es": "La boda será en junio.",
      "sk": "Svadba bude v júni."
     }
    ],
    "icon": "🌞",
    "icon2": "🎒"
   },
   {
    "sk": "júl",
    "es": "julio",
    "ex": [
     {
      "es": "En julio vamos al mar.",
      "sk": "V júli ideme k moru."
     },
     {
      "es": "Julio es caluroso.",
      "sk": "Júl je horúci."
     },
     {
      "es": "En julio tengo vacaciones.",
      "sk": "V júli mám dovolenku."
     }
    ],
    "icon": "🏖️"
   },
   {
    "sk": "august",
    "es": "agosto",
    "ex": [
     {
      "es": "En agosto hace mucho calor.",
      "sk": "V auguste je veľmi teplo."
     },
     {
      "es": "En agosto la ciudad está vacía.",
      "sk": "V auguste je mesto prázdne."
     },
     {
      "es": "Volvemos a fines de agosto.",
      "sk": "Koncom augusta sa vrátime."
     }
    ],
    "icon": "🌻"
   },
   {
    "sk": "september",
    "es": "septiembre",
    "ex": [
     {
      "es": "En septiembre empieza la escuela.",
      "sk": "V septembri začína škola."
     },
     {
      "es": "Septiembre todavía es cálido.",
      "sk": "September je ešte teplý."
     },
     {
      "es": "Desde septiembre iré a un curso.",
      "sk": "Od septembra budem chodiť na kurz."
     }
    ],
    "icon": "🍇"
   },
   {
    "sk": "október",
    "es": "octubre",
    "ex": [
     {
      "es": "En octubre los días se acortan.",
      "sk": "V októbri sa skracujú dni."
     },
     {
      "es": "En octubre recogemos manzanas.",
      "sk": "V októbri zbierame jablká."
     },
     {
      "es": "Octubre es un mes lleno de colores.",
      "sk": "Október je farebný mesiac."
     }
    ],
    "icon": "🎃"
   },
   {
    "sk": "november",
    "es": "noviembre",
    "ex": [
     {
      "es": "Noviembre es gris y lluvioso.",
      "sk": "November je sivý a daždivý."
     },
     {
      "es": "En noviembre se encienden velas en el cementerio.",
      "sk": "V novembri sa zapaľujú sviečky na cintoríne."
     },
     {
      "es": "En noviembre suele haber niebla.",
      "sk": "V novembri je často hmla."
     }
    ],
    "icon": "🌫️"
   },
   {
    "sk": "december",
    "es": "diciembre",
    "ex": [
     {
      "es": "En diciembre es Navidad.",
      "sk": "V decembri sú Vianoce."
     },
     {
      "es": "En diciembre hay mercados en la plaza.",
      "sk": "V decembri sú na námestí trhy."
     },
     {
      "es": "El treinta y uno de diciembre es Nochevieja.",
      "sk": "Tridsiateho prvého decembra je Silvester."
     }
    ],
    "icon": "🎄"
   },
   {
    "sk": "dátum",
    "es": "la fecha",
    "ex": [
     {
      "es": "¿Qué fecha es hoy?",
      "sk": "Aký je dnes dátum?"
     },
     {
      "es": "Escriba la fecha de nacimiento.",
      "sk": "Napíšte dátum narodenia."
     },
     {
      "es": "Todavía no sabemos la fecha.",
      "sk": "Dátum ešte nevieme."
     }
    ],
    "icon": "📆"
   }
  ]
 },
 {
  "id": "es-time",
  "level": "A1",
  "icon": "⏰",
  "title": {
   "sk": "Čas",
   "es": "El tiempo y el reloj"
  },
  "cards": [
   {
    "sk": "hodina",
    "es": "la hora",
    "ex": [
     {
      "es": "Ya llevo una hora esperando.",
      "sk": "Čakám už hodinu."
     },
     {
      "es": "La clase de eslovaco dura noventa minutos.",
      "sk": "Hodina slovenčiny trvá deväťdesiat minút."
     },
     {
      "es": "¿Qué hora es?",
      "sk": "Koľko je hodín?"
     }
    ],
    "icon": "🕐"
   },
   {
    "sk": "minúta",
    "es": "el minuto",
    "ex": [
     {
      "es": "Ven en cinco minutos.",
      "sk": "Príď o päť minút."
     },
     {
      "es": "Un minuto más, por favor.",
      "sk": "Ešte minútu, prosím."
     },
     {
      "es": "El autobús pasa cada diez minutos.",
      "sk": "Autobus ide každých desať minút."
     }
    ],
    "icon": "⏱️"
   },
   {
    "sk": "deň",
    "es": "el día",
    "ex": [
     {
      "es": "Trabajo todo el día.",
      "sk": "Celý deň pracujem."
     },
     {
      "es": "Tengo un buen día.",
      "sk": "Mám dobrý deň."
     },
     {
      "es": "El día tiene veinticuatro horas.",
      "sk": "Deň má dvadsaťštyri hodín."
     }
    ],
    "icon": "☀️"
   },
   {
    "sk": "týždeň",
    "es": "la semana",
    "ex": [
     {
      "es": "La semana que viene tengo vacaciones.",
      "sk": "Budúci týždeň mám dovolenku."
     },
     {
      "es": "Voy a nadar una vez por semana.",
      "sk": "Raz za týždeň chodím plávať."
     },
     {
      "es": "La semana pasada estuve enfermo.",
      "sk": "Minulý týždeň som bol chorý."
     }
    ],
    "icon": "📅",
    "icon2": "🗓️"
   },
   {
    "sk": "mesiac",
    "es": "el mes",
    "ex": [
     {
      "es": "Pago el alquiler una vez al mes.",
      "sk": "Nájom platím raz za mesiac."
     },
     {
      "es": "Nos mudamos dentro de un mes.",
      "sk": "O mesiac sa sťahujeme."
     },
     {
      "es": "Este mes tengo mucho trabajo.",
      "sk": "Tento mesiac mám veľa práce."
     }
    ],
    "icon": "🗓️"
   },
   {
    "sk": "rok",
    "es": "el año",
    "ex": [
     {
      "es": "Vivo aquí desde hace un año.",
      "sk": "Bývam tu už rok."
     },
     {
      "es": "¡Feliz año nuevo!",
      "sk": "Šťastný nový rok!"
     },
     {
      "es": "El curso dura un año.",
      "sk": "Kurz trvá jeden rok."
     }
    ],
    "icon": "🎆"
   },
   {
    "sk": "ráno",
    "es": "la mañana",
    "ex": [
     {
      "es": "La mañana está fresca.",
      "sk": "Ráno je chladné."
     },
     {
      "es": "Por la mañana tomo café.",
      "sk": "Ráno pijem kávu."
     },
     {
      "es": "Mañana por la mañana salimos.",
      "sk": "Zajtra ráno odchádzame."
     }
    ],
    "icon": "🌄"
   },
   {
    "sk": "večer",
    "es": "la noche; la tarde",
    "ex": [
     {
      "es": "Esta noche voy al cine.",
      "sk": "Večer idem do kina."
     },
     {
      "es": "Por la noche miro una serie.",
      "sk": "Večer pozerám seriál."
     },
     {
      "es": "¿Nos vemos esta noche?",
      "sk": "Uvidíme sa dnes večer?"
     }
    ],
    "icon": "🌇"
   },
   {
    "sk": "noc",
    "es": "la noche",
    "ex": [
     {
      "es": "La noche fue larga.",
      "sk": "Noc bola dlhá."
     },
     {
      "es": "De noche no pude dormir.",
      "sk": "V noci som nemohol spať."
     },
     {
      "es": "Me quedo aquí una noche.",
      "sk": "Zostanem tu jednu noc."
     }
    ],
    "icon": "🌃"
   },
   {
    "sk": "poludnie",
    "es": "el mediodía",
    "ex": [
     {
      "es": "Nos vemos al mediodía.",
      "sk": "Stretneme sa na poludnie."
     },
     {
      "es": "A mediodía suenan las campanas.",
      "sk": "Na poludnie zvonia zvony."
     },
     {
      "es": "La tienda cierra al mediodía.",
      "sk": "Obchod je cez poludnie zatvorený."
     }
    ],
    "icon": "🕛"
   },
   {
    "sk": "dnes",
    "es": "hoy",
    "ex": [
     {
      "es": "Hoy hace buen tiempo.",
      "sk": "Dnes je pekne."
     },
     {
      "es": "Esta noche cocino yo.",
      "sk": "Dnes večer varím ja."
     },
     {
      "es": "Hoy tengo mucho trabajo.",
      "sk": "Dnes mám veľa práce."
     }
    ],
    "icon": "📆",
    "icon2": "⭐"
   },
   {
    "sk": "zajtra",
    "es": "mañana",
    "ex": [
     {
      "es": "Mañana tengo el día libre.",
      "sk": "Zajtra mám voľno."
     },
     {
      "es": "Mañana va a llover.",
      "sk": "Zajtra bude pršať."
     },
     {
      "es": "Nos vemos mañana.",
      "sk": "Uvidíme sa zajtra."
     }
    ],
    "icon": "📆",
    "icon2": "➡️"
   },
   {
    "sk": "včera",
    "es": "ayer",
    "ex": [
     {
      "es": "Ayer estuve en casa.",
      "sk": "Včera som bol doma."
     },
     {
      "es": "Ayer me crucé con el vecino.",
      "sk": "Včera som stretol suseda."
     },
     {
      "es": "Ayer hizo mucho calor.",
      "sk": "Včera bolo veľmi teplo."
     }
    ],
    "icon": "📆",
    "icon2": "⬅️"
   },
   {
    "sk": "teraz",
    "es": "ahora",
    "ex": [
     {
      "es": "Ahora no puedo.",
      "sk": "Teraz nemôžem."
     },
     {
      "es": "Ahora vivo en Bratislava.",
      "sk": "Teraz bývam v Bratislave."
     },
     {
      "es": "¿Dónde estás ahora?",
      "sk": "Kde si teraz?"
     }
    ],
    "icon": "⏰",
    "icon2": "❗"
   },
   {
    "sk": "potom",
    "es": "después",
    "ex": [
     {
      "es": "Después te llamo.",
      "sk": "Potom ti zavolám."
     },
     {
      "es": "Primero como, después estudio.",
      "sk": "Najprv jem, potom sa učím."
     },
     {
      "es": "Después vamos a tomar un café.",
      "sk": "Potom pôjdeme na kávu."
     }
    ],
    "icon": "⏩"
   },
   {
    "sk": "skoro",
    "es": "temprano",
    "ex": [
     {
      "es": "Me levanto temprano.",
      "sk": "Vstávam skoro."
     },
     {
      "es": "Llegaste temprano.",
      "sk": "Prišiel si skoro."
     },
     {
      "es": "En invierno oscurece temprano.",
      "sk": "V zime je skoro tma."
     }
    ],
    "icon": "🐓"
   },
   {
    "sk": "neskoro",
    "es": "tarde",
    "ex": [
     {
      "es": "Es tarde, me voy a dormir.",
      "sk": "Je neskoro, idem spať."
     },
     {
      "es": "Perdón, llegué tarde.",
      "sk": "Prepáč, prišiel som neskoro."
     },
     {
      "es": "Ya es tarde para un café.",
      "sk": "Už je neskoro na kávu."
     }
    ],
    "icon": "🦉"
   },
   {
    "sk": "vždy",
    "es": "siempre",
    "ex": [
     {
      "es": "Siempre tomo té.",
      "sk": "Vždy pijem čaj."
     },
     {
      "es": "Siempre me olvido el paraguas.",
      "sk": "Vždy zabudnem dáždnik."
     },
     {
      "es": "El domingo siempre hay tranquilidad.",
      "sk": "V nedeľu je vždy pokoj."
     }
    ],
    "icon": "🔁"
   },
   {
    "sk": "nikdy",
    "es": "nunca",
    "ex": [
     {
      "es": "Nunca fumo.",
      "sk": "Nikdy nefajčím."
     },
     {
      "es": "Nunca estuve en los Tatras.",
      "sk": "Nikdy som nebol v Tatrách."
     },
     {
      "es": "Nunca es tarde.",
      "sk": "Nikdy nie je neskoro."
     }
    ],
    "icon": "🚫"
   },
   {
    "sk": "často",
    "es": "a menudo",
    "ex": [
     {
      "es": "Voy al parque a menudo.",
      "sk": "Často chodím do parku."
     },
     {
      "es": "Mi mamá me llama a menudo.",
      "sk": "Často mi volá mama."
     },
     {
      "es": "En verano aquí llueve a menudo.",
      "sk": "V lete tu často prší."
     }
    ],
    "icon": "🔄"
   },
   {
    "sk": "niekedy",
    "es": "a veces",
    "ex": [
     {
      "es": "A veces cocino.",
      "sk": "Niekedy varím."
     },
     {
      "es": "A veces trabajo también el sábado.",
      "sk": "Niekedy pracujem aj v sobotu."
     },
     {
      "es": "A veces no entiendo lo que dicen.",
      "sk": "Niekedy nerozumiem, čo hovoria."
     }
    ],
    "icon": "🎲"
   }
  ]
 },
 {
  "id": "es-body",
  "level": "A1",
  "icon": "🧍",
  "title": {
   "sk": "Telo",
   "es": "El cuerpo"
  },
  "cards": [
   {
    "sk": "oko",
    "es": "el ojo",
    "ex": [
     {
      "es": "Tengo los ojos azules.",
      "sk": "Mám modré oči."
     },
     {
      "es": "Tengo algo en el ojo.",
      "sk": "Mám niečo v oku."
     },
     {
      "es": "Cierra los ojos y descansa.",
      "sk": "Zatvor oči a oddýchni si."
     }
    ],
    "icon": "👁️"
   },
   {
    "sk": "ucho",
    "es": "la oreja; el oído",
    "ex": [
     {
      "es": "Me duele el oído.",
      "sk": "Bolí ma ucho."
     },
     {
      "es": "No oigo bien del oído izquierdo.",
      "sk": "Nepočujem dobre na ľavé ucho."
     },
     {
      "es": "El gato tiene orejas grandes.",
      "sk": "Mačka má veľké uši."
     }
    ],
    "icon": "👂"
   },
   {
    "sk": "nos",
    "es": "la nariz",
    "ex": [
     {
      "es": "Me gotea la nariz.",
      "sk": "Tečie mi z nosa."
     },
     {
      "es": "Tengo la nariz tapada.",
      "sk": "Mám upchatý nos."
     },
     {
      "es": "El bebé tiene una nariz pequeña.",
      "sk": "Dieťa má malý nos."
     }
    ],
    "icon": "👃"
   },
   {
    "sk": "ústa",
    "es": "la boca",
    "ex": [
     {
      "es": "Abra la boca, por favor.",
      "sk": "Otvorte ústa, prosím."
     },
     {
      "es": "No hables con la boca llena.",
      "sk": "Nehovor s plnými ústami."
     },
     {
      "es": "Tengo la boca seca.",
      "sk": "Ústa mám suché."
     }
    ],
    "icon": "👄"
   },
   {
    "sk": "vlasy",
    "es": "el pelo; el cabello",
    "ex": [
     {
      "es": "Tiene el pelo largo.",
      "sk": "Má dlhé vlasy."
     },
     {
      "es": "Voy a cortarme el pelo.",
      "sk": "Idem si dať ostrihať vlasy."
     },
     {
      "es": "Tengo el pelo mojado.",
      "sk": "Mám mokré vlasy."
     }
    ],
    "icon": "💇"
   },
   {
    "sk": "tvár",
    "es": "la cara",
    "ex": [
     {
      "es": "Tiene una cara bonita.",
      "sk": "Má peknú tvár."
     },
     {
      "es": "Lávate la cara con agua fría.",
      "sk": "Umy si tvár studenou vodou."
     },
     {
      "es": "En la foto no se le ve la cara.",
      "sk": "Na fotke nevidno jeho tvár."
     }
    ],
    "icon": "🙂"
   },
   {
    "sk": "krk",
    "es": "el cuello; la garganta",
    "ex": [
     {
      "es": "Me duele la garganta.",
      "sk": "Bolí ma krk."
     },
     {
      "es": "Tengo una bufanda alrededor del cuello.",
      "sk": "Mám šál okolo krku."
     },
     {
      "es": "La jirafa tiene el cuello largo.",
      "sk": "Žirafa má dlhý krk."
     }
    ],
    "icon": "🦒"
   },
   {
    "sk": "ruka",
    "es": "la mano; el brazo",
    "ex": [
     {
      "es": "Lávate las manos.",
      "sk": "Umy si ruky."
     },
     {
      "es": "Dame la mano.",
      "sk": "Podaj mi ruku."
     },
     {
      "es": "Me rompí el brazo.",
      "sk": "Zlomil som si ruku."
     }
    ],
    "icon": "✋"
   },
   {
    "sk": "prst",
    "es": "el dedo",
    "ex": [
     {
      "es": "Me corté el dedo.",
      "sk": "Porezal som si prst."
     },
     {
      "es": "Tengo un anillo en el dedo.",
      "sk": "Mám na prste prsteň."
     },
     {
      "es": "La mano tiene cinco dedos.",
      "sk": "Ruka má päť prstov."
     }
    ],
    "icon": "👆"
   },
   {
    "sk": "noha",
    "es": "la pierna; el pie",
    "ex": [
     {
      "es": "Me duele la pierna.",
      "sk": "Bolí ma noha."
     },
     {
      "es": "Tengo las piernas cansadas.",
      "sk": "Mám ťažké nohy."
     },
     {
      "es": "El perro se rompió una pata.",
      "sk": "Pes si zlomil nohu."
     }
    ],
    "icon": "🦵"
   },
   {
    "sk": "srdce",
    "es": "el corazón",
    "ex": [
     {
      "es": "El corazón me late rápido.",
      "sk": "Srdce mi rýchlo bije."
     },
     {
      "es": "Tiene buen corazón.",
      "sk": "Má dobré srdce."
     },
     {
      "es": "El médico me escucha el corazón.",
      "sk": "Lekár mi počúva srdce."
     }
    ],
    "icon": "❤️"
   },
   {
    "sk": "chrbát",
    "es": "la espalda",
    "ex": [
     {
      "es": "Me duele la espalda.",
      "sk": "Bolí ma chrbát."
     },
     {
      "es": "Paso el día sentado y me duele la espalda.",
      "sk": "Celý deň sedím a bolí ma chrbát."
     },
     {
      "es": "Acuéstate boca arriba.",
      "sk": "Ľahni si na chrbát."
     }
    ],
    "icon": "🧍",
    "icon2": "🔙"
   },
   {
    "sk": "brucho",
    "es": "la barriga; el estómago",
    "ex": [
     {
      "es": "Me duele la barriga.",
      "sk": "Bolí ma brucho."
     },
     {
      "es": "Tengo la barriga llena.",
      "sk": "Mám plné brucho."
     },
     {
      "es": "El bebé duerme boca abajo.",
      "sk": "Dieťa spí na brušku."
     }
    ],
    "icon": "🤢"
   },
   {
    "sk": "rameno",
    "es": "el hombro",
    "ex": [
     {
      "es": "Llevo el bolso al hombro.",
      "sk": "Nesiem tašku na ramene."
     },
     {
      "es": "Tengo los hombros tensos.",
      "sk": "Mám stuhnuté ramená."
     },
     {
      "es": "Me puso la mano en el hombro.",
      "sk": "Položil mi ruku na rameno."
     }
    ],
    "icon": "🎒"
   },
   {
    "sk": "koleno",
    "es": "la rodilla",
    "ex": [
     {
      "es": "Me caí sobre la rodilla.",
      "sk": "Spadol som na koleno."
     },
     {
      "es": "Tengo un moretón en la rodilla.",
      "sk": "Mám modrinu na kolene."
     },
     {
      "es": "Me duelen las rodillas al subir escaleras.",
      "sk": "Kolená ma bolia, keď idem do schodov."
     }
    ],
    "icon": "🦵",
    "icon2": "🩹"
   },
   {
    "sk": "telo",
    "es": "el cuerpo",
    "ex": [
     {
      "es": "El cuerpo humano tiene muchos huesos.",
      "sk": "Ľudské telo má veľa kostí."
     },
     {
      "es": "El ejercicio es bueno para el cuerpo.",
      "sk": "Cvičenie je dobré pre telo."
     },
     {
      "es": "Me duele todo el cuerpo.",
      "sk": "Bolí ma celé telo."
     }
    ],
    "icon": "🧍"
   },
   {
    "sk": "kosť",
    "es": "el hueso",
    "ex": [
     {
      "es": "El perro tiene un hueso.",
      "sk": "Pes má kosť."
     },
     {
      "es": "El pescado tiene espinas.",
      "sk": "V rybe sú kosti."
     },
     {
      "es": "Un hueso roto tarda seis semanas en sanar.",
      "sk": "Zlomená kosť sa hojí šesť týždňov."
     }
    ],
    "icon": "🦴"
   },
   {
    "sk": "koža",
    "es": "la piel",
    "ex": [
     {
      "es": "Tengo la piel seca.",
      "sk": "Mám suchú kožu."
     },
     {
      "es": "En verano protégete la piel con crema.",
      "sk": "V lete si chráň kožu krémom."
     },
     {
      "es": "La chaqueta es de cuero auténtico.",
      "sk": "Bunda je z pravej kože."
     }
    ],
    "icon": "🧴"
   }
  ]
 },
 {
  "id": "es-clothes",
  "level": "A1",
  "icon": "👕",
  "title": {
   "sk": "Oblečenie",
   "es": "La ropa"
  },
  "cards": [
   {
    "sk": "oblečenie",
    "es": "la ropa",
    "ex": [
     {
      "es": "¿Dónde compras la ropa?",
      "sk": "Kde si kupuješ oblečenie?"
     },
     {
      "es": "Lleva ropa abrigada para la excursión.",
      "sk": "Na výlet si zober teplé oblečenie."
     },
     {
      "es": "La ropa de niños está en el segundo piso.",
      "sk": "Detské oblečenie je na druhom poschodí."
     }
    ],
    "icon": "👚"
   },
   {
    "sk": "tričko",
    "es": "la camiseta",
    "ex": [
     {
      "es": "Esta camiseta es nueva.",
      "sk": "Toto tričko je nové."
     },
     {
      "es": "En verano solo llevo camiseta.",
      "sk": "V lete nosím len tričko."
     },
     {
      "es": "La camiseta me queda grande.",
      "sk": "Tričko je mi veľké."
     }
    ],
    "icon": "👕"
   },
   {
    "sk": "košeľa",
    "es": "la camisa",
    "ex": [
     {
      "es": "Para ir al trabajo uso camisa.",
      "sk": "Do práce nosím košeľu."
     },
     {
      "es": "Hay que planchar la camisa.",
      "sk": "Košeľu treba vyžehliť."
     },
     {
      "es": "La camisa blanca combina con el traje.",
      "sk": "Biela košeľa sa hodí k obleku."
     }
    ],
    "icon": "👔"
   },
   {
    "sk": "nohavice",
    "es": "los pantalones",
    "ex": [
     {
      "es": "Estos pantalones son largos.",
      "sk": "Tieto nohavice sú dlhé."
     },
     {
      "es": "Los pantalones me quedan cortos.",
      "sk": "Nohavice mi sú krátke."
     },
     {
      "es": "Tengo una mancha en los pantalones.",
      "sk": "Mám škvrnu na nohaviciach."
     }
    ],
    "icon": "👖"
   },
   {
    "sk": "džínsy",
    "es": "los jeans (Šp. los vaqueros)",
    "ex": [
     {
      "es": "Uso jeans.",
      "sk": "Nosím džínsy."
     },
     {
      "es": "Los jeans son cómodos.",
      "sk": "Džínsy sú pohodlné."
     },
     {
      "es": "¿Puedo ir en jeans?",
      "sk": "Môžem prísť v džínsoch?"
     }
    ],
    "icon": "👖",
    "icon2": "🟦"
   },
   {
    "sk": "sukňa",
    "es": "la falda",
    "ex": [
     {
      "es": "Tengo una falda nueva.",
      "sk": "Mám novú sukňu."
     },
     {
      "es": "La falda es demasiado corta.",
      "sk": "Sukňa je príliš krátka."
     },
     {
      "es": "Lleva una falda larga negra.",
      "sk": "Nosí dlhú čiernu sukňu."
     }
    ],
    "icon": "💃"
   },
   {
    "sk": "šaty",
    "es": "el vestido",
    "ex": [
     {
      "es": "Me compré un vestido nuevo.",
      "sk": "Kúpila som si nové šaty."
     },
     {
      "es": "Para la boda me pondré el vestido azul.",
      "sk": "Na svadbu si oblečiem modré šaty."
     },
     {
      "es": "Ese vestido te queda bien.",
      "sk": "Tie šaty ti pristanú."
     }
    ],
    "icon": "👗"
   },
   {
    "sk": "bunda",
    "es": "la chaqueta",
    "ex": [
     {
      "es": "Llévate la chaqueta, hace frío.",
      "sk": "Zober si bundu, je zima."
     },
     {
      "es": "La chaqueta tiene capucha.",
      "sk": "Bunda má kapucňu."
     },
     {
      "es": "Cuelgo la chaqueta en el perchero.",
      "sk": "Zavesím si bundu na vešiak."
     }
    ],
    "icon": "🧥"
   },
   {
    "sk": "kabát",
    "es": "el abrigo",
    "ex": [
     {
      "es": "El abrigo de invierno es caro.",
      "sk": "Zimný kabát je drahý."
     },
     {
      "es": "Deja el abrigo en el guardarropa.",
      "sk": "Daj si kabát do šatne."
     },
     {
      "es": "Tengo este abrigo desde hace diez años.",
      "sk": "Tento kabát mám už desať rokov."
     }
    ],
    "icon": "🧥",
    "icon2": "❄️"
   },
   {
    "sk": "sveter",
    "es": "el suéter (Šp. el jersey)",
    "ex": [
     {
      "es": "Tengo un suéter abrigado.",
      "sk": "Mám teplý sveter."
     },
     {
      "es": "La abuela me tejió un suéter.",
      "sk": "Babka mi uplietla sveter."
     },
     {
      "es": "Por la noche hace fresco, llévate un suéter.",
      "sk": "Večer je chladno, zober si sveter."
     }
    ],
    "icon": "🧶"
   },
   {
    "sk": "topánky",
    "es": "los zapatos",
    "ex": [
     {
      "es": "¿Dónde están mis zapatos?",
      "sk": "Kde sú moje topánky?"
     },
     {
      "es": "Quítate los zapatos, por favor.",
      "sk": "Vyzuj si topánky, prosím."
     },
     {
      "es": "Estos zapatos me aprietan.",
      "sk": "Tieto topánky ma tlačia."
     }
    ],
    "icon": "👞"
   },
   {
    "sk": "tenisky",
    "es": "las zapatillas deportivas",
    "ex": [
     {
      "es": "Con zapatillas deportivas se camina bien.",
      "sk": "V teniskách sa dobre chodí."
     },
     {
      "es": "Al gimnasio llevo zapatillas deportivas.",
      "sk": "Do posilňovne nosím tenisky."
     },
     {
      "es": "Me compré unas zapatillas blancas.",
      "sk": "Kúpil som si biele tenisky."
     }
    ],
    "icon": "👟"
   },
   {
    "sk": "ponožky",
    "es": "los calcetines",
    "ex": [
     {
      "es": "Necesito calcetines nuevos.",
      "sk": "Potrebujem nové ponožky."
     },
     {
      "es": "Los calcetines están en el cajón.",
      "sk": "Ponožky sú v šuplíku."
     },
     {
      "es": "Tengo un agujero en el calcetín.",
      "sk": "Mám dieru v ponožke."
     }
    ],
    "icon": "🧦"
   },
   {
    "sk": "čiapka",
    "es": "el gorro",
    "ex": [
     {
      "es": "En invierno uso gorro.",
      "sk": "V zime nosím čiapku."
     },
     {
      "es": "Ponte el gorro, sopla viento.",
      "sk": "Daj si čiapku, fúka vietor."
     },
     {
      "es": "Me olvidé el gorro en el tranvía.",
      "sk": "Zabudol som čiapku v električke."
     }
    ],
    "icon": "🧢"
   },
   {
    "sk": "šál",
    "es": "la bufanda",
    "ex": [
     {
      "es": "Esta bufanda es suave.",
      "sk": "Tento šál je mäkký."
     },
     {
      "es": "La bufanda me la regaló mi hermana.",
      "sk": "Šál mi darovala sestra."
     },
     {
      "es": "Sin bufanda tengo frío.",
      "sk": "Bez šálu je mi zima."
     }
    ],
    "icon": "🧣"
   },
   {
    "sk": "rukavice",
    "es": "los guantes",
    "ex": [
     {
      "es": "No encuentro los guantes.",
      "sk": "Nemôžem nájsť rukavice."
     },
     {
      "es": "En invierno uso guantes.",
      "sk": "V zime nosím rukavice."
     },
     {
      "es": "Estos guantes son de lana.",
      "sk": "Tieto rukavice sú z vlny."
     }
    ],
    "icon": "🧤"
   },
   {
    "sk": "okuliare",
    "es": "los lentes (Šp. las gafas)",
    "ex": [
     {
      "es": "Sin lentes no veo.",
      "sk": "Bez okuliarov nevidím."
     },
     {
      "es": "Los lentes están en la mesa.",
      "sk": "Okuliare sú na stole."
     },
     {
      "es": "Necesito lentes nuevos para leer.",
      "sk": "Potrebujem nové okuliare na čítanie."
     }
    ],
    "icon": "👓"
   },
   {
    "sk": "dáždnik",
    "es": "el paraguas",
    "ex": [
     {
      "es": "Llévate el paraguas.",
      "sk": "Zober si dáždnik."
     },
     {
      "es": "Dejé el paraguas en el trabajo.",
      "sk": "Dáždnik som nechal v práci."
     },
     {
      "es": "¿Me prestas el paraguas?",
      "sk": "Môžem si požičať dáždnik?"
     }
    ],
    "icon": "☂️"
   },
   {
    "sk": "kufor",
    "es": "la maleta",
    "ex": [
     {
      "es": "Tengo una maleta grande.",
      "sk": "Mám veľký kufor."
     },
     {
      "es": "La maleta no cierra.",
      "sk": "Kufor sa nedá zavrieť."
     },
     {
      "es": "Mi maleta no llegó.",
      "sk": "Môj kufor nedorazil."
     }
    ],
    "icon": "🧳"
   },
   {
    "sk": "plavky",
    "es": "el traje de baño",
    "ex": [
     {
      "es": "No te olvides el traje de baño.",
      "sk": "Nezabudni si plavky."
     },
     {
      "es": "El traje de baño todavía está mojado.",
      "sk": "Plavky sú ešte mokré."
     },
     {
      "es": "Me compré un traje de baño nuevo.",
      "sk": "Kúpila som si nové plavky."
     }
    ],
    "icon": "🩱"
   },
   {
    "sk": "hodinky",
    "es": "el reloj",
    "ex": [
     {
      "es": "Mi reloj está parado.",
      "sk": "Moje hodinky stoja."
     },
     {
      "es": "Mira el reloj.",
      "sk": "Pozri sa na hodinky."
     },
     {
      "es": "Me regalaron un reloj de cumpleaños.",
      "sk": "Dostal som hodinky k narodeninám."
     }
    ],
    "icon": "⌚"
   }
  ]
 },
 {
  "id": "es-fruit-veg",
  "level": "A1",
  "icon": "🍓",
  "title": {
   "sk": "Ovocie a zelenina",
   "es": "Frutas y verduras"
  },
  "cards": [
   {
    "sk": "ovocie",
    "es": "la fruta",
    "ex": [
     {
      "es": "Como mucha fruta.",
      "sk": "Jem veľa ovocia."
     },
     {
      "es": "Compro la fruta en el mercado.",
      "sk": "Ovocie kupujem na trhu."
     },
     {
      "es": "Los niños comen fruta a media mañana.",
      "sk": "Deti jedia ovocie na desiatu."
     }
    ],
    "icon": "🍉"
   },
   {
    "sk": "zelenina",
    "es": "la verdura",
    "ex": [
     {
      "es": "La verdura es sana.",
      "sk": "Zelenina je zdravá."
     },
     {
      "es": "La verdura está abajo en el refrigerador.",
      "sk": "Zelenina je v chladničke dole."
     },
     {
      "es": "Cultivamos verduras en el jardín.",
      "sk": "Zeleninu pestujeme v záhrade."
     }
    ],
    "icon": "🥦"
   },
   {
    "sk": "banán",
    "es": "el plátano",
    "ex": [
     {
      "es": "En el desayuno como un plátano.",
      "sk": "Na raňajky jem banán."
     },
     {
      "es": "Los plátanos todavía están verdes.",
      "sk": "Banány sú ešte zelené."
     },
     {
      "es": "Después del entrenamiento me como un plátano.",
      "sk": "Dám si banán po tréningu."
     }
    ],
    "icon": "🍌"
   },
   {
    "sk": "pomaranč",
    "es": "la naranja",
    "ex": [
     {
      "es": "Un kilo de naranjas, por favor.",
      "sk": "Kilo pomarančov, prosím."
     },
     {
      "es": "La naranja es dulce.",
      "sk": "Pomaranč je sladký."
     },
     {
      "es": "Me exprimo una naranja.",
      "sk": "Vytlačím si pomaranč."
     }
    ],
    "icon": "🍊"
   },
   {
    "sk": "citrón",
    "es": "el limón",
    "ex": [
     {
      "es": "Té con limón, por favor.",
      "sk": "Čaj s citrónom, prosím."
     },
     {
      "es": "El pescado con limón es excelente.",
      "sk": "Ryba s citrónom je výborná."
     },
     {
      "es": "El limón es muy ácido.",
      "sk": "Citrón je veľmi kyslý."
     }
    ],
    "icon": "🍋"
   },
   {
    "sk": "jahoda",
    "es": "la fresa",
    "ex": [
     {
      "es": "Las fresas son dulces.",
      "sk": "Jahody sú sladké."
     },
     {
      "es": "Helado de fresa, por favor.",
      "sk": "Jahodová zmrzlina, prosím."
     },
     {
      "es": "Recogemos fresas en junio.",
      "sk": "Jahody zbierame v júni."
     }
    ],
    "icon": "🍓"
   },
   {
    "sk": "hrozno",
    "es": "las uvas",
    "ex": [
     {
      "es": "Compré uvas.",
      "sk": "Kúpil som hrozno."
     },
     {
      "es": "Con las uvas se hace vino.",
      "sk": "Z hrozna sa robí víno."
     },
     {
      "es": "Las uvas no tienen semillas.",
      "sk": "Hrozno je bez kôstok."
     }
    ],
    "icon": "🍇"
   },
   {
    "sk": "hruška",
    "es": "la pera",
    "ex": [
     {
      "es": "La pera está blanda.",
      "sk": "Hruška je mäkká."
     },
     {
      "es": "En el árbol hay peras maduras.",
      "sk": "Na strome sú zrelé hrušky."
     },
     {
      "es": "La abuela hace un pastel de peras.",
      "sk": "Babka robí koláč s hruškami."
     }
    ],
    "icon": "🍐"
   },
   {
    "sk": "čerešne",
    "es": "las cerezas",
    "ex": [
     {
      "es": "En junio hay cerezas.",
      "sk": "V júni sú čerešne."
     },
     {
      "es": "Las cerezas están caras este año.",
      "sk": "Čerešne sú tento rok drahé."
     },
     {
      "es": "En el jardín tenemos un cerezo.",
      "sk": "Na záhrade máme čerešňu."
     }
    ],
    "icon": "🍒"
   },
   {
    "sk": "broskyňa",
    "es": "el durazno (Šp. el melocotón)",
    "ex": [
     {
      "es": "Este melocotón está maduro.",
      "sk": "Táto broskyňa je zrelá."
     },
     {
      "es": "Los duraznos son de España.",
      "sk": "Broskyne sú zo Španielska."
     },
     {
      "es": "Jugo de durazno, por favor.",
      "sk": "Broskyňový džús, prosím."
     }
    ],
    "icon": "🍑"
   },
   {
    "sk": "zemiak",
    "es": "la papa (Šp. la patata)",
    "ex": [
     {
      "es": "Cocino papas.",
      "sk": "Varím zemiaky."
     },
     {
      "es": "Con el pollo hay papas.",
      "sk": "Ku kurčaťu sú zemiaky."
     },
     {
      "es": "Hay que pelar las papas.",
      "sk": "Zemiaky treba ošúpať."
     }
    ],
    "icon": "🥔"
   },
   {
    "sk": "paradajka",
    "es": "el tomate",
    "ex": [
     {
      "es": "Ensalada de tomates.",
      "sk": "Šalát z paradajok."
     },
     {
      "es": "Los tomates son de la huerta.",
      "sk": "Paradajky sú zo záhrady."
     },
     {
      "es": "Corto un tomate para la ensalada.",
      "sk": "Krájam paradajku na šalát."
     }
    ],
    "icon": "🍅"
   },
   {
    "sk": "uhorka",
    "es": "el pepino",
    "ex": [
     {
      "es": "El pepino está fresco.",
      "sk": "Uhorka je čerstvá."
     },
     {
      "es": "Pongo pepinos en la ensalada.",
      "sk": "Uhorky dávam do šalátu."
     },
     {
      "es": "Los pepinillos en vinagre son mis favoritos.",
      "sk": "Kyslé uhorky mám najradšej."
     }
    ],
    "icon": "🥒"
   },
   {
    "sk": "cibuľa",
    "es": "la cebolla",
    "ex": [
     {
      "es": "No me gusta la cebolla.",
      "sk": "Nemám rád cibuľu."
     },
     {
      "es": "Al cortar cebolla lloro.",
      "sk": "Pri krájaní cibule plačem."
     },
     {
      "es": "Primero doro la cebolla.",
      "sk": "Najprv opečiem cibuľu."
     }
    ],
    "icon": "🧅"
   },
   {
    "sk": "cesnak",
    "es": "el ajo",
    "ex": [
     {
      "es": "La sopa lleva ajo.",
      "sk": "Polievka je s cesnakom."
     },
     {
      "es": "La sopa de ajo es buena para la gripe.",
      "sk": "Cesnaková polievka je dobrá na chrípku."
     },
     {
      "es": "No me gusta mucho ajo.",
      "sk": "Nemám rád veľa cesnaku."
     }
    ],
    "icon": "🧄"
   },
   {
    "sk": "mrkva",
    "es": "la zanahoria",
    "ex": [
     {
      "es": "La zanahoria es naranja.",
      "sk": "Mrkva je oranžová."
     },
     {
      "es": "El conejo come zanahoria.",
      "sk": "Králik je mrkvu."
     },
     {
      "es": "Le pongo zanahoria a la sopa.",
      "sk": "Do polievky dám mrkvu."
     }
    ],
    "icon": "🥕"
   },
   {
    "sk": "paprika",
    "es": "el pimiento",
    "ex": [
     {
      "es": "El pimiento rojo es dulce.",
      "sk": "Červená paprika je sladká."
     },
     {
      "es": "El pimiento relleno es un plato típico.",
      "sk": "Plnená paprika je typické jedlo."
     },
     {
      "es": "El pimiento es picante.",
      "sk": "Paprika je štipľavá."
     }
    ],
    "icon": "🫑"
   },
   {
    "sk": "šalát",
    "es": "la ensalada",
    "ex": [
     {
      "es": "Voy a pedir una ensalada de verduras.",
      "sk": "Dám si zeleninový šalát."
     },
     {
      "es": "La ensalada no tiene aderezo.",
      "sk": "Šalát je bez dresingu."
     },
     {
      "es": "En verano como muchas ensaladas.",
      "sk": "V lete jem veľa šalátov."
     }
    ],
    "icon": "🥗"
   }
  ]
 },
 {
  "id": "es-groceries",
  "level": "A1",
  "icon": "🧺",
  "title": {
   "sk": "Potraviny a jedlá",
   "es": "Alimentos y comidas"
  },
  "cards": [
   {
    "sk": "vajce",
    "es": "el huevo",
    "ex": [
     {
      "es": "En el desayuno como un huevo.",
      "sk": "Na raňajky jem vajce."
     },
     {
      "es": "¿Me cocinas un huevo?",
      "sk": "Uvaríš mi vajce?"
     },
     {
      "es": "Para el pastel hacen falta tres huevos.",
      "sk": "Do koláča treba tri vajcia."
     }
    ],
    "icon": "🥚"
   },
   {
    "sk": "maslo",
    "es": "la mantequilla",
    "ex": [
     {
      "es": "Pan con mantequilla.",
      "sk": "Chlieb s maslom."
     },
     {
      "es": "La mantequilla está blanda.",
      "sk": "Maslo je mäkké."
     },
     {
      "es": "Compraré mantequilla y leche.",
      "sk": "Kúpim maslo a mlieko."
     }
    ],
    "icon": "🧈"
   },
   {
    "sk": "cukor",
    "es": "el azúcar",
    "ex": [
     {
      "es": "Tomo el café sin azúcar.",
      "sk": "Pijem kávu bez cukru."
     },
     {
      "es": "¿Cuánta azúcar le pones al pastel?",
      "sk": "Koľko cukru dávaš do koláča?"
     },
     {
      "es": "Se nos acaba el azúcar.",
      "sk": "Dochádza nám cukor."
     }
    ],
    "icon": "🍬"
   },
   {
    "sk": "soľ",
    "es": "la sal",
    "ex": [
     {
      "es": "Pásame la sal, por favor.",
      "sk": "Podaj mi soľ, prosím."
     },
     {
      "es": "La sopa necesita más sal.",
      "sk": "Polievka potrebuje viac soli."
     },
     {
      "es": "La sal está en el armario de arriba.",
      "sk": "Soľ je v hornej skrinke."
     }
    ],
    "icon": "🧂"
   },
   {
    "sk": "ryža",
    "es": "el arroz",
    "ex": [
     {
      "es": "Carne con arroz.",
      "sk": "Mäso s ryžou."
     },
     {
      "es": "El arroz está listo en veinte minutos.",
      "sk": "Ryža je hotová za dvadsať minút."
     },
     {
      "es": "Compra un kilo de arroz, por favor.",
      "sk": "Kúp, prosím, kilo ryže."
     }
    ],
    "icon": "🍚"
   },
   {
    "sk": "cestoviny",
    "es": "la pasta",
    "ex": [
     {
      "es": "A los niños les gusta la pasta.",
      "sk": "Deti majú rady cestoviny."
     },
     {
      "es": "Cocino pasta con salsa de tomate.",
      "sk": "Varím cestoviny s paradajkovou omáčkou."
     },
     {
      "es": "La pasta ya está blanda.",
      "sk": "Cestoviny sú už mäkké."
     }
    ],
    "icon": "🍝"
   },
   {
    "sk": "kura",
    "es": "el pollo",
    "ex": [
     {
      "es": "En el almuerzo hay pollo.",
      "sk": "Na obed je kura."
     },
     {
      "es": "Asamos el pollo en el horno.",
      "sk": "Kura pečieme v rúre."
     },
     {
      "es": "La sopa de pollo ayuda con la gripe.",
      "sk": "Kuracia polievka pomáha pri chrípke."
     }
    ],
    "icon": "🍗"
   },
   {
    "sk": "ryba",
    "es": "el pescado; el pez",
    "ex": [
     {
      "es": "Los viernes como pescado.",
      "sk": "V piatok jem rybu."
     },
     {
      "es": "El pescado es fresco de esta mañana.",
      "sk": "Ryba je čerstvá z rána."
     },
     {
      "es": "En Navidad comemos pescado.",
      "sk": "Na Vianoce jeme rybu."
     }
    ],
    "icon": "🐟"
   },
   {
    "sk": "šunka",
    "es": "el jamón",
    "ex": [
     {
      "es": "Un sándwich de jamón.",
      "sk": "Sendvič so šunkou."
     },
     {
      "es": "Compraré cien gramos de jamón.",
      "sk": "Kúpim desať deka šunky."
     },
     {
      "es": "Pizza de jamón y queso.",
      "sk": "Pizza so šunkou a syrom."
     }
    ],
    "icon": "🍖"
   },
   {
    "sk": "klobása",
    "es": "la salchicha",
    "ex": [
     {
      "es": "En la parrilla hay salchichas.",
      "sk": "Na grile sú klobásy."
     },
     {
      "es": "La salchicha es picante.",
      "sk": "Klobása je pikantná."
     },
     {
      "es": "En el mercado venden salchicha casera.",
      "sk": "Na trhu predávajú domácu klobásu."
     }
    ],
    "icon": "🌭"
   },
   {
    "sk": "jogurt",
    "es": "el yogur",
    "ex": [
     {
      "es": "Como yogur con fruta.",
      "sk": "Jem jogurt s ovocím."
     },
     {
      "es": "El yogur está vencido.",
      "sk": "Jogurt je po dátume spotreby."
     },
     {
      "es": "Por la mañana como yogur natural.",
      "sk": "Ráno jem biely jogurt."
     }
    ],
    "icon": "🥛",
    "icon2": "🍓"
   },
   {
    "sk": "džús",
    "es": "el jugo (Šp. el zumo)",
    "ex": [
     {
      "es": "Jugo de naranja, por favor.",
      "sk": "Pomarančový džús, prosím."
     },
     {
      "es": "El jugo no tiene azúcar.",
      "sk": "Džús je bez cukru."
     },
     {
      "es": "A los niños les compro jugo de manzana.",
      "sk": "Deťom kúpim jablkový džús."
     }
    ],
    "icon": "🧃"
   },
   {
    "sk": "čokoláda",
    "es": "el chocolate",
    "ex": [
     {
      "es": "Me gusta el chocolate.",
      "sk": "Mám rád čokoládu."
     },
     {
      "es": "El chocolate caliente da calor.",
      "sk": "Horúca čokoláda zahreje."
     },
     {
      "es": "Este chocolate es amargo.",
      "sk": "Táto čokoláda je horká."
     }
    ],
    "icon": "🍫"
   },
   {
    "sk": "koláč",
    "es": "el pastel",
    "ex": [
     {
      "es": "La abuela hizo un pastel.",
      "sk": "Babka piekla koláč."
     },
     {
      "es": "El pastel todavía está en el horno.",
      "sk": "Koláč je ešte v rúre."
     },
     {
      "es": "¿Quieres un pedazo de pastel?",
      "sk": "Dáš si kúsok koláča?"
     }
    ],
    "icon": "🍰"
   },
   {
    "sk": "zmrzlina",
    "es": "el helado",
    "ex": [
     {
      "es": "En verano como helado.",
      "sk": "V lete jem zmrzlinu."
     },
     {
      "es": "Dos bolas de helado, por favor.",
      "sk": "Dva kopčeky zmrzliny, prosím."
     },
     {
      "es": "El helado se derrite.",
      "sk": "Zmrzlina sa topí."
     }
    ],
    "icon": "🍦"
   },
   {
    "sk": "rožok",
    "es": "el panecillo",
    "ex": [
     {
      "es": "Compro dos panecillos.",
      "sk": "Kúpim dva rožky."
     },
     {
      "es": "Los panecillos son frescos de la panadería.",
      "sk": "Rožky sú čerstvé z pekárne."
     },
     {
      "es": "De desayuno como un panecillo con queso.",
      "sk": "Na raňajky mám rožok so syrom."
     }
    ],
    "icon": "🥐"
   },
   {
    "sk": "obed",
    "es": "el almuerzo",
    "ex": [
     {
      "es": "El almuerzo es a las doce.",
      "sk": "Obed je o dvanástej."
     },
     {
      "es": "¿Qué hay de almuerzo?",
      "sk": "Čo bude na obed?"
     },
     {
      "es": "Me llevo el almuerzo de casa.",
      "sk": "Obed si nosím z domu."
     }
    ],
    "icon": "🍛"
   },
   {
    "sk": "večera",
    "es": "la cena",
    "ex": [
     {
      "es": "La cena está lista.",
      "sk": "Večera je hotová."
     },
     {
      "es": "Te invito a cenar.",
      "sk": "Pozývam ťa na večeru."
     },
     {
      "es": "Cenamos a las siete.",
      "sk": "Večeru jeme o siedmej."
     }
    ],
    "icon": "🍽️",
    "icon2": "🌙"
   }
  ]
 },
 {
  "id": "es-kitchen",
  "level": "A1",
  "icon": "🍳",
  "title": {
   "sk": "V kuchyni",
   "es": "En la cocina"
  },
  "cards": [
   {
    "sk": "tanier",
    "es": "el plato",
    "ex": [
     {
      "es": "Pon el plato en la mesa.",
      "sk": "Daj tanier na stôl."
     },
     {
      "es": "El plato está caliente, ¡cuidado!",
      "sk": "Tanier je horúci, pozor!"
     },
     {
      "es": "Se comió un plato entero de sopa.",
      "sk": "Zjedol celý tanier polievky."
     }
    ],
    "icon": "🍽️"
   },
   {
    "sk": "pohár",
    "es": "el vaso",
    "ex": [
     {
      "es": "Un vaso de agua, por favor.",
      "sk": "Pohár vody, prosím."
     },
     {
      "es": "Se me rompió un vaso.",
      "sk": "Rozbil sa mi pohár."
     },
     {
      "es": "Sírveme una copa de vino.",
      "sk": "Nalej mi pohár vína."
     }
    ],
    "icon": "🥃"
   },
   {
    "sk": "šálka",
    "es": "la taza",
    "ex": [
     {
      "es": "¿Quieres una taza de té?",
      "sk": "Dáš si šálku čaju?"
     },
     {
      "es": "La taza está en la mesa.",
      "sk": "Šálka je na stole."
     },
     {
      "es": "Le compré a mi mamá una taza con un gato.",
      "sk": "Kúpil som mame šálku s mačkou."
     }
    ],
    "icon": "☕"
   },
   {
    "sk": "lyžica",
    "es": "la cuchara",
    "ex": [
     {
      "es": "La sopa se come con cuchara.",
      "sk": "Polievka sa je lyžicou."
     },
     {
      "es": "Para el azúcar necesito una cucharita.",
      "sk": "Na cukor potrebujem lyžičku."
     },
     {
      "es": "Pon dos cucharadas de harina en la masa.",
      "sk": "Daj do cesta dve lyžice múky."
     }
    ],
    "icon": "🥄"
   },
   {
    "sk": "vidlička",
    "es": "el tenedor",
    "ex": [
     {
      "es": "Necesito un tenedor.",
      "sk": "Potrebujem vidličku."
     },
     {
      "es": "El tenedor va a la izquierda del plato.",
      "sk": "Vidlička je vľavo od taniera."
     },
     {
      "es": "Se me cayó el tenedor.",
      "sk": "Spadla mi vidlička."
     }
    ],
    "icon": "🍴"
   },
   {
    "sk": "nôž",
    "es": "el cuchillo",
    "ex": [
     {
      "es": "Este cuchillo está afilado.",
      "sk": "Tento nôž je ostrý."
     },
     {
      "es": "Hay que afilar el cuchillo.",
      "sk": "Nôž treba nabrúsiť."
     },
     {
      "es": "Corta el pan con este cuchillo.",
      "sk": "Krájaj chlieb týmto nožom."
     }
    ],
    "icon": "🔪"
   },
   {
    "sk": "hrniec",
    "es": "la olla",
    "ex": [
     {
      "es": "El agua hierve en la olla.",
      "sk": "Voda v hrnci vrie."
     },
     {
      "es": "La olla está en la estufa.",
      "sk": "Hrniec je na sporáku."
     },
     {
      "es": "Cociné una olla grande de gulash.",
      "sk": "Uvaril som veľký hrniec gulášu."
     }
    ],
    "icon": "🍲"
   },
   {
    "sk": "panvica",
    "es": "la sartén",
    "ex": [
     {
      "es": "Frío un huevo en la sartén.",
      "sk": "Smažím vajce na panvici."
     },
     {
      "es": "La sartén todavía está caliente.",
      "sk": "Panvica je ešte horúca."
     },
     {
      "es": "En esta sartén no se pega nada.",
      "sk": "Na tejto panvici sa nič neprilepí."
     }
    ],
    "icon": "🍳"
   },
   {
    "sk": "chladnička",
    "es": "el refrigerador (Šp. la nevera)",
    "ex": [
     {
      "es": "La leche está en el refrigerador.",
      "sk": "Mlieko je v chladničke."
     },
     {
      "es": "El refrigerador está vacío.",
      "sk": "Chladnička je prázdna."
     },
     {
      "es": "Pon la cerveza en el refrigerador.",
      "sk": "Daj pivo do chladničky."
     }
    ],
    "icon": "🧊",
    "icon2": "🥛"
   },
   {
    "sk": "sporák",
    "es": "la estufa (Šp. la cocina)",
    "ex": [
     {
      "es": "La estufa nueva es eléctrica.",
      "sk": "Nový sporák je elektrický."
     },
     {
      "es": "Apaga la estufa, la sopa está lista.",
      "sk": "Vypni sporák, polievka je hotová."
     },
     {
      "es": "En la estufa hierve agua.",
      "sk": "Na sporáku sa varí voda."
     }
    ],
    "icon": "🔥",
    "icon2": "🍳"
   },
   {
    "sk": "rúra",
    "es": "el horno",
    "ex": [
     {
      "es": "El pastel está en el horno.",
      "sk": "Koláč je v rúre."
     },
     {
      "es": "Hay que precalentar el horno.",
      "sk": "Rúru treba predhriať."
     },
     {
      "es": "El pollo lleva una hora en el horno.",
      "sk": "Kura je v rúre hodinu."
     }
    ],
    "icon": "🔥",
    "icon2": "🍰"
   },
   {
    "sk": "fľaša",
    "es": "la botella",
    "ex": [
     {
      "es": "Compré una botella de agua.",
      "sk": "Kúpil som fľašu vody."
     },
     {
      "es": "La botella está vacía.",
      "sk": "Fľaša je prázdna."
     },
     {
      "es": "Devuelvo las botellas vacías en la tienda.",
      "sk": "Prázdne fľaše vrátim do obchodu."
     }
    ],
    "icon": "🍾"
   },
   {
    "sk": "stôl",
    "es": "la mesa",
    "ex": [
     {
      "es": "Siéntense a la mesa.",
      "sk": "Sadnite si za stôl."
     },
     {
      "es": "La mesa es para cuatro.",
      "sk": "Stôl je pre štyroch."
     },
     {
      "es": "En la mesa hay un mantel.",
      "sk": "Na stole je obrus."
     }
    ],
    "icon": "🪑",
    "icon2": "🍽️"
   },
   {
    "sk": "umývadlo",
    "es": "el fregadero; el lavabo",
    "ex": [
     {
      "es": "Los platos están en el fregadero.",
      "sk": "Riad je v umývadle."
     },
     {
      "es": "El fregadero está tapado.",
      "sk": "Umývadlo je upchaté."
     },
     {
      "es": "Lávate las manos en el lavabo.",
      "sk": "Umy si ruky pri umývadle."
     }
    ],
    "icon": "🚰"
   },
   {
    "sk": "smetiak",
    "es": "el basurero",
    "ex": [
     {
      "es": "Tíralo al basurero.",
      "sk": "Hoď to do smetiaka."
     },
     {
      "es": "El basurero está lleno.",
      "sk": "Smetiak je plný."
     },
     {
      "es": "¿Sacas la basura?",
      "sk": "Vynesieš smetiak?"
     }
    ],
    "icon": "🗑️"
   },
   {
    "sk": "riad",
    "es": "los platos; la vajilla",
    "ex": [
     {
      "es": "¿Quién lava los platos?",
      "sk": "Kto umyje riad?"
     },
     {
      "es": "Lavo los platos en el lavavajillas.",
      "sk": "Riad umývam v umývačke."
     },
     {
      "es": "Hoy lavo los platos yo.",
      "sk": "Dnes umývam riad ja."
     }
    ],
    "icon": "🍽️",
    "icon2": "🧽"
   }
  ]
 },
 {
  "id": "es-flat",
  "level": "A1",
  "icon": "🛋️",
  "title": {
   "sk": "Byt a nábytok",
   "es": "La casa y los muebles"
  },
  "cards": [
   {
    "sk": "obývačka",
    "es": "la sala",
    "ex": [
     {
      "es": "Estamos sentados en la sala.",
      "sk": "Sedíme v obývačke."
     },
     {
      "es": "En la sala está el televisor.",
      "sk": "V obývačke je televízor."
     },
     {
      "es": "La sala es la habitación más grande.",
      "sk": "Obývačka je najväčšia izba."
     }
    ],
    "icon": "📺",
    "icon2": "🛋️"
   },
   {
    "sk": "spálňa",
    "es": "el dormitorio",
    "ex": [
     {
      "es": "El dormitorio es pequeño.",
      "sk": "Spálňa je malá."
     },
     {
      "es": "En el dormitorio hay silencio.",
      "sk": "V spálni je ticho."
     },
     {
      "es": "El dormitorio da al patio.",
      "sk": "Spálňa má okno do dvora."
     }
    ],
    "icon": "🛏️"
   },
   {
    "sk": "gauč",
    "es": "el sofá",
    "ex": [
     {
      "es": "Me dormí en el sofá.",
      "sk": "Zaspal som na gauči."
     },
     {
      "es": "Los invitados pueden dormir en el sofá.",
      "sk": "Hostia môžu spať na gauči."
     },
     {
      "es": "Compramos un sofá nuevo.",
      "sk": "Kúpili sme nový gauč."
     }
    ],
    "icon": "🛋️"
   },
   {
    "sk": "skriňa",
    "es": "el armario",
    "ex": [
     {
      "es": "La ropa está en el armario.",
      "sk": "Oblečenie je v skrini."
     },
     {
      "es": "El armario está lleno de ropa.",
      "sk": "Skriňa je plná oblečenia."
     },
     {
      "es": "Las toallas están en el armario del baño.",
      "sk": "Uteráky sú v skrini v kúpeľni."
     }
    ],
    "icon": "👚",
    "icon2": "🚪"
   },
   {
    "sk": "lampa",
    "es": "la lámpara",
    "ex": [
     {
      "es": "Enciende la lámpara.",
      "sk": "Zapni lampu."
     },
     {
      "es": "La lámpara no enciende.",
      "sk": "Lampa nesvieti."
     },
     {
      "es": "Junto a la cama tengo una lámpara pequeña.",
      "sk": "Pri posteli mám malú lampu."
     }
    ],
    "icon": "💡",
    "icon2": "🛋️"
   },
   {
    "sk": "stena",
    "es": "la pared",
    "ex": [
     {
      "es": "En la pared cuelga un cuadro.",
      "sk": "Na stene visí obraz."
     },
     {
      "es": "Las paredes son finas, oigo a los vecinos.",
      "sk": "Steny sú tenké, počujem susedov."
     },
     {
      "es": "Pintaremos la pared de blanco.",
      "sk": "Stenu natrieme nabielo."
     }
    ],
    "icon": "🧱"
   },
   {
    "sk": "podlaha",
    "es": "el piso (Šp. el suelo)",
    "ex": [
     {
      "es": "El piso está limpio.",
      "sk": "Podlaha je čistá."
     },
     {
      "es": "El piso es de madera.",
      "sk": "Podlaha je drevená."
     },
     {
      "es": "El gato duerme en el suelo.",
      "sk": "Mačka spí na podlahe."
     }
    ],
    "icon": "🧹"
   },
   {
    "sk": "strecha",
    "es": "el techo",
    "ex": [
     {
      "es": "El tejado es rojo.",
      "sk": "Strecha je červená."
     },
     {
      "es": "El techo tiene goteras.",
      "sk": "Strecha zateká."
     },
     {
      "es": "En el tejado hay una paloma.",
      "sk": "Na streche sedí holub."
     }
    ],
    "icon": "🏠",
    "icon2": "🔺"
   },
   {
    "sk": "schody",
    "es": "la escalera",
    "ex": [
     {
      "es": "El ascensor no funciona, vamos por la escalera.",
      "sk": "Výťah nejde, ideme po schodoch."
     },
     {
      "es": "La escalera es empinada.",
      "sk": "Schody sú strmé."
     },
     {
      "es": "Cuidado, la escalera está mojada.",
      "sk": "Pozor, schody sú mokré."
     }
    ],
    "icon": "🪜"
   },
   {
    "sk": "výťah",
    "es": "el ascensor",
    "ex": [
     {
      "es": "El ascensor va al quinto piso.",
      "sk": "Výťah ide na piate poschodie."
     },
     {
      "es": "El ascensor está averiado.",
      "sk": "Výťah je pokazený."
     },
     {
      "es": "En el edificio no hay ascensor.",
      "sk": "V dome nie je výťah."
     }
    ],
    "icon": "🛗"
   },
   {
    "sk": "poschodie",
    "es": "el piso; la planta",
    "ex": [
     {
      "es": "Vivo en el tercer piso.",
      "sk": "Bývam na treťom poschodí."
     },
     {
      "es": "El edificio tiene cinco pisos.",
      "sk": "Dom má päť poschodí."
     },
     {
      "es": "¿En qué piso vives?",
      "sk": "Na ktorom poschodí bývaš?"
     }
    ],
    "icon": "🏢",
    "icon2": "⬆️"
   },
   {
    "sk": "balkón",
    "es": "el balcón",
    "ex": [
     {
      "es": "Tenemos un balcón pequeño.",
      "sk": "Máme malý balkón."
     },
     {
      "es": "En el balcón cultivo tomates.",
      "sk": "Na balkóne pestujem paradajky."
     },
     {
      "es": "Por la mañana tomo café en el balcón.",
      "sk": "Ráno pijem kávu na balkóne."
     }
    ],
    "icon": "🪴"
   },
   {
    "sk": "záhrada",
    "es": "el jardín",
    "ex": [
     {
      "es": "El abuelo trabaja en el jardín.",
      "sk": "Dedko pracuje v záhrade."
     },
     {
      "es": "El jardín está detrás de la casa.",
      "sk": "Záhrada je za domom."
     },
     {
      "es": "En el jardín tenemos un manzano.",
      "sk": "V záhrade máme jabloň."
     }
    ],
    "icon": "🏡"
   },
   {
    "sk": "televízor",
    "es": "el televisor",
    "ex": [
     {
      "es": "El televisor es viejo.",
      "sk": "Televízor je starý."
     },
     {
      "es": "Apaga el televisor.",
      "sk": "Vypni televízor."
     },
     {
      "es": "Compramos un televisor grande.",
      "sk": "Kúpili sme veľký televízor."
     }
    ],
    "icon": "📺"
   },
   {
    "sk": "sprcha",
    "es": "la ducha",
    "ex": [
     {
      "es": "La ducha no funciona.",
      "sk": "Sprcha nefunguje."
     },
     {
      "es": "La ducha está en el baño a la derecha.",
      "sk": "Sprcha je v kúpeľni vpravo."
     },
     {
      "es": "Después de correr me doy una ducha.",
      "sk": "Po behu si dám sprchu."
     }
    ],
    "icon": "🚿"
   },
   {
    "sk": "záchod",
    "es": "el inodoro; el baño",
    "ex": [
     {
      "es": "El baño está en el pasillo.",
      "sk": "Záchod je na chodbe."
     },
     {
      "es": "¿Dónde está el baño aquí?",
      "sk": "Kde je tu záchod?"
     },
     {
      "es": "El baño está ocupado.",
      "sk": "Záchod je obsadený."
     }
    ],
    "icon": "🚽"
   },
   {
    "sk": "zrkadlo",
    "es": "el espejo",
    "ex": [
     {
      "es": "Me miro en el espejo.",
      "sk": "Pozerám sa do zrkadla."
     },
     {
      "es": "El espejo cuelga sobre el lavabo.",
      "sk": "Zrkadlo visí nad umývadlom."
     },
     {
      "es": "En el recibidor tenemos un espejo grande.",
      "sk": "V predsieni máme veľké zrkadlo."
     }
    ],
    "icon": "🪞"
   }
  ]
 },
 {
  "id": "es-people",
  "level": "A1",
  "icon": "👥",
  "title": {
   "sk": "Ľudia",
   "es": "Las personas"
  },
  "cards": [
   {
    "sk": "človek",
    "es": "la persona",
    "ex": [
     {
      "es": "Es una buena persona.",
      "sk": "Je to dobrý človek."
     },
     {
      "es": "Cada persona es distinta.",
      "sk": "Každý človek je iný."
     },
     {
      "es": "Es una persona muy inteligente.",
      "sk": "Je to veľmi múdry človek."
     }
    ],
    "icon": "🧑"
   },
   {
    "sk": "ľudia",
    "es": "la gente",
    "ex": [
     {
      "es": "En el parque hay mucha gente.",
      "sk": "V parku je veľa ľudí."
     },
     {
      "es": "La gente aquí es amable.",
      "sk": "Ľudia tu sú milí."
     },
     {
      "es": "Por la mañana hay mucha gente en el tranvía.",
      "sk": "Ráno je v električke veľa ľudí."
     }
    ],
    "icon": "👥"
   },
   {
    "sk": "muž",
    "es": "el hombre",
    "ex": [
     {
      "es": "Ese hombre es mi vecino.",
      "sk": "Ten muž je môj sused."
     },
     {
      "es": "El hombre del sombrero es mi padre.",
      "sk": "Muž v klobúku je môj otec."
     },
     {
      "es": "Un hombre preguntó por ti.",
      "sk": "Pýtal sa na teba nejaký muž."
     }
    ],
    "icon": "👨"
   },
   {
    "sk": "žena",
    "es": "la mujer",
    "ex": [
     {
      "es": "Esa mujer es médica.",
      "sk": "Tá žena je lekárka."
     },
     {
      "es": "La mujer junto a la ventana es mi jefa.",
      "sk": "Žena pri okne je moja šéfka."
     },
     {
      "es": "Esa mujer habla español.",
      "sk": "Tá žena hovorí po španielsky."
     }
    ],
    "icon": "👩"
   },
   {
    "sk": "chlapec",
    "es": "el chico; el niño",
    "ex": [
     {
      "es": "El niño juega afuera.",
      "sk": "Chlapec sa hrá vonku."
     },
     {
      "es": "El chico tiene una bicicleta nueva.",
      "sk": "Chlapec má nový bicykel."
     },
     {
      "es": "Ese chico es mi sobrino.",
      "sk": "Ten chlapec je môj synovec."
     }
    ],
    "icon": "👦"
   },
   {
    "sk": "dievča",
    "es": "la chica; la niña",
    "ex": [
     {
      "es": "La niña lee un libro.",
      "sk": "Dievča číta knihu."
     },
     {
      "es": "La chica se llama Zuzka.",
      "sk": "Dievča sa volá Zuzka."
     },
     {
      "es": "Esa chica canta en un coro.",
      "sk": "To dievča spieva v zbore."
     }
    ],
    "icon": "👧"
   },
   {
    "sk": "deti",
    "es": "los niños",
    "ex": [
     {
      "es": "Los niños están en la escuela.",
      "sk": "Deti sú v škole."
     },
     {
      "es": "Los niños juegan en el parque.",
      "sk": "Deti sa hrajú v parku."
     },
     {
      "es": "¿Tiene hijos?",
      "sk": "Máte deti?"
     }
    ],
    "icon": "🧒",
    "icon2": "👧"
   },
   {
    "sk": "syn",
    "es": "el hijo",
    "ex": [
     {
      "es": "Mi hijo tiene cinco años.",
      "sk": "Môj syn má päť rokov."
     },
     {
      "es": "Mi hijo me ayuda en el jardín.",
      "sk": "Syn mi pomáha v záhrade."
     },
     {
      "es": "Su hijo estudia en Praga.",
      "sk": "Ich syn študuje v Prahe."
     }
    ],
    "icon": "👦",
    "icon2": "❤️"
   },
   {
    "sk": "dcéra",
    "es": "la hija",
    "ex": [
     {
      "es": "Mi hija estudia.",
      "sk": "Moja dcéra študuje."
     },
     {
      "es": "Mi hija se casa en verano.",
      "sk": "Dcéra sa vydáva v lete."
     },
     {
      "es": "Su hija tiene dos años.",
      "sk": "Ich dcéra má dva roky."
     }
    ],
    "icon": "👧",
    "icon2": "❤️"
   },
   {
    "sk": "rodičia",
    "es": "los padres",
    "ex": [
     {
      "es": "Mis padres viven en Košice.",
      "sk": "Moji rodičia bývajú v Košiciach."
     },
     {
      "es": "Mis padres vienen en Navidad.",
      "sk": "Rodičia prídu na Vianoce."
     },
     {
      "es": "Todavía vivo con mis padres.",
      "sk": "Bývam ešte u rodičov."
     }
    ],
    "icon": "👫"
   },
   {
    "sk": "kamarát",
    "es": "el amigo",
    "ex": [
     {
      "es": "Salgo con un amigo.",
      "sk": "Idem von s kamarátom."
     },
     {
      "es": "Un amigo me prestó el auto.",
      "sk": "Kamarát mi požičal auto."
     },
     {
      "es": "Con mis amigos jugamos al fútbol.",
      "sk": "S kamarátmi hráme futbal."
     }
    ],
    "icon": "🧑‍🤝‍🧑"
   },
   {
    "sk": "kamarátka",
    "es": "la amiga",
    "ex": [
     {
      "es": "Mi amiga es de España.",
      "sk": "Moja kamarátka je zo Španielska."
     },
     {
      "es": "Mi amiga cumple años.",
      "sk": "Kamarátka má narodeniny."
     },
     {
      "es": "Voy a tomar un café con una amiga.",
      "sk": "Idem na kávu s kamarátkou."
     }
    ],
    "icon": "👭"
   },
   {
    "sk": "teta",
    "es": "la tía",
    "ex": [
     {
      "es": "La tía viene de visita.",
      "sk": "Teta príde na návštevu."
     },
     {
      "es": "Mi tía vive en Nitra.",
      "sk": "Teta býva v Nitre."
     },
     {
      "es": "Mi tía horneó un pastel.",
      "sk": "Teta upiekla tortu."
     }
    ],
    "icon": "👩",
    "icon2": "🎁"
   },
   {
    "sk": "strýko",
    "es": "el tío",
    "ex": [
     {
      "es": "El tío tiene un jardín grande.",
      "sk": "Strýko má veľkú záhradu."
     },
     {
      "es": "Mi tío es médico.",
      "sk": "Strýko je lekár."
     },
     {
      "es": "En Navidad estuvimos en casa de mi tío.",
      "sk": "U strýka sme boli na Vianoce."
     }
    ],
    "icon": "👨",
    "icon2": "🎁"
   },
   {
    "sk": "hosť",
    "es": "el invitado / la invitada",
    "ex": [
     {
      "es": "Tenemos un invitado.",
      "sk": "Máme hosťa."
     },
     {
      "es": "Los invitados llegan a las siete.",
      "sk": "Hostia prídu o siedmej."
     },
     {
      "es": "El hotel tiene hoy muchos huéspedes.",
      "sk": "Hotel má dnes veľa hostí."
     }
    ],
    "icon": "🛎️"
   },
   {
    "sk": "cudzinec",
    "es": "el extranjero / la extranjera",
    "ex": [
     {
      "es": "Soy extranjero, no soy de aquí.",
      "sk": "Som cudzinec, nie som odtiaľto."
     },
     {
      "es": "En la oficina de extranjería hay una fila larga.",
      "sk": "Na úrade pre cudzincov je dlhý rad."
     },
     {
      "es": "En Bratislava viven muchos extranjeros.",
      "sk": "V Bratislave žije veľa cudzincov."
     }
    ],
    "icon": "🌍"
   }
  ]
 },
 {
  "id": "es-city",
  "level": "A1",
  "icon": "🏙️",
  "title": {
   "sk": "Mesto",
   "es": "La ciudad"
  },
  "cards": [
   {
    "sk": "mesto",
    "es": "la ciudad",
    "ex": [
     {
      "es": "Bratislava es una ciudad bonita.",
      "sk": "Bratislava je pekné mesto."
     },
     {
      "es": "El casco antiguo está lleno de turistas.",
      "sk": "Staré mesto je plné turistov."
     },
     {
      "es": "La ciudad tiene un parque nuevo.",
      "sk": "Mesto má nový park."
     }
    ],
    "icon": "🏙️"
   },
   {
    "sk": "dedina",
    "es": "el pueblo",
    "ex": [
     {
      "es": "Los abuelos viven en un pueblo.",
      "sk": "Starí rodičia bývajú na dedine."
     },
     {
      "es": "El pueblo es pequeño y tranquilo.",
      "sk": "Dedina je malá a tichá."
     },
     {
      "es": "En el pueblo hay una sola tienda.",
      "sk": "V dedine je len jeden obchod."
     }
    ],
    "icon": "🏘️"
   },
   {
    "sk": "ulica",
    "es": "la calle",
    "ex": [
     {
      "es": "¿En qué calle vives?",
      "sk": "Na ktorej ulici bývaš?"
     },
     {
      "es": "La calle está cerrada.",
      "sk": "Ulica je zatvorená."
     },
     {
      "es": "Vivo en una calle tranquila.",
      "sk": "Bývam na tichej ulici."
     }
    ],
    "icon": "🛣️"
   },
   {
    "sk": "námestie",
    "es": "la plaza",
    "ex": [
     {
      "es": "Nos encontramos en la plaza.",
      "sk": "Stretneme sa na námestí."
     },
     {
      "es": "En la plaza hay un mercado navideño.",
      "sk": "Na námestí je vianočný trh."
     },
     {
      "es": "La plaza principal está en el casco antiguo.",
      "sk": "Hlavné námestie je v starom meste."
     }
    ],
    "icon": "⛲"
   },
   {
    "sk": "most",
    "es": "el puente",
    "ex": [
     {
      "es": "El puente sobre el Danubio.",
      "sk": "Most cez Dunaj."
     },
     {
      "es": "El puente SNP tiene un restaurante arriba.",
      "sk": "Most SNP má reštauráciu na vrchu."
     },
     {
      "es": "A pie por el puente son diez minutos.",
      "sk": "Pešo cez most je to desať minút."
     }
    ],
    "icon": "🌉"
   },
   {
    "sk": "rieka",
    "es": "el río",
    "ex": [
     {
      "es": "El Danubio es un río grande.",
      "sk": "Dunaj je veľká rieka."
     },
     {
      "es": "El río atraviesa la ciudad.",
      "sk": "Rieka tečie cez mesto."
     },
     {
      "es": "Junto al río hay un paseo bonito.",
      "sk": "Pri rieke je pekná promenáda."
     }
    ],
    "icon": "🛶"
   },
   {
    "sk": "hrad",
    "es": "el castillo",
    "ex": [
     {
      "es": "El castillo de Bratislava es blanco.",
      "sk": "Bratislavský hrad je biely."
     },
     {
      "es": "Desde el castillo hay una vista hermosa.",
      "sk": "Z hradu je krásny výhľad."
     },
     {
      "es": "¿Subimos a pie al castillo?",
      "sk": "Pôjdeme pešo na hrad?"
     }
    ],
    "icon": "🏰"
   },
   {
    "sk": "kostol",
    "es": "la iglesia",
    "ex": [
     {
      "es": "La iglesia está en la plaza.",
      "sk": "Kostol je na námestí."
     },
     {
      "es": "El domingo por la mañana voy a la iglesia.",
      "sk": "V nedeľu ráno idem do kostola."
     },
     {
      "es": "La iglesia está abierta para los turistas.",
      "sk": "Kostol je otvorený pre turistov."
     }
    ],
    "icon": "⛪"
   },
   {
    "sk": "múzeum",
    "es": "el museo",
    "ex": [
     {
      "es": "El domingo voy al museo.",
      "sk": "V nedeľu idem do múzea."
     },
     {
      "es": "El museo cierra los lunes.",
      "sk": "Múzeum je v pondelok zatvorené."
     },
     {
      "es": "La entrada al museo es gratis.",
      "sk": "Vstup do múzea je zadarmo."
     }
    ],
    "icon": "🏛️"
   },
   {
    "sk": "škola",
    "es": "la escuela",
    "ex": [
     {
      "es": "La escuela está cerca.",
      "sk": "Škola je blízko."
     },
     {
      "es": "La escuela empieza a las ocho.",
      "sk": "Škola začína o ôsmej."
     },
     {
      "es": "Los niños ya están en la escuela.",
      "sk": "Deti už sú v škole."
     }
    ],
    "icon": "🎒"
   },
   {
    "sk": "hotel",
    "es": "el hotel",
    "ex": [
     {
      "es": "El hotel está en el centro.",
      "sk": "Hotel je v centre."
     },
     {
      "es": "El hotel tiene piscina.",
      "sk": "Hotel má bazén."
     },
     {
      "es": "Nos alojamos en un hotel junto a la estación.",
      "sk": "Bývame v hoteli pri stanici."
     }
    ],
    "icon": "🏨"
   },
   {
    "sk": "centrum",
    "es": "el centro",
    "ex": [
     {
      "es": "Voy al centro.",
      "sk": "Idem do centra."
     },
     {
      "es": "El centro está cerrado al tráfico.",
      "sk": "Centrum je zatvorené pre autá."
     },
     {
      "es": "Vivo cerca del centro.",
      "sk": "Bývam blízko centra."
     }
    ],
    "icon": "🏙️",
    "icon2": "📍"
   },
   {
    "sk": "semafor",
    "es": "el semáforo",
    "ex": [
     {
      "es": "Espera a que el semáforo esté en verde.",
      "sk": "Počkaj na zelenú na semafore."
     },
     {
      "es": "El semáforo no funciona.",
      "sk": "Semafor nefunguje."
     },
     {
      "es": "En el semáforo doble a la derecha.",
      "sk": "Pri semafore odbočte doprava."
     }
    ],
    "icon": "🚦"
   },
   {
    "sk": "križovatka",
    "es": "el cruce",
    "ex": [
     {
      "es": "En el cruce gire a la izquierda.",
      "sk": "Na križovatke odbočte doľava."
     },
     {
      "es": "En el cruce hubo un accidente.",
      "sk": "Na križovatke sa stala nehoda."
     },
     {
      "es": "La parada está justo después del cruce.",
      "sk": "Zastávka je hneď za križovatkou."
     }
    ],
    "icon": "🔀"
   },
   {
    "sk": "chodník",
    "es": "la acera",
    "ex": [
     {
      "es": "Camina por la acera.",
      "sk": "Choď po chodníku."
     },
     {
      "es": "La acera está congelada.",
      "sk": "Chodník je zamrznutý."
     },
     {
      "es": "En la acera estacionan autos.",
      "sk": "Na chodníku parkujú autá."
     }
    ],
    "icon": "🚶"
   },
   {
    "sk": "trh",
    "es": "el mercado",
    "ex": [
     {
      "es": "El sábado hay mercado.",
      "sk": "V sobotu je trh."
     },
     {
      "es": "En el mercado compro verdura.",
      "sk": "Na trhu kupujem zeleninu."
     },
     {
      "es": "El mercado de Miletičova es grande.",
      "sk": "Trh na Miletičovej je veľký."
     }
    ],
    "icon": "🧺"
   },
   {
    "sk": "supermarket",
    "es": "el supermercado",
    "ex": [
     {
      "es": "El supermercado abre hasta las diez.",
      "sk": "Supermarket je otvorený do desiatej."
     },
     {
      "es": "En el supermercado hay una fila larga.",
      "sk": "V supermarkete je dlhý rad."
     },
     {
      "es": "El supermercado también tiene farmacia.",
      "sk": "Supermarket má aj lekáreň."
     }
    ],
    "icon": "🛒"
   },
   {
    "sk": "parkovisko",
    "es": "el estacionamiento (Šp. el aparcamiento)",
    "ex": [
     {
      "es": "El estacionamiento está lleno.",
      "sk": "Parkovisko je plné."
     },
     {
      "es": "El estacionamiento está detrás de la tienda.",
      "sk": "Parkovisko je za obchodom."
     },
     {
      "es": "El estacionamiento es de pago.",
      "sk": "Parkovisko je platené."
     }
    ],
    "icon": "🅿️"
   }
  ]
 },
 {
  "id": "es-nature-weather",
  "level": "A1",
  "icon": "🌤️",
  "title": {
   "sk": "Príroda a počasie",
   "es": "Naturaleza y clima"
  },
  "cards": [
   {
    "sk": "počasie",
    "es": "el tiempo; el clima",
    "ex": [
     {
      "es": "¿Qué tiempo hace hoy?",
      "sk": "Aké je dnes počasie?"
     },
     {
      "es": "Hoy hace un tiempo hermoso.",
      "sk": "Počasie je dnes krásne."
     },
     {
      "es": "Decidiremos según el tiempo.",
      "sk": "Podľa počasia sa rozhodneme."
     }
    ],
    "icon": "🌤️"
   },
   {
    "sk": "slnko",
    "es": "el sol",
    "ex": [
     {
      "es": "Brilla el sol.",
      "sk": "Svieti slnko."
     },
     {
      "es": "El sol se pone a las cinco.",
      "sk": "Slnko zapadá o piatej."
     },
     {
      "es": "Estamos sentados al sol.",
      "sk": "Sedíme na slnku."
     }
    ],
    "icon": "☀️"
   },
   {
    "sk": "dážď",
    "es": "la lluvia",
    "ex": [
     {
      "es": "Va a llover.",
      "sk": "Bude dážď."
     },
     {
      "es": "Después de la lluvia el aire está limpio.",
      "sk": "Po daždi je vzduch čistý."
     },
     {
      "es": "Con lluvia se maneja mal.",
      "sk": "V daždi sa zle jazdí."
     }
    ],
    "icon": "🌧️"
   },
   {
    "sk": "sneh",
    "es": "la nieve",
    "ex": [
     {
      "es": "En las montañas hay nieve.",
      "sk": "Na horách je sneh."
     },
     {
      "es": "Los niños hacen un muñeco con la nieve.",
      "sk": "Deti robia snehuliaka zo snehu."
     },
     {
      "es": "La nieve ya se está derritiendo.",
      "sk": "Sneh sa už topí."
     }
    ],
    "icon": "❄️"
   },
   {
    "sk": "vietor",
    "es": "el viento",
    "ex": [
     {
      "es": "Sopla un viento fuerte.",
      "sk": "Fúka silný vietor."
     },
     {
      "es": "El viento me voló el gorro.",
      "sk": "Vietor mi zobral čiapku."
     },
     {
      "es": "Junto al Danubio siempre hay viento.",
      "sk": "Pri Dunaji je vždy vietor."
     }
    ],
    "icon": "🌬️"
   },
   {
    "sk": "oblak",
    "es": "la nube",
    "ex": [
     {
      "es": "En el cielo hay nubes.",
      "sk": "Na oblohe sú oblaky."
     },
     {
      "es": "Esa nube parece un perro.",
      "sk": "Ten oblak vyzerá ako pes."
     },
     {
      "es": "El sol está detrás de las nubes.",
      "sk": "Slnko je za oblakmi."
     }
    ],
    "icon": "☁️"
   },
   {
    "sk": "búrka",
    "es": "la tormenta",
    "ex": [
     {
      "es": "Anoche hubo tormenta.",
      "sk": "V noci bola búrka."
     },
     {
      "es": "Se acerca una tormenta.",
      "sk": "Blíži sa búrka."
     },
     {
      "es": "Durante la tormenta no vayas al bosque.",
      "sk": "Počas búrky nechoď do lesa."
     }
    ],
    "icon": "⛈️"
   },
   {
    "sk": "teplota",
    "es": "la temperatura",
    "ex": [
     {
      "es": "La temperatura es de veinte grados.",
      "sk": "Teplota je dvadsať stupňov."
     },
     {
      "es": "Por la noche la temperatura bajará de cero.",
      "sk": "V noci teplota klesne pod nulu."
     },
     {
      "es": "Tengo un poco de fiebre.",
      "sk": "Mám zvýšenú teplotu."
     }
    ],
    "icon": "🌡️"
   },
   {
    "sk": "jar",
    "es": "la primavera",
    "ex": [
     {
      "es": "En primavera florecen los árboles.",
      "sk": "Na jar kvitnú stromy."
     },
     {
      "es": "La primavera llega temprano este año.",
      "sk": "Jar je tento rok skorá."
     },
     {
      "es": "En primavera empezamos en el jardín.",
      "sk": "Na jar začneme v záhrade."
     }
    ],
    "icon": "🌷"
   },
   {
    "sk": "leto",
    "es": "el verano",
    "ex": [
     {
      "es": "En verano hace calor.",
      "sk": "V lete je horúco."
     },
     {
      "es": "En verano trabajo menos.",
      "sk": "Cez leto pracujem menej."
     },
     {
      "es": "Este verano fue muy seco.",
      "sk": "Toto leto bolo veľmi suché."
     }
    ],
    "icon": "⛱️"
   },
   {
    "sk": "jeseň",
    "es": "el otoño",
    "ex": [
     {
      "es": "En otoño caen las hojas.",
      "sk": "Na jeseň padá lístie."
     },
     {
      "es": "El otoño es hermoso en el bosque.",
      "sk": "Jeseň je v lese krásna."
     },
     {
      "es": "En otoño recogemos hongos.",
      "sk": "Na jeseň zbierame huby."
     }
    ],
    "icon": "🍂"
   },
   {
    "sk": "zima",
    "es": "el invierno; el frío",
    "ex": [
     {
      "es": "En invierno esquiamos.",
      "sk": "V zime lyžujeme."
     },
     {
      "es": "Tengo frío.",
      "sk": "Je mi zima."
     },
     {
      "es": "El invierno fue suave este año.",
      "sk": "Zima bola tento rok mierna."
     }
    ],
    "icon": "☃️"
   },
   {
    "sk": "strom",
    "es": "el árbol",
    "ex": [
     {
      "es": "Delante de la casa crece un árbol.",
      "sk": "Pred domom rastie strom."
     },
     {
      "es": "Debajo del árbol hay sombra.",
      "sk": "Pod stromom je tieň."
     },
     {
      "es": "En Navidad compramos un arbolito.",
      "sk": "Na Vianoce si kúpime stromček."
     }
    ],
    "icon": "🌳"
   },
   {
    "sk": "kvet",
    "es": "la flor",
    "ex": [
     {
      "es": "Le compré flores.",
      "sk": "Kúpil som jej kvety."
     },
     {
      "es": "Riego las flores todos los días.",
      "sk": "Polievam kvety každý deň."
     },
     {
      "es": "En el balcón tengo flores.",
      "sk": "Na balkóne mám kvety."
     }
    ],
    "icon": "🌼"
   },
   {
    "sk": "tráva",
    "es": "el pasto (Šp. el césped)",
    "ex": [
     {
      "es": "Los niños juegan en el césped.",
      "sk": "Deti sa hrajú na tráve."
     },
     {
      "es": "El césped está mojado de rocío.",
      "sk": "Tráva je mokrá od rosy."
     },
     {
      "es": "El sábado corto el césped.",
      "sk": "V sobotu kosím trávu."
     }
    ],
    "icon": "🌿"
   },
   {
    "sk": "les",
    "es": "el bosque",
    "ex": [
     {
      "es": "Vamos a pasear al bosque.",
      "sk": "Ideme na prechádzku do lesa."
     },
     {
      "es": "En el bosque hay silencio.",
      "sk": "V lese je ticho."
     },
     {
      "es": "El bosque detrás de la ciudad es grande.",
      "sk": "Les za mestom je veľký."
     }
    ],
    "icon": "🌲"
   },
   {
    "sk": "hora",
    "es": "la montaña",
    "ex": [
     {
      "es": "Los Tatras son montañas altas.",
      "sk": "Tatry sú vysoké hory."
     },
     {
      "es": "En la montaña todavía hay nieve.",
      "sk": "Na hore je ešte sneh."
     },
     {
      "es": "En verano vamos a la montaña.",
      "sk": "V lete chodíme do hôr."
     }
    ],
    "icon": "⛰️"
   },
   {
    "sk": "jazero",
    "es": "el lago",
    "ex": [
     {
      "es": "En verano nado en el lago.",
      "sk": "V lete plávam v jazere."
     },
     {
      "es": "El lago es profundo.",
      "sk": "Jazero je hlboké."
     },
     {
      "es": "Acampamos junto al lago.",
      "sk": "Pri jazere stanujeme."
     }
    ],
    "icon": "🏞️"
   },
   {
    "sk": "more",
    "es": "el mar",
    "ex": [
     {
      "es": "Eslovaquia no tiene mar.",
      "sk": "Slovensko nemá more."
     },
     {
      "es": "De vacaciones vamos al mar.",
      "sk": "Na dovolenku ideme k moru."
     },
     {
      "es": "El mar está tranquilo hoy.",
      "sk": "More je dnes pokojné."
     }
    ],
    "icon": "🌊"
   },
   {
    "sk": "obloha",
    "es": "el cielo",
    "ex": [
     {
      "es": "En el cielo vuela una cometa.",
      "sk": "Na oblohe letí šarkan."
     },
     {
      "es": "El cielo está despejado.",
      "sk": "Obloha je bez mráčika."
     },
     {
      "es": "De noche hay muchas estrellas en el cielo.",
      "sk": "V noci je na oblohe veľa hviezd."
     }
    ],
    "icon": "🪁"
   }
  ]
 },
 {
  "id": "es-animals",
  "level": "A1",
  "icon": "🐾",
  "title": {
   "sk": "Zvieratá",
   "es": "Animales"
  },
  "cards": [
   {
    "sk": "zviera",
    "es": "el animal",
    "ex": [
     {
      "es": "¿Tienes algún animal en casa?",
      "sk": "Máš doma nejaké zviera?"
     },
     {
      "es": "En la granja tienen muchos animales.",
      "sk": "Na farme majú veľa zvierat."
     },
     {
      "es": "¿Cuál es tu animal favorito?",
      "sk": "Aké je tvoje obľúbené zviera?"
     }
    ],
    "icon": "🐾"
   },
   {
    "sk": "pes",
    "es": "el perro",
    "ex": [
     {
      "es": "El perro ladra.",
      "sk": "Pes šteká."
     },
     {
      "es": "Saco a pasear al perro por la mañana y por la noche.",
      "sk": "Venčím psa ráno a večer."
     },
     {
      "es": "¡Cuidado con el perro!",
      "sk": "Pozor, zlý pes!"
     }
    ],
    "icon": "🐕"
   },
   {
    "sk": "mačka",
    "es": "el gato / la gata",
    "ex": [
     {
      "es": "La gata duerme en el sofá.",
      "sk": "Mačka spí na gauči."
     },
     {
      "es": "El gato quiere comer.",
      "sk": "Mačka chce jesť."
     },
     {
      "es": "Nuestra gata se llama Micka.",
      "sk": "Naša mačka sa volá Micka."
     }
    ],
    "icon": "🐈"
   },
   {
    "sk": "kôň",
    "es": "el caballo",
    "ex": [
     {
      "es": "El caballo es rápido.",
      "sk": "Kôň je rýchly."
     },
     {
      "es": "En la granja tienen tres caballos.",
      "sk": "Na farme majú tri kone."
     },
     {
      "es": "Sé montar a caballo.",
      "sk": "Viem jazdiť na koni."
     }
    ],
    "icon": "🐎"
   },
   {
    "sk": "krava",
    "es": "la vaca",
    "ex": [
     {
      "es": "La vaca da leche.",
      "sk": "Krava dáva mlieko."
     },
     {
      "es": "La vaca pasta en el prado.",
      "sk": "Krava sa pasie na lúke."
     },
     {
      "es": "En el pueblo tienen dos vacas.",
      "sk": "Na dedine majú dve kravy."
     }
    ],
    "icon": "🐄"
   },
   {
    "sk": "prasa",
    "es": "el cerdo",
    "ex": [
     {
      "es": "El cerdo es rosado.",
      "sk": "Prasa je ružové."
     },
     {
      "es": "El cerdo está echado en el barro.",
      "sk": "Prasa leží v blate."
     },
     {
      "es": "En la granja hay un cerdo y cabras.",
      "sk": "Na farme je prasa a kozy."
     }
    ],
    "icon": "🐖"
   },
   {
    "sk": "ovca",
    "es": "la oveja",
    "ex": [
     {
      "es": "Las ovejas están en el prado.",
      "sk": "Ovce sú na lúke."
     },
     {
      "es": "La oveja tiene lana gruesa.",
      "sk": "Ovca má hrubú vlnu."
     },
     {
      "es": "En la majada el pastor cuida las ovejas.",
      "sk": "Na salaši pasie bača ovce."
     }
    ],
    "icon": "🐑"
   },
   {
    "sk": "sliepka",
    "es": "la gallina",
    "ex": [
     {
      "es": "La gallina pone huevos.",
      "sk": "Sliepka znáša vajcia."
     },
     {
      "es": "Las gallinas están en el patio.",
      "sk": "Sliepky sú na dvore."
     },
     {
      "es": "La abuela cría gallinas.",
      "sk": "Babka chová sliepky."
     }
    ],
    "icon": "🐔"
   },
   {
    "sk": "vták",
    "es": "el pájaro",
    "ex": [
     {
      "es": "El pájaro canta.",
      "sk": "Vták spieva."
     },
     {
      "es": "En el balcón anida un pájaro.",
      "sk": "Na balkóne hniezdi vták."
     },
     {
      "es": "Por la mañana oigo los pájaros.",
      "sk": "Ráno počujem vtáky."
     }
    ],
    "icon": "🐦"
   },
   {
    "sk": "myš",
    "es": "el ratón",
    "ex": [
     {
      "es": "En el sótano hay un ratón.",
      "sk": "V pivnici je myš."
     },
     {
      "es": "El gato atrapó un ratón.",
      "sk": "Mačka chytila myš."
     },
     {
      "es": "El ratón es pequeño y gris.",
      "sk": "Myš je malá a sivá."
     }
    ],
    "icon": "🐁"
   },
   {
    "sk": "zajac",
    "es": "la liebre",
    "ex": [
     {
      "es": "La liebre corre rápido.",
      "sk": "Zajac rýchlo beží."
     },
     {
      "es": "En el campo vimos una liebre.",
      "sk": "Na poli sme videli zajaca."
     },
     {
      "es": "La liebre tiene orejas largas.",
      "sk": "Zajac má dlhé uši."
     }
    ],
    "icon": "🐇"
   },
   {
    "sk": "medveď",
    "es": "el oso",
    "ex": [
     {
      "es": "En los Tatras viven osos.",
      "sk": "V Tatrách žijú medvede."
     },
     {
      "es": "En el bosque nos encontramos un oso.",
      "sk": "V lese sme stretli medveďa."
     },
     {
      "es": "El oso duerme en invierno.",
      "sk": "Medveď v zime spí."
     }
    ],
    "icon": "🐻"
   },
   {
    "sk": "vlk",
    "es": "el lobo",
    "ex": [
     {
      "es": "El lobo vive en el bosque.",
      "sk": "Vlk žije v lese."
     },
     {
      "es": "Por la noche aulló un lobo.",
      "sk": "V noci zavýjal vlk."
     },
     {
      "es": "Los lobos viven en manada.",
      "sk": "Vlky žijú vo svorke."
     }
    ],
    "icon": "🐺"
   },
   {
    "sk": "líška",
    "es": "el zorro",
    "ex": [
     {
      "es": "El zorro es rojizo.",
      "sk": "Líška je ryšavá."
     },
     {
      "es": "El zorro tiene una cola larga.",
      "sk": "Líška má dlhý chvost."
     },
     {
      "es": "Al borde del bosque vimos un zorro.",
      "sk": "Na okraji lesa sme videli líšku."
     }
    ],
    "icon": "🦊"
   },
   {
    "sk": "had",
    "es": "la serpiente",
    "ex": [
     {
      "es": "Les tengo miedo a las serpientes.",
      "sk": "Mám strach z hadov."
     },
     {
      "es": "La serpiente está sobre una piedra.",
      "sk": "Had leží na kameni."
     },
     {
      "es": "Esta serpiente no es venenosa.",
      "sk": "Tento had nie je jedovatý."
     }
    ],
    "icon": "🐍"
   },
   {
    "sk": "motýľ",
    "es": "la mariposa",
    "ex": [
     {
      "es": "Sobre la flor hay una mariposa.",
      "sk": "Na kvete sedí motýľ."
     },
     {
      "es": "La mariposa tiene alas de colores.",
      "sk": "Motýľ má farebné krídla."
     },
     {
      "es": "El niño persigue una mariposa.",
      "sk": "Dieťa naháňa motýľa."
     }
    ],
    "icon": "🦋"
   },
   {
    "sk": "včela",
    "es": "la abeja",
    "ex": [
     {
      "es": "La abeja hace miel.",
      "sk": "Včela robí med."
     },
     {
      "es": "Me picó una abeja.",
      "sk": "Uštipla ma včela."
     },
     {
      "es": "Las abejas vuelan alrededor de las flores.",
      "sk": "Včely lietajú okolo kvetov."
     }
    ],
    "icon": "🐝"
   },
   {
    "sk": "kačica",
    "es": "el pato",
    "ex": [
     {
      "es": "En el lago nadan patos.",
      "sk": "Na jazere plávajú kačice."
     },
     {
      "es": "Los niños dan de comer a los patos.",
      "sk": "Deti kŕmia kačice."
     },
     {
      "es": "De almuerzo hay pato asado.",
      "sk": "Na obed je pečená kačica."
     }
    ],
    "icon": "🦆"
   }
  ]
 },
 {
  "id": "es-verbs-basic-1",
  "level": "A1",
  "icon": "🏃",
  "title": {
   "sk": "Základné slovesá 1",
   "es": "Verbos básicos 1"
  },
  "cards": [
   {
    "sk": "byť",
    "es": "ser; estar",
    "ex": [
     {
      "es": "Estoy en casa.",
      "sk": "Som doma."
     },
     {
      "es": "¿Dónde estás? Estoy en el trabajo.",
      "sk": "Kde si? Som v práci."
     },
     {
      "es": "Mi hermana es maestra.",
      "sk": "Moja sestra je učiteľka."
     }
    ],
    "icon": "🧘"
   },
   {
    "sk": "mať",
    "es": "tener",
    "ex": [
     {
      "es": "Tengo dos boletos.",
      "sk": "Mám dva lístky."
     },
     {
      "es": "Tengo hambre.",
      "sk": "Mám hlad."
     },
     {
      "es": "¿Tienen una mesa libre?",
      "sk": "Máte voľný stôl?"
     }
    ],
    "icon": "🎁"
   },
   {
    "sk": "ísť",
    "es": "ir",
    "ex": [
     {
      "es": "Voy a casa.",
      "sk": "Idem domov."
     },
     {
      "es": "¿Vamos juntos al cine?",
      "sk": "Ideme spolu do kina?"
     },
     {
      "es": "¿Adónde vas?",
      "sk": "Kam ideš?"
     }
    ],
    "icon": "🚶"
   },
   {
    "sk": "robiť",
    "es": "hacer",
    "ex": [
     {
      "es": "¿Qué haces?",
      "sk": "Čo robíš?"
     },
     {
      "es": "¿Qué haces el domingo?",
      "sk": "Čo robíš v nedeľu?"
     },
     {
      "es": "Cometo errores, pero aprendo.",
      "sk": "Robím chyby, ale učím sa."
     }
    ],
    "icon": "🛠️"
   },
   {
    "sk": "chcieť",
    "es": "querer",
    "ex": [
     {
      "es": "Quiero un café.",
      "sk": "Chcem kávu."
     },
     {
      "es": "¿Quieres salir?",
      "sk": "Chceš ísť von?"
     },
     {
      "es": "Quiero aprender eslovaco.",
      "sk": "Chcem sa naučiť po slovensky."
     }
    ],
    "icon": "😍"
   },
   {
    "sk": "môcť",
    "es": "poder",
    "ex": [
     {
      "es": "¿Puedo ayudarle?",
      "sk": "Môžem vám pomôcť?"
     },
     {
      "es": "¿Puedo pagar con tarjeta?",
      "sk": "Môžem platiť kartou?"
     },
     {
      "es": "Hoy no puedo venir.",
      "sk": "Dnes nemôžem prísť."
     }
    ],
    "icon": "💪"
   },
   {
    "sk": "musieť",
    "es": "tener que",
    "ex": [
     {
      "es": "Me tengo que ir.",
      "sk": "Musím ísť."
     },
     {
      "es": "Tengo que levantarme temprano.",
      "sk": "Musím vstať skoro."
     },
     {
      "es": "No tienes que apurarte.",
      "sk": "Nemusíš sa ponáhľať."
     }
    ],
    "icon": "❗"
   },
   {
    "sk": "vedieť",
    "es": "saber",
    "ex": [
     {
      "es": "No sé dónde está.",
      "sk": "Neviem, kde to je."
     },
     {
      "es": "¿Sabes qué hora es?",
      "sk": "Vieš, koľko je hodín?"
     },
     {
      "es": "Sé nadar.",
      "sk": "Viem plávať."
     }
    ],
    "icon": "🧠"
   },
   {
    "sk": "hovoriť",
    "es": "hablar",
    "ex": [
     {
      "es": "¿Habla inglés?",
      "sk": "Hovoríte po anglicky?"
     },
     {
      "es": "Hable más despacio, por favor.",
      "sk": "Hovorte pomalšie, prosím."
     },
     {
      "es": "Hablo un poco de eslovaco.",
      "sk": "Hovorím trochu po slovensky."
     }
    ],
    "icon": "🗣️"
   },
   {
    "sk": "rozumieť",
    "es": "entender",
    "ex": [
     {
      "es": "No entiendo.",
      "sk": "Nerozumiem."
     },
     {
      "es": "¿Me entiende?",
      "sk": "Rozumiete mi?"
     },
     {
      "es": "Entiendo, pero no hablo.",
      "sk": "Rozumiem, ale nehovorím."
     }
    ],
    "icon": "💡",
    "icon2": "👂"
   },
   {
    "sk": "jesť",
    "es": "comer",
    "ex": [
     {
      "es": "¿Qué comes en el almuerzo?",
      "sk": "Čo ješ na obed?"
     },
     {
      "es": "Como poca carne.",
      "sk": "Jem málo mäsa."
     },
     {
      "es": "Los niños comen en la escuela.",
      "sk": "Deti jedia v škole."
     }
    ],
    "icon": "🍝"
   },
   {
    "sk": "piť",
    "es": "beber; tomar",
    "ex": [
     {
      "es": "Tomo mucha agua.",
      "sk": "Pijem veľa vody."
     },
     {
      "es": "¿Qué vas a tomar?",
      "sk": "Čo budeš piť?"
     },
     {
      "es": "No tomo alcohol.",
      "sk": "Nepijem alkohol."
     }
    ],
    "icon": "🥤"
   },
   {
    "sk": "spať",
    "es": "dormir",
    "ex": [
     {
      "es": "El bebé duerme.",
      "sk": "Dieťa spí."
     },
     {
      "es": "Hoy dormí mal.",
      "sk": "Dnes som zle spal."
     },
     {
      "es": "Duermo con la ventana abierta.",
      "sk": "Spím s otvoreným oknom."
     }
    ],
    "icon": "😴"
   },
   {
    "sk": "bývať",
    "es": "vivir",
    "ex": [
     {
      "es": "¿Dónde vives?",
      "sk": "Kde bývaš?"
     },
     {
      "es": "Vivo en Nové Mesto.",
      "sk": "Bývam v Novom Meste."
     },
     {
      "es": "Vivimos juntos desde hace dos años.",
      "sk": "Bývame spolu dva roky."
     }
    ],
    "icon": "🏠",
    "icon2": "📍"
   },
   {
    "sk": "pracovať",
    "es": "trabajar",
    "ex": [
     {
      "es": "Trabajo en una oficina.",
      "sk": "Pracujem v kancelárii."
     },
     {
      "es": "Trabajo desde casa.",
      "sk": "Pracujem z domu."
     },
     {
      "es": "¿Dónde trabajas?",
      "sk": "Kde pracuješ?"
     }
    ],
    "icon": "👷"
   },
   {
    "sk": "učiť sa",
    "es": "estudiar; aprender",
    "ex": [
     {
      "es": "Estudio eslovaco.",
      "sk": "Učím sa po slovensky."
     },
     {
      "es": "Aprendo palabras nuevas cada día.",
      "sk": "Učím sa nové slová každý deň."
     },
     {
      "es": "Los niños estudian en casa.",
      "sk": "Deti sa učia doma."
     }
    ],
    "icon": "📚"
   },
   {
    "sk": "čítať",
    "es": "leer",
    "ex": [
     {
      "es": "Me gusta leer libros.",
      "sk": "Rád čítam knihy."
     },
     {
      "es": "Leo el periódico en el tranvía.",
      "sk": "Čítam noviny v električke."
     },
     {
      "es": "El niño ya sabe leer.",
      "sk": "Dieťa už vie čítať."
     }
    ],
    "icon": "📖"
   },
   {
    "sk": "písať",
    "es": "escribir",
    "ex": [
     {
      "es": "Escribo una carta.",
      "sk": "Píšem list."
     },
     {
      "es": "Le escribo un mensaje a mi mamá.",
      "sk": "Píšem mame správu."
     },
     {
      "es": "¿Cómo se escribe?",
      "sk": "Ako sa to píše?"
     }
    ],
    "icon": "✍️"
   },
   {
    "sk": "počúvať",
    "es": "escuchar",
    "ex": [
     {
      "es": "Escucho música.",
      "sk": "Počúvam hudbu."
     },
     {
      "es": "Escúchame, por favor.",
      "sk": "Počúvaj ma, prosím."
     },
     {
      "es": "En el auto escucho la radio.",
      "sk": "V aute počúvam rádio."
     }
    ],
    "icon": "🎧"
   },
   {
    "sk": "pozerať",
    "es": "mirar; ver",
    "ex": [
     {
      "es": "Por la noche veo la televisión.",
      "sk": "Večer pozerám televíziu."
     },
     {
      "es": "Estamos viendo una película.",
      "sk": "Pozeráme film."
     },
     {
      "es": "¡Mira por dónde vas!",
      "sk": "Pozeraj sa, kde ideš!"
     }
    ],
    "icon": "👀"
   }
  ]
 },
 {
  "id": "es-verbs-basic-2",
  "level": "A1",
  "icon": "🔁",
  "title": {
   "sk": "Základné slovesá 2",
   "es": "Verbos básicos 2"
  },
  "cards": [
   {
    "sk": "kúpiť",
    "es": "comprar",
    "ex": [
     {
      "es": "Tengo que comprar pan.",
      "sk": "Musím kúpiť chlieb."
     },
     {
      "es": "Compré entradas para el concierto.",
      "sk": "Kúpil som lístky na koncert."
     },
     {
      "es": "¿Qué compro para la cena?",
      "sk": "Čo mám kúpiť na večeru?"
     }
    ],
    "icon": "🛍️"
   },
   {
    "sk": "platiť",
    "es": "pagar",
    "ex": [
     {
      "es": "Pago con tarjeta.",
      "sk": "Platím kartou."
     },
     {
      "es": "¿Quién paga?",
      "sk": "Kto platí?"
     },
     {
      "es": "Siempre pago el alquiler a tiempo.",
      "sk": "Nájom platím vždy načas."
     }
    ],
    "icon": "💳"
   },
   {
    "sk": "otvoriť",
    "es": "abrir",
    "ex": [
     {
      "es": "Abre la ventana, por favor.",
      "sk": "Otvor okno, prosím."
     },
     {
      "es": "¿Puede abrir la maleta?",
      "sk": "Môžete otvoriť kufor?"
     },
     {
      "es": "La tienda abre a las nueve.",
      "sk": "Obchod otvoria o deviatej."
     }
    ],
    "icon": "🔓"
   },
   {
    "sk": "zatvoriť",
    "es": "cerrar",
    "ex": [
     {
      "es": "Cierra la puerta.",
      "sk": "Zatvor dvere."
     },
     {
      "es": "No te olvides de cerrar la ventana.",
      "sk": "Nezabudni zatvoriť okno."
     },
     {
      "es": "¿Cuándo cierran? – Cerramos a las seis.",
      "sk": "Kedy zatvárate? – Zatvoríme o šiestej."
     }
    ],
    "icon": "🔒"
   },
   {
    "sk": "prísť",
    "es": "venir; llegar",
    "ex": [
     {
      "es": "Ven mañana.",
      "sk": "Príď zajtra."
     },
     {
      "es": "¿Cuándo llegas a casa?",
      "sk": "Kedy prídeš domov?"
     },
     {
      "es": "A la fiesta vino mucha gente.",
      "sk": "Na oslavu prišlo veľa ľudí."
     }
    ],
    "icon": "🚶",
    "icon2": "⬅️"
   },
   {
    "sk": "odísť",
    "es": "irse; salir",
    "ex": [
     {
      "es": "Tengo que irme a las cinco.",
      "sk": "Musím odísť o piatej."
     },
     {
      "es": "El tren ya salió.",
      "sk": "Vlak už odišiel."
     },
     {
      "es": "Se fue sin decir nada.",
      "sk": "Odišiel bez slova."
     }
    ],
    "icon": "🚶",
    "icon2": "➡️"
   },
   {
    "sk": "čakať",
    "es": "esperar",
    "ex": [
     {
      "es": "Espero el autobús.",
      "sk": "Čakám na autobus."
     },
     {
      "es": "Te esperamos delante del cine.",
      "sk": "Čakáme na teba pred kinom."
     },
     {
      "es": "Perdón por hacerte esperar.",
      "sk": "Prepáč, že si musel čakať."
     }
    ],
    "icon": "⌛"
   },
   {
    "sk": "hľadať",
    "es": "buscar",
    "ex": [
     {
      "es": "Busco las llaves.",
      "sk": "Hľadám kľúče."
     },
     {
      "es": "Busco trabajo.",
      "sk": "Hľadám prácu."
     },
     {
      "es": "¿Qué busca?",
      "sk": "Čo hľadáte?"
     }
    ],
    "icon": "🔍"
   },
   {
    "sk": "nájsť",
    "es": "encontrar",
    "ex": [
     {
      "es": "No encuentro el teléfono.",
      "sk": "Nemôžem nájsť telefón."
     },
     {
      "es": "Encontré una billetera en la calle.",
      "sk": "Našiel som peňaženku na ulici."
     },
     {
      "es": "No logramos encontrar un buen departamento.",
      "sk": "Nevieme nájsť dobrý byt."
     }
    ],
    "icon": "🔍",
    "icon2": "✅"
   },
   {
    "sk": "dať",
    "es": "dar",
    "ex": [
     {
      "es": "Dámelo, por favor.",
      "sk": "Daj mi to, prosím."
     },
     {
      "es": "Te doy mi número.",
      "sk": "Dám ti moje číslo."
     },
     {
      "es": "¿Qué le regalamos a mamá para su cumpleaños?",
      "sk": "Čo dáme mame na narodeniny?"
     }
    ],
    "icon": "🎁",
    "icon2": "➡️"
   },
   {
    "sk": "vziať",
    "es": "tomar; llevar",
    "ex": [
     {
      "es": "Sírvete un pedazo de pastel.",
      "sk": "Vezmi si kúsok koláča."
     },
     {
      "es": "Llévate el paraguas, va a llover.",
      "sk": "Vezmi si dáždnik, bude pršať."
     },
     {
      "es": "¿Quién se llevó mi teléfono?",
      "sk": "Kto vzal môj telefón?"
     }
    ],
    "icon": "📦",
    "icon2": "✋"
   },
   {
    "sk": "volať",
    "es": "llamar",
    "ex": [
     {
      "es": "Te llamo por la noche.",
      "sk": "Zavolám ti večer."
     },
     {
      "es": "¿Quién llamó?",
      "sk": "Kto volal?"
     },
     {
      "es": "Me llamo Mariano.",
      "sk": "Volám sa Mariano."
     }
    ],
    "icon": "📞"
   },
   {
    "sk": "pomôcť",
    "es": "ayudar",
    "ex": [
     {
      "es": "¿Me puedes ayudar?",
      "sk": "Môžeš mi pomôcť?"
     },
     {
      "es": "Te ayudo con la maleta.",
      "sk": "Pomôžem ti s kufrom."
     },
     {
      "es": "Gracias por ayudarme.",
      "sk": "Ďakujem, že si mi pomohol."
     }
    ],
    "icon": "🛟"
   },
   {
    "sk": "sedieť",
    "es": "estar sentado",
    "ex": [
     {
      "es": "Estoy sentado en la cafetería.",
      "sk": "Sedím v kaviarni."
     },
     {
      "es": "Estamos sentados en la primera fila.",
      "sk": "Sedíme v prvom rade."
     },
     {
      "es": "Paso todo el día sentado frente a la computadora.",
      "sk": "Celý deň sedím pri počítači."
     }
    ],
    "icon": "🪑"
   },
   {
    "sk": "stáť",
    "es": "estar de pie; costar",
    "ex": [
     {
      "es": "Estoy de pie delante de la casa.",
      "sk": "Stojím pred domom."
     },
     {
      "es": "En el tranvía fui de pie todo el viaje.",
      "sk": "V električke som stál celú cestu."
     },
     {
      "es": "¿Cuánto cuesta el boleto?",
      "sk": "Koľko stojí lístok?"
     }
    ],
    "icon": "🧍"
   },
   {
    "sk": "bežať",
    "es": "correr",
    "ex": [
     {
      "es": "Corro para alcanzar el autobús.",
      "sk": "Bežím na autobus."
     },
     {
      "es": "Cada mañana corro cinco kilómetros.",
      "sk": "Každé ráno bežím päť kilometrov."
     },
     {
      "es": "Los niños corren a la escuela.",
      "sk": "Deti bežia do školy."
     }
    ],
    "icon": "🏃"
   },
   {
    "sk": "variť",
    "es": "cocinar",
    "ex": [
     {
      "es": "Me gusta cocinar.",
      "sk": "Rád varím."
     },
     {
      "es": "Hoy cocina papá.",
      "sk": "Dnes varí otec."
     },
     {
      "es": "¿Qué cocinas? Huele rico.",
      "sk": "Čo varíš? Vonia to."
     }
    ],
    "icon": "🧑‍🍳"
   },
   {
    "sk": "umývať",
    "es": "lavar",
    "ex": [
     {
      "es": "Lavo los platos.",
      "sk": "Umývam riad."
     },
     {
      "es": "Me lavo los dientes.",
      "sk": "Umývam si zuby."
     },
     {
      "es": "El sábado lavo las ventanas.",
      "sk": "V sobotu umývam okná."
     }
    ],
    "icon": "🧼"
   },
   {
    "sk": "hrať",
    "es": "jugar; tocar (un instrumento)",
    "ex": [
     {
      "es": "Jugamos al fútbol.",
      "sk": "Hráme futbal."
     },
     {
      "es": "¿Tocas la guitarra?",
      "sk": "Hráš na gitare?"
     },
     {
      "es": "Los niños juegan en la habitación.",
      "sk": "Deti sa hrajú v izbe."
     }
    ],
    "icon": "⚽"
   },
   {
    "sk": "páčiť sa",
    "es": "gustar",
    "ex": [
     {
      "es": "Me gusta Bratislava.",
      "sk": "Páči sa mi Bratislava."
     },
     {
      "es": "¿Qué te parece el departamento nuevo?",
      "sk": "Ako sa ti páči nový byt?"
     },
     {
      "es": "No me gustó esa película.",
      "sk": "Ten film sa mi nepáčil."
     }
    ],
    "icon": "😊"
   }
  ]
 },
 {
  "id": "es-adjectives-1",
  "level": "A1",
  "icon": "↔️",
  "title": {
   "sk": "Prídavné mená 1",
   "es": "Adjetivos 1"
  },
  "cards": [
   {
    "sk": "veľký",
    "es": "grande",
    "ex": [
     {
      "es": "Tenemos un departamento grande.",
      "sk": "Máme veľký byt."
     },
     {
      "es": "Tengo mucha hambre.",
      "sk": "Mám veľký hlad."
     },
     {
      "es": "Esta camiseta me queda grande.",
      "sk": "Toto tričko je mi veľké."
     }
    ],
    "icon": "🐘"
   },
   {
    "sk": "malý",
    "es": "pequeño, pequeña",
    "ex": [
     {
      "es": "Compré un auto pequeño.",
      "sk": "Kúpil som malé auto."
     },
     {
      "es": "Tengo un pequeño favor que pedir.",
      "sk": "Mám malú prosbu."
     },
     {
      "es": "Cuando era pequeño vivía en un pueblo.",
      "sk": "Keď som bol malý, býval som na dedine."
     }
    ],
    "icon": "🐭"
   },
   {
    "sk": "dobrý",
    "es": "bueno, buena",
    "ex": [
     {
      "es": "Es una buena idea.",
      "sk": "To je dobrý nápad."
     },
     {
      "es": "Es un buen restaurante.",
      "sk": "Je to dobrá reštaurácia."
     },
     {
      "es": "¡Buenos días!",
      "sk": "Dobré ráno!"
     }
    ],
    "icon": "👌"
   },
   {
    "sk": "zlý",
    "es": "malo, mala",
    "ex": [
     {
      "es": "Tuve un mal día.",
      "sk": "Mal som zlý deň."
     },
     {
      "es": "No es mala idea.",
      "sk": "To nie je zlý nápad."
     },
     {
      "es": "Tengo una mala noticia.",
      "sk": "Mám zlú správu."
     }
    ],
    "icon": "👿"
   },
   {
    "sk": "nový",
    "es": "nuevo, nueva",
    "ex": [
     {
      "es": "Tengo un teléfono nuevo.",
      "sk": "Mám nový telefón."
     },
     {
      "es": "¡Feliz año nuevo!",
      "sk": "Šťastný nový rok!"
     },
     {
      "es": "Vivo en un departamento nuevo.",
      "sk": "Bývam v novom byte."
     }
    ],
    "icon": "✨"
   },
   {
    "sk": "starý",
    "es": "viejo, vieja",
    "ex": [
     {
      "es": "Vivo en una casa vieja.",
      "sk": "Bývam v starom dome."
     },
     {
      "es": "Tengo una bicicleta vieja.",
      "sk": "Mám starý bicykel."
     },
     {
      "es": "Mis padres ya son mayores.",
      "sk": "Moji rodičia sú už starí."
     }
    ],
    "icon": "🏚️"
   },
   {
    "sk": "mladý",
    "es": "joven",
    "ex": [
     {
      "es": "Todavía es joven.",
      "sk": "Je ešte mladý."
     },
     {
      "es": "Los jóvenes van a las discotecas.",
      "sk": "Mladí ľudia chodia do klubov."
     },
     {
      "es": "Ese profesor es muy joven.",
      "sk": "Ten učiteľ je veľmi mladý."
     }
    ],
    "icon": "🧒"
   },
   {
    "sk": "pekný",
    "es": "bonito, bonita; lindo, linda",
    "ex": [
     {
      "es": "Tienes un departamento bonito.",
      "sk": "Máš pekný byt."
     },
     {
      "es": "¡Que tengas un lindo día!",
      "sk": "Pekný deň!"
     },
     {
      "es": "Tienes un nombre bonito.",
      "sk": "Máš pekné meno."
     }
    ],
    "icon": "🌹"
   },
   {
    "sk": "škaredý",
    "es": "feo, fea",
    "ex": [
     {
      "es": "El tiempo está feo.",
      "sk": "Počasie je škaredé."
     },
     {
      "es": "Esa casa es fea.",
      "sk": "Ten dom je škaredý."
     },
     {
      "es": "Tengo una letra fea.",
      "sk": "Mám škaredý rukopis."
     }
    ],
    "icon": "👹"
   },
   {
    "sk": "teplý",
    "es": "caliente; tibio, tibia",
    "ex": [
     {
      "es": "La sopa está caliente.",
      "sk": "Polievka je teplá."
     },
     {
      "es": "Es una noche templada.",
      "sk": "Je teplý večer."
     },
     {
      "es": "Necesito calcetines abrigados.",
      "sk": "Potrebujem teplé ponožky."
     }
    ],
    "icon": "♨️"
   },
   {
    "sk": "studený",
    "es": "frío, fría",
    "ex": [
     {
      "es": "La cerveza está fría.",
      "sk": "Pivo je studené."
     },
     {
      "es": "El agua está fría.",
      "sk": "Voda je studená."
     },
     {
      "es": "Sopla un viento frío.",
      "sk": "Fúka studený vietor."
     }
    ],
    "icon": "🥶"
   },
   {
    "sk": "horúci",
    "es": "muy caliente",
    "ex": [
     {
      "es": "El té está muy caliente.",
      "sk": "Čaj je horúci."
     },
     {
      "es": "¡Cuidado, el plato está muy caliente!",
      "sk": "Pozor, tanier je horúci!"
     },
     {
      "es": "Fue un día de verano muy caluroso.",
      "sk": "Bol to horúci letný deň."
     }
    ],
    "icon": "🥵"
   },
   {
    "sk": "dlhý",
    "es": "largo, larga",
    "ex": [
     {
      "es": "El camino es largo.",
      "sk": "Cesta je dlhá."
     },
     {
      "es": "Tenía el pelo largo y negro.",
      "sk": "Mala dlhé čierne vlasy."
     },
     {
      "es": "Nos espera un día largo.",
      "sk": "Čaká nás dlhý deň."
     }
    ],
    "icon": "📏"
   },
   {
    "sk": "krátky",
    "es": "corto, corta",
    "ex": [
     {
      "es": "Tengo el pelo corto.",
      "sk": "Mám krátke vlasy."
     },
     {
      "es": "Este es un camino corto.",
      "sk": "Toto je krátka cesta."
     },
     {
      "es": "La película fue corta.",
      "sk": "Film bol krátky."
     }
    ],
    "icon": "✂️"
   },
   {
    "sk": "vysoký",
    "es": "alto, alta",
    "ex": [
     {
      "es": "Mi hermano es alto.",
      "sk": "Môj brat je vysoký."
     },
     {
      "es": "Ese edificio es muy alto.",
      "sk": "Ten dom je veľmi vysoký."
     },
     {
      "es": "El alquiler es demasiado alto.",
      "sk": "Nájom je príliš vysoký."
     }
    ],
    "icon": "🦒",
    "icon2": "🔝"
   },
   {
    "sk": "nízky",
    "es": "bajo, baja",
    "ex": [
     {
      "es": "La mesa es baja.",
      "sk": "Stôl je nízky."
     },
     {
      "es": "El techo es bajo.",
      "sk": "Strop je nízky."
     },
     {
      "es": "Aquí los precios son bajos.",
      "sk": "Ceny sú tu nízke."
     }
    ],
    "icon": "🐛",
    "icon2": "⬇️"
   },
   {
    "sk": "rýchly",
    "es": "rápido, rápida",
    "ex": [
     {
      "es": "El tren es rápido.",
      "sk": "Vlak je rýchly."
     },
     {
      "es": "Es una forma rápida.",
      "sk": "Je to rýchly spôsob."
     },
     {
      "es": "Mi computadora es rápida.",
      "sk": "Môj počítač je rýchly."
     }
    ],
    "icon": "⚡"
   },
   {
    "sk": "pomalý",
    "es": "lento, lenta",
    "ex": [
     {
      "es": "Internet va lento.",
      "sk": "Internet je pomalý."
     },
     {
      "es": "El camarero es lento.",
      "sk": "Čašník je pomalý."
     },
     {
      "es": "El tren lento para en cada estación.",
      "sk": "Pomalý vlak stojí na každej stanici."
     }
    ],
    "icon": "🐢"
   },
   {
    "sk": "ťažký",
    "es": "pesado, pesada; difícil",
    "ex": [
     {
      "es": "Esta tarea es difícil.",
      "sk": "Táto úloha je ťažká."
     },
     {
      "es": "La maleta pesa mucho.",
      "sk": "Kufor je ťažký."
     },
     {
      "es": "Tuve una semana difícil.",
      "sk": "Mal som ťažký týždeň."
     }
    ],
    "icon": "🏋️"
   },
   {
    "sk": "ľahký",
    "es": "ligero, ligera; fácil",
    "ex": [
     {
      "es": "El bolso es ligero.",
      "sk": "Taška je ľahká."
     },
     {
      "es": "El examen fue fácil.",
      "sk": "Test bol ľahký."
     },
     {
      "es": "Para el verano tengo una chaqueta ligera.",
      "sk": "Na leto mám ľahkú bundu."
     }
    ],
    "icon": "🪶"
   }
  ]
 },
 {
  "id": "es-feelings",
  "level": "A1",
  "icon": "🙂",
  "title": {
   "sk": "Ako sa cítim",
   "es": "Cómo me siento"
  },
  "cards": [
   {
    "sk": "šťastný",
    "es": "feliz",
    "ex": [
     {
      "es": "Soy muy feliz.",
      "sk": "Som veľmi šťastný."
     },
     {
      "es": "¡Buen viaje!",
      "sk": "Šťastnú cestu!"
     },
     {
      "es": "Los niños están felices cuando nieva.",
      "sk": "Deti sú šťastné, keď sneží."
     }
    ],
    "icon": "😄"
   },
   {
    "sk": "smutný",
    "es": "triste",
    "ex": [
     {
      "es": "¿Por qué estás triste?",
      "sk": "Prečo si smutná?"
     },
     {
      "es": "Es una película triste.",
      "sk": "Je to smutný film."
     },
     {
      "es": "Estoy triste porque te vas.",
      "sk": "Som smutný, že odchádzaš."
     }
    ],
    "icon": "😢"
   },
   {
    "sk": "unavený",
    "es": "cansado, cansada",
    "ex": [
     {
      "es": "Estoy cansado después del trabajo.",
      "sk": "Som unavený po práci."
     },
     {
      "es": "¿Estás cansada? Acuéstate.",
      "sk": "Si unavená? Ľahni si."
     },
     {
      "es": "Después del viaje estábamos todos cansados.",
      "sk": "Po ceste sme boli všetci unavení."
     }
    ],
    "icon": "🥱"
   },
   {
    "sk": "hladný",
    "es": "con hambre",
    "ex": [
     {
      "es": "Tengo hambre.",
      "sk": "Som hladný."
     },
     {
      "es": "Los niños tienen hambre.",
      "sk": "Deti sú hladné."
     },
     {
      "es": "No tengo hambre, ya comí.",
      "sk": "Nie som hladný, jedol som."
     }
    ],
    "icon": "🤤"
   },
   {
    "sk": "smädný",
    "es": "con sed",
    "ex": [
     {
      "es": "¿Tienes sed?",
      "sk": "Si smädný?"
     },
     {
      "es": "Después de correr tengo sed.",
      "sk": "Po behu som smädný."
     },
     {
      "es": "El perro tiene sed, dale agua.",
      "sk": "Pes je smädný, daj mu vodu."
     }
    ],
    "icon": "🏜️",
    "icon2": "💧"
   },
   {
    "sk": "chorý",
    "es": "enfermo, enferma",
    "ex": [
     {
      "es": "Hoy estoy enfermo.",
      "sk": "Dnes som chorý."
     },
     {
      "es": "Mi hijo está enfermo, no irá a la escuela.",
      "sk": "Môj syn je chorý, nepôjde do školy."
     },
     {
      "es": "Cuando estoy enfermo me quedo en casa.",
      "sk": "Keď som chorý, ostávam doma."
     }
    ],
    "icon": "🤒"
   },
   {
    "sk": "zdravý",
    "es": "sano, sana",
    "ex": [
     {
      "es": "La abuela todavía está sana.",
      "sk": "Babka je ešte zdravá."
     },
     {
      "es": "La comida sana es más cara.",
      "sk": "Zdravé jedlo je drahšie."
     },
     {
      "es": "Lo importante es que estés sano.",
      "sk": "Hlavne, že si zdravý."
     }
    ],
    "icon": "🍏"
   },
   {
    "sk": "spokojný",
    "es": "contento, contenta",
    "ex": [
     {
      "es": "Estoy contento con el departamento.",
      "sk": "Som spokojný s bytom."
     },
     {
      "es": "El cliente no está contento.",
      "sk": "Zákazník nie je spokojný."
     },
     {
      "es": "¿Está conforme con la habitación?",
      "sk": "Ste spokojní s izbou?"
     }
    ],
    "icon": "😌"
   },
   {
    "sk": "nahnevaný",
    "es": "enojado, enojada (Šp. enfadado)",
    "ex": [
     {
      "es": "El jefe está enojado.",
      "sk": "Šéf je nahnevaný."
     },
     {
      "es": "No te enojes conmigo.",
      "sk": "Nebuď na mňa nahnevaný."
     },
     {
      "es": "Estaba enojada porque llegué tarde.",
      "sk": "Bola nahnevaná, lebo som meškal."
     }
    ],
    "icon": "😠"
   },
   {
    "sk": "pripravený",
    "es": "listo, lista",
    "ex": [
     {
      "es": "¿Estás listo?",
      "sk": "Si pripravený?"
     },
     {
      "es": "La cena está lista.",
      "sk": "Večera je pripravená."
     },
     {
      "es": "No estoy preparado para el examen.",
      "sk": "Na skúšku nie som pripravený."
     }
    ],
    "icon": "✅"
   },
   {
    "sk": "voľný",
    "es": "libre",
    "ex": [
     {
      "es": "¿Está libre este asiento?",
      "sk": "Je toto miesto voľné?"
     },
     {
      "es": "¿Mañana tienes tiempo libre?",
      "sk": "Máš zajtra voľný čas?"
     },
     {
      "es": "La entrada es libre.",
      "sk": "Vstup je voľný."
     }
    ],
    "icon": "🆓"
   },
   {
    "sk": "obsadený",
    "es": "ocupado, ocupada",
    "ex": [
     {
      "es": "El baño está ocupado.",
      "sk": "Záchod je obsadený."
     },
     {
      "es": "Todas las mesas están ocupadas.",
      "sk": "Všetky stoly sú obsadené."
     },
     {
      "es": "La línea está ocupada.",
      "sk": "Linka je obsadená."
     }
    ],
    "icon": "⛔"
   },
   {
    "sk": "otvorený",
    "es": "abierto, abierta",
    "ex": [
     {
      "es": "La tienda está abierta.",
      "sk": "Obchod je otvorený."
     },
     {
      "es": "La ventana está abierta.",
      "sk": "Okno je otvorené."
     },
     {
      "es": "La farmacia está abierta las veinticuatro horas.",
      "sk": "Lekáreň je otvorená nonstop."
     }
    ],
    "icon": "🟢"
   },
   {
    "sk": "zatvorený",
    "es": "cerrado, cerrada",
    "ex": [
     {
      "es": "El banco está cerrado.",
      "sk": "Banka je zatvorená."
     },
     {
      "es": "El domingo está todo cerrado.",
      "sk": "V nedeľu je všetko zatvorené."
     },
     {
      "es": "La carretera está cerrada por la nieve.",
      "sk": "Cesta je zatvorená pre sneh."
     }
    ],
    "icon": "🔴"
   },
   {
    "sk": "plný",
    "es": "lleno, llena",
    "ex": [
     {
      "es": "El autobús está lleno.",
      "sk": "Autobus je plný."
     },
     {
      "es": "El vaso está lleno.",
      "sk": "Pohár je plný."
     },
     {
      "es": "El hotel está completo.",
      "sk": "Hotel je úplne plný."
     }
    ],
    "icon": "🔋"
   },
   {
    "sk": "prázdny",
    "es": "vacío, vacía",
    "ex": [
     {
      "es": "El refrigerador está vacío.",
      "sk": "Chladnička je prázdna."
     },
     {
      "es": "De noche las calles están vacías.",
      "sk": "Ulice sú v noci prázdne."
     },
     {
      "es": "Tengo la billetera vacía.",
      "sk": "Mám prázdnu peňaženku."
     }
    ],
    "icon": "🪫"
   },
   {
    "sk": "čistý",
    "es": "limpio, limpia",
    "ex": [
     {
      "es": "La toalla está limpia.",
      "sk": "Uterák je čistý."
     },
     {
      "es": "Tengo las manos limpias.",
      "sk": "Mám čisté ruky."
     },
     {
      "es": "En la montaña el aire es puro.",
      "sk": "Vzduch na horách je čistý."
     }
    ],
    "icon": "🛁"
   },
   {
    "sk": "špinavý",
    "es": "sucio, sucia",
    "ex": [
     {
      "es": "El plato está sucio.",
      "sk": "Tanier je špinavý."
     },
     {
      "es": "Los zapatos están sucios de barro.",
      "sk": "Topánky sú špinavé od blata."
     },
     {
      "es": "Pon la ropa sucia en la lavadora.",
      "sk": "Špinavé oblečenie daj do práčky."
     }
    ],
    "icon": "🦠"
   }
  ]
 },
 {
  "id": "es-questions-pronouns",
  "level": "A1",
  "icon": "❓",
  "title": {
   "sk": "Otázky a zámená",
   "es": "Preguntas y pronombres"
  },
  "cards": [
   {
    "sk": "ja",
    "es": "yo",
    "ex": [
     {
      "es": "Yo soy Peter.",
      "sk": "Ja som Peter."
     },
     {
      "es": "Yo soy de Buenos Aires.",
      "sk": "Ja som z Buenos Aires."
     },
     {
      "es": "Yo no, gracias.",
      "sk": "Ja nie, ďakujem."
     }
    ],
    "icon": "🙋"
   },
   {
    "sk": "ty",
    "es": "tú",
    "ex": [
     {
      "es": "Tú eres mi amigo.",
      "sk": "Ty si môj kamarát."
     },
     {
      "es": "¿Tú lo sabías?",
      "sk": "Ty si to vedel?"
     },
     {
      "es": "¿Y tú? ¿Cómo estás?",
      "sk": "A ty? Ako sa máš?"
     }
    ],
    "icon": "👉"
   },
   {
    "sk": "on",
    "es": "él",
    "ex": [
     {
      "es": "Él está en casa.",
      "sk": "On je doma."
     },
     {
      "es": "Él habla alemán.",
      "sk": "On hovorí po nemecky."
     },
     {
      "es": "¿Dónde está Peter? – Todavía duerme.",
      "sk": "Kde je Peter? – On ešte spí."
     }
    ],
    "icon": "👨",
    "icon2": "👉"
   },
   {
    "sk": "ona",
    "es": "ella",
    "ex": [
     {
      "es": "Ella trabaja en el banco.",
      "sk": "Ona pracuje v banke."
     },
     {
      "es": "Ella es mi hermana.",
      "sk": "Ona je moja sestra."
     },
     {
      "es": "Ella llega más tarde.",
      "sk": "Ona príde neskôr."
     }
    ],
    "icon": "👩",
    "icon2": "👉"
   },
   {
    "sk": "my",
    "es": "nosotros, nosotras",
    "ex": [
     {
      "es": "Nosotros vamos al cine.",
      "sk": "My ideme do kina."
     },
     {
      "es": "Nosotros somos de Argentina.",
      "sk": "My sme z Argentíny."
     },
     {
      "es": "Nosotros lo pagamos.",
      "sk": "My to zaplatíme."
     }
    ],
    "icon": "🫂"
   },
   {
    "sk": "vy",
    "es": "ustedes; usted",
    "ex": [
     {
      "es": "¿Usted es el señor Horváth?",
      "sk": "Vy ste pán Horváth?"
     },
     {
      "es": "¿De dónde es usted?",
      "sk": "Odkiaľ ste vy?"
     },
     {
      "es": "¿Usted es nuevo aquí?",
      "sk": "Vy ste tu nový?"
     }
    ],
    "icon": "👥",
    "icon2": "👉"
   },
   {
    "sk": "oni",
    "es": "ellos, ellas",
    "ex": [
     {
      "es": "Ellos viven en Praga.",
      "sk": "Oni bývajú v Prahe."
     },
     {
      "es": "Ellos llegan mañana.",
      "sk": "Oni prídu zajtra."
     },
     {
      "es": "Ellos tienen dos hijos.",
      "sk": "Oni majú dve deti."
     }
    ],
    "icon": "👥",
    "icon2": "👈"
   },
   {
    "sk": "môj",
    "es": "mi; mío",
    "ex": [
     {
      "es": "Es mi llave.",
      "sk": "To je môj kľúč."
     },
     {
      "es": "Mi hermano vive en Irlanda.",
      "sk": "Môj brat žije v Írsku."
     },
     {
      "es": "Esta es mi oficina.",
      "sk": "Toto je moja kancelária."
     }
    ],
    "icon": "🏷️",
    "icon2": "🙋"
   },
   {
    "sk": "tvoj",
    "es": "tu; tuyo",
    "ex": [
     {
      "es": "¿Este bolso es tuyo?",
      "sk": "Je toto tvoja taška?"
     },
     {
      "es": "¿Cuál es tu nombre?",
      "sk": "Aké je tvoje meno?"
     },
     {
      "es": "Tu abrigo está en el perchero.",
      "sk": "Tvoj kabát je na vešiaku."
     }
    ],
    "icon": "🏷️",
    "icon2": "👉"
   },
   {
    "sk": "náš",
    "es": "nuestro",
    "ex": [
     {
      "es": "Nuestro departamento es pequeño.",
      "sk": "Náš byt je malý."
     },
     {
      "es": "Este es nuestro hijo.",
      "sk": "Toto je náš syn."
     },
     {
      "es": "Nuestra calle es tranquila.",
      "sk": "Naša ulica je tichá."
     }
    ],
    "icon": "🏷️",
    "icon2": "👥"
   },
   {
    "sk": "kto",
    "es": "¿quién?",
    "ex": [
     {
      "es": "¿Quién es?",
      "sk": "Kto je to?"
     },
     {
      "es": "¿Quién vino?",
      "sk": "Kto prišiel?"
     },
     {
      "es": "¿Quién quiere café?",
      "sk": "Kto chce kávu?"
     }
    ],
    "icon": "❓",
    "icon2": "👤"
   },
   {
    "sk": "čo",
    "es": "¿qué?",
    "ex": [
     {
      "es": "¿Qué es eso?",
      "sk": "Čo je to?"
     },
     {
      "es": "¿Qué haces esta noche?",
      "sk": "Čo robíš večer?"
     },
     {
      "es": "¿Qué va a tomar?",
      "sk": "Čo si dáte?"
     }
    ],
    "icon": "❓",
    "icon2": "📦"
   },
   {
    "sk": "kde",
    "es": "¿dónde?",
    "ex": [
     {
      "es": "¿Dónde estás?",
      "sk": "Kde si?"
     },
     {
      "es": "¿Dónde está la farmacia más cercana?",
      "sk": "Kde je najbližšia lekáreň?"
     },
     {
      "es": "¿Dónde trabajas?",
      "sk": "Kde pracuješ?"
     }
    ],
    "icon": "❓",
    "icon2": "📍"
   },
   {
    "sk": "kam",
    "es": "¿adónde?",
    "ex": [
     {
      "es": "¿Adónde vas?",
      "sk": "Kam ideš?"
     },
     {
      "es": "¿Adónde vamos a cenar?",
      "sk": "Kam pôjdeme na večeru?"
     },
     {
      "es": "¿Dónde lo pongo?",
      "sk": "Kam to mám dať?"
     }
    ],
    "icon": "❓",
    "icon2": "➡️"
   },
   {
    "sk": "kedy",
    "es": "¿cuándo?",
    "ex": [
     {
      "es": "¿Cuándo vienes?",
      "sk": "Kedy prídeš?"
     },
     {
      "es": "¿Cuándo es tu cumpleaños?",
      "sk": "Kedy máš narodeniny?"
     },
     {
      "es": "¿Cuándo sale el último autobús?",
      "sk": "Kedy ide posledný autobus?"
     }
    ],
    "icon": "❓",
    "icon2": "🕐"
   },
   {
    "sk": "prečo",
    "es": "¿por qué?",
    "ex": [
     {
      "es": "¿Por qué no vienes?",
      "sk": "Prečo nejdeš?"
     },
     {
      "es": "¿Por qué estás triste?",
      "sk": "Prečo si smutný?"
     },
     {
      "es": "¿Por qué no?",
      "sk": "Prečo nie?"
     }
    ],
    "icon": "❓",
    "icon2": "🤔"
   },
   {
    "sk": "ako",
    "es": "¿cómo?",
    "ex": [
     {
      "es": "¿Cómo se dice en eslovaco?",
      "sk": "Ako sa to povie po slovensky?"
     },
     {
      "es": "¿Cómo estás?",
      "sk": "Ako sa máš?"
     },
     {
      "es": "¿Cómo llego a la estación?",
      "sk": "Ako sa dostanem na stanicu?"
     }
    ],
    "icon": "❓",
    "icon2": "⚙️"
   },
   {
    "sk": "koľko",
    "es": "¿cuánto?",
    "ex": [
     {
      "es": "¿Cuánto cuesta?",
      "sk": "Koľko to stojí?"
     },
     {
      "es": "¿Cuántos años tienes?",
      "sk": "Koľko máš rokov?"
     },
     {
      "es": "¿Qué hora es?",
      "sk": "Koľko je hodín?"
     }
    ],
    "icon": "❓",
    "icon2": "🔢"
   },
   {
    "sk": "ktorý",
    "es": "¿cuál?",
    "ex": [
     {
      "es": "¿Qué autobús va al centro?",
      "sk": "Ktorý autobus ide do centra?"
     },
     {
      "es": "¿Qué día te viene bien?",
      "sk": "Ktorý deň ti vyhovuje?"
     },
     {
      "es": "¿Qué bolsa es la tuya?",
      "sk": "Ktorá taška je tvoja?"
     }
    ],
    "icon": "❓",
    "icon2": "👆"
   },
   {
    "sk": "odkiaľ",
    "es": "¿de dónde?",
    "ex": [
     {
      "es": "¿De dónde eres?",
      "sk": "Odkiaľ si?"
     },
     {
      "es": "¿De dónde es usted?",
      "sk": "Odkiaľ ste?"
     },
     {
      "es": "¿De dónde viene este tren?",
      "sk": "Odkiaľ ide tento vlak?"
     }
    ],
    "icon": "❓",
    "icon2": "🌍"
   }
  ]
 },
 {
  "id": "es-small-words",
  "level": "A1",
  "icon": "🔗",
  "title": {
   "sk": "Malé slová",
   "es": "Palabras pequeñas"
  },
  "cards": [
   {
    "sk": "a",
    "es": "y",
    "ex": [
     {
      "es": "Café y pastel, por favor.",
      "sk": "Kávu a koláč, prosím."
     },
     {
      "es": "Tengo un hermano y una hermana.",
      "sk": "Mám brata a sestru."
     },
     {
      "es": "Yo me voy a casa, ¿y tú?",
      "sk": "Ja idem domov a ty?"
     }
    ],
    "icon": "🔗"
   },
   {
    "sk": "ale",
    "es": "pero",
    "ex": [
     {
      "es": "Es caro, pero bueno.",
      "sk": "Je to drahé, ale dobré."
     },
     {
      "es": "Quiero ir, pero no tengo tiempo.",
      "sk": "Chcem ísť, ale nemám čas."
     },
     {
      "es": "Es pequeño, pero fuerte.",
      "sk": "Je malý, ale silný."
     }
    ],
    "icon": "⚖️"
   },
   {
    "sk": "alebo",
    "es": "o",
    "ex": [
     {
      "es": "¿Té o café?",
      "sk": "Čaj alebo kávu?"
     },
     {
      "es": "Vengo el viernes o el sábado.",
      "sk": "Prídem v piatok alebo v sobotu."
     },
     {
      "es": "¿Paga con tarjeta o en efectivo?",
      "sk": "Platíte kartou alebo v hotovosti?"
     }
    ],
    "icon": "🔀",
    "icon2": "❓"
   },
   {
    "sk": "pretože",
    "es": "porque",
    "ex": [
     {
      "es": "No voy porque estoy enfermo.",
      "sk": "Nejdem, pretože som chorý."
     },
     {
      "es": "Estudio eslovaco porque vivo aquí.",
      "sk": "Učím sa po slovensky, pretože tu bývam."
     },
     {
      "es": "Llego tarde porque el tranvía no pasó.",
      "sk": "Meškám, pretože električka nešla."
     }
    ],
    "icon": "➡️",
    "icon2": "💡"
   },
   {
    "sk": "že",
    "es": "que",
    "ex": [
     {
      "es": "Creo que llueve.",
      "sk": "Myslím, že prší."
     },
     {
      "es": "Sé que tienes razón.",
      "sk": "Viem, že máš pravdu."
     },
     {
      "es": "Dijo que llegaría más tarde.",
      "sk": "Povedal, že príde neskôr."
     }
    ],
    "icon": "💬"
   },
   {
    "sk": "keď",
    "es": "cuando; si",
    "ex": [
     {
      "es": "Cuando llegues, llama.",
      "sk": "Keď prídeš, zavolaj."
     },
     {
      "es": "Cuando llueve, me quedo en casa.",
      "sk": "Keď prší, ostávam doma."
     },
     {
      "es": "Llámame cuando tengas tiempo.",
      "sk": "Zavolaj mi, keď budeš mať čas."
     }
    ],
    "icon": "🔜"
   },
   {
    "sk": "tu",
    "es": "aquí",
    "ex": [
     {
      "es": "Vivo aquí.",
      "sk": "Bývam tu."
     },
     {
      "es": "¿Hay un cajero por aquí?",
      "sk": "Je tu niekde bankomat?"
     },
     {
      "es": "Espera aquí, ya vuelvo.",
      "sk": "Počkaj tu, hneď sa vrátim."
     }
    ],
    "icon": "📍",
    "icon2": "👇"
   },
   {
    "sk": "tam",
    "es": "allí; allá",
    "ex": [
     {
      "es": "Allí está el castillo.",
      "sk": "Tam je hrad."
     },
     {
      "es": "¿Ya estuviste allí?",
      "sk": "Bol si už tam?"
     },
     {
      "es": "Allí hay un lugar libre.",
      "sk": "Tam je voľné miesto."
     }
    ],
    "icon": "📍",
    "icon2": "👉"
   },
   {
    "sk": "veľmi",
    "es": "muy; mucho",
    "ex": [
     {
      "es": "Está muy bueno.",
      "sk": "Je to veľmi dobré."
     },
     {
      "es": "Muchas gracias.",
      "sk": "Ďakujem veľmi pekne."
     },
     {
      "es": "Hace mucho frío.",
      "sk": "Je veľmi zima."
     }
    ],
    "icon": "🔊"
   },
   {
    "sk": "trochu",
    "es": "un poco",
    "ex": [
     {
      "es": "Hablo un poco de eslovaco.",
      "sk": "Hovorím trochu po slovensky."
     },
     {
      "es": "Estoy un poco cansado.",
      "sk": "Som trochu unavený."
     },
     {
      "es": "Dame un poco de agua.",
      "sk": "Daj mi trochu vody."
     }
    ],
    "icon": "🤏"
   },
   {
    "sk": "viac",
    "es": "más",
    "ex": [
     {
      "es": "Quiero más tiempo.",
      "sk": "Chcem viac času."
     },
     {
      "es": "Necesito más dinero.",
      "sk": "Potrebujem viac peňazí."
     },
     {
      "es": "Quiero saber más sobre Eslovaquia.",
      "sk": "Chcem vedieť viac o Slovensku."
     }
    ],
    "icon": "📈"
   },
   {
    "sk": "menej",
    "es": "menos",
    "ex": [
     {
      "es": "Como menos azúcar.",
      "sk": "Jem menej cukru."
     },
     {
      "es": "Quiero trabajar menos.",
      "sk": "Chcem pracovať menej."
     },
     {
      "es": "El viaje dura menos de una hora.",
      "sk": "Cesta trvá menej ako hodinu."
     }
    ],
    "icon": "📉"
   },
   {
    "sk": "ešte",
    "es": "todavía; aún",
    "ex": [
     {
      "es": "Todavía no terminé.",
      "sk": "Ešte nie som hotový."
     },
     {
      "es": "Otra cerveza, por favor.",
      "sk": "Ešte jedno pivo, prosím."
     },
     {
      "es": "¿Todavía duermes?",
      "sk": "Ešte spíš?"
     }
    ],
    "icon": "⏳"
   },
   {
    "sk": "už",
    "es": "ya",
    "ex": [
     {
      "es": "Ya estoy en casa.",
      "sk": "Už som doma."
     },
     {
      "es": "Ya es tarde.",
      "sk": "Už je neskoro."
     },
     {
      "es": "¿Ya estuvo en Eslovaquia?",
      "sk": "Už ste boli na Slovensku?"
     }
    ],
    "icon": "✔️"
   },
   {
    "sk": "tiež",
    "es": "también",
    "ex": [
     {
      "es": "Yo también.",
      "sk": "Ja tiež."
     },
     {
      "es": "Yo también hablo español.",
      "sk": "Ja tiež hovorím po španielsky."
     },
     {
      "es": "También es de Argentina.",
      "sk": "Je tiež z Argentíny."
     }
    ],
    "icon": "👯"
   },
   {
    "sk": "len",
    "es": "solo",
    "ex": [
     {
      "es": "Solo tengo cinco euros.",
      "sk": "Mám len päť eur."
     },
     {
      "es": "Solo un momento, por favor.",
      "sk": "Len chvíľku, prosím."
     },
     {
      "es": "Solo estoy mirando, gracias.",
      "sk": "Len sa pozerám, ďakujem."
     }
    ],
    "icon": "☝️"
   },
   {
    "sk": "spolu",
    "es": "juntos",
    "ex": [
     {
      "es": "Vamos juntos.",
      "sk": "Ideme spolu."
     },
     {
      "es": "Trabajamos juntos desde hace dos años.",
      "sk": "Pracujeme spolu dva roky."
     },
     {
      "es": "En total son veinte euros.",
      "sk": "Spolu je to dvadsať eur."
     }
    ],
    "icon": "🤝"
   },
   {
    "sk": "dobre",
    "es": "bien",
    "ex": [
     {
      "es": "Estoy bien.",
      "sk": "Mám sa dobre."
     },
     {
      "es": "Bueno, entonces mañana.",
      "sk": "Dobre, tak zajtra."
     },
     {
      "es": "Cocinas muy bien.",
      "sk": "Varíš veľmi dobre."
     }
    ],
    "icon": "🆗"
   },
   {
    "sk": "zle",
    "es": "mal",
    "ex": [
     {
      "es": "Dormí mal.",
      "sk": "Spal som zle."
     },
     {
      "es": "Me siento mal.",
      "sk": "Je mi zle."
     },
     {
      "es": "No te oí bien.",
      "sk": "Zle som ťa počul."
     }
    ],
    "icon": "😣"
   },
   {
    "sk": "tak",
    "es": "así; entonces",
    "ex": [
     {
      "es": "¿Entonces, vamos?",
      "sk": "Tak čo, ideme?"
     },
     {
      "es": "¡Bueno, adiós!",
      "sk": "Tak dovidenia!"
     },
     {
      "es": "No lo hagas así.",
      "sk": "Nerob to tak."
     }
    ],
    "icon": "🤷"
   }
  ]
 },
 {
  "id": "es-prepositions",
  "level": "A1",
  "icon": "📦",
  "title": {
   "sk": "Kde je to? (predložky)",
   "es": "¿Dónde está? (preposiciones)"
  },
  "cards": [
   {
    "sk": "v",
    "es": "en",
    "ex": [
     {
      "es": "Estoy en la tienda.",
      "sk": "Som v obchode."
     },
     {
      "es": "Estamos en el tranvía.",
      "sk": "Sme v električke."
     },
     {
      "es": "Nací en Argentina.",
      "sk": "Narodil som sa v Argentíne."
     }
    ],
    "icon": "📦",
    "icon2": "⬇️"
   },
   {
    "sk": "na",
    "es": "en; sobre",
    "ex": [
     {
      "es": "El libro está sobre la mesa.",
      "sk": "Kniha je na stole."
     },
     {
      "es": "Voy al correo.",
      "sk": "Idem na poštu."
     },
     {
      "es": "Las llaves están en la mesa.",
      "sk": "Kľúče sú na stole."
     }
    ],
    "icon": "📦",
    "icon2": "⬆️"
   },
   {
    "sk": "do",
    "es": "a; hacia",
    "ex": [
     {
      "es": "Voy a la escuela.",
      "sk": "Idem do školy."
     },
     {
      "es": "Vamos a Viena en tren.",
      "sk": "Ideme do Viedne vlakom."
     },
     {
      "es": "Pon la leche en el refrigerador.",
      "sk": "Daj mlieko do chladničky."
     }
    ],
    "icon": "🚪",
    "icon2": "➡️"
   },
   {
    "sk": "z",
    "es": "de; desde",
    "ex": [
     {
      "es": "Soy de Argentina.",
      "sk": "Som z Argentíny."
     },
     {
      "es": "Volví del trabajo.",
      "sk": "Vrátil som sa z práce."
     },
     {
      "es": "El vaso es de vidrio.",
      "sk": "Pohár je zo skla."
     }
    ],
    "icon": "🚪",
    "icon2": "⬅️"
   },
   {
    "sk": "s",
    "es": "con",
    "ex": [
     {
      "es": "Café con leche.",
      "sk": "Kávu s mliekom."
     },
     {
      "es": "Voy al cine con un amigo.",
      "sk": "Idem do kina s kamarátom."
     },
     {
      "es": "Un panecillo con queso, por favor.",
      "sk": "Rožok so syrom, prosím."
     }
    ],
    "icon": "➕"
   },
   {
    "sk": "bez",
    "es": "sin",
    "ex": [
     {
      "es": "Vengo sin auto.",
      "sk": "Prídem bez auta."
     },
     {
      "es": "Café sin azúcar, por favor.",
      "sk": "Kávu bez cukru, prosím."
     },
     {
      "es": "Sin ti no funciona.",
      "sk": "Bez teba to nejde."
     }
    ],
    "icon": "➖"
   },
   {
    "sk": "pre",
    "es": "para",
    "ex": [
     {
      "es": "Esto es para ti.",
      "sk": "To je pre teba."
     },
     {
      "es": "Aquí hay una carta para usted.",
      "sk": "Je tu list pre vás."
     },
     {
      "es": "Compré un regalo para mi mamá.",
      "sk": "Kúpil som darček pre mamu."
     }
    ],
    "icon": "💝"
   },
   {
    "sk": "od",
    "es": "de; desde",
    "ex": [
     {
      "es": "Tengo una carta de mamá.",
      "sk": "Mám list od mamy."
     },
     {
      "es": "Trabajo de nueve a cinco.",
      "sk": "Pracujem od deviatej do piatej."
     },
     {
      "es": "Recibí un mensaje de mi jefe.",
      "sk": "Dostal som správu od šéfa."
     }
    ],
    "icon": "📤"
   },
   {
    "sk": "k",
    "es": "a; hacia",
    "ex": [
     {
      "es": "Voy al médico.",
      "sk": "Idem k lekárovi."
     },
     {
      "es": "¿Vienes a cenar a casa?",
      "sk": "Prídeš k nám na večeru?"
     },
     {
      "es": "Me tomo un café con el almuerzo.",
      "sk": "Kávu si dám k obedu."
     }
    ],
    "icon": "🧲"
   },
   {
    "sk": "pri",
    "es": "junto a; cerca de",
    "ex": [
     {
      "es": "Vivo junto al parque.",
      "sk": "Bývam pri parku."
     },
     {
      "es": "Estoy sentado junto a la ventana.",
      "sk": "Sedím pri okne."
     },
     {
      "es": "Mientras como no miro el teléfono.",
      "sk": "Pri jedle nepozerám do telefónu."
     }
    ],
    "icon": "📌"
   },
   {
    "sk": "pred",
    "es": "delante de; antes de",
    "ex": [
     {
      "es": "Nos vemos delante del cine.",
      "sk": "Stretneme sa pred kinom."
     },
     {
      "es": "Delante de la casa hay un auto.",
      "sk": "Pred domom stojí auto."
     },
     {
      "es": "Antes de dormir leo.",
      "sk": "Pred spaním čítam."
     }
    ],
    "icon": "⏮️"
   },
   {
    "sk": "za",
    "es": "detrás de; dentro de",
    "ex": [
     {
      "es": "Vengo dentro de una hora.",
      "sk": "Prídem za hodinu."
     },
     {
      "es": "Detrás de la casa hay un jardín.",
      "sk": "Za domom je záhrada."
     },
     {
      "es": "Gracias por el café.",
      "sk": "Ďakujem za kávu."
     }
    ],
    "icon": "⏭️"
   },
   {
    "sk": "medzi",
    "es": "entre",
    "ex": [
     {
      "es": "Estoy sentado entre mamá y papá.",
      "sk": "Sedím medzi mamou a otcom."
     },
     {
      "es": "Entre nosotros, no me gusta.",
      "sk": "Medzi nami, nepáči sa mi to."
     },
     {
      "es": "Llego entre las cinco y las seis.",
      "sk": "Prídem medzi piatou a šiestou."
     }
    ],
    "icon": "↔️"
   },
   {
    "sk": "nad",
    "es": "sobre; encima de",
    "ex": [
     {
      "es": "Sobre la ciudad vuela un avión.",
      "sk": "Nad mestom letí lietadlo."
     },
     {
      "es": "Encima de la mesa cuelga una lámpara.",
      "sk": "Nad stolom visí lampa."
     },
     {
      "es": "Vivo encima de una panadería.",
      "sk": "Bývam nad pekárňou."
     }
    ],
    "icon": "🎈"
   },
   {
    "sk": "pod",
    "es": "debajo de",
    "ex": [
     {
      "es": "La gata está debajo de la mesa.",
      "sk": "Mačka je pod stolom."
     },
     {
      "es": "Los zapatos están debajo de la cama.",
      "sk": "Topánky sú pod posteľou."
     },
     {
      "es": "De noche hizo cinco grados bajo cero.",
      "sk": "V noci bolo päť stupňov pod nulou."
     }
    ],
    "icon": "🐈",
    "icon2": "⬇️"
   }
  ]
 },
 {
  "id": "es-school",
  "level": "A1",
  "icon": "🏫",
  "title": {
   "sk": "Škola a učenie",
   "es": "Escuela y estudio"
  },
  "cards": [
   {
    "sk": "kniha",
    "es": "el libro",
    "ex": [
     {
      "es": "Leo un libro interesante.",
      "sk": "Čítam zaujímavú knihu."
     },
     {
      "es": "Saqué un libro de la biblioteca.",
      "sk": "Požičal som si knihu z knižnice."
     },
     {
      "es": "Este libro está en eslovaco.",
      "sk": "Táto kniha je po slovensky."
     }
    ],
    "icon": "📕"
   },
   {
    "sk": "zošit",
    "es": "el cuaderno",
    "ex": [
     {
      "es": "Escribo las palabras en el cuaderno.",
      "sk": "Píšem slová do zošita."
     },
     {
      "es": "Tengo un cuaderno para el vocabulario.",
      "sk": "Mám zošit na slovíčka."
     },
     {
      "es": "Abran los cuadernos.",
      "sk": "Otvorte si zošity."
     }
    ],
    "icon": "📓"
   },
   {
    "sk": "pero",
    "es": "el bolígrafo",
    "ex": [
     {
      "es": "¿Tienes un bolígrafo?",
      "sk": "Máš pero?"
     },
     {
      "es": "El bolígrafo no escribe.",
      "sk": "Pero nepíše."
     },
     {
      "es": "¿Me presta un bolígrafo?",
      "sk": "Môžem si požičať pero?"
     }
    ],
    "icon": "🖊️"
   },
   {
    "sk": "ceruzka",
    "es": "el lápiz",
    "ex": [
     {
      "es": "Escribo con lápiz.",
      "sk": "Píšem ceruzkou."
     },
     {
      "es": "El lápiz se rompió.",
      "sk": "Ceruzka sa zlomila."
     },
     {
      "es": "El niño dibuja con lápices de colores.",
      "sk": "Dieťa kreslí farebnými ceruzkami."
     }
    ],
    "icon": "✏️"
   },
   {
    "sk": "papier",
    "es": "el papel",
    "ex": [
     {
      "es": "Necesito papel.",
      "sk": "Potrebujem papier."
     },
     {
      "es": "El papel va al contenedor azul.",
      "sk": "Papier patrí do modrého kontajnera."
     },
     {
      "es": "Escríbemelo en un papel.",
      "sk": "Napíš mi to na papier."
     }
    ],
    "icon": "📄"
   },
   {
    "sk": "slovo",
    "es": "la palabra",
    "ex": [
     {
      "es": "¿Qué significa esta palabra?",
      "sk": "Čo znamená toto slovo?"
     },
     {
      "es": "No sé pronunciar esta palabra.",
      "sk": "Toto slovo neviem vysloviť."
     },
     {
      "es": "Cada día aprendo diez palabras.",
      "sk": "Každý deň sa učím desať slov."
     }
    ],
    "icon": "🔤"
   },
   {
    "sk": "veta",
    "es": "la oración; la frase",
    "ex": [
     {
      "es": "Escribe una oración.",
      "sk": "Napíš jednu vetu."
     },
     {
      "es": "Lean la primera oración.",
      "sk": "Prečítajte prvú vetu."
     },
     {
      "es": "Esta oración es demasiado larga.",
      "sk": "Táto veta je príliš dlhá."
     }
    ],
    "icon": "📝"
   },
   {
    "sk": "otázka",
    "es": "la pregunta",
    "ex": [
     {
      "es": "Tengo una pregunta.",
      "sk": "Mám otázku."
     },
     {
      "es": "Es una buena pregunta.",
      "sk": "To je dobrá otázka."
     },
     {
      "es": "Respondan las preguntas.",
      "sk": "Odpovedzte na otázky."
     }
    ],
    "icon": "❓",
    "icon2": "🙋"
   },
   {
    "sk": "odpoveď",
    "es": "la respuesta",
    "ex": [
     {
      "es": "¿Sabes la respuesta?",
      "sk": "Poznáš odpoveď?"
     },
     {
      "es": "La respuesta es correcta.",
      "sk": "Odpoveď je správna."
     },
     {
      "es": "Todavía no tengo respuesta de la oficina.",
      "sk": "Ešte nemám odpoveď z úradu."
     }
    ],
    "icon": "💬"
   },
   {
    "sk": "jazyk",
    "es": "el idioma; la lengua",
    "ex": [
     {
      "es": "El eslovaco es un idioma difícil.",
      "sk": "Slovenčina je ťažký jazyk."
     },
     {
      "es": "¿Cuántos idiomas hablas?",
      "sk": "Koľko jazykov hovoríš?"
     },
     {
      "es": "Mi lengua materna es el español.",
      "sk": "Môj materinský jazyk je španielčina."
     }
    ],
    "icon": "🌐"
   },
   {
    "sk": "učiteľ",
    "es": "el profesor / la profesora",
    "ex": [
     {
      "es": "Mi profesor es de Žilina.",
      "sk": "Môj učiteľ je zo Žiliny."
     },
     {
      "es": "El profesor nos dio tarea.",
      "sk": "Učiteľ nám dal domácu úlohu."
     },
     {
      "es": "Mi profesora es muy paciente.",
      "sk": "Moja učiteľka je veľmi trpezlivá."
     }
    ],
    "icon": "🧑‍🏫"
   },
   {
    "sk": "študent",
    "es": "el estudiante / la estudiante",
    "ex": [
     {
      "es": "Soy estudiante.",
      "sk": "Som študent."
     },
     {
      "es": "Los estudiantes tienen descuento.",
      "sk": "Študenti majú zľavu."
     },
     {
      "es": "En el curso hay doce estudiantes.",
      "sk": "V kurze je dvanásť študentov."
     }
    ],
    "icon": "🧑‍🎓"
   },
   {
    "sk": "trieda",
    "es": "la clase",
    "ex": [
     {
      "es": "En la clase hay veinte estudiantes.",
      "sk": "V triede je dvadsať študentov."
     },
     {
      "es": "El aula está en el segundo piso.",
      "sk": "Trieda je na druhom poschodí."
     },
     {
      "es": "Toda la clase va de excursión.",
      "sk": "Celá trieda ide na výlet."
     }
    ],
    "icon": "🏫"
   },
   {
    "sk": "chyba",
    "es": "el error",
    "ex": [
     {
      "es": "Cometí un error.",
      "sk": "Urobil som chybu."
     },
     {
      "es": "No es tu culpa.",
      "sk": "To nie je tvoja chyba."
     },
     {
      "es": "En el examen tuve tres errores.",
      "sk": "V teste som mal tri chyby."
     }
    ],
    "icon": "❌"
   },
   {
    "sk": "lekcia",
    "es": "la lección",
    "ex": [
     {
      "es": "La lección de hoy es sobre la familia.",
      "sk": "Dnešná lekcia je o rodine."
     },
     {
      "es": "En la próxima clase habrá un examen.",
      "sk": "Na budúcej lekcii bude test."
     },
     {
      "es": "Repasen la lección en casa.",
      "sk": "Zopakujte si lekciu doma."
     }
    ],
    "icon": "📘"
   }
  ]
 }
];
