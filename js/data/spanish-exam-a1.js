/*
 * data/spanish-exam-a1.js — A1 mock tests of the Spanish course for Slovak
 * speakers (test 1 since version 0.10.3, tests 2 and 3 since 0.11.1).
 *
 * Format: the DELE A1 of the Instituto Cervantes ("Guía del examen DELE A1",
 * 2019 edition, valid from April 2020; agenda.cervantes.es, read 06-12-2026):
 *   reading    45 min, 4 tasks, 25 questions
 *   listening  25 min, 4 tasks, 25 questions
 *   writing    25 min, 2 tasks (a form, 15-25 words; a short message, 30-40 words)
 *   speaking   10 min (+ 10 min to prepare), 3 tasks (presentation, short
 *              talk, conversation with the examiner)
 * The real exam shows pictures in some listening tasks; here the options are
 * short texts. Matching tasks (notices, ads) are asked as one choice per item.
 *
 * Structure: the same as the Slovak tests (see data/exam-a2.js), read by the
 * shared exam screens (js/screens-exam.js) with the Spanish course's profile:
 *   AppData.spanish.EXAM_TESTS = [ { id, level, number, parts: [ … ] } ]
 * Instructions and checklists are { sk } (the screens are in Slovak); the
 * texts, questions and options are Spanish (neutral Latin American).
 * True/false statements are in a field called `es`. `answer` is the index of
 * the right option (the screens shuffle the options).
 *
 * Depends on: nothing. Used by js/screens-spanish.js (through AppExamEngine).
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  const TEST_1 = {
    id: "es-a1-1",
    level: "A1",
    number: 1,
    parts: [
      // ===== Reading: 45 min, 4 tasks, 25 questions =====
      {
        id: "reading",
        minutes: 45,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Prečítajte si e-mail, ktorý Laura poslala kamarátke, a vyberte správnu odpoveď (5 otázok)." },
            text: "Hola, Marta:\n¿Qué tal? Yo estoy muy bien. Desde enero vivo en Cartagena con mi novio, Andrés. Tenemos un departamento pequeño cerca de la playa, con dos habitaciones y un balcón muy bonito.\nTrabajo en una escuela de idiomas: enseño inglés a niños de lunes a jueves, por la tarde. Los viernes no trabajo y voy a la playa o al mercado.\nAndrés es cocinero en un restaurante del centro. Trabaja mucho, también los sábados, pero el domingo siempre cocina para mí.\nEn marzo es mi cumpleaños. ¿Quieres venir a Cartagena? Puedes dormir en nuestra casa.\nUn beso,\nLaura",
            items: [
              { question: "¿Dónde vive Laura?", options: ["En Cartagena.", "En Bogotá.", "En el centro de la ciudad."], answer: 0 },
              { question: "¿Cómo es su departamento?", options: ["Pequeño, con dos habitaciones.", "Grande, con tres habitaciones.", "Pequeño, sin balcón."], answer: 0 },
              { question: "¿Qué hace Laura los viernes?", options: ["Va a la playa o al mercado.", "Enseña inglés.", "Trabaja en el restaurante."], answer: 0 },
              { question: "¿Quién cocina el domingo?", options: ["Andrés.", "Laura.", "Marta."], answer: 0 },
              { question: "¿Para qué escribe Laura?", options: ["Para invitar a Marta a Cartagena.", "Para buscar trabajo.", "Para vender su departamento."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si oznamy a vyberte správnu odpoveď (6 otázok)." },
            items: [
              { text: "FARMACIA SAN JOSÉ. Abierta todos los días de 9:00 a 21:00.", question: "¿Cuándo está abierta la farmacia?", options: ["Todos los días.", "Solo de lunes a viernes.", "Solo por la mañana."], answer: 0 },
              { text: "PROHIBIDO FUMAR EN TODO EL EDIFICIO.", question: "¿Qué no se puede hacer?", options: ["Fumar.", "Comer.", "Hablar por teléfono."], answer: 0 },
              { text: "Clases de guitarra para principiantes. Martes y jueves, 18:00. Primera clase gratis.", question: "¿Cuánto cuesta la primera clase?", options: ["Nada.", "Diez euros.", "No se sabe."], answer: 0 },
              { text: "El ascensor no funciona. Por favor, use la escalera.", question: "¿Qué hay que hacer?", options: ["Subir por la escalera.", "Esperar el ascensor.", "Llamar por teléfono."], answer: 0 },
              { text: "Biblioteca municipal: cerrada por vacaciones del 1 al 15 de agosto.", question: "¿Cuándo está cerrada la biblioteca?", options: ["La primera mitad de agosto.", "Todo el mes de agosto.", "Los fines de semana."], answer: 0 },
              { text: "Tienda Moda Joven: ¡50 % de descuento en todos los pantalones!", question: "¿Qué es más barato?", options: ["Los pantalones.", "Todas las camisas.", "Los zapatos."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Prečítajte si inzeráty A – F. Ktorý inzerát je najlepší pre každého človeka? (6 otázok)" },
            text: "A. Se alquila habitación en departamento compartido, cerca de la universidad. 250 € al mes.\nB. Restaurante busca camarero para los fines de semana. No es necesaria experiencia.\nC. Curso de cocina italiana: pasta y pizza. Sábados por la mañana.\nD. Vendo bicicleta de montaña, casi nueva. 120 €.\nE. Profesora nativa da clases de inglés a domicilio. Todos los niveles.\nF. Gimnasio Sol: piscina, yoga y clases de baile. Abierto de 7:00 a 22:00.",
            items: [
              { question: "Pedro es estudiante y busca un lugar barato para vivir cerca de la universidad.", options: ["A", "B", "D"], answer: 0 },
              { question: "Ana quiere trabajar el sábado y el domingo para ganar dinero.", options: ["B", "C", "E"], answer: 0 },
              { question: "A Luis le gusta cocinar y quiere aprender a hacer pizza.", options: ["C", "B", "F"], answer: 0 },
              { question: "Carmen quiere ir al trabajo en bicicleta, pero no tiene.", options: ["D", "A", "F"], answer: 0 },
              { question: "Tomás tiene un examen de inglés y quiere estudiar en casa con una profesora.", options: ["E", "C", "B"], answer: 0 },
              { question: "Sofía quiere nadar y bailar después del trabajo.", options: ["F", "E", "D"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Prečítajte si text o Miguelovi a vyberte správnu odpoveď (8 otázok)." },
            text: "Me llamo Miguel y tengo treinta y cinco años. Soy de Bogotá, en Colombia, pero ahora vivo en Bratislava, la capital de Eslovaquia. Trabajo como ingeniero en una empresa de autos.\nMi día empieza muy temprano: me levanto a las seis y media, me ducho y desayuno café con pan. Voy a la oficina en tranvía; el viaje dura veinte minutos. Trabajo de ocho a cuatro y como en la cafetería de la empresa.\nPor la tarde estudio eslovaco dos veces por semana. Es un idioma difícil, pero me gusta mucho. Los fines de semana paseo por el centro o voy a las montañas con mis amigos.\nEn diciembre voy a Colombia para pasar la Navidad con mi familia. Allí hace calor y todos comemos juntos.",
            items: [
              { question: "¿De dónde es Miguel?", options: ["De Colombia.", "De Eslovaquia.", "De México."], answer: 0 },
              { question: "¿Cuál es su profesión?", options: ["Ingeniero.", "Profesor.", "Cocinero."], answer: 0 },
              { question: "¿A qué hora se levanta?", options: ["A las seis y media.", "A las ocho.", "A las siete y media."], answer: 0 },
              { question: "¿Cómo va a la oficina?", options: ["En tranvía.", "En auto.", "A pie."], answer: 0 },
              { question: "¿Dónde come al mediodía?", options: ["En la cafetería de la empresa.", "En casa.", "En un restaurante del centro."], answer: 0 },
              { question: "¿Cuántas veces por semana estudia eslovaco?", options: ["Dos.", "Una.", "Cinco."], answer: 0 },
              { question: "¿Qué piensa del eslovaco?", options: ["Que es difícil, pero le gusta.", "Que es fácil.", "Que no le gusta."], answer: 0 },
              { question: "¿Qué hace en diciembre?", options: ["Viaja a Colombia.", "Va a las montañas.", "Trabaja en Bratislava."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 25 min, 4 tasks, 25 questions =====
      {
        id: "listening",
        minutes: 25,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si päť krátkych rozhovorov (každý dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Perdón, ¿cuánto cuesta este libro?" }, { who: "B", line: "Doce euros." }], question: "¿Cuánto cuesta el libro?", options: ["12 €", "2 €", "20 €"], answer: 0 },
              { audio: [{ who: "A", line: "¿A qué hora sale el tren a Sevilla?" }, { who: "B", line: "A las nueve y cuarto." }], question: "¿A qué hora sale el tren?", options: ["A las 9:15.", "A las 9:45.", "A las 10:15."], answer: 0 },
              { audio: [{ who: "A", line: "¿Qué quieres tomar?" }, { who: "B", line: "Un jugo de naranja, por favor." }], question: "¿Qué quiere tomar?", options: ["Un jugo de naranja.", "Un café.", "Agua."], answer: 0 },
              { audio: [{ who: "A", line: "¿Dónde está mi teléfono?" }, { who: "B", line: "Está en la mesa de la cocina." }], question: "¿Dónde está el teléfono?", options: ["En la cocina.", "En el dormitorio.", "En el auto."], answer: 0 },
              { audio: [{ who: "A", line: "¿Qué tiempo hace hoy en Madrid?" }, { who: "B", line: "Llueve y hace frío." }], question: "¿Qué tiempo hace?", options: ["Llueve y hace frío.", "Hace sol.", "Nieva."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si päť oznamov (každý dvakrát) a vyberte, o čom hovoria." },
            items: [
              { audio: [{ who: "A", line: "Señores pasajeros, el vuelo a Lima sale por la puerta número doce." }], question: "¿Dónde se oye este anuncio?", options: ["En un aeropuerto.", "En un supermercado.", "En una escuela."], answer: 0 },
              { audio: [{ who: "A", line: "Hoy, en la sección de frutas, las manzanas cuestan un euro el kilo." }], question: "¿Qué está más barato hoy?", options: ["Las manzanas.", "Las naranjas.", "El pan."], answer: 0 },
              { audio: [{ who: "A", line: "Atención: la biblioteca cierra en diez minutos. Gracias por su visita." }], question: "¿Qué pasa en diez minutos?", options: ["Cierra la biblioteca.", "Empieza una clase.", "Llega un autobús."], answer: 0 },
              { audio: [{ who: "A", line: "Próxima parada: Plaza Mayor. Puede bajar por las dos puertas." }], question: "¿Dónde está la persona que escucha?", options: ["En un autobús.", "En un museo.", "En un hotel."], answer: 0 },
              { audio: [{ who: "A", line: "El museo está abierto de martes a domingo. Los lunes está cerrado." }], question: "¿Qué día está cerrado el museo?", options: ["El lunes.", "El domingo.", "El martes."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Vypočujte si, ako Sofía hovorí o svojej rodine (dvakrát), a doplňte vety (8 otázok)." },
            audio: [
              { who: "B", line: "Hola, me llamo Sofía y tengo veintiocho años." },
              { who: "B", line: "Vivo en Ciudad de México con mi hermano menor, Daniel." },
              { who: "B", line: "Daniel tiene diecinueve años y estudia música en la universidad." },
              { who: "B", line: "Mis padres viven en Puebla, una ciudad cerca de la capital." },
              { who: "B", line: "Mi padre es médico y mi madre tiene una panadería." },
              { who: "B", line: "Los domingos comemos todos juntos en casa de mis padres." },
              { who: "B", line: "Yo trabajo en un banco y tengo un gato que se llama Tigre." },
              { who: "B", line: "En verano quiero viajar a España con mi mejor amiga." }
            ],
            items: [
              { question: "Sofía tiene…", options: ["veintiocho años.", "diecinueve años.", "treinta y ocho años."], answer: 0 },
              { question: "Sofía vive con…", options: ["su hermano.", "sus padres.", "su novio."], answer: 0 },
              { question: "Daniel estudia…", options: ["música.", "medicina.", "inglés."], answer: 0 },
              { question: "Los padres de Sofía viven en…", options: ["Puebla.", "Ciudad de México.", "España."], answer: 0 },
              { question: "La madre de Sofía tiene…", options: ["una panadería.", "un banco.", "un restaurante."], answer: 0 },
              { question: "Los domingos la familia…", options: ["come junta.", "viaja.", "trabaja."], answer: 0 },
              { question: "Sofía trabaja en…", options: ["un banco.", "una panadería.", "un hospital."], answer: 0 },
              { question: "En verano Sofía quiere…", options: ["viajar a España.", "comprar un gato.", "estudiar música."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Vypočujte si rozhovor dvoch kamarátov (dvakrát) a vyberte správnu odpoveď (7 otázok)." },
            audio: [
              { who: "A", line: "Hola, Carla. ¿Qué haces este sábado?" },
              { who: "B", line: "Hola, Juan. Por la mañana voy al mercado con mi madre. ¿Por qué?" },
              { who: "A", line: "Porque hay un concierto de jazz en el parque. Es gratis y empieza a las siete de la tarde." },
              { who: "B", line: "¡Qué bien! Me gusta mucho el jazz. ¿Vamos juntos?" },
              { who: "A", line: "Sí, claro. Antes podemos cenar algo. ¿Te gusta la comida mexicana?" },
              { who: "B", line: "Sí, me encanta. Hay un restaurante mexicano nuevo en la calle Sol." },
              { who: "A", line: "Perfecto. Nos vemos a las cinco y media en la puerta del restaurante." },
              { who: "B", line: "De acuerdo. ¿Llamo también a Pablo?" },
              { who: "A", line: "No, Pablo no puede. Trabaja el sábado por la tarde." },
              { who: "B", line: "Bueno, entonces hasta el sábado. ¡Chao!" }
            ],
            items: [
              { question: "Por la mañana Carla va…", options: ["al mercado.", "al parque.", "al trabajo."], answer: 0 },
              { question: "El concierto es…", options: ["en el parque.", "en un restaurante.", "en la calle Sol."], answer: 0 },
              { question: "El concierto cuesta…", options: ["nada.", "cinco euros.", "siete euros."], answer: 0 },
              { question: "El concierto empieza…", options: ["a las siete.", "a las cinco y media.", "a las nueve."], answer: 0 },
              { question: "Antes del concierto van a comer comida…", options: ["mexicana.", "italiana.", "china."], answer: 0 },
              { question: "Juan y Carla se ven…", options: ["a las cinco y media.", "a las siete.", "por la mañana."], answer: 0 },
              { question: "Pablo no va porque…", options: ["trabaja.", "está enfermo.", "no le gusta el jazz."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Writing: 25 min, 2 tasks =====
      {
        id: "writing",
        minutes: 25,
        tasks: [
          {
            kind: "write",
            instruction: {
              sk: "Úloha 1. Chcete sa zapísať do kurzu španielčiny. Napíšte svoje údaje ako vo formulári: meno a priezvisko, národnosť, vek, mesto, povolanie, jazyky, ktorými hovoríte, a prečo sa chcete učiť po španielsky."
            },
            minWords: 15,
            maxWords: 25,
            checklist: [
              { sk: "Napísal(a) som meno, národnosť a vek." },
              { sk: "Napísal(a) som mesto a povolanie." },
              { sk: "Napísal(a) som, akými jazykmi hovorím." },
              { sk: "Napísal(a) som, prečo sa chcem učiť po španielsky." }
            ],
            model: "Nombre: Jana Kováčová\nNacionalidad: eslovaca\nEdad: 30 años\nCiudad: Bratislava\nProfesión: enfermera\nIdiomas: eslovaco, inglés y un poco de alemán\nQuiero aprender español para viajar a México."
          },
          {
            kind: "write",
            instruction: {
              sk: "Úloha 2. Vaša kamarátka Lucía z Mexika vás príde navštíviť do Bratislavy. Napíšte jej e-mail (30 – 40 slov): pozdravte ju, napíšte, kde bývate, čo môžete spolu robiť a kedy sa stretnete."
            },
            minWords: 30,
            maxWords: 40,
            checklist: [
              { sk: "Pozdravil(a) som a rozlúčil(a) som sa." },
              { sk: "Napísal(a) som, kde bývam." },
              { sk: "Navrhol (navrhla) som, čo môžeme robiť." },
              { sk: "Napísal(a) som, kedy sa stretneme." },
              { sk: "Použil(a) som správne slovesá v prítomnom čase alebo „ir a“." }
            ],
            model: "Hola, Lucía:\n¡Qué bien que vienes a Bratislava! Vivo en un departamento cerca del centro. Podemos visitar el castillo y comer en un restaurante típico. Nos vemos el viernes a las seis en la estación.\nUn abrazo,\nJana"
          }
        ]
      },

      // ===== Speaking: 10 min (+10 min to prepare), 3 tasks =====
      {
        id: "speaking",
        minutes: 20,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Predstavte sa (1 – 2 minúty). Môžete sa pripraviť." },
            topic: "Me presento",
            prompts: ["nombre y apellido", "edad y nacionalidad", "dónde vives", "profesión o estudios", "idiomas que hablas"],
            seconds: 90,
            model: "Hola, me llamo Peter Novák. Tengo cuarenta años y soy eslovaco. Vivo en Bratislava con mi familia. Soy ingeniero y trabajo en una empresa grande. Hablo eslovaco, inglés y un poco de español."
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 2. Hovorte o svojom bežnom dni (2 – 3 minúty). Môžete sa pripraviť." },
            topic: "Mi día",
            prompts: ["¿A qué hora te levantas?", "¿Cómo vas al trabajo o a la escuela?", "¿Qué comes?", "¿Qué haces por la tarde?", "¿Qué haces el fin de semana?"],
            seconds: 150,
            model: "Me levanto a las siete. Desayuno café y pan. Voy al trabajo en tranvía. Trabajo de ocho a cuatro. Al mediodía como en la oficina. Por la tarde voy al gimnasio o leo un libro. El fin de semana paseo con mis amigos o visito a mis padres."
          },
          {
            kind: "questions",
            instruction: { sk: "Úloha 3. Rozhovor so skúšajúcim (3 – 4 minúty). Vypočujte si otázky a odpovedzte celou vetou." },
            items: [
              { question: "¿Con quién vives?", model: "Vivo con mi esposa y mis dos hijos." },
              { question: "¿Qué te gusta hacer en tu tiempo libre?", model: "Me gusta leer y caminar por el bosque." },
              { question: "¿Te gusta tu trabajo?", model: "Sí, me gusta mucho, pero trabajo mucho." },
              { question: "¿Qué haces los domingos?", model: "Los domingos como con mi familia." },
              { question: "¿Por qué estudias español?", model: "Porque quiero viajar a Sudamérica." }
            ]
          }
        ],
        checklist: [
          { sk: "Predstavil(a) som sa: meno, vek, národnosť, mesto a povolanie." },
          { sk: "O svojom dni som hovoril(a) aspoň dve minúty." },
          { sk: "Na otázky som odpovedal(a) celými vetami." },
          { sk: "Použil(a) som správne „ser“, „estar“ a „tener“." },
          { sk: "Hovoril(a) som bez dlhých prestávok." }
        ]
      }
    ]
  };

  window.AppData.spanish = window.AppData.spanish || {};
  // ===== Test 2: travel, shopping and home =====
  const TEST_2 = {
    id: "es-a1-2",
    level: "A1",
    number: 2,
    parts: [
      {
        id: "reading",
        minutes: 45,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Prečítajte si správu, ktorú Diego poslal sestre, a vyberte správnu odpoveď (5 otázok)." },
            text: "Hola, Paula:\nYa estoy en Lima. El viaje en avión fue largo, pero tranquilo. El hotel está en Miraflores, cerca del mar, y mi habitación es pequeña pero muy limpia.\nMañana por la mañana tengo una reunión de trabajo en el centro. Por la tarde quiero visitar el museo de arte y comer ceviche, el plato típico de aquí.\nEl domingo vuelvo a casa. ¿Puedes ir al aeropuerto a buscarme? Llego a las ocho de la noche.\nUn abrazo,\nDiego",
            items: [
              { question: "¿Dónde está Diego?", options: ["En Lima.", "En su casa.", "En el aeropuerto."], answer: 0 },
              { question: "¿Cómo es su habitación?", options: ["Pequeña y limpia.", "Grande y bonita.", "Pequeña y sucia."], answer: 0 },
              { question: "¿Qué hace Diego mañana por la mañana?", options: ["Tiene una reunión de trabajo.", "Visita un museo.", "Va a la playa."], answer: 0 },
              { question: "¿Qué quiere comer?", options: ["Ceviche.", "Pizza.", "Paella."], answer: 0 },
              { question: "¿Qué le pide Diego a Paula?", options: ["Ir a buscarlo al aeropuerto.", "Viajar a Lima.", "Comprarle un regalo."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si oznamy a vyberte správnu odpoveď (6 otázok)." },
            items: [
              { text: "SUPERMERCADO EL SOL. Domingos abierto de 10:00 a 14:00.", question: "¿Cuándo abre el supermercado el domingo?", options: ["Por la mañana.", "Por la noche.", "No abre."], answer: 0 },
              { text: "No se permiten perros en el parque infantil.", question: "¿Quién no puede entrar al parque infantil?", options: ["Los perros.", "Los niños.", "Los padres."], answer: 0 },
              { text: "Se venden entradas para el concierto en la taquilla. Solo efectivo.", question: "¿Cómo se pagan las entradas?", options: ["Con dinero en efectivo.", "Con tarjeta.", "Por internet."], answer: 0 },
              { text: "Hotel Mar Azul: desayuno incluido de 7:00 a 10:00 en el primer piso.", question: "¿Dónde es el desayuno?", options: ["En el primer piso.", "En la habitación.", "En la playa."], answer: 0 },
              { text: "Cerrado por obras. Disculpen las molestias.", question: "¿Por qué está cerrado?", options: ["Porque hacen obras.", "Porque es domingo.", "Porque es de noche."], answer: 0 },
              { text: "Clases de español para extranjeros. Lunes a viernes, de 9:00 a 13:00. Información en la recepción.", question: "¿Dónde se puede pedir información?", options: ["En la recepción.", "En la clase.", "Por teléfono."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Prečítajte si inzeráty A – F. Ktorý inzerát je najlepší pre každého človeka? (6 otázok)" },
            text: "A. Se alquila departamento con dos dormitorios en el centro. 600 € al mes.\nB. Tienda de deportes: zapatillas para correr con 30 % de descuento.\nC. Agencia de viajes: fin de semana en la playa, hotel y bus incluidos.\nD. Se busca persona para cuidar a dos niños por la tarde.\nE. Restaurante vegetariano: menú del día a 9 €.\nF. Taller de bicicletas: arreglamos su bicicleta en una hora.",
            items: [
              { question: "Lucas y su familia buscan un lugar para vivir en la ciudad.", options: ["A", "C", "E"], answer: 0 },
              { question: "Mónica quiere empezar a correr y necesita zapatillas.", options: ["B", "F", "D"], answer: 0 },
              { question: "Raúl quiere descansar dos días cerca del mar.", options: ["C", "A", "E"], answer: 0 },
              { question: "Inés es estudiante y quiere trabajar por la tarde.", options: ["D", "B", "F"], answer: 0 },
              { question: "Pablo no come carne y busca un lugar barato para almorzar.", options: ["E", "C", "A"], answer: 0 },
              { question: "La bicicleta de Teresa no funciona.", options: ["F", "B", "D"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Prečítajte si text o Carmen a vyberte správnu odpoveď (8 otázok)." },
            text: "Me llamo Carmen y soy de Guadalajara, en México. Tengo cuarenta y dos años y soy profesora de matemáticas en una escuela secundaria.\nVivo en una casa con jardín con mi esposo, Ricardo, y nuestros dos hijos, Ana y Tomás. Ana tiene quince años y le gusta mucho dibujar. Tomás tiene diez años y juega al fútbol todos los sábados.\nDe lunes a viernes me levanto a las seis. Voy a la escuela en auto porque está lejos de mi casa. Por la tarde corrijo exámenes y preparo las clases.\nLos domingos vamos a comer a casa de mis padres. Mi madre cocina muy bien y siempre prepara pozole, una sopa típica de mi región.\nEste verano queremos viajar a Cancún. Ricardo prefiere la playa, pero yo prefiero visitar las ruinas mayas.",
            items: [
              { question: "¿De dónde es Carmen?", options: ["De México.", "De España.", "De Argentina."], answer: 0 },
              { question: "¿Qué enseña Carmen?", options: ["Matemáticas.", "Música.", "Inglés."], answer: 0 },
              { question: "¿Cuántos hijos tiene?", options: ["Dos.", "Uno.", "Tres."], answer: 0 },
              { question: "¿Qué le gusta hacer a Ana?", options: ["Dibujar.", "Jugar al fútbol.", "Cocinar."], answer: 0 },
              { question: "¿Cómo va Carmen a la escuela?", options: ["En auto.", "En bus.", "A pie."], answer: 0 },
              { question: "¿Qué hace Carmen por la tarde?", options: ["Corrige exámenes y prepara clases.", "Va al gimnasio.", "Visita a sus padres."], answer: 0 },
              { question: "¿Dónde comen los domingos?", options: ["En casa de los padres de Carmen.", "En un restaurante.", "En la escuela."], answer: 0 },
              { question: "¿Qué prefiere hacer Carmen en Cancún?", options: ["Visitar las ruinas mayas.", "Ir a la playa.", "Comer pozole."], answer: 0 }
            ]
          }
        ]
      },
      {
        id: "listening",
        minutes: 25,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si päť krátkych rozhovorov (každý dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "¿Cuánto cuestan estas manzanas?" }, { who: "B", line: "Dos euros el kilo." }], question: "¿Cuánto cuestan las manzanas?", options: ["2 € el kilo.", "12 € el kilo.", "2 € cada una."], answer: 0 },
              { audio: [{ who: "A", line: "¿A qué hora empieza la película?" }, { who: "B", line: "A las ocho y media." }], question: "¿A qué hora empieza la película?", options: ["A las 8:30.", "A las 8:00.", "A las 9:30."], answer: 0 },
              { audio: [{ who: "A", line: "¿Cómo vas a la universidad?" }, { who: "B", line: "Normalmente en bicicleta." }], question: "¿Cómo va a la universidad?", options: ["En bicicleta.", "En auto.", "En tren."], answer: 0 },
              { audio: [{ who: "A", line: "¿Qué día es tu cumpleaños?" }, { who: "B", line: "El catorce de mayo." }], question: "¿Cuándo es su cumpleaños?", options: ["El 14 de mayo.", "El 4 de mayo.", "El 14 de marzo."], answer: 0 },
              { audio: [{ who: "A", line: "¿Dónde están las llaves?" }, { who: "B", line: "En mi bolso, al lado del celular." }], question: "¿Dónde están las llaves?", options: ["En el bolso.", "En la mesa.", "En el auto."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si päť oznamov (každý dvakrát) a vyberte, o čom hovoria." },
            items: [
              { audio: [{ who: "A", line: "El tren con destino a Valparaíso sale con veinte minutos de retraso." }], question: "¿Qué pasa con el tren?", options: ["Sale más tarde.", "Sale antes.", "No sale hoy."], answer: 0 },
              { audio: [{ who: "A", line: "Señores clientes, la tienda cierra en quince minutos. Por favor, pasen por la caja." }], question: "¿Dónde se oye este anuncio?", options: ["En una tienda.", "En un hospital.", "En un avión."], answer: 0 },
              { audio: [{ who: "A", line: "Mañana va a llover por la mañana y por la tarde va a hacer sol." }], question: "¿Qué tiempo va a hacer mañana por la tarde?", options: ["Sol.", "Lluvia.", "Nieve."], answer: 0 },
              { audio: [{ who: "A", line: "Hoy, en la panadería, el pan integral está a mitad de precio." }], question: "¿Qué está más barato hoy?", options: ["El pan integral.", "Los pasteles.", "La leche."], answer: 0 },
              { audio: [{ who: "A", line: "Estimados pasajeros, prohibido usar el celular durante el despegue." }], question: "¿Dónde está la persona que escucha?", options: ["En un avión.", "En un cine.", "En una clase."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Vypočujte si, ako Andrés hovorí o svojom byte (dvakrát), a doplňte vety (8 otázok)." },
            audio: [
              { who: "A", line: "Hola, soy Andrés y vivo en Buenos Aires desde hace dos años." },
              { who: "A", line: "Mi departamento está en el cuarto piso de un edificio antiguo." },
              { who: "A", line: "Tiene una cocina pequeña, un baño y un dormitorio con mucha luz." },
              { who: "A", line: "Lo mejor es el balcón: desde allí veo un parque muy grande." },
              { who: "A", line: "El edificio no tiene ascensor, así que subo por la escalera." },
              { who: "A", line: "Pago cuatrocientos euros al mes, con la luz y el agua incluidas." },
              { who: "A", line: "Cerca de mi casa hay una parada de metro y un mercado." },
              { who: "A", line: "El año que viene quiero vivir con mi novia en un lugar más grande." }
            ],
            items: [
              { question: "Andrés vive en Buenos Aires desde hace…", options: ["dos años.", "dos meses.", "doce años."], answer: 0 },
              { question: "Su departamento está en el…", options: ["cuarto piso.", "primer piso.", "segundo piso."], answer: 0 },
              { question: "El dormitorio tiene…", options: ["mucha luz.", "dos camas.", "un balcón."], answer: 0 },
              { question: "Desde el balcón ve…", options: ["un parque.", "el mar.", "un mercado."], answer: 0 },
              { question: "En el edificio no hay…", options: ["ascensor.", "escalera.", "vecinos."], answer: 0 },
              { question: "Andrés paga al mes…", options: ["400 €.", "300 €.", "140 €."], answer: 0 },
              { question: "Cerca de su casa hay…", options: ["un metro y un mercado.", "una escuela.", "un hospital."], answer: 0 },
              { question: "El año que viene quiere…", options: ["vivir con su novia.", "comprar un auto.", "volver a su país."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Vypočujte si rozhovor v obchode s oblečením (dvakrát) a vyberte správnu odpoveď (7 otázok)." },
            audio: [
              { who: "A", line: "Buenas tardes, ¿la puedo ayudar?" },
              { who: "B", line: "Sí, busco un suéter para mi papá. Es su cumpleaños el viernes." },
              { who: "A", line: "¿De qué color lo quiere?" },
              { who: "B", line: "Azul o gris. A él no le gustan los colores fuertes." },
              { who: "A", line: "Tenemos este suéter gris. Es de lana y cuesta cuarenta y cinco euros." },
              { who: "B", line: "Es bonito, pero un poco caro. ¿Tiene otro más barato?" },
              { who: "A", line: "Este azul cuesta treinta euros. ¿Qué talla usa su papá?" },
              { who: "B", line: "La mediana. Me llevo el azul. ¿Puedo pagar con tarjeta?" },
              { who: "A", line: "Sí, claro. Y si a su papá no le queda bien, lo puede cambiar en quince días." }
            ],
            items: [
              { question: "La clienta busca un regalo para…", options: ["su papá.", "su hermano.", "su novio."], answer: 0 },
              { question: "El cumpleaños es…", options: ["el viernes.", "el sábado.", "hoy."], answer: 0 },
              { question: "Al papá le gustan los colores…", options: ["azul y gris.", "rojo y amarillo.", "negro y blanco."], answer: 0 },
              { question: "El suéter gris cuesta…", options: ["45 €.", "30 €.", "55 €."], answer: 0 },
              { question: "La clienta compra el suéter…", options: ["azul.", "gris.", "negro."], answer: 0 },
              { question: "La talla del papá es…", options: ["mediana.", "grande.", "pequeña."], answer: 0 },
              { question: "Se puede cambiar el suéter en…", options: ["quince días.", "cinco días.", "un mes."], answer: 0 }
            ]
          }
        ]
      },
      {
        id: "writing",
        minutes: 25,
        tasks: [
          {
            kind: "write",
            instruction: { sk: "Úloha 1. Chcete sa prihlásiť do športového klubu. Napíšte svoje údaje ako vo formulári: meno a priezvisko, dátum narodenia, adresu, telefón, aký šport chcete robiť a kedy máte čas." },
            minWords: 15,
            maxWords: 25,
            checklist: [
              { sk: "Napísal(a) som meno a dátum narodenia." },
              { sk: "Napísal(a) som adresu a telefón." },
              { sk: "Napísal(a) som, aký šport chcem robiť." },
              { sk: "Napísal(a) som, kedy mám čas." }
            ],
            model: "Nombre: Martin Horváth\nFecha de nacimiento: 12 de abril de 1990\nDirección: calle Obchodná 15, Bratislava\nTeléfono: 0905 123 456\nDeporte: natación\nTengo tiempo los martes y jueves por la tarde."
          },
          {
            kind: "write",
            instruction: { sk: "Úloha 2. Ste na dovolenke. Napíšte kamarátovi e-mail (30 – 40 slov): kde ste, aké je počasie, čo robíte každý deň a kedy sa vrátite." },
            minWords: 30,
            maxWords: 40,
            checklist: [
              { sk: "Pozdravil(a) som a rozlúčil(a) som sa." },
              { sk: "Napísal(a) som, kde som a aké je počasie." },
              { sk: "Napísal(a) som, čo robím každý deň." },
              { sk: "Napísal(a) som, kedy sa vrátim." },
              { sk: "Použil(a) som „estar“ pre miesto a „hace“ pre počasie." }
            ],
            model: "Hola, Pedro:\nEstoy en Cartagena, en Colombia. Hace mucho calor y sol. Todos los días voy a la playa por la mañana y por la tarde camino por el centro. Vuelvo el sábado.\nUn abrazo,\nMartin"
          }
        ]
      },
      {
        id: "speaking",
        minutes: 20,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Predstavte sa (1 – 2 minúty). Môžete sa pripraviť." },
            topic: "Me presento",
            prompts: ["nombre y edad", "de dónde eres", "dónde vives y con quién", "tu trabajo o tus estudios", "qué te gusta hacer"],
            seconds: 90,
            model: "Me llamo Zuzana y tengo veintiocho años. Soy de Žilina, en Eslovaquia, pero vivo en Bratislava con mi novio. Trabajo en un banco. Me gusta leer, cocinar y viajar."
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 2. Hovorte o svojom byte alebo dome (2 – 3 minúty). Môžete sa pripraviť." },
            topic: "Mi casa",
            prompts: ["¿Dónde está tu casa?", "¿Cuántas habitaciones tiene?", "¿Cuál es tu lugar favorito?", "¿Qué hay cerca?", "¿Te gusta tu barrio?"],
            seconds: 150,
            model: "Vivo en un departamento en Petržalka. Tiene dos dormitorios, una cocina, un baño y una sala. Mi lugar favorito es el balcón, porque tiene mucha luz. Cerca hay un supermercado, una parada de bus y un parque. Me gusta mi barrio porque es tranquilo."
          },
          {
            kind: "questions",
            instruction: { sk: "Úloha 3. Rozhovor so skúšajúcim (3 – 4 minúty). Vypočujte si otázky a odpovedzte celou vetou." },
            items: [
              { question: "¿Dónde vives?", model: "Vivo en Bratislava, cerca del centro." },
              { question: "¿Cómo es tu barrio?", model: "Es tranquilo y tiene muchos parques." },
              { question: "¿Qué hay en tu cocina?", model: "Hay una mesa, cuatro sillas y un refrigerador." },
              { question: "¿Prefieres la ciudad o el campo?", model: "Prefiero la ciudad, porque hay más cosas para hacer." },
              { question: "¿Adónde quieres viajar?", model: "Quiero viajar a México." }
            ]
          }
        ],
        checklist: [
          { sk: "Predstavil(a) som sa: meno, vek, odkiaľ som a čo robím." },
          { sk: "O svojom byte som hovoril(a) aspoň dve minúty." },
          { sk: "Použil(a) som „hay“ a „está / están“." },
          { sk: "Na otázky som odpovedal(a) celými vetami." },
          { sk: "Hovoril(a) som bez dlhých prestávok." }
        ]
      }
    ]
  };

  // ===== Test 3: work, health and free time =====
  const TEST_3 = {
    id: "es-a1-3",
    level: "A1",
    number: 3,
    parts: [
      {
        id: "reading",
        minutes: 45,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Prečítajte si e-mail, ktorý Sofía poslala novej kolegyni, a vyberte správnu odpoveď (5 otázok)." },
            text: "Hola, Elena:\nBienvenida a la empresa. Mañana es tu primer día. Empezamos a las nueve, pero puedes llegar a las nueve y media. La oficina está en el tercer piso, la puerta 305.\nPrimero vas a conocer al equipo y después te explico el programa de la computadora. Al mediodía comemos juntos en el restaurante de enfrente.\nNo necesitas traer nada, solo tu documento de identidad.\nSi tienes alguna pregunta, me puedes llamar al celular.\nSaludos,\nSofía",
            items: [
              { question: "¿Por qué escribe Sofía?", options: ["Porque Elena empieza a trabajar mañana.", "Porque Elena está enferma.", "Porque quiere invitarla a una fiesta."], answer: 0 },
              { question: "¿A qué hora puede llegar Elena?", options: ["A las 9:30.", "A las 9:00.", "A las 10:30."], answer: 0 },
              { question: "¿Dónde está la oficina?", options: ["En el tercer piso.", "En el primer piso.", "Enfrente del restaurante."], answer: 0 },
              { question: "¿Dónde van a comer?", options: ["En el restaurante de enfrente.", "En la oficina.", "En casa de Sofía."], answer: 0 },
              { question: "¿Qué tiene que traer Elena?", options: ["Su documento de identidad.", "Su computadora.", "La comida."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si oznamy a vyberte správnu odpoveď (6 otázok)." },
            items: [
              { text: "Consultorio del doctor Ruiz. Horario: de lunes a jueves, de 8:00 a 15:00.", question: "¿Qué días trabaja el doctor?", options: ["De lunes a jueves.", "Todos los días.", "Los fines de semana."], answer: 0 },
              { text: "Por favor, apague el celular en la sala de espera.", question: "¿Qué hay que hacer en la sala de espera?", options: ["Apagar el celular.", "Hablar por teléfono.", "Comer."], answer: 0 },
              { text: "Gimnasio Activo: primera semana gratis para nuevos socios.", question: "¿Quién no paga la primera semana?", options: ["Los nuevos socios.", "Los niños.", "Los profesores."], answer: 0 },
              { text: "Reunión de vecinos: jueves a las 19:00 en la entrada del edificio.", question: "¿Dónde es la reunión?", options: ["En la entrada del edificio.", "En un restaurante.", "En la oficina."], answer: 0 },
              { text: "Farmacia de guardia: abierta las 24 horas.", question: "¿Cuándo está abierta la farmacia?", options: ["Siempre, día y noche.", "Solo por la mañana.", "Solo los domingos."], answer: 0 },
              { text: "Se busca camarero con experiencia. Enviar currículum a trabajo@cafeluna.com.", question: "¿Qué hay que enviar?", options: ["El currículum.", "Una foto.", "Dinero."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Prečítajte si inzeráty A – F. Ktorý inzerát je najlepší pre každého človeka? (6 otázok)" },
            text: "A. Clases de yoga para principiantes. Lunes y miércoles a las 7 de la mañana.\nB. Academia de inglés: cursos intensivos en julio.\nC. Dentista: consulta gratis el primer día.\nD. Club de lectura: un libro nuevo cada mes, los viernes en la biblioteca.\nE. Escuela de cocina: aprenda a hacer pan y pasteles.\nF. Taxi Rápido: al aeropuerto en veinte minutos, las 24 horas.",
            items: [
              { question: "A Clara le duele una muela.", options: ["C", "A", "F"], answer: 0 },
              { question: "Jorge quiere hacer ejercicio antes de ir al trabajo.", options: ["A", "D", "E"], answer: 0 },
              { question: "Martina va a trabajar en Londres y necesita aprender rápido.", options: ["B", "D", "C"], answer: 0 },
              { question: "A Felipe le encanta leer y quiere conocer gente.", options: ["D", "B", "A"], answer: 0 },
              { question: "Rosa quiere preparar un pastel para el cumpleaños de su hijo.", options: ["E", "C", "F"], answer: 0 },
              { question: "Iván tiene un vuelo a las cinco de la mañana.", options: ["F", "A", "B"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Prečítajte si text o Javierovi a vyberte správnu odpoveď (8 otázok)." },
            text: "Me llamo Javier, tengo veintinueve años y soy enfermero en un hospital de Santiago de Chile. Trabajo por turnos: una semana por la mañana y otra semana por la noche.\nCuando trabajo de noche, duermo por la mañana y por la tarde voy al gimnasio. Me gusta mucho nadar y también juego al básquetbol con mis amigos los miércoles.\nNo tengo auto. Voy al hospital en metro porque es rápido y barato.\nMi trabajo es difícil, pero me gusta porque ayudo a las personas. Mis compañeros son muy simpáticos.\nEn mis vacaciones quiero aprender a esquiar. En Chile hay montañas muy altas y mucha nieve en invierno, en julio y agosto.",
            items: [
              { question: "¿Cuál es la profesión de Javier?", options: ["Enfermero.", "Médico.", "Profesor."], answer: 0 },
              { question: "¿Cómo trabaja Javier?", options: ["Por turnos.", "Solo por la mañana.", "Solo los fines de semana."], answer: 0 },
              { question: "¿Qué hace por la tarde cuando trabaja de noche?", options: ["Va al gimnasio.", "Duerme.", "Va al hospital."], answer: 0 },
              { question: "¿Qué deporte practica los miércoles?", options: ["Básquetbol.", "Natación.", "Fútbol."], answer: 0 },
              { question: "¿Cómo va al trabajo?", options: ["En metro.", "En auto.", "A pie."], answer: 0 },
              { question: "¿Por qué le gusta su trabajo?", options: ["Porque ayuda a las personas.", "Porque gana mucho dinero.", "Porque es fácil."], answer: 0 },
              { question: "¿Qué quiere aprender?", options: ["A esquiar.", "A nadar.", "A cocinar."], answer: 0 },
              { question: "¿Cuándo hay nieve en Chile?", options: ["En julio y agosto.", "En diciembre.", "Todo el año."], answer: 0 }
            ]
          }
        ]
      },
      {
        id: "listening",
        minutes: 25,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si päť krátkych rozhovorov (každý dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "¿Qué te duele?" }, { who: "B", line: "Me duele mucho la cabeza." }], question: "¿Qué le duele?", options: ["La cabeza.", "El estómago.", "La espalda."], answer: 0 },
              { audio: [{ who: "A", line: "¿A qué hora sales del trabajo?" }, { who: "B", line: "A las cinco y cuarto." }], question: "¿A qué hora sale del trabajo?", options: ["A las 5:15.", "A las 5:45.", "A las 4:15."], answer: 0 },
              { audio: [{ who: "A", line: "¿Qué quieres hacer el sábado?" }, { who: "B", line: "Quiero ir a la montaña con mis amigos." }], question: "¿Adónde quiere ir el sábado?", options: ["A la montaña.", "Al cine.", "A la playa."], answer: 0 },
              { audio: [{ who: "A", line: "¿Cuál es tu número de teléfono?" }, { who: "B", line: "Seis, cinco, dos, ocho, cero, nueve." }], question: "¿Cuál es su número?", options: ["652 809", "625 809", "652 890"], answer: 0 },
              { audio: [{ who: "A", line: "¿Qué tomas en el desayuno?" }, { who: "B", line: "Un té y una tostada con mermelada." }], question: "¿Qué toma en el desayuno?", options: ["Té y una tostada.", "Café con leche.", "Jugo de naranja."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si päť oznamov (každý dvakrát) a vyberte, o čom hovoria." },
            items: [
              { audio: [{ who: "A", line: "Atención: el paciente con el número quince puede pasar a la consulta dos." }], question: "¿Dónde se oye este anuncio?", options: ["En un consultorio médico.", "En un restaurante.", "En un banco."], answer: 0 },
              { audio: [{ who: "A", line: "Esta noche el gimnasio cierra a las nueve, una hora antes de lo normal." }], question: "¿Qué pasa esta noche?", options: ["El gimnasio cierra antes.", "El gimnasio abre más tarde.", "El gimnasio está cerrado."], answer: 0 },
              { audio: [{ who: "A", line: "El curso de fotografía empieza el lunes tres de octubre en el aula siete." }], question: "¿Cuándo empieza el curso?", options: ["El lunes 3 de octubre.", "El martes 3 de octubre.", "El lunes 7 de octubre."], answer: 0 },
              { audio: [{ who: "A", line: "Recuerde: el autobús número doce no pasa por la plaza este fin de semana." }], question: "¿Qué autobús no pasa por la plaza?", options: ["El número 12.", "El número 2.", "El número 20."], answer: 0 },
              { audio: [{ who: "A", line: "Hoy en el restaurante: sopa de verduras, pollo con arroz y fruta de postre." }], question: "¿Qué hay de postre?", options: ["Fruta.", "Helado.", "Pastel."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Vypočujte si, ako Lucía hovorí o svojom víkende (dvakrát), a doplňte vety (8 otázok)." },
            audio: [
              { who: "B", line: "Hola, soy Lucía. Los fines de semana no trabajo y hago muchas cosas." },
              { who: "B", line: "El sábado me levanto tarde, a las diez." },
              { who: "B", line: "Después desayuno con mi hermana en un café del barrio." },
              { who: "B", line: "Por la tarde juego al tenis en el club que está cerca de mi casa." },
              { who: "B", line: "El sábado por la noche voy al cine o a bailar con mis amigos." },
              { who: "B", line: "El domingo por la mañana limpio la casa y voy al mercado." },
              { who: "B", line: "Por la tarde leo un libro o veo una serie en la televisión." },
              { who: "B", line: "Me acuesto temprano, porque el lunes empiezo a trabajar a las ocho." }
            ],
            items: [
              { question: "El sábado Lucía se levanta a las…", options: ["diez.", "ocho.", "doce."], answer: 0 },
              { question: "Desayuna con…", options: ["su hermana.", "su madre.", "su novio."], answer: 0 },
              { question: "Por la tarde juega al…", options: ["tenis.", "fútbol.", "básquetbol."], answer: 0 },
              { question: "El sábado por la noche va…", options: ["al cine o a bailar.", "al teatro.", "a casa de sus padres."], answer: 0 },
              { question: "El domingo por la mañana…", options: ["limpia la casa y va al mercado.", "juega al tenis.", "trabaja."], answer: 0 },
              { question: "El domingo por la tarde…", options: ["lee o ve una serie.", "va al cine.", "cocina para sus amigos."], answer: 0 },
              { question: "El domingo se acuesta…", options: ["temprano.", "muy tarde.", "a las diez de la mañana."], answer: 0 },
              { question: "El lunes empieza a trabajar a las…", options: ["ocho.", "diez.", "nueve."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Vypočujte si telefonický rozhovor v ambulancii (dvakrát) a vyberte správnu odpoveď (7 otázok)." },
            audio: [
              { who: "A", line: "Consultorio de la doctora Gómez, buenos días." },
              { who: "B", line: "Buenos días. Quiero pedir una cita, por favor. Tengo fiebre y me duele la garganta." },
              { who: "A", line: "¿Desde cuándo tiene fiebre?" },
              { who: "B", line: "Desde ayer por la noche." },
              { who: "A", line: "La doctora puede atenderlo hoy a las cuatro de la tarde. ¿Le parece bien?" },
              { who: "B", line: "A las cuatro trabajo. ¿Puede ser más tarde?" },
              { who: "A", line: "Sí, a las seis y media. ¿Cómo se llama?" },
              { who: "B", line: "Daniel Torres." },
              { who: "A", line: "Muy bien, señor Torres. Traiga su tarjeta del seguro médico, por favor." }
            ],
            items: [
              { question: "Daniel llama para…", options: ["pedir una cita.", "cancelar una cita.", "hablar con su esposa."], answer: 0 },
              { question: "A Daniel le duele…", options: ["la garganta.", "la cabeza.", "el estómago."], answer: 0 },
              { question: "Tiene fiebre desde…", options: ["ayer por la noche.", "hace una semana.", "esta mañana."], answer: 0 },
              { question: "A las cuatro Daniel…", options: ["trabaja.", "está en casa.", "come."], answer: 0 },
              { question: "La cita es a las…", options: ["seis y media.", "cuatro.", "cinco y media."], answer: 0 },
              { question: "El apellido de Daniel es…", options: ["Torres.", "Gómez.", "Ruiz."], answer: 0 },
              { question: "Daniel tiene que llevar…", options: ["la tarjeta del seguro médico.", "una receta.", "dinero en efectivo."], answer: 0 }
            ]
          }
        ]
      },
      {
        id: "writing",
        minutes: 25,
        tasks: [
          {
            kind: "write",
            instruction: { sk: "Úloha 1. Hľadáte prácu cez agentúru. Napíšte svoje údaje ako vo formulári: meno a priezvisko, vek, národnosť, povolanie, jazyky, akú prácu hľadáte a kedy môžete pracovať." },
            minWords: 15,
            maxWords: 25,
            checklist: [
              { sk: "Napísal(a) som meno, vek a národnosť." },
              { sk: "Napísal(a) som povolanie a jazyky." },
              { sk: "Napísal(a) som, akú prácu hľadám." },
              { sk: "Napísal(a) som, kedy môžem pracovať." }
            ],
            model: "Nombre: Lucia Novotná\nEdad: 26 años\nNacionalidad: eslovaca\nProfesión: camarera\nIdiomas: eslovaco, inglés y un poco de español\nBusco trabajo en un hotel. Puedo trabajar por la mañana y los fines de semana."
          },
          {
            kind: "write",
            instruction: { sk: "Úloha 2. Ste chorý / chorá a nemôžete prísť na hodinu španielčiny. Napíšte učiteľke správu (30 – 40 slov): ospravedlňte sa, napíšte, čo vám je, čo robíte a kedy prídete znova." },
            minWords: 30,
            maxWords: 40,
            checklist: [
              { sk: "Pozdravil(a) som a ospravedlnil(a) som sa." },
              { sk: "Napísal(a) som, čo mi je („me duele…“, „tengo fiebre“)." },
              { sk: "Napísal(a) som, čo robím (napríklad som doma, idem k lekárovi)." },
              { sk: "Napísal(a) som, kedy prídem znova." },
              { sk: "Rozlúčil(a) som sa." }
            ],
            model: "Hola, profesora Marta:\nLo siento, hoy no puedo ir a clase. Estoy enfermo: tengo fiebre y me duele la garganta. Estoy en casa y esta tarde voy al médico. El jueves voy a clase.\nSaludos,\nPeter"
          }
        ]
      },
      {
        id: "speaking",
        minutes: 20,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Predstavte sa (1 – 2 minúty). Môžete sa pripraviť." },
            topic: "Me presento",
            prompts: ["nombre y apellido", "edad y nacionalidad", "tu familia", "tu trabajo", "tus idiomas"],
            seconds: 90,
            model: "Hola, me llamo Tomáš Kováč. Tengo treinta y cinco años y soy eslovaco. Estoy casado y tengo una hija. Soy programador y trabajo en casa. Hablo eslovaco, inglés y un poco de español."
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 2. Hovorte o svojom voľnom čase (2 – 3 minúty). Môžete sa pripraviť." },
            topic: "Mi tiempo libre",
            prompts: ["¿Qué haces los fines de semana?", "¿Practicas algún deporte?", "¿Qué música o películas te gustan?", "¿Con quién pasas tu tiempo libre?", "¿Qué no te gusta hacer?"],
            seconds: 150,
            model: "Los fines de semana me levanto tarde. El sábado juego al fútbol con mis amigos y por la noche vamos a un bar. Me gustan las películas de acción y la música rock. El domingo paseo con mi familia por el bosque. No me gusta limpiar la casa."
          },
          {
            kind: "questions",
            instruction: { sk: "Úloha 3. Rozhovor so skúšajúcim (3 – 4 minúty). Vypočujte si otázky a odpovedzte celou vetou." },
            items: [
              { question: "¿A qué te dedicas?", model: "Soy programador." },
              { question: "¿Dónde trabajas?", model: "Trabajo en una empresa de software en Bratislava." },
              { question: "¿A qué hora empiezas a trabajar?", model: "Empiezo a trabajar a las ocho y media." },
              { question: "¿Qué haces cuando estás enfermo?", model: "Me quedo en casa y tomo mucho té." },
              { question: "¿Qué deporte te gusta?", model: "Me gusta nadar y andar en bicicleta." }
            ]
          }
        ],
        checklist: [
          { sk: "Predstavil(a) som sa: meno, vek, národnosť, rodina a práca." },
          { sk: "O voľnom čase som hovoril(a) aspoň dve minúty." },
          { sk: "Použil(a) som „me gusta / no me gusta“." },
          { sk: "Na otázky som odpovedal(a) celými vetami." },
          { sk: "Hovoril(a) som bez dlhých prestávok." }
        ]
      }
    ]
  };

  window.AppData.spanish.EXAM_TESTS = [TEST_1, TEST_2, TEST_3];
})();
