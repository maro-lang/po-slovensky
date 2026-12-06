/*
 * data/spanish-exam-a1.js — A1 mock test of the Spanish course for Slovak
 * speakers (version 0.10.3).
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

  const TEST = {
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
  window.AppData.spanish.EXAM_TESTS = [TEST];
})();
