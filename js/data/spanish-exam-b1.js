/*
 * data/spanish-exam-b1.js — B1 mock tests of the Spanish course for Slovak
 * speakers (three tests since version 0.14.2).
 *
 * Format: the DELE B1 of the Instituto Cervantes ("DELE B1: cuadro de
 * especificaciones", 2018; agenda.cervantes.es, read 07-12-2026):
 *   reading    70 min, 5 tasks, 30 questions (6 each):
 *              1) six people (statements of 20-30 words) and nine short texts
 *                 A-I (40-60 words); three texts are left over
 *              2) an informative text (400-450 words), 3-option questions
 *              3) three texts A / B / C (100-120 words each), 6 sentences to match
 *              4) a text (400-450 words) with six gaps and eight fragments A-H
 *              5) a letter or e-mail (150-200 words) with six gaps, 3 options each
 *   listening  40 min, 5 tasks, 30 questions (6 each):
 *              1) six short announcements or messages (40-60 words)
 *              2) a monologue about personal experiences (400-450 words)
 *              3) a radio programme with six short news items (350-400 words)
 *              4) six short anecdotes (50-70 words), matched with 6 of 9 sentences
 *              5) a conversation (250-300 words); 6 sentences: him, her or neither
 *   writing    60 min, 2 tasks: answer to a message of 75-85 words (100-120
 *              words); a text with information and opinion on one of two short
 *              news items of 40-50 words (130-150 words)
 *   speaking   15 min (+15 min to prepare), 4 tasks: short presentation,
 *              conversation about it, description of a photo, a situation
 * Differences with the real exam, said on screen: the photo of speaking task 3
 * is described in Slovak instead of shown, and there is one topic and one
 * photo to choose (the real exam offers two). The word ranges are checked by
 * herramientas/check_spanish_exam_b1.py (criterion C28).
 *
 * Structure: the same as the A1 and A2 tests (data/spanish-exam-a1.js), read
 * by the shared exam screens (js/screens-exam.js) with the course's B1 profile
 * (js/screens-spanish.js). Instructions and checklists are { sk }; texts,
 * questions and options are Spanish (neutral Latin American). `answer` is the
 * index of the right option. Options are shuffled on screen, except in tasks
 * with `fixedOrder: true` (letters A-I / A-H / A-C, the shared list of nine
 * sentences, or him / her / neither), whose options keep their order. In
 * reading task 4 and 5 the gaps are written "(1) ________" in the text.
 *
 * Load after data/spanish-exam-a2.js: the tests are added to
 * AppData.spanish.EXAM_TESTS.
 *
 * Depends on: nothing. Used by js/screens-spanish.js (through AppExamEngine).
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  // ===== Test 1: work, studies and life in the city =====
  const TEST_1 = {
    id: "es-b1-1",
    level: "B1",
    number: 1,
    parts: [
      // ===== Reading: 70 min, 5 tasks, 30 questions (6 each) =====
      {
        id: "reading",
        minutes: 70,
        tasks: [
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 1. Prečítajte si, čo hľadá šesť ľudí, a deväť oznamov o kurzoch a aktivitách (A – I). Ku každému človeku vyberte oznam, ktorý sa k nemu najviac hodí. Tri oznamy sú navyše. (6 otázok)" },
            text: "A. Taller de cerámica para principiantes. Los martes y jueves de 18:00 a 20:00 en el Centro Cultural Norte. Grupos pequeños de ocho personas como máximo, para que el profesor pueda ayudar a cada alumno. El material está incluido en el precio. Al final del curso, cada uno se lleva a casa sus piezas.\n\nB. Club de lectura en inglés. Nos reunimos el primer sábado de cada mes en la cafetería Páginas para comentar una novela. Es necesario tener un nivel intermedio de inglés. La participación es gratuita: solo hay que comprar el libro. Si quieres practicar el idioma y conocer gente, escríbenos.\n\nC. Curso intensivo de fotografía digital durante las dos semanas de vacaciones de invierno, por la mañana. Aprenderás a usar tu cámara en modo manual y a editar tus fotos en la computadora. Hay que traer cámara propia. Las plazas son limitadas, así que reserva pronto en nuestra página web.\n\nD. Clases de cocina saludable para toda la familia. Los domingos por la mañana, padres e hijos preparan juntos platos sencillos con verduras de temporada. Al terminar, comemos todos juntos lo que hemos cocinado. Los niños deben tener al menos seis años. Precio especial para familias con dos niños o más.\n\nE. Grupo de corredores del parque Central. Salimos a correr tres veces por semana a las siete de la mañana, antes de ir al trabajo. Hay grupos para todos los niveles, también para personas que nunca han corrido. No cobramos nada: solo pedimos puntualidad y buen humor.\n\nF. Curso en línea de programación para adultos sin experiencia. Puedes estudiar desde tu casa, a tu propio ritmo y a cualquier hora, porque todas las clases están grabadas. Una vez por semana hay una sesión en directo con el profesor para resolver dudas. Al final recibirás un certificado.\n\nG. El coro del barrio Las Flores busca nuevas voces. Ensayamos los miércoles por la noche en la escuela primaria del barrio. No es necesario saber leer música, pero sí tener ganas de cantar en grupo. En diciembre daremos un concierto en la plaza principal. ¡Te esperamos!\n\nH. Voluntariado en el refugio de animales San Roque. Buscamos personas que puedan pasear a los perros y ayudar con la limpieza los fines de semana. Es necesario ser mayor de dieciocho años y comprometerse al menos tres meses. A cambio, ofrecemos formación y el cariño de los animales.\n\nI. Curso de baile latino para parejas: salsa, bachata y merengue. Los viernes de 20:00 a 21:30 en el gimnasio Movimiento. No hace falta experiencia. Si vienes solo o sola, intentamos encontrarte una pareja de baile, aunque no lo garantizamos. La primera clase es gratis.",
            items: [
              { question: "Ramiro: «Trabajo de lunes a viernes hasta muy tarde y no tengo horarios fijos. Quiero aprender algo nuevo relacionado con la computadora, pero sin tener que ir a ninguna clase».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 5 },
              { question: "Lucía: «Tengo dos hijos de ocho y diez años y queremos hacer una actividad juntos el fin de semana. Además, me gustaría que aprendieran a comer más verduras».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 3 },
              { question: "Andrés: «Me encantan los animales, pero en mi departamento no puedo tener ninguno. Tengo libres los sábados y domingos y me gustaría ayudar de alguna manera».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 7 },
              { question: "Valeria: «Quiero hacer deporte para estar en forma, pero no quiero gastar dinero en un gimnasio. Prefiero hacerlo temprano y al aire libre, con otras personas».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 4 },
              { question: "Tomás: «Hace años que no hablo inglés y lo estoy olvidando. Me gustaría practicarlo de vez en cuando con otras personas, de forma tranquila y sin pagar un curso».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 1 },
              { question: "Marta: «Siempre me han gustado las manualidades. Busco una actividad creativa por la tarde, después del trabajo, en un grupo reducido donde el profesor pueda ayudarme».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si článok o záhradách v mestách a vyberte správnu odpoveď (6 otázok)." },
            text: "Huertos en las azoteas: la nueva vida verde de las ciudades\nHace apenas diez años, muy pocas personas en Bogotá, Lima o Ciudad de México sabían qué era un huerto urbano. Hoy, en cambio, es fácil encontrar tomates, lechugas y hierbas aromáticas creciendo en azoteas, balcones y parques de barrio. Según un estudio de la Universidad Nacional de Colombia, solo en Bogotá existen más de cuatro mil huertos de este tipo, y la cifra sigue aumentando cada año.\n¿Por qué tanta gente ha decidido cultivar sus propios alimentos? Las razones son variadas. Para muchas familias, se trata sobre todo de ahorrar dinero, ya que los precios de la fruta y la verdura han subido bastante en los últimos años. Otras personas buscan comer de forma más sana y saber exactamente de dónde viene lo que ponen en la mesa. Y no faltan quienes simplemente necesitan un lugar tranquilo para desconectarse del ruido y del estrés de la ciudad.\nLos expertos destacan, además, los beneficios para el medio ambiente. Las plantas ayudan a limpiar el aire y reducen la temperatura de los edificios en verano, algo muy importante en ciudades donde hace cada vez más calor. También disminuye la contaminación, porque los alimentos no tienen que viajar cientos de kilómetros en camión antes de llegar al consumidor.\nPero quizá el efecto más sorprendente es el social. En muchos barrios, los huertos comunitarios se han convertido en puntos de encuentro entre vecinos que antes ni siquiera se saludaban. Las personas mayores enseñan a los jóvenes a sembrar, y los niños aprenden a respetar la naturaleza mientras juegan. «Antes no conocía a nadie en mi calle; ahora tengo veinte amigos», cuenta Gloria Ramírez, una jubilada de Medellín que dedica tres mañanas por semana a su huerto.\nSin embargo, no todo es tan fácil. Muchos principiantes abandonan el proyecto después de los primeros meses, porque no tienen tiempo o porque las plantas se mueren por falta de cuidados. Por eso, varios municipios ofrecen talleres gratuitos y regalan semillas a quienes quieren empezar. Los especialistas recomiendan comenzar con plantas resistentes, como el perejil o la menta, y no intentar cultivar demasiadas cosas al mismo tiempo.\nEl futuro parece prometedor. Algunos arquitectos ya diseñan edificios con espacios especiales para cultivar, y varias escuelas han incluido el huerto en sus clases de ciencias. Quién sabe: quizá dentro de unos años comprar lechuga en el supermercado sea algo poco común.",
            items: [
              { question: "Según el texto, en Bogotá…", options: ["el número de huertos urbanos aumenta cada año.", "hay menos huertos que hace diez años.", "la universidad tiene cuatro mil huertos."], answer: 0 },
              { question: "Muchas familias tienen un huerto porque…", options: ["quieren gastar menos en comida.", "no hay supermercados en su barrio.", "venden lo que cultivan."], answer: 0 },
              { question: "¿Qué beneficio para el medio ambiente menciona el texto?", options: ["Los edificios están menos calientes en verano.", "En las ciudades hay menos tráfico de autos.", "Los barrios gastan menos agua."], answer: 0 },
              { question: "¿Qué cuenta Gloria Ramírez?", options: ["Gracias al huerto conoció a muchos vecinos.", "Enseña ciencias en una escuela.", "Vende verduras tres mañanas por semana."], answer: 0 },
              { question: "¿Por qué muchos principiantes abandonan su huerto?", options: ["Porque no pueden dedicarle suficiente tiempo.", "Porque los talleres son muy caros.", "Porque no encuentran semillas."], answer: 0 },
              { question: "Los especialistas aconsejan a los principiantes…", options: ["empezar con pocas plantas fáciles de cuidar.", "cultivar muchas verduras distintas a la vez.", "plantar solo tomates y lechugas."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Prečítajte si, ako traja ľudia (A, B, C) rozprávajú o svojej prvej práci. O kom je každá veta? (6 otázok)" },
            text: "A. Ernesto\nMi primer trabajo fue en una heladería de Montevideo, cuando tenía dieciséis años. Trabajaba solo en verano, de tres de la tarde a once de la noche, y terminaba agotado. El dueño era un señor italiano muy serio que me enseñó a preparar helados artesanales. Lo mejor era que podía comer todo el helado que quisiera, aunque después de dos semanas ya no quería ni verlo. Con el dinero que gané me compré mi primera guitarra eléctrica, que todavía conservo. Aprendí que el trabajo duro tiene recompensa y, sobre todo, a tratar con clientes difíciles con una sonrisa, algo que me ha servido mucho en la vida.\n\nB. Natalia\nEmpecé a trabajar a los veintitrés años, después de terminar la carrera de Periodismo. Entré como becaria en un periódico de Quito y, la verdad, al principio me sentía inútil: pasaba el día haciendo fotocopias y llevando cafés. Pero una noche el periodista encargado de los deportes se enfermó y me pidieron escribir la crónica de un partido de fútbol. Yo no sabía casi nada de fútbol, así que llamé a mi papá desde el estadio para que me lo explicara todo. El artículo salió publicado al día siguiente con mi nombre y, tres meses después, me ofrecieron un contrato fijo en la sección de deportes.\n\nC. Joaquín\nYo tuve suerte: mi primer empleo lo conseguí gracias a mi abuela. Ella tenía una pequeña librería en el centro de Lima y, cuando se rompió una pierna, me pidió que la ayudara durante un mes. Yo tenía diecinueve años y estudiaba Ingeniería, así que al principio no me hacía mucha gracia. Sin embargo, descubrí que me encantaba recomendar libros y hablar con los lectores. Al final me quedé tres años trabajando allí por las tardes. Hoy soy ingeniero en una empresa de energía, pero sigo leyendo una novela por semana y, cada vez que entro en una librería, me acuerdo de ella.",
            items: [
              { question: "Consiguió el trabajo por un problema de salud de un familiar.", options: ["A", "B", "C"], answer: 2 },
              { question: "Con su primer sueldo se compró un instrumento musical.", options: ["A", "B", "C"], answer: 0 },
              { question: "Al principio le daban tareas poco interesantes.", options: ["A", "B", "C"], answer: 1 },
              { question: "Necesitó la ayuda de su padre para hacer bien su trabajo.", options: ["A", "B", "C"], answer: 1 },
              { question: "Trabajaba solo durante una estación del año.", options: ["A", "B", "C"], answer: 0 },
              { question: "Su trabajo no tenía nada que ver con lo que estudiaba.", options: ["A", "B", "C"], answer: 2 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 4. Prečítajte si článok, z ktorého sme vybrali šesť viet. Pre každú medzeru (1 – 6) vyberte z ôsmich úryvkov (A – H) ten, ktorý do nej patrí. Dva úryvky sú navyše. (6 otázok)" },
            text: "Cómo preparar una entrevista de trabajo por videollamada\nCada vez más empresas hacen las primeras entrevistas de trabajo a través de la pantalla. Para muchos candidatos esto es una ventaja, porque no tienen que desplazarse ni perder horas en el tráfico. (1) ________. Aquí tienes algunos consejos para que todo salga bien.\nLo primero es revisar la tecnología con tiempo. Comprueba que tu conexión a internet funciona correctamente y que la cámara y el micrófono están bien configurados. (2) ________. Si tienes dudas, pídele a un amigo que haga una llamada de prueba contigo el día anterior.\nEl lugar también es importante. Busca una habitación tranquila, con buena luz y un fondo ordenado y sencillo. Evita sentarte delante de una ventana, porque la luz que entra por detrás hará que tu cara se vea oscura. (3) ________. Si vives con otras personas, avísales de la hora de la entrevista para que no te interrumpan.\nAunque estés en casa, vístete como si fueras a la oficina. No hace falta ponerse traje, pero sí elegir ropa limpia y adecuada para el puesto. (4) ________. Además, vestirte bien te ayudará a sentirte más seguro y a tomarte la situación en serio.\nDurante la conversación, mira a la cámara cuando hables y no a la imagen de la persona que te entrevista: así darás la impresión de que la miras a los ojos. Habla con claridad, sin prisa, y deja que el entrevistador termine sus preguntas antes de responder, ya que a veces la conexión produce pequeños retrasos. (5) ________.\nPrepara las respuestas a las preguntas más habituales: por qué quieres ese trabajo, cuáles son tus puntos fuertes y débiles o qué sabes de la empresa. Ten a mano tu currículum y una hoja con algunas notas, pero no las leas todo el tiempo. Es normal estar nervioso; lo importante es demostrar interés y ser sincero.\nPor último, al terminar la entrevista, da las gracias por la oportunidad. (6) ________. Este pequeño detalle muestra educación y profesionalidad, y puede marcar la diferencia entre dos candidatos con perfiles parecidos.\n\nFragmentos:\nA. Sin embargo, una entrevista en línea también tiene sus propias dificultades\nB. También es buena idea cerrar los programas que no vayas a usar, para que la computadora funcione más rápido\nC. Lo mejor es colocarte frente a ella, de modo que la luz natural ilumine tu cara\nD. Recuerda que el entrevistador te verá, al menos, de la cintura para arriba\nE. Si no entiendes algo porque el sonido se corta, no tengas miedo de pedir que te repitan la pregunta\nF. Unas horas después, puedes enviar un breve correo electrónico para agradecer de nuevo su tiempo\nG. Por eso, muchas empresas prefieren hoy las entrevistas presenciales\nH. En ese caso, es mejor no encender la cámara durante toda la conversación",
            items: [
              { question: "Espacio 1", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
              { question: "Espacio 2", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 1 },
              { question: "Espacio 3", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
              { question: "Espacio 4", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
              { question: "Espacio 5", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
              { question: "Espacio 6", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 5. Prečítajte si e-mail jazykovej škole a pre každú medzeru (1 – 6) vyberte správnu možnosť (6 otázok)." },
            text: "Estimados señores:\nMe dirijo a ustedes para (1) ________ información sobre los cursos de portugués que ofrecen este verano. Vi su anuncio en el periódico de ayer y me (2) ________ mucho interés, porque el próximo año voy a trabajar en una empresa de São Paulo.\nEstudié portugués hace unos años, pero lo he olvidado bastante, así que creo que mi nivel es básico. Me gustaría saber si es necesario hacer una prueba de nivel antes de (3) ________ el curso y cuántos alumnos hay en cada grupo. Además, como trabajo por las mañanas, (4) ________ asistir a clases por la tarde o por la noche.\nTambién quisiera preguntar si ofrecen algún descuento a quienes paguen el curso completo por adelantado. En caso de que (5) ________ posible, les agradecería que me enviaran el formulario de inscripción por correo electrónico.\nQuedo a la espera de su respuesta. (6) ________ de antemano su atención.\nAtentamente,\nCarolina Méndez",
            items: [
              { question: "Espacio 1", options: ["solicitar", "solicito", "solicitara"], answer: 0 },
              { question: "Espacio 2", options: ["despertó", "despertaba", "despierte"], answer: 0 },
              { question: "Espacio 3", options: ["empezar", "empiece", "empezando"], answer: 0 },
              { question: "Espacio 4", options: ["necesitaría", "necesitara", "necesitado"], answer: 0 },
              { question: "Espacio 5", options: ["sea", "es", "será"], answer: 0 },
              { question: "Espacio 6", options: ["Les agradezco", "Les agradecí", "Me agradecen"], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 40 min, 5 tasks, 30 questions (6 each) =====
      {
        id: "listening",
        minutes: 40,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si šesť krátkych hlásení a odkazov (každý dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Atención, señores pasajeros: el tren con destino a Valparaíso, que debía salir a las diez y cuarto desde el andén tres, saldrá con un retraso de aproximadamente veinte minutos por un problema técnico. Les pedimos disculpas por las molestias y les recordamos que la cafetería de la estación está abierta las veinticuatro horas." }], question: "¿Qué pasa con el tren a Valparaíso?", options: ["Saldrá más tarde de lo previsto.", "Saldrá desde otro andén.", "Se ha cancelado por un problema técnico."], answer: 0 },
              { audio: [{ who: "A", line: "Hola, Sofía, soy Martín. Te llamo porque al final no puedo ir al cine esta noche: mi jefe me pidió que terminara un informe para mañana temprano. ¿Qué te parece si vamos el sábado por la tarde? Ya miré la cartelera y la película sigue. Llámame cuando escuches este mensaje, ¿sí?" }], question: "¿Para qué llama Martín?", options: ["Para cambiar el día de una salida.", "Para pedirle ayuda con un informe.", "Para comprar las entradas del cine."], answer: 0 },
              { audio: [{ who: "B", line: "Supermercados Ahorro informa a sus clientes que esta semana, de lunes a jueves, todas las frutas y verduras tienen un treinta por ciento de descuento. Además, por compras superiores a cincuenta dólares, el envío a domicilio es gratuito. Les recordamos que la oferta no es válida para los pedidos hechos a través de nuestra aplicación." }], question: "¿Qué ofrece el supermercado esta semana?", options: ["Frutas y verduras más baratas.", "Envío gratis en todos los pedidos.", "Descuentos en las compras por la aplicación."], answer: 0 },
              { audio: [{ who: "B", line: "Buenas tardes, este es un mensaje de la clínica Santa Ana para la señora Patricia Díaz. Le recordamos que mañana tiene cita con la doctora Ruiz a las nueve. Por favor, venga en ayunas, es decir, sin comer ni beber nada desde la noche anterior, porque le vamos a hacer un análisis de sangre. Gracias." }], question: "¿Qué tiene que hacer la señora Díaz?", options: ["No comer nada antes de la cita.", "Llamar a la doctora esta tarde.", "Cambiar la hora de su cita."], answer: 0 },
              { audio: [{ who: "A", line: "Queridos vecinos: el próximo sábado celebraremos la fiesta anual del barrio en la plaza San Martín, a partir de las cinco de la tarde. Habrá música en vivo, juegos para los niños y comida típica. Les pedimos que cada familia traiga un plato para compartir. Si llueve, la fiesta será en el salón de la parroquia." }], question: "¿Qué se pide a los vecinos?", options: ["Que lleven algo de comer.", "Que ayuden a preparar la plaza.", "Que traigan juegos para los niños."], answer: 0 },
              { audio: [{ who: "B", line: "Hola, Daniel, habla Rosa, de la academia de idiomas. Ya revisamos tu examen de nivel y vas a empezar en el grupo intermedio, los martes y jueves a las siete. Las clases empiezan el lunes que viene, pero antes tienes que pasar por la secretaría para pagar la matrícula y recoger el libro. ¡Nos vemos!" }], question: "¿Qué tiene que hacer Daniel antes de empezar las clases?", options: ["Ir a la secretaría a pagar.", "Hacer un examen de nivel.", "Comprar el libro en una librería."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si, ako Elena rozpráva o veľkej zmene vo svojom živote (dvakrát), a vyberte správnu odpoveď (6 otázok)." },
            audio: [
              { who: "B", line: "Me llamo Elena y hace tres años tomé la decisión más importante de mi vida: dejé mi trabajo en un banco de Buenos Aires y me fui a vivir a un pueblo de la provincia de Córdoba. Mucha gente me pregunta por qué lo hice, y la verdad es que no fue una decisión de un día para otro. Lo pensé durante mucho tiempo y hablé muchísimo con mi familia y con mis amigos antes de dar el paso." },
              { who: "B", line: "Durante casi diez años trabajé en el departamento de créditos. Ganaba bien, pero salía de casa a las siete de la mañana y volvía a las nueve de la noche. Pasaba dos horas diarias en el colectivo y casi no veía a mis amigos. Un día, en una reunión, me di cuenta de que no podía recordar la última vez que había visto un atardecer. Esa noche no pude dormir pensando en eso." },
              { who: "B", line: "Al principio no me animaba a cambiar. Tenía miedo de no encontrar trabajo y de aburrirme lejos de la ciudad. Entonces decidí probar: pedí un mes de vacaciones y alquilé una casita en el pueblo. Ese mes conocí a Martín, un señor que tenía una pequeña quesería y buscaba a alguien que lo ayudara con la administración y las ventas por internet. Me ofreció el trabajo y acepté casi sin pensarlo." },
              { who: "B", line: "Los primeros meses no fueron fáciles. Ganaba la mitad que antes, la casa era muy fría en invierno y extrañaba muchísimo a mi familia. Además, en el pueblo todos se conocen y al principio me miraban como a una extraña. Pero poco a poco me fui adaptando. Me inscribí en el coro de la iglesia, empecé a dar clases de computación a personas mayores y hoy tengo más amigos que nunca." },
              { who: "B", line: "Lo que más valoro es el tiempo. Ahora voy caminando al trabajo, almuerzo en casa y por las tardes cuido mi huerta o salgo a andar en bicicleta por las sierras. También como mucho mejor: casi todo lo que compro lo producen mis vecinos, y sé exactamente de dónde viene. Hasta aprendí a hacer pan y mermeladas." },
              { who: "B", line: "¿Si me arrepiento? Para nada. Claro que a veces extraño los cines, los teatros y los restaurantes de Buenos Aires, pero voy dos o tres veces al año y los disfruto mucho más. Mi consejo para quien esté pensando en hacer algo parecido es que no lo haga de golpe: primero hay que probar y conocer bien el lugar." }
            ],
            items: [
              { question: "¿Dónde trabajaba Elena en Buenos Aires?", options: ["En un banco.", "En una quesería.", "En una escuela de computación."], answer: 0 },
              { question: "¿Qué la hizo pensar en cambiar de vida?", options: ["Darse cuenta de que hacía mucho que no veía un atardecer.", "Un problema con su jefe durante una reunión.", "Perder el colectivo varias veces seguidas."], answer: 0 },
              { question: "Antes de mudarse, Elena…", options: ["pasó un mes de prueba en el pueblo.", "compró una casa en las sierras.", "conoció a Martín en Buenos Aires."], answer: 0 },
              { question: "¿Qué fue difícil para ella al principio?", options: ["Ganar menos dinero que antes.", "Encontrar trabajo en el pueblo.", "Aprender a andar en bicicleta."], answer: 0 },
              { question: "¿Cómo hizo amigos en el pueblo?", options: ["Participando en actividades del pueblo.", "Invitando a los vecinos a su casa.", "Gracias a su familia, que la visitaba a menudo."], answer: 0 },
              { question: "¿Qué consejo da Elena?", options: ["Probar antes de tomar la decisión.", "Cambiar de vida lo antes posible.", "No volver nunca a la ciudad."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Vypočujte si šesť krátkych správ z rozhlasu (každú dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Buenos días, son las ocho y estas son las noticias de Radio Andina. Comenzamos con el tiempo: después de una semana de lluvias intensas, hoy por fin saldrá el sol en casi todo el país. Sin embargo, los meteorólogos advierten que esta noche las temperaturas bajarán mucho en la zona de montaña, donde podría nevar. Se recomienda a los conductores llevar cadenas y evitar viajar de noche." }], question: "¿Qué tiempo se espera esta noche en la montaña?", options: ["Mucho frío y posiblemente nieve.", "Lluvias muy intensas.", "Sol y temperaturas altas."], answer: 0 },
              { audio: [{ who: "A", line: "En la capital, el metro funcionará hasta las dos de la madrugada todos los viernes y sábados a partir del próximo mes. El alcalde explicó que la medida busca reducir el uso del auto por la noche y mejorar la seguridad de los jóvenes que salen a divertirse los fines de semana. Durante esas horas extra, el precio del boleto será el mismo que durante el día." }], question: "¿Qué cambio habrá en el metro?", options: ["Funcionará más horas los fines de semana.", "Será gratis para los jóvenes.", "Cerrará antes por motivos de seguridad."], answer: 0 },
              { audio: [{ who: "A", line: "Una buena noticia para los lectores: la Feria Internacional del Libro abrirá sus puertas el jueves con más de quinientas editoriales de veinte países. Este año el país invitado es Portugal. Los estudiantes que presenten su carné podrán entrar gratis de lunes a miércoles. La feria estará abierta hasta el domingo veinte, todos los días de diez de la mañana a nueve de la noche." }], question: "¿Quiénes pueden entrar gratis a la feria algunos días?", options: ["Los estudiantes.", "Los escritores portugueses.", "Las editoriales extranjeras."], answer: 0 },
              { audio: [{ who: "A", line: "En el ámbito de la salud, un estudio de la universidad estatal revela que los adolescentes pasan, de media, siete horas diarias frente a una pantalla. Los investigadores recomiendan a los padres establecer momentos sin teléfono, especialmente durante las comidas y antes de dormir. Según el estudio, el uso excesivo del celular afecta al sueño y a los resultados escolares." }], question: "¿Qué recomiendan los investigadores?", options: ["Limitar el uso del teléfono en ciertos momentos.", "Prohibir el teléfono a los adolescentes.", "Usar las pantallas solo para estudiar."], answer: 0 },
              { audio: [{ who: "A", line: "Pasamos a los deportes. La selección nacional de fútbol femenino le ganó anoche tres a uno a Brasil en un partido amistoso jugado ante más de cuarenta mil personas. La entrenadora destacó el buen trabajo del equipo y anunció que el próximo partido será en casa, el día quince. Las entradas se pondrán a la venta este viernes por internet." }], question: "¿Qué pasó en el partido de anoche?", options: ["La selección le ganó a Brasil.", "El partido terminó empatado.", "Brasil ganó por dos goles."], answer: 0 },
              { audio: [{ who: "A", line: "Y terminamos con una curiosidad: un perro llamado Canelo recorrió más de doscientos kilómetros para volver a la casa de su familia, que lo había perdido durante unas vacaciones. Según sus dueños, el animal tardó tres semanas en llegar y estaba cansado y muy delgado, pero en buen estado. Ahora descansa feliz en su casa. Esto ha sido todo por hoy. Gracias por acompañarnos." }], question: "¿Qué hizo el perro Canelo?", options: ["Volvió solo a su casa desde muy lejos.", "Se perdió en su propio barrio.", "Ayudó a su familia durante las vacaciones."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 4. Vypočujte si, ako šesť ľudí rozpráva o niečom, čo sa im stalo (každého dvakrát). Ku každému vyberte z deviatich viet tú, ktorá k nemu patrí. Tri vety sú navyše." },
            items: [
              { audio: [{ who: "B", line: "El año pasado viajé a Cartagena con dos amigas. El segundo día fuimos a la playa y, al volver al hotel, me di cuenta de que no tenía el pasaporte. Lo busqué por todas partes, pero nada. Tuve que ir a la embajada y pasar dos días haciendo trámites en vez de disfrutar del mar." }], question: "Persona 1", options: ["Se equivocó de lugar.", "Perdió algo importante durante un viaje.", "Conoció a una persona famosa.", "Llegó tarde a un evento importante.", "Sus compañeros le dieron una sorpresa.", "Tuvo un problema con un aparato.", "Un error le hizo descubrir una afición.", "Se quedó sin dinero.", "Ganó un premio."], answer: 1 },
              { audio: [{ who: "B", line: "El día de mi boda todo estaba perfecto hasta que el taxi que me llevaba a la iglesia se quedó atrapado en un embotellamiento enorme. Llegué cuarenta minutos después de la hora. Por suerte, mi novio me esperó tranquilo y los invitados aplaudieron cuando entré. Ahora lo recordamos y nos reímos muchísimo." }], question: "Persona 2", options: ["Se equivocó de lugar.", "Perdió algo importante durante un viaje.", "Conoció a una persona famosa.", "Llegó tarde a un evento importante.", "Sus compañeros le dieron una sorpresa.", "Tuvo un problema con un aparato.", "Un error le hizo descubrir una afición.", "Se quedó sin dinero.", "Ganó un premio."], answer: 3 },
              { audio: [{ who: "B", line: "Hace unos meses fui a una entrevista de trabajo en el centro. Estaba muy nerviosa y entré en el edificio sin mirar bien el número. Esperé veinte minutos en la recepción hasta que la secretaria me dijo que esa no era la empresa que yo buscaba: era el edificio de al lado. Por suerte, llegué a tiempo." }], question: "Persona 3", options: ["Se equivocó de lugar.", "Perdió algo importante durante un viaje.", "Conoció a una persona famosa.", "Llegó tarde a un evento importante.", "Sus compañeros le dieron una sorpresa.", "Tuvo un problema con un aparato.", "Un error le hizo descubrir una afición.", "Se quedó sin dinero.", "Ganó un premio."], answer: 0 },
              { audio: [{ who: "A", line: "Cuando cumplí diez años en la empresa, pensé que nadie se acordaba. Ese día trabajé normal, sin que nadie me dijera nada. Pero a las cinco, cuando entré en la sala de reuniones, estaban todos mis compañeros con un pastel enorme, globos y un regalo: un viaje de fin de semana para dos personas." }], question: "Persona 4", options: ["Se equivocó de lugar.", "Perdió algo importante durante un viaje.", "Conoció a una persona famosa.", "Llegó tarde a un evento importante.", "Sus compañeros le dieron una sorpresa.", "Tuvo un problema con un aparato.", "Un error le hizo descubrir una afición.", "Se quedó sin dinero.", "Ganó un premio."], answer: 4 },
              { audio: [{ who: "A", line: "Una vez intenté hacer pan en casa siguiendo una receta de internet, pero puse sal en lugar de azúcar y el pan salió horrible. Sin embargo, así descubrí que me encantaba cocinar: empecé a leer libros de cocina, hice un curso y ahora preparo pan casero para toda mi familia cada domingo." }], question: "Persona 5", options: ["Se equivocó de lugar.", "Perdió algo importante durante un viaje.", "Conoció a una persona famosa.", "Llegó tarde a un evento importante.", "Sus compañeros le dieron una sorpresa.", "Tuvo un problema con un aparato.", "Un error le hizo descubrir una afición.", "Se quedó sin dinero.", "Ganó un premio."], answer: 6 },
              { audio: [{ who: "B", line: "El mes pasado estaba en una cafetería de Ciudad de México y en la mesa de al lado había un señor que me parecía conocido. Era un cantante muy famoso de los años noventa. Le pedí una foto, muy nerviosa, y él fue amabilísimo: hasta me firmó una servilleta que todavía tengo guardada." }], question: "Persona 6", options: ["Se equivocó de lugar.", "Perdió algo importante durante un viaje.", "Conoció a una persona famosa.", "Llegó tarde a un evento importante.", "Sus compañeros le dieron una sorpresa.", "Tuvo un problema con un aparato.", "Un error le hizo descubrir una afición.", "Se quedó sin dinero.", "Ganó un premio."], answer: 2 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 5. Vypočujte si rozhovor Diega a Pauly (dvakrát). O kom je každá veta: o Diegovi, o Paule, alebo o nikom z nich? (6 otázok)" },
            audio: [
              { who: "A", line: "Hola, Paula. ¿Qué tal la mudanza? ¿Ya estás instalada en el departamento nuevo?" },
              { who: "B", line: "Hola, Diego. Más o menos. Todavía tengo cajas por todas partes, pero por lo menos ya tengo cama y refrigerador." },
              { who: "A", line: "¿Y qué tal el barrio? Me dijiste que era bastante tranquilo." },
              { who: "B", line: "Sí, muy tranquilo, aunque está un poco lejos del centro. Ahora tardo cuarenta minutos en llegar al trabajo; antes, solo quince." },
              { who: "A", line: "Uf, yo no podría. Yo vivo a cinco minutos de la oficina y voy caminando. Eso sí, pago un alquiler carísimo." },
              { who: "B", line: "Justamente por eso me mudé. El departamento anterior era pequeño y muy caro. Este es más grande, tiene un balcón enorme y además es más barato." },
              { who: "A", line: "¡Qué suerte! Yo llevo meses buscando algo más barato, pero en mi zona todo cuesta muchísimo." },
              { who: "B", line: "Deberías mirar en mi barrio. Hay varios departamentos libres y los precios son bastante razonables." },
              { who: "A", line: "Lo voy a pensar. ¿Y los vecinos? ¿Ya conociste a alguno?" },
              { who: "B", line: "A la señora de al lado. El primer día me trajo un pastel de bienvenida. Es muy simpática, aunque habla muchísimo." },
              { who: "A", line: "Ja, ja. Yo, en cambio, no conozco a ningún vecino, y llevo cuatro años en el edificio." },
              { who: "B", line: "Oye, ¿por qué no vienes el sábado? Voy a hacer una pequeña fiesta para estrenar la casa." },
              { who: "A", line: "Me encantaría, pero el sábado es el cumpleaños de mi sobrino. ¿El domingo no puedes?" },
              { who: "B", line: "El domingo me toca trabajar en la tienda. Bueno, otra vez será. Te mando fotos del balcón." },
              { who: "A", line: "Dale. Y si necesitas ayuda para colgar cuadros o armar muebles, avísame. Tengo todas las herramientas." },
              { who: "B", line: "¡Te tomo la palabra! La semana que viene te llamo." }
            ],
            items: [
              { question: "Se mudó hace poco.", options: ["Diego", "Paula", "Ninguno de los dos"], answer: 1 },
              { question: "Va a pie al trabajo.", options: ["Diego", "Paula", "Ninguno de los dos"], answer: 0 },
              { question: "Ahora paga menos por su vivienda.", options: ["Diego", "Paula", "Ninguno de los dos"], answer: 1 },
              { question: "Tiene problemas con sus vecinos.", options: ["Diego", "Paula", "Ninguno de los dos"], answer: 2 },
              { question: "Tiene una celebración familiar el sábado.", options: ["Diego", "Paula", "Ninguno de los dos"], answer: 0 },
              { question: "Trabaja el domingo.", options: ["Diego", "Paula", "Ninguno de los dos"], answer: 1 }
            ]
          }
        ]
      },

      // ===== Writing: 60 min, 2 tasks =====
      {
        id: "writing",
        minutes: 60,
        tasks: [
          {
            kind: "write",
            instruction: { sk: "Úloha 1. Kamarátka Gabriela vám poslala tento e-mail:\n«¡Hola! ¿Cómo estás? Te escribo porque el mes que viene empiezo a trabajar en una empresa de Bratislava y voy a vivir allí seis meses. Estoy muy contenta, pero también un poco nerviosa, porque no conozco a nadie y no hablo eslovaco. ¿Qué cosas tengo que saber antes de llegar? ¿Dónde me recomiendas buscar alojamiento? ¿Y qué puedo hacer allí en mi tiempo libre, sobre todo los fines de semana? Me encantaría que nos viéramos cuando llegue. Un abrazo, Gabriela»\nOdpovedzte jej (100 – 120 slov): pozdravte ju a povedzte, ako sa máte; poraďte jej, čo má vedieť pred príchodom; odporučte jej, kde hľadať bývanie; navrhnite, čo môže robiť vo voľnom čase; navrhnite stretnutie a rozlúčte sa." },
            minWords: 100,
            maxWords: 120,
            checklist: [
              { sk: "Pozdravil(a) som, napísal(a) som, ako sa mám, a rozlúčil(a) som sa." },
              { sk: "Dal(a) som jej aspoň dve rady, čo má vedieť pred príchodom." },
              { sk: "Odporučil(a) som, kde hľadať bývanie, a povedal(a) som prečo." },
              { sk: "Navrhol (navrhla) som aktivity na voľný čas a konkrétne stretnutie." },
              { sk: "Text má 100 – 120 slov a použil(a) som aspoň jeden konjunktív alebo podmieňovací spôsob." }
            ],
            model: "¡Hola, Gabriela!\nYo estoy muy bien, con mucho trabajo pero contento. ¡Qué buena noticia que vengas a Bratislava! No te preocupes por el idioma: aquí mucha gente joven habla inglés. Te aconsejo que traigas ropa de abrigo, porque en invierno hace mucho frío, y que compres el abono de transporte en cuanto llegues, porque es muy barato.\nPara buscar alojamiento, yo miraría en Staré Mesto o en Ružinov: son barrios tranquilos y bien comunicados. En tu tiempo libre puedes pasear junto al Danubio, visitar el castillo o hacer excursiones a los Pequeños Cárpatos.\n¿Qué te parece si cenamos juntos el primer sábado que estés aquí? Conozco un restaurante típico muy bueno.\nUn abrazo,\nPeter"
          },
          {
            kind: "write",
            instruction: { sk: "Úloha 2. Vyberte si jednu možnosť a napíšte text (130 – 150 slov).\nMožnosť A: Prečítali ste si túto správu:\n«Cada vez más personas trabajan desde casa. Según una encuesta reciente, el cuarenta por ciento de los trabajadores de oficina de la región teletrabaja al menos dos días por semana, y la mayoría dice que no quiere volver a la oficina todos los días. Las empresas, sin embargo, tienen dudas.»\nNapíšte text, v ktorom poviete, či pracujete (alebo študujete) z domu, porovnáte výhody a nevýhody práce z domu, vyjadríte svoj názor a napíšete, ako si predstavujete prácu o desať rokov.\nMožnosť B: Prečítali ste si túto správu:\n«Una ciudad decidió cerrar al tráfico su centro histórico los domingos. Durante todo el día, las calles se llenan de bicicletas, familias, músicos y puestos de comida. Algunos comerciantes están contentos, pero otros se quejan de que venden menos porque sus clientes no pueden llegar en auto.»\nNapíšte text, v ktorom opíšete centrum svojho mesta, poviete, či by ste chceli niečo podobné, uvediete argumenty za a proti a zakončíte vlastným záverom." },
            minWords: 130,
            maxWords: 150,
            checklist: [
              { sk: "Odpovedal(a) som na všetky body zvolenej možnosti." },
              { sk: "Vyjadril(a) som svoj názor a zdôvodnil(a) som ho (creo que…, en mi opinión…)." },
              { sk: "Uviedol (uviedla) som výhody aj nevýhody a spojil(a) som ich spojkami (por un lado…, sin embargo…, además…)." },
              { sk: "Použil(a) som aspoň jeden konjunktív (no creo que…, es importante que…)." },
              { sk: "Text má 130 – 150 slov a jasný záver." }
            ],
            model: "(Možnosť A) Desde hace dos años trabajo desde casa los lunes y los viernes, y los demás días voy a la oficina. Creo que es una combinación perfecta. Por un lado, el teletrabajo tiene muchas ventajas: no pierdo una hora en el tranvía, puedo organizar mejor mi tiempo y, además, me concentro más porque nadie me interrumpe. Por otro lado, también tiene desventajas. A veces me siento solo y es difícil separar el trabajo de la vida privada: termino trabajando hasta muy tarde. Por eso no creo que sea bueno trabajar desde casa todos los días. Es importante que los compañeros se vean en persona, porque así se comunican mejor y nacen nuevas ideas. En mi opinión, dentro de diez años casi nadie irá a la oficina cinco días por semana. Las oficinas serán lugares para reunirse, y el resto del tiempo trabajaremos donde queramos."
          }
        ]
      },

      // ===== Speaking: 15 min (+15 min to prepare), 4 tasks =====
      {
        id: "speaking",
        minutes: 30,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Krátka prezentácia (2 – 3 minúty). Na skutočnej skúške si vyberáte z dvoch tém a máte 15 minút na prípravu úloh 1 a 2. Hovorte o téme a pri tom odpovedzte na otázky." },
            topic: "Aprender idiomas",
            prompts: [
              "¿Qué idiomas hablas y cómo los aprendiste?",
              "¿Qué es lo más difícil para ti cuando aprendes un idioma?",
              "Cuenta una experiencia buena o divertida con un idioma extranjero.",
              "¿Qué consejos le darías a alguien que quiere aprender español?",
              "¿Qué idioma te gustaría aprender en el futuro y por qué?"
            ],
            seconds: 150,
            model: "Hoy quiero hablar de los idiomas, un tema que me apasiona. Mi lengua materna es el eslovaco, y además hablo inglés, alemán y un poco de español. El inglés lo aprendí en la escuela y viendo series; el alemán, porque trabajé dos años en Viena. Lo más difícil para mí es entender a la gente cuando habla rápido, sobre todo por teléfono. Recuerdo que en mi primer viaje a México pedí «un pastel» pensando que era una pasta, y me trajeron un postre enorme. Todos nos reímos mucho. A alguien que quiere aprender español le aconsejaría que escuche música y pódcasts todos los días y que no tenga miedo de equivocarse. Es importante que hable desde el primer día, aunque cometa errores. En el futuro me gustaría aprender portugués, porque me encantaría viajar por Brasil y creo que, con el español, no sería tan difícil."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 2. Rozhovor so skúšajúcim o téme z úlohy 1 (3 – 4 minúty). Vypočujte si jeho otázky a odpovedzte nahlas celými vetami." },
            turns: [
              { line: "Muy interesante. ¿Cuánto tiempo hace que estudias español?", model: "Hace unos dos años. Empecé con una aplicación en el celular y ahora tomo clases dos veces por semana." },
              { line: "¿Y por qué decidiste estudiar español?", model: "Porque me encanta viajar por América Latina y quería hablar con la gente sin necesitar el inglés." },
              { line: "¿Prefieres estudiar solo o con un profesor?", model: "Prefiero con un profesor, porque me corrige y me obliga a hablar. Solo, me cuesta ser constante." },
              { line: "¿Crees que hoy en día es necesario aprender idiomas si existen los traductores automáticos?", model: "Sí, creo que sí. Los traductores ayudan, pero no creo que puedan reemplazar una conversación real. Además, un idioma te abre a otra cultura." },
              { line: "¿Qué harías si tuvieras un año libre para aprender un idioma?", model: "Me iría a vivir a otro país, por ejemplo a Colombia, y trabajaría allí de voluntario para practicar todos los días." },
              { line: "Muchas gracias. Pasamos ahora a la siguiente tarea.", model: "De nada. Muy bien." }
            ]
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 3. Opis fotografie (2 – 3 minúty). Predstavte si túto fotografiu: v obchode s oblečením stojí pri pokladni mladá žena s modrou bundou v rukách a ukazuje predavačke roztrhnutý rukáv. Predavačka sa pozerá na bundu a vyzerá prekvapene. Za ženou čakajú v rade traja ľudia a jeden muž netrpezlivo pozerá na hodinky. V regáloch sú svetre a nohavice. Opíšte fotografiu po španielsky a povedzte, čo sa podľa vás stalo." },
            topic: "En una tienda de ropa",
            prompts: [
              "¿Dónde están estas personas y qué hacen?",
              "¿Cómo son? ¿Qué llevan puesto?",
              "¿Qué crees que ha pasado antes?",
              "¿Cómo se sienten las personas de la foto?",
              "¿Qué crees que va a pasar después?"
            ],
            seconds: 150,
            model: "En la foto se ve una tienda de ropa. En primer plano hay una mujer joven de pelo largo que está en la caja. Tiene en las manos una chaqueta azul y le está mostrando la manga a la vendedora. Creo que la chaqueta está rota: quizá la compró hace unos días y, al usarla, se dio cuenta de que tenía un defecto. La vendedora parece sorprendida; probablemente está pensando qué solución darle. Detrás de la mujer hay una fila de tres personas que están esperando. Un señor de unos cincuenta años mira el reloj; parece que tiene prisa y está un poco molesto. Al fondo se ven estantes con suéteres y pantalones de muchos colores. Creo que al final la vendedora le va a cambiar la chaqueta por otra o le va a devolver el dinero, y la clienta se irá contenta."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 4. Situácia (2 – 3 minúty). Ste žena alebo muž z fotografie. Bundu ste kúpili minulý týždeň, rukáv sa po dvoch dňoch roztrhol a chcete ju vymeniť alebo dostať späť peniaze. Skúšajúci je predavač. Vypočujte si jeho repliky a odpovedzte nahlas." },
            turns: [
              { line: "Buenas tardes. ¿En qué la puedo ayudar?", model: "Buenas tardes. Compré esta chaqueta la semana pasada y, después de usarla dos días, se rompió la manga." },
              { line: "A ver… Sí, es verdad. ¿Tiene usted el recibo?", model: "Sí, aquí lo tiene. La pagué con tarjeta el martes pasado." },
              { line: "Muy bien. Le puedo dar otra chaqueta igual. ¿Le parece bien?", model: "Preferiría que me devolvieran el dinero, porque no quiero que me pase lo mismo." },
              { line: "Entiendo. En ese caso tengo que consultarlo con la encargada. Puede tardar unos minutos.", model: "No hay problema, espero. ¿Le dejo la chaqueta?" },
              { line: "Sí, por favor. La encargada dice que sí: le devolvemos el dinero en su tarjeta en tres días.", model: "Perfecto, muchas gracias. ¿Me podría dar un comprobante de la devolución?" },
              { line: "Claro, aquí lo tiene. Disculpe las molestias.", model: "No se preocupe. Muchas gracias por su ayuda. ¡Hasta luego!" }
            ]
          }
        ],
        checklist: [
          { sk: "V prezentácii som hovoril(a) 2 – 3 minúty a odpovedal(a) som na všetky otázky." },
          { sk: "V rozhovore som odpovedal(a) celými vetami a svoj názor som zdôvodnil(a)." },
          { sk: "Opísal(a) som fotografiu: miesto, ľudí, čo robia, a čo sa podľa mňa stalo (asi…, creo que…)." },
          { sk: "V situácii som vysvetlil(a) problém a zdvorilo som presadil(a), čo chcem (preferiría que…, ¿me podría…?)." },
          { sk: "Hovoril(a) som plynulo, bez dlhých prestávok, a použil(a) som rôzne minulé časy." }
        ]
      }
    ]
  };

  // ===== Test 2: travel, health and the environment =====
  const TEST_2 = {
    id: "es-b1-2",
    level: "B1",
    number: 2,
    parts: [
      // ===== Reading: 70 min, 5 tasks, 30 questions (6 each) =====
      {
        id: "reading",
        minutes: 70,
        tasks: [
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 1. Prečítajte si, čo hľadá šesť ľudí, a deväť ponúk ciest a ubytovania (A – I). Ku každému človeku vyberte ponuku, ktorá sa k nemu najviac hodí. Tri ponuky sú navyše. (6 otázok)" },
            text: "A. Hostal Las Gaviotas, frente al mar en Puerto Escondido. Habitaciones dobles con baño privado y desayuno incluido. Admitimos mascotas sin costo adicional. Estamos a cinco minutos caminando del centro del pueblo y de la estación de autobuses. Descuento del veinte por ciento para estancias de más de una semana.\n\nB. Excursión de un día al volcán Arenal. Salida a las seis de la mañana desde San José en autobús con aire acondicionado. Incluye guía bilingüe, almuerzo típico y entrada a las aguas termales. Se recomienda llevar zapatos cómodos, protector solar y traje de baño.\n\nC. Campamento de verano en la sierra para niños de ocho a catorce años. Dos semanas de deportes, naturaleza y talleres de inglés con monitores titulados. Los padres pueden visitar a sus hijos los domingos. Plazas limitadas: inscripciones abiertas hasta el treinta de mayo.\n\nD. Crucero de lujo por el Caribe: diez días visitando seis islas. Camarotes con balcón, piscinas, espectáculos todas las noches y restaurantes internacionales. Precio especial para parejas que celebran su luna de miel o su aniversario de bodas. Reserve ahora y pague en doce cuotas sin intereses.\n\nE. Ruta en bicicleta por los viñedos de Mendoza. Tres días recorriendo bodegas familiares, con degustación de vinos y comidas regionales. Nivel fácil: el recorrido es casi todo plano. Incluye bicicleta, casco y alojamiento en casas rurales. Grupos de diez personas como máximo.\n\nF. Curso de español y voluntariado en Antigua, Guatemala. Por las mañanas, cuatro horas de clase; por las tardes, ayuda en una escuela del pueblo. Te alojas con una familia local, que también te prepara las comidas. Duración mínima: cuatro semanas.\n\nG. Escapada romántica a un hotel boutique en el centro histórico de Cartagena. Dos noches con cena a la luz de las velas, masaje para dos y paseo en coche de caballos por la ciudad amurallada. Oferta válida solo de lunes a jueves.\n\nH. Caminata de cinco días hasta la Ciudad Perdida, en Colombia. Ruta exigente por la selva, con noches en hamacas y campamentos sencillos. Es necesario estar en buena forma física. Guías locales expertos y comida incluida. No se recomienda para menores de doce años.\n\nI. Departamentos turísticos en Bariloche, a diez minutos de las pistas de esquí. Cocina completamente equipada, calefacción y wifi gratuito. Ideales para familias o grupos de amigos. En temporada alta, la estancia mínima es de cinco noches. Fuera de temporada, ofrecemos un descuento del quince por ciento.",
            items: [
              { question: "Carlos: «Mi esposa y yo cumplimos veinticinco años de casados y queremos celebrarlo con un viaje largo y cómodo, para conocer varios lugares sin tener que hacer y deshacer maletas».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 3 },
              { question: "Sofía: «Quiero mejorar mi español durante mis vacaciones, pero no solo estudiar: también me gustaría hacer algo útil y conocer de verdad cómo vive la gente del lugar».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 5 },
              { question: "Hugo: «Me encanta la aventura y estoy acostumbrado a caminar muchas horas. Busco un viaje difícil, en plena naturaleza, aunque tenga que dormir de forma muy sencilla».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 7 },
              { question: "Inés: «Voy de vacaciones con mi perro y no quiero dejarlo con nadie. Busco un lugar tranquilo cerca de la playa para pasar diez días sin gastar demasiado».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 0 },
              { question: "Raúl: «Somos seis amigos y queremos ir a esquiar una semana. Preferimos un lugar donde podamos cocinar nosotros mismos para no gastar todo en restaurantes».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 8 },
              { question: "Elena: «No soy muy deportista, pero me gusta moverme al aire libre. Me encantaría un viaje tranquilo, en un grupo pequeño, para probar la comida y los productos de la zona».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 4 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si článok o spánku a vyberte správnu odpoveď (6 otázok)." },
            text: "¿Por qué dormimos cada vez menos?\nDormir bien es tan importante para la salud como comer de forma equilibrada o hacer ejercicio. Sin embargo, según la Organización Mundial de la Salud, casi la mitad de la población adulta del mundo no descansa lo suficiente. Los especialistas recomiendan que un adulto duerma entre siete y nueve horas cada noche, pero en muchas ciudades de América Latina la media no llega a seis. Y el problema no afecta solo a los adultos: cada vez más niños y adolescentes duermen menos de lo que necesitan.\nLas causas son muchas. La primera tiene que ver con el ritmo de vida: largas jornadas de trabajo, viajes interminables en transporte público y obligaciones familiares hacen que muchas personas se acuesten tarde y se levanten muy temprano. A esto se suma el estrés, que provoca que la mente siga activa cuando el cuerpo ya está cansado.\nPero los expertos señalan a otro culpable: las pantallas. Teléfonos, tabletas y computadoras emiten una luz azul que engaña al cerebro y le hace creer que todavía es de día. Como consecuencia, el cuerpo produce menos melatonina, la hormona que nos ayuda a dormirnos. «Mucha gente se lleva el celular a la cama y mira videos o redes sociales durante una hora. Después se sorprende de no poder dormir», explica la doctora Ana Lucía Ortiz, especialista en medicina del sueño de un hospital de Santiago de Chile.\nDormir poco tiene consecuencias que van mucho más allá del cansancio. Las personas que descansan mal tienen más problemas de concentración y de memoria, se enferman con más frecuencia y tienen un mayor riesgo de sufrir enfermedades del corazón. Además, la falta de sueño está detrás de muchos accidentes de tráfico y de trabajo.\n¿Qué se puede hacer? La doctora Ortiz propone algunas costumbres sencillas. La más importante es mantener un horario regular, también los fines de semana, porque el cuerpo funciona como un reloj. También aconseja cenar ligero, evitar el café a partir de media tarde y dejar el teléfono fuera del dormitorio. La habitación debe estar oscura, silenciosa y fresca, y la cama debe usarse solo para dormir, no para trabajar ni para comer.\nY si a pesar de todo no conseguimos dormir, lo mejor es no quedarse en la cama dando vueltas. «Es preferible levantarse, ir a otra habitación y leer un libro con una luz suave hasta que vuelva el sueño», recomienda. Si el problema dura más de tres semanas, conviene consultar a un médico.",
            items: [
              { question: "Según el texto, en muchas ciudades latinoamericanas la gente…", options: ["duerme menos de lo recomendado.", "duerme entre siete y nueve horas.", "duerme más que en el resto del mundo."], answer: 0 },
              { question: "¿Qué efecto tiene el estrés, según el artículo?", options: ["La mente no descansa aunque el cuerpo esté cansado.", "Las personas se levantan más tarde.", "El cuerpo produce más melatonina."], answer: 0 },
              { question: "La luz de las pantallas…", options: ["hace que el cuerpo produzca menos melatonina.", "ayuda a dormirse más rápido.", "solo afecta a los niños."], answer: 0 },
              { question: "Según el texto, dormir poco…", options: ["aumenta el riesgo de accidentes.", "mejora la memoria a corto plazo.", "solo provoca cansancio."], answer: 0 },
              { question: "¿Qué recomienda la doctora Ortiz?", options: ["Acostarse a la misma hora todos los días.", "Dormir más los fines de semana.", "Tomar un café después de cenar."], answer: 0 },
              { question: "Si alguien no puede dormirse, debe…", options: ["levantarse y leer en otra habitación.", "quedarse en la cama hasta dormirse.", "ir al médico esa misma noche."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Prečítajte si, ako traja ľudia (A, B, C) rozprávajú o tom, čo robia pre životné prostredie. O kom je každá veta? (6 otázok)" },
            text: "A. Rodrigo\nHace cuatro años vendí mi auto y desde entonces me muevo en bicicleta por Santiago. Al principio mis amigos pensaban que estaba loco, porque la ciudad es enorme y en verano hace muchísimo calor. Pero yo había calculado que gastaba casi un tercio de mi sueldo en gasolina, estacionamiento y reparaciones. Hoy ahorro ese dinero y, además, estoy en mejor forma que nunca: perdí ocho kilos sin hacer dieta. Lo único malo es la lluvia; cuando llueve mucho, tomo el metro. Mi próximo objetivo es convencer a mi empresa de que instale duchas para los empleados que llegamos en bicicleta.\n\nB. Daniela\nEn mi casa intentamos producir la menor cantidad de basura posible. Todo empezó cuando mi hija de nueve años volvió de la escuela preocupada por un documental sobre el plástico en los océanos. Esa misma semana dejamos de comprar agua embotellada y empezamos a ir al mercado con nuestras propias bolsas y frascos de vidrio. Con los restos de fruta y verdura hacemos abono para las plantas del balcón. No siempre es fácil: algunos productos solo se venden envueltos en plástico y a veces pagamos un poco más. Pero hoy sacamos la basura una vez por semana, en lugar de todos los días.\n\nC. Mauricio\nSoy electricista y desde hace dos años organizo, junto con unos vecinos, un «café de reparación» el último sábado de cada mes en el salón del barrio. La gente trae aparatos que no funcionan, ropa rota o bicicletas viejas, y entre todos intentamos arreglarlos gratis mientras tomamos un café. Me di cuenta de que mucha gente tiraba cosas que solo tenían un problema pequeño. Hasta ahora hemos reparado más de seiscientos objetos. Lo que más me gusta es enseñar: no hago las reparaciones solo, sino que le explico a cada persona cómo hacerlo, para que la próxima vez pueda arreglarlo sin ayuda.",
            items: [
              { question: "Su cambio de costumbres empezó gracias a un miembro de su familia.", options: ["A", "B", "C"], answer: 1 },
              { question: "Su salud ha mejorado gracias a su decisión.", options: ["A", "B", "C"], answer: 0 },
              { question: "Comparte sus conocimientos profesionales con otras personas.", options: ["A", "B", "C"], answer: 2 },
              { question: "Reconoce que su opción a veces le cuesta más dinero.", options: ["A", "B", "C"], answer: 1 },
              { question: "En algunas situaciones usa el transporte público.", options: ["A", "B", "C"], answer: 0 },
              { question: "Realiza su actividad con un grupo de personas una vez al mes.", options: ["A", "B", "C"], answer: 2 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 4. Prečítajte si príbeh, z ktorého sme vybrali šesť viet. Pre každú medzeru (1 – 6) vyberte z ôsmich úryvkov (A – H) ten, ktorý do nej patrí. Dva úryvky sú navyše. (6 otázok)" },
            text: "El día que me perdí en la montaña\nSiempre me había gustado caminar por la montaña, pero nunca lo había hecho solo. Aquel sábado de octubre, sin embargo, mis amigos cancelaron la excursión a última hora y decidí ir de todos modos. (1) ________. Al fin y al cabo, conocía el camino al cerro Tunari y el día parecía perfecto.\nSalí de Cochabamba muy temprano, con una mochila pequeña, un poco de agua, unas galletas y una chaqueta ligera. Durante las primeras horas todo fue bien: el sendero estaba bien marcado y el paisaje era espectacular. (2) ________. Me sentía libre y feliz, y no presté atención al reloj.\nHacia las tres de la tarde, cuando ya estaba cerca de la cumbre, el cielo empezó a cambiar. En pocos minutos llegó una niebla tan espesa que no podía ver más allá de cinco metros. (3) ________. Intenté volver por donde había venido, pero todas las piedras me parecían iguales y pronto me di cuenta de que había perdido el sendero.\nSaqué el celular para pedir ayuda, pero no tenía señal. Empezó a hacer mucho frío y yo solo llevaba aquella chaqueta tan fina. (4) ________. Entonces recordé lo que me había enseñado mi abuelo, que había sido guía de montaña: si te pierdes, no sigas caminando sin rumbo; busca un lugar protegido y espera.\nEncontré una roca grande que me protegía del viento y me senté allí. Comí las últimas galletas, me puse toda la ropa que tenía y traté de mantener la calma. Las horas pasaban muy despacio. (5) ________. Nunca había tenido tanto miedo en mi vida.\nCerca de las nueve de la noche, vi unas luces que se movían entre la niebla y oí que alguien gritaba mi nombre. Eran los guardaparques. Mi hermana se había preocupado al ver que no volvía y los había llamado. (6) ________. Me dieron una manta y té caliente, y me acompañaron hasta el refugio.\nDesde entonces sigo yendo a la montaña, pero he aprendido la lección: siempre aviso a alguien de mi ruta, consulto el pronóstico del tiempo y llevo ropa de abrigo, aunque el día parezca perfecto.\n\nFragmentos:\nA. Pensé que no pasaría nada por ir sin compañía\nB. Me detuve varias veces para sacar fotos de los valles y de los pájaros\nC. De repente, el sol y las montañas que me rodeaban desaparecieron\nD. Por primera vez sentí que la situación era realmente peligrosa\nE. Cada pequeño ruido me hacía pensar que alguien venía a buscarme\nF. Como yo le había contado mi plan la noche anterior, sabían más o menos dónde buscarme\nG. Por eso decidí seguir subiendo hasta la cumbre sin parar\nH. Por suerte, llevaba una linterna y un mapa muy detallado",
            items: [
              { question: "Espacio 1", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
              { question: "Espacio 2", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 1 },
              { question: "Espacio 3", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
              { question: "Espacio 4", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
              { question: "Espacio 5", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
              { question: "Espacio 6", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 5. Prečítajte si list čitateľky novinám a pre každú medzeru (1 – 6) vyberte správnu možnosť (6 otázok)." },
            text: "Señor director:\nLe escribo como vecina del barrio Los Álamos para quejarme de la situación del parque Bicentenario. Hace un año, el municipio (1) ________ que iba a renovar los juegos infantiles y a plantar nuevos árboles, pero hasta ahora no se ha hecho nada.\nLos columpios están rotos desde el invierno pasado y, cuando llueve, el parque se convierte en un lago de barro. Muchos padres ya no llevan a sus hijos allí porque tienen miedo de que (2) ________ un accidente. Además, por la noche casi no hay luz, (3) ________ resulta peligroso pasar por allí después de las ocho.\nLos vecinos hemos enviado varias cartas al alcalde, pero nadie nos ha respondido. Por eso hemos decidido escribir a su periódico, con la esperanza de que alguien nos (4) ________.\nCreo que un barrio con tantos niños se merece un lugar seguro donde jugar. Si el municipio no tiene dinero suficiente, los vecinos estamos dispuestos a (5) ________ en la limpieza y en el cuidado del parque.\nLe agradecería mucho que publicara esta carta. (6) ________ un cordial saludo,\nMónica Herrera",
            items: [
              { question: "Espacio 1", options: ["anunció", "anunciaba", "anuncie"], answer: 0 },
              { question: "Espacio 2", options: ["tengan", "tienen", "tendrán"], answer: 0 },
              { question: "Espacio 3", options: ["así que", "aunque", "porque"], answer: 0 },
              { question: "Espacio 4", options: ["escuche", "escucha", "escuchará"], answer: 0 },
              { question: "Espacio 5", options: ["colaborar", "colaboramos", "colaborando"], answer: 0 },
              { question: "Espacio 6", options: ["Reciba", "Recibe", "Recibí"], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 40 min, 5 tasks, 30 questions (6 each) =====
      {
        id: "listening",
        minutes: 40,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si šesť krátkych hlásení a odkazov (každý dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Última llamada para los pasajeros del vuelo cuatrocientos doce de Aerosur con destino a Lima. Por favor, diríjanse inmediatamente a la puerta de embarque número dieciocho. Les recordamos que la puerta se cerrará en diez minutos y que no se permitirá subir al avión a los pasajeros que lleguen tarde." }], question: "¿Qué deben hacer los pasajeros del vuelo a Lima?", options: ["Ir enseguida a la puerta de embarque.", "Esperar diez minutos en la sala.", "Cambiar de puerta de embarque."], answer: 0 },
              { audio: [{ who: "A", line: "Hola, mamá, soy Lucas. Ya llegué a Montevideo y está todo bien. El vuelo se atrasó un poco, pero me estaban esperando en el aeropuerto. Ahora voy al hotel a dejar la maleta y después salgo a cenar con mis compañeros de trabajo. Mañana te llamo con más tiempo. Un beso." }], question: "¿Qué va a hacer Lucas ahora?", options: ["Ir al hotel.", "Cenar en el aeropuerto.", "Volver a llamar a su madre."], answer: 0 },
              { audio: [{ who: "B", line: "El Museo de Ciencias Naturales informa que, a partir de este mes, abrirá también los lunes. Además, el primer domingo de cada mes la entrada será gratuita para todos los visitantes. Recuerde que los grupos escolares deben reservar su visita con al menos quince días de anticipación. ¡Lo esperamos!" }], question: "¿Qué novedad anuncia el museo?", options: ["Abrirá también los lunes.", "Será gratis todos los domingos.", "Los grupos escolares no pagarán."], answer: 0 },
              { audio: [{ who: "B", line: "Hola, Andrea, te llamo del gimnasio Forma. Te cuento que la clase de yoga de los miércoles cambia de horario: a partir de la próxima semana empieza a las siete y media, en lugar de a las seis. Si ese horario no te viene bien, puedes pasarte a la clase de los viernes. Avísanos, por favor." }], question: "¿Por qué llaman a Andrea del gimnasio?", options: ["Para informarle de un cambio de horario.", "Para cancelar la clase de los viernes.", "Para recordarle un pago pendiente."], answer: 0 },
              { audio: [{ who: "A", line: "¿Quieres aprender a nadar este verano? La piscina municipal ofrece cursos para adultos en grupos reducidos, por las mañanas o por las tardes. Los cursos duran un mes y cuestan veinte dólares. Las inscripciones se hacen solo en persona, en la recepción de la piscina, a partir del lunes. ¡No te quedes sin lugar!" }], question: "¿Cómo hay que inscribirse en los cursos?", options: ["Yendo a la piscina.", "Llamando por teléfono.", "A través de internet."], answer: 0 },
              { audio: [{ who: "B", line: "Señores clientes, les informamos que hoy nuestra tienda cerrará a las seis de la tarde por inventario. Mañana abriremos en el horario habitual, de nueve a nueve. Aprovechen las últimas horas de nuestras ofertas: toda la ropa de baño tiene un cincuenta por ciento de descuento. Muchas gracias por su visita." }], question: "¿Qué pasa hoy en la tienda?", options: ["Cierra antes de lo habitual.", "Abre hasta las nueve de la noche.", "Empiezan las ofertas de verano."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si, ako Andrés rozpráva o tom, ako začal behať (dvakrát), a vyberte správnu odpoveď (6 otázok)." },
            audio: [
              { who: "A", line: "Hola, me llamo Andrés y hoy quiero contarles cómo pasé de no hacer nada de deporte a terminar un maratón. Hace cinco años yo era lo que se dice un sedentario: trabajaba ocho horas sentado frente a la computadora, iba a todas partes en auto y los fines de semana los pasaba en el sofá viendo series. Además, comía muy mal: pedía comida rápida casi todas las noches porque no tenía ganas de cocinar." },
              { who: "A", line: "Todo cambió el día que fui al médico por un dolor de espalda. Después de examinarme, la doctora me dijo muy seria que, si seguía así, iba a tener problemas graves de salud antes de los cuarenta años. Me recomendó que hiciera ejercicio al menos tres veces por semana. Esa misma tarde me compré unas zapatillas, aunque no tenía ni idea de cómo empezar. Nunca había corrido en mi vida, ni siquiera en la escuela." },
              { who: "A", line: "Los primeros días fueron horribles. No podía correr ni cinco minutos seguidos sin quedarme sin aire, y al día siguiente me dolían todos los músculos. Pero no me rendí. Descargué una aplicación que alternaba un minuto de carrera con dos de caminata, y poco a poco fui aumentando el tiempo. A los tres meses ya corría media hora sin parar." },
              { who: "A", line: "Lo que más me ayudó fue unirme a un grupo de corredores de mi barrio. Salíamos juntos los martes y los sábados, y entre todos nos animábamos. Allí conocí a Carmen, una señora de sesenta años que había corrido doce maratones. Ella fue quien me convenció de que yo también podía hacerlo. «La edad y el pasado no importan; importa la constancia», me decía siempre." },
              { who: "A", line: "Me preparé durante casi un año. Seguía un plan de entrenamiento muy estricto, cambié mi alimentación y empecé a acostarme más temprano. Hubo momentos difíciles: una lesión en la rodilla me obligó a parar un mes entero y pensé en abandonar." },
              { who: "A", line: "Finalmente llegó el gran día. Corrí el maratón de Buenos Aires en cuatro horas y veinte minutos. Los últimos cinco kilómetros fueron los más duros de mi vida, pero cuando vi a mi familia esperándome en la meta, me olvidé del cansancio y lloré de emoción." },
              { who: "A", line: "Hoy sigo corriendo cuatro veces por semana, aunque ya no pienso tanto en los tiempos. Para mí, correr es la mejor manera de despejar la cabeza después del trabajo. Mi consejo es que empiecen despacio, sin compararse con nadie, y que busquen compañía: solo es mucho más difícil." }
            ],
            items: [
              { question: "¿Cómo era la vida de Andrés hace cinco años?", options: ["No hacía ningún deporte.", "Trabajaba como entrenador.", "Iba al trabajo en bicicleta."], answer: 0 },
              { question: "¿Por qué empezó a correr?", options: ["Porque se lo recomendó una médica.", "Porque quería adelgazar para una boda.", "Porque sus amigos lo invitaron."], answer: 0 },
              { question: "Al principio, Andrés…", options: ["no podía correr ni unos pocos minutos.", "corría media hora sin parar.", "entrenaba con Carmen todos los días."], answer: 0 },
              { question: "¿Qué papel tuvo Carmen?", options: ["Lo animó a correr un maratón.", "Fue su médica.", "Le vendió las zapatillas."], answer: 0 },
              { question: "Durante la preparación, Andrés…", options: ["tuvo que dejar de entrenar por una lesión.", "abandonó el plan de entrenamiento.", "corrió otro maratón más corto."], answer: 0 },
              { question: "¿Qué significa hoy correr para Andrés?", options: ["Una forma de relajarse después del trabajo.", "Una competencia para mejorar sus tiempos.", "Una obligación que le impuso el médico."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Vypočujte si šesť krátkych správ z rozhlasu (každú dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Buenas tardes, estas son las noticias de las dos. El Gobierno anunció hoy que el próximo año se construirán tres nuevos hospitales en el norte del país. Las obras empezarán en marzo y darán trabajo a más de dos mil personas. Según la ministra de Salud, los hospitales estarán listos en un plazo de cuatro años y tendrán, en total, más de seiscientas camas." }], question: "¿Cuándo empezará la construcción de los hospitales?", options: ["En marzo del año que viene.", "Dentro de cuatro años.", "La semana que viene."], answer: 0 },
              { audio: [{ who: "A", line: "En la costa, cientos de voluntarios participaron este fin de semana en una gran jornada de limpieza de playas. En solo dos días recogieron más de cinco toneladas de basura, la mayoría botellas y bolsas de plástico. Los organizadores pidieron a los turistas que se lleven sus residuos cuando vayan a la playa. La próxima jornada de limpieza será en marzo, en los ríos de la región." }], question: "¿Qué pidieron los organizadores?", options: ["Que los turistas no dejen basura en la playa.", "Que vengan más voluntarios el próximo año.", "Que no se vendan botellas de plástico."], answer: 0 },
              { audio: [{ who: "A", line: "Cambiamos de tema. Un grupo de científicos de la Universidad de Costa Rica descubrió una nueva especie de rana en un bosque de la provincia de Limón. El animal mide apenas dos centímetros y es de color amarillo brillante. Los investigadores creen que todavía quedan muchas especies por descubrir en la región, sobre todo en las zonas más altas y más difíciles de explorar." }], question: "¿Qué descubrieron los científicos?", options: ["Un tipo de rana desconocido hasta ahora.", "Un bosque nuevo en Limón.", "Una rana muy grande de color verde."], answer: 0 },
              { audio: [{ who: "A", line: "Malas noticias para los viajeros: a partir del lunes, los pasajes de autobús entre la capital y las principales ciudades del país subirán un quince por ciento. Las empresas de transporte explican que el aumento se debe al precio del combustible. Las asociaciones de consumidores han criticado la medida y piden que se mantengan los descuentos para estudiantes y jubilados." }], question: "¿Por qué suben los pasajes de autobús?", options: ["Porque el combustible está más caro.", "Porque hay más viajeros que antes.", "Porque los consumidores lo pidieron."], answer: 0 },
              { audio: [{ who: "A", line: "En cultura, el famoso grupo de rock Los Cometas anunció que se separa después de treinta años de carrera. Su último concierto será en diciembre en el estadio Nacional, y las entradas se agotaron en menos de una hora. Los músicos explicaron que quieren dedicarse a proyectos personales y pasar más tiempo con sus familias." }], question: "¿Qué pasó con las entradas del último concierto?", options: ["Se vendieron todas muy rápido.", "Todavía se pueden comprar en el estadio.", "Serán gratis para los fanáticos."], answer: 0 },
              { audio: [{ who: "A", line: "Y para terminar, el tiempo: mañana tendremos un día soleado en la mayor parte del país, con temperaturas de hasta treinta y dos grados en la costa. Por la tarde podría haber tormentas aisladas en la zona de la cordillera, así que, si piensan ir a la montaña, lleven un impermeable. Buenas tardes." }], question: "¿Qué recomiendan a quienes vayan a la montaña?", options: ["Llevar ropa para la lluvia.", "No salir por la tarde.", "Ponerse protector solar."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 4. Vypočujte si, ako šesť ľudí rozpráva o niečom, čo sa im stalo (každého dvakrát). Ku každému vyberte z deviatich viet tú, ktorá k nemu patrí. Tri vety sú navyše." },
            items: [
              { audio: [{ who: "B", line: "En mi viaje a Perú, el segundo día empecé a sentirme fatal: tenía dolor de cabeza, no podía respirar bien y me mareaba. Era el mal de altura, porque Cusco está a más de tres mil metros. Pasé dos días en la cama del hotel tomando té de coca antes de poder visitar Machu Picchu." }], question: "Persona 1", options: ["Se lastimó haciendo deporte.", "Tuvo que cambiar sus planes por el tiempo.", "Se enfermó durante unas vacaciones.", "Un desconocido le ayudó.", "Descubrió una comida que ahora le encanta.", "Lo confundieron con otra persona.", "Olvidó una cita importante.", "Tuvo que dormir en un aeropuerto.", "Encontró algo que había perdido hace años."], answer: 2 },
              { audio: [{ who: "A", line: "Hace dos años estaba jugando un partido de fútbol con mis amigos del trabajo y, al intentar quitarle la pelota a otro jugador, me caí mal y me rompí el tobillo. Estuve seis semanas con yeso y tuve que ir a la oficina con muletas. Desde entonces prefiero nadar, que es mucho más tranquilo." }], question: "Persona 2", options: ["Se lastimó haciendo deporte.", "Tuvo que cambiar sus planes por el tiempo.", "Se enfermó durante unas vacaciones.", "Un desconocido le ayudó.", "Descubrió una comida que ahora le encanta.", "Lo confundieron con otra persona.", "Olvidó una cita importante.", "Tuvo que dormir en un aeropuerto.", "Encontró algo que había perdido hace años."], answer: 0 },
              { audio: [{ who: "B", line: "El verano pasado estaba en Bogotá y se me rompió un zapato en plena calle. Un señor que vendía periódicos lo vio, sacó pegamento de su caja y me lo arregló en dos minutos. No quiso cobrarme nada. Todavía me acuerdo de su sonrisa cuando me dijo: «Que le vaya bien»." }], question: "Persona 3", options: ["Se lastimó haciendo deporte.", "Tuvo que cambiar sus planes por el tiempo.", "Se enfermó durante unas vacaciones.", "Un desconocido le ayudó.", "Descubrió una comida que ahora le encanta.", "Lo confundieron con otra persona.", "Olvidó una cita importante.", "Tuvo que dormir en un aeropuerto.", "Encontró algo que había perdido hace años."], answer: 3 },
              { audio: [{ who: "B", line: "Mi novio y yo teníamos todo preparado para hacer un pícnic en el lago el domingo: comida, mantas, juegos… Pero esa mañana empezó a llover muchísimo y tuvimos que quedarnos en casa. Al final pusimos la manta en el suelo de la sala y comimos allí viendo una película. Fue un día muy divertido." }], question: "Persona 4", options: ["Se lastimó haciendo deporte.", "Tuvo que cambiar sus planes por el tiempo.", "Se enfermó durante unas vacaciones.", "Un desconocido le ayudó.", "Descubrió una comida que ahora le encanta.", "Lo confundieron con otra persona.", "Olvidó una cita importante.", "Tuvo que dormir en un aeropuerto.", "Encontró algo que había perdido hace años."], answer: 1 },
              { audio: [{ who: "A", line: "Yo nunca había probado el aguacate porque de pequeño no me gustaba su color. En un viaje a México, una amiga me obligó a probar el guacamole que preparaba su abuela y me pareció delicioso. Ahora lo como casi todos los días en el desayuno, con pan tostado y un poco de limón." }], question: "Persona 5", options: ["Se lastimó haciendo deporte.", "Tuvo que cambiar sus planes por el tiempo.", "Se enfermó durante unas vacaciones.", "Un desconocido le ayudó.", "Descubrió una comida que ahora le encanta.", "Lo confundieron con otra persona.", "Olvidó una cita importante.", "Tuvo que dormir en un aeropuerto.", "Encontró algo que había perdido hace años."], answer: 4 },
              { audio: [{ who: "A", line: "Una vez, en un restaurante, una mujer se acercó a mi mesa, me dio un abrazo enorme y empezó a hablarme de su familia como si me conociera de toda la vida. Después de unos minutos se dio cuenta de que yo no era su primo Federico. ¡Nos reímos muchísimo los dos!" }], question: "Persona 6", options: ["Se lastimó haciendo deporte.", "Tuvo que cambiar sus planes por el tiempo.", "Se enfermó durante unas vacaciones.", "Un desconocido le ayudó.", "Descubrió una comida que ahora le encanta.", "Lo confundieron con otra persona.", "Olvidó una cita importante.", "Tuvo que dormir en un aeropuerto.", "Encontró algo que había perdido hace años."], answer: 5 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 5. Vypočujte si rozhovor Javiera a Lucíe (dvakrát). O kom je každá veta: o Javierovi, o Lucíi, alebo o nikom z nich? (6 otázok)" },
            audio: [
              { who: "A", line: "¡Hola, Lucía! ¡Qué bronceada estás! ¿Fuiste a la playa?" },
              { who: "B", line: "Hola, Javier. Sí, pasé una semana en Punta del Este con mi hermana. Volvimos el domingo." },
              { who: "A", line: "¡Qué envidia! Yo este año no he podido tomarme vacaciones. Tengo tanto trabajo que ni siquiera salgo los fines de semana." },
              { who: "B", line: "Pues deberías descansar un poco, que se te ve cansado. ¿Sigues yendo al gimnasio?" },
              { who: "A", line: "No, lo dejé hace tres meses. No tengo tiempo. Ahora solo camino un poco al mediodía, cuando salgo a almorzar." },
              { who: "B", line: "Algo es algo. Yo empecé a hacer yoga en la playa y me encantó. Ahora quiero buscar una clase aquí en la ciudad." },
              { who: "A", line: "Mi prima da clases de yoga en un centro cerca de la universidad. Si quieres, te paso su número." },
              { who: "B", line: "¡Sí, por favor! ¿Es caro?" },
              { who: "A", line: "No lo sé exactamente, pero creo que la primera clase es gratis. Ella dice que sus grupos son pequeños y muy tranquilos, ideales para principiantes." },
              { who: "B", line: "Perfecto. Oye, ¿y qué vas a hacer en Semana Santa? ¿También vas a trabajar?" },
              { who: "A", line: "No, en Semana Santa me voy a la casa de mis padres, en el campo. Mi mamá ya me llamó tres veces para preguntarme qué quiero comer." },
              { who: "B", line: "¡Qué lindo! Yo me quedo en la ciudad. Tengo que estudiar para un examen de inglés a principios de abril." },
              { who: "A", line: "¿Otro examen? Tú no paras nunca." },
              { who: "B", line: "Bueno, es para un trabajo nuevo. Si apruebo, puedo entrar en una empresa internacional." },
              { who: "A", line: "Seguro que te va muy bien. Te mando el número de mi prima esta noche." },
              { who: "B", line: "Gracias, Javier. ¡Y descansa un poco!" }
            ],
            items: [
              { question: "Estuvo de vacaciones hace poco.", options: ["Javier", "Lucía", "Ninguno de los dos"], answer: 1 },
              { question: "Ha dejado de ir al gimnasio.", options: ["Javier", "Lucía", "Ninguno de los dos"], answer: 0 },
              { question: "Da clases de yoga.", options: ["Javier", "Lucía", "Ninguno de los dos"], answer: 2 },
              { question: "Va a pasar unos días con su familia.", options: ["Javier", "Lucía", "Ninguno de los dos"], answer: 0 },
              { question: "Tiene que presentarse a un examen.", options: ["Javier", "Lucía", "Ninguno de los dos"], answer: 1 },
              { question: "Trabaja en una empresa internacional.", options: ["Javier", "Lucía", "Ninguno de los dos"], answer: 2 }
            ]
          }
        ]
      },

      // ===== Writing: 60 min, 2 tasks =====
      {
        id: "writing",
        minutes: 60,
        tasks: [
          {
            kind: "write",
            instruction: { sk: "Úloha 1. Kamarát Ricardo vám poslal tento e-mail:\n«¡Hola! ¿Qué tal todo por allí? Te escribo porque este verano tengo diez días de vacaciones y estoy pensando en visitar Eslovaquia. Me han dicho que es un país precioso, pero la verdad es que no sé casi nada de él. ¿Qué lugares me recomiendas visitar? ¿Cuál es la mejor manera de moverse por el país? ¿Hay alguna comida típica que no me pueda perder? Si puedes, me encantaría pasar unos días contigo. Un abrazo grande, Ricardo»\nOdpovedzte mu (100 – 120 slov): pozdravte ho; odporučte mu dve miesta a povedzte prečo; vysvetlite, ako cestovať po krajine; odporučte mu typické jedlo; odpovedzte, či sa môžete stretnúť, a rozlúčte sa." },
            minWords: 100,
            maxWords: 120,
            checklist: [
              { sk: "Pozdravil(a) som a rozlúčil(a) som sa." },
              { sk: "Odporučil(a) som dve miesta a zdôvodnil(a) som to." },
              { sk: "Vysvetlil(a) som, ako cestovať po krajine, a odporučil(a) som typické jedlo." },
              { sk: "Odpovedal(a) som na návrh stretnúť sa a navrhol (navrhla) som termín." },
              { sk: "Text má 100 – 120 slov a použil(a) som aspoň jeden konjunktív alebo podmieňovací spôsob." }
            ],
            model: "¡Hola, Ricardo!\n¡Qué alegría que quieras venir a Eslovaquia! Te va a encantar. Te recomiendo que visites los Altos Tatras, porque son unas montañas preciosas donde puedes hacer caminatas increíbles. También vale la pena conocer Banská Štiavnica, una ciudad antigua muy bonita y tranquila.\nPara moverte por el país, lo mejor es el tren: es barato, puntual y bastante cómodo. En las montañas hay también buenos autobuses.\nNo te puedes ir sin probar los «bryndzové halušky», unos ñoquis de papa con queso de oveja. ¡Son deliciosos!\nPor supuesto que podemos vernos. Si vienes en julio, podrías quedarte en mi casa los primeros tres días y te enseño Bratislava.\nUn abrazo,\nMartina"
          },
          {
            kind: "write",
            instruction: { sk: "Úloha 2. Vyberte si jednu možnosť a napíšte text (130 – 150 slov).\nMožnosť A: Prečítali ste si túto správu:\n«Un estudio reciente afirma que los jóvenes de hoy pasan más tiempo con sus amigos en las redes sociales que en persona. Según los investigadores, uno de cada tres adolescentes reconoce que se siente solo, aunque tenga cientos de contactos en su teléfono.»\nNapíšte text, v ktorom opíšete, ako používate sociálne siete vy, uvediete ich výhody a nevýhody, vyjadríte svoj názor na správu a dáte radu mladým ľuďom.\nMožnosť B: Prečítali ste si túto správu:\n«Cada año se tiran a la basura millones de toneladas de comida en buen estado. Para evitarlo, algunos supermercados ya regalan los productos que están a punto de caducar, y varias aplicaciones permiten comprar a mitad de precio la comida que sobra en restaurantes y panaderías.»\nNapíšte text, v ktorom opíšete, čo robíte so zvyšným jedlom vy, vyjadríte názor na tieto nápady, navrhnete, ako vyhadzovať menej jedla, a zakončíte vlastným záverom." },
            minWords: 130,
            maxWords: 150,
            checklist: [
              { sk: "Odpovedal(a) som na všetky body zvolenej možnosti." },
              { sk: "Opísal(a) som vlastnú skúsenosť alebo zvyky." },
              { sk: "Vyjadril(a) som názor a zdôvodnil(a) som ho; argumenty som spojil(a) spojkami." },
              { sk: "Použil(a) som aspoň jeden konjunktív (es importante que…, no creo que…, ojalá…)." },
              { sk: "Text má 130 – 150 slov a jasný záver." }
            ],
            model: "(Možnosť B) En mi casa intentamos no tirar comida, aunque reconozco que no siempre lo conseguimos. Cuando sobra algo de la cena, lo guardo en el refrigerador y me lo llevo al trabajo al día siguiente. Con el pan duro, mi madre prepara una sopa deliciosa. Sin embargo, a veces compro demasiada fruta y se me echa a perder.\nMe parece que las iniciativas de la noticia son excelentes. Por un lado, la gente puede comer bien gastando menos; por otro, se protege el medio ambiente. No creo que sea justo tirar comida mientras hay personas que pasan hambre.\nPara desperdiciar menos, es importante que hagamos una lista antes de ir al supermercado y que no compremos por impulso. Además, deberíamos congelar lo que no vamos a comer pronto.\nEn conclusión, si cada uno cambia pequeñas costumbres, entre todos podemos lograr un gran cambio."
          }
        ]
      },

      // ===== Speaking: 15 min (+15 min to prepare), 4 tasks =====
      {
        id: "speaking",
        minutes: 30,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Krátka prezentácia (2 – 3 minúty). Na skutočnej skúške si vyberáte z dvoch tém a máte 15 minút na prípravu úloh 1 a 2. Hovorte o téme a pri tom odpovedzte na otázky." },
            topic: "La vida sana",
            prompts: [
              "¿Qué haces para cuidar tu salud?",
              "¿Cómo son tus costumbres de alimentación?",
              "¿Qué deporte o actividad física practicas o practicabas antes?",
              "¿Hay alguna costumbre poco sana que te gustaría cambiar?",
              "¿Qué consejos le darías a una persona muy estresada?"
            ],
            seconds: 150,
            model: "Quiero hablar de la vida sana, porque para mí es un tema muy importante. Intento cuidarme bastante: duermo unas siete horas, camino mucho y voy al médico una vez al año para hacerme un control. En cuanto a la comida, desayuno fruta y yogur, y al mediodía como en el trabajo, normalmente verdura y algo de carne o pescado. Cuando era más joven jugaba al voleibol en un club, pero lo dejé al empezar a trabajar. Ahora nado dos veces por semana en la piscina de mi barrio. Una costumbre poco sana que me gustaría cambiar es que como demasiados dulces cuando estoy nervioso, sobre todo chocolate. A una persona muy estresada le aconsejaría que haga deporte, que pase tiempo con sus amigos y que apague el teléfono por la noche. También es importante que aprenda a decir que no cuando tiene demasiado trabajo."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 2. Rozhovor so skúšajúcim o téme z úlohy 1 (3 – 4 minúty). Vypočujte si jeho otázky a odpovedzte nahlas celými vetami." },
            turns: [
              { line: "Dices que nadas dos veces por semana. ¿Desde cuándo lo haces?", model: "Desde hace unos tres años. Empecé por un dolor de espalda y ahora no puedo vivir sin la piscina." },
              { line: "¿Crees que en tu país la gente come de forma sana?", model: "No del todo. Creo que se come mucha carne y mucho pan, aunque los jóvenes cada vez comen más verdura." },
              { line: "¿Qué opinas de las dietas que se ponen de moda en internet?", model: "No me gustan. No creo que sea bueno seguir una dieta sin hablar antes con un médico o un nutricionista." },
              { line: "¿Has tenido alguna vez mucho estrés? ¿Qué hiciste?", model: "Sí, el año pasado, antes de cambiar de trabajo. Empecé a hacer yoga y a salir a caminar todos los días, y me ayudó mucho." },
              { line: "Si pudieras cambiar algo en tu ciudad para que la gente viviera de forma más sana, ¿qué cambiarías?", model: "Haría más carriles para bicicletas y más parques, porque así la gente se movería más y usaría menos el auto." },
              { line: "Muy bien, muchas gracias. Pasamos a la siguiente tarea.", model: "De nada. Perfecto." }
            ]
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 3. Opis fotografie (2 – 3 minúty). Predstavte si túto fotografiu: v parku na tráve sedí rodina na deke a robí si piknik. Otec krája melón, mama nalieva limonádu a dve deti sa smejú. V pozadí beží žena so slúchadlami a starší pán venčí psa. Na oblohe sú tmavé mraky. Opíšte fotografiu po španielsky a povedzte, čo sa podľa vás stane." },
            topic: "Un día en el parque",
            prompts: [
              "¿Dónde están estas personas y qué hacen?",
              "¿Qué relación crees que hay entre ellas?",
              "¿Cómo es el lugar? ¿Qué tiempo hace?",
              "¿Cómo crees que se sienten?",
              "¿Qué crees que va a pasar después?"
            ],
            seconds: 150,
            model: "En la foto se ve un parque grande con mucho césped y árboles. En primer plano hay una familia que está haciendo un pícnic sobre una manta. Creo que son los padres con sus dos hijos. El padre está cortando una sandía y la madre está sirviendo limonada en unos vasos. Los niños se están riendo; parece que lo están pasando muy bien. Al fondo hay una mujer que está corriendo con audífonos y un señor mayor que está paseando a su perro. Parece que es fin de semana, porque todos están relajados. Sin embargo, el cielo está lleno de nubes oscuras, así que creo que pronto va a llover. Probablemente la familia tendrá que recoger todo muy rápido y correr al auto. A lo mejor terminan el pícnic en casa."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 4. Situácia (2 – 3 minúty). Ste v parku z fotografie a chcete si s rodinou na dve hodiny požičať bicykle. Skúšajúci je zamestnanec požičovne. Vypočujte si jeho repliky a odpovedzte nahlas." },
            turns: [
              { line: "Buenas tardes. ¿Qué necesitan?", model: "Buenas tardes. Queríamos alquilar cuatro bicicletas para dos horas: dos para adultos y dos para niños." },
              { line: "Muy bien. ¿Qué edad tienen los niños?", model: "Siete y diez años. ¿Tienen cascos para ellos?" },
              { line: "Sí, los cascos están incluidos. Son cuarenta pesos por hora en total.", model: "Me parece un poco caro. ¿No tienen algún descuento para familias?" },
              { line: "Los fines de semana no, lo siento. Pero si las alquilan por tres horas, la tercera es gratis.", model: "Ah, entonces preferimos tres horas. ¿Hasta qué hora hay que devolverlas?" },
              { line: "Cerramos a las siete. Además, hoy anuncian lluvia para la tarde.", model: "Si empieza a llover, ¿podríamos devolverlas antes y que nos devuelvan parte del dinero?" },
              { line: "Eso no es posible, pero pueden venir otro día con el mismo boleto.", model: "De acuerdo, me parece justo. Pagamos con tarjeta. Muchas gracias." }
            ]
          }
        ],
        checklist: [
          { sk: "V prezentácii som hovoril(a) 2 – 3 minúty a odpovedal(a) som na všetky otázky." },
          { sk: "V rozhovore som odpovedal(a) celými vetami a svoj názor som zdôvodnil(a)." },
          { sk: "Opísal(a) som fotografiu: miesto, ľudí, čo robia, a čo sa podľa mňa stane (creo que…, va a…, probablemente…)." },
          { sk: "V situácii som sa zdvorilo pýtal(a) a vyjednával(a) (¿podría…?, preferimos…, me parece…)." },
          { sk: "Hovoril(a) som plynulo, bez dlhých prestávok." }
        ]
      }
    ]
  };

  // ===== Test 3: technology, culture and consumption =====
  const TEST_3 = {
    id: "es-b1-3",
    level: "B1",
    number: 3,
    parts: [
      // ===== Reading: 70 min, 5 tasks, 30 questions (6 each) =====
      {
        id: "reading",
        minutes: 70,
        tasks: [
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 1. Prečítajte si, čo hľadá šesť ľudí, a deväť pozvánok na kultúrne podujatia (A – I). Ku každému človeku vyberte podujatie, ktoré sa k nemu najviac hodí. Tri podujatia sú navyše. (6 otázok)" },
            text: "A. Concierto de música clásica al aire libre en el jardín botánico. Sábado a las 19:00. La Orquesta Juvenil de la ciudad interpreta obras de Vivaldi y Mozart. Entrada libre hasta completar el aforo. Se recomienda llevar una manta o una silla plegable, porque no hay asientos.\n\nB. Festival de cine de terror en el cine Lumière. Del jueves al domingo, maratón de películas clásicas y nuevas, desde las diez de la noche hasta el amanecer. Prohibida la entrada a menores de dieciocho años. Abono para las cuatro noches a precio reducido.\n\nC. Teatro infantil: «El dragón que tenía miedo». Domingos a las 11:00 y a las 17:00 en el teatro municipal. Una obra divertida con títeres y canciones para niños de tres a ocho años. Al terminar, los pequeños pueden saludar a los personajes y hacerse fotos con ellos.\n\nD. Taller de escritura creativa con la novelista Paula Restrepo. Cuatro sábados por la mañana en la biblioteca central. Aprenderás técnicas para crear personajes y escribir tus propios cuentos. Plazas limitadas a quince personas. Es imprescindible inscribirse por correo electrónico antes del día diez.\n\nE. Exposición de fotografía «Rostros de los Andes» en el centro cultural de la universidad. Más de cien retratos de habitantes de pueblos de montaña de Perú y Bolivia. Abierta todos los días, de diez de la mañana a ocho de la noche. Visitas guiadas en inglés y en español los sábados a mediodía.\n\nF. Noche de comedia en el bar La Carcajada. Cada viernes, cinco humoristas nuevos presentan sus mejores monólogos y, al final del espectáculo, el público vota al mejor. La entrada incluye una bebida. Si quieres participar como humorista, escríbenos: buscamos nuevos talentos.\n\nG. Feria gastronómica en la plaza principal. Durante todo el fin de semana, más de cuarenta puestos con comida de todas las regiones del país: empanadas, tamales, ceviche y postres caseros. Habrá también clases de cocina para niños y un concurso de postres.\n\nH. Museo de la Ciencia: nueva sala interactiva sobre el espacio. Simulador de viaje a Marte, planetario y talleres de robótica para jóvenes de doce a dieciocho años. Abierto todos los días de 10:00 a 20:00. Los martes, entrada a mitad de precio.\n\nI. Visita nocturna al cementerio histórico de la ciudad. Un guía cuenta las leyendas y los misterios de los personajes famosos que descansan allí. Duración: dos horas. Salidas los viernes y sábados a las 21:00. No apta para personas impresionables. Reserva obligatoria.",
            items: [
              { question: "Gabriel: «Mi hijo de quince años está loco por la tecnología y quiere ser ingeniero. Busco una actividad en la que pueda aprender y no solo mirar, cualquier día».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 7 },
              { question: "Rosa: «Mis nietos de cinco y siete años vienen a visitarme el domingo. Quiero llevarlos a ver algún espectáculo pensado para ellos, por la mañana o por la tarde».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 2 },
              { question: "Felipe: «Desde hace años escribo cuentos para mí, pero nunca se los he enseñado a nadie. Me gustaría que alguien con experiencia me diera consejos y conocer a otros escritores».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 3 },
              { question: "Ana: «Este fin de semana no tengo mucho dinero, pero me encanta la música. Me gustaría hacer algo tranquilo y gratuito al aire libre el sábado por la tarde».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 0 },
              { question: "Martín: «Me gusta reírme y salir los viernes con mis amigos. Además, yo mismo he escrito algunos chistes y me gustaría probar suerte delante del público algún día».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 5 },
              { question: "Clara: «Me interesan mucho las culturas latinoamericanas y la fotografía. Busco algo que pueda ver tranquilamente cualquier tarde entre semana, después del trabajo».", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 4 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si článok o oblečení z druhej ruky a vyberte správnu odpoveď (6 otázok)." },
            text: "La ropa de segunda mano ya no es solo para ahorrar\nHace apenas unos años, comprar ropa usada tenía mala fama en muchos países de América Latina. Se asociaba con la falta de dinero, y mucha gente sentía vergüenza de reconocer que su chaqueta o sus zapatos habían pertenecido antes a otra persona. Hoy la situación es muy diferente: las tiendas de segunda mano se han puesto de moda, sobre todo entre los jóvenes, y las aplicaciones para comprar y vender ropa usada tienen millones de usuarios. Incluso algunas actrices y cantantes famosas aparecen en televisión con vestidos de segunda mano y lo cuentan con orgullo.\n¿Qué ha cambiado? En primer lugar, la preocupación por el medio ambiente. La industria de la moda es una de las más contaminantes del planeta: para fabricar una sola camiseta de algodón se necesitan unos dos mil setecientos litros de agua, y cada año se tiran a la basura toneladas de prendas que se han usado muy pocas veces. Comprar ropa usada permite alargar la vida de esas prendas y reducir el consumo de recursos.\nEn segundo lugar, está la búsqueda de un estilo propio. «En las grandes cadenas todo el mundo compra lo mismo. En una tienda de segunda mano encuentras piezas únicas, a veces de hace cuarenta años, que no tiene nadie más», explica Valentina Ruiz, una estudiante de diseño de Ciudad de México que se viste casi exclusivamente con ropa usada.\nPor supuesto, el precio sigue siendo importante. Una prenda de segunda mano en buen estado puede costar hasta un setenta por ciento menos que una nueva. Para muchas familias con niños, que crecen rápido y necesitan ropa nueva cada temporada, esto supone un ahorro considerable. Muchos padres, además, intercambian la ropa de sus hijos con otras familias del barrio o de la escuela.\nEste cambio también ha creado nuevas oportunidades de negocio. Algunas personas se dedican a comprar ropa en mercados y ferias, la arreglan y la revenden por internet. Incluso algunas marcas conocidas han empezado a recoger la ropa usada de sus clientes a cambio de un descuento en su próxima compra.\nSin embargo, no todos están convencidos. Algunos críticos señalan que, en ciertos casos, la ropa de segunda mano llega en enormes cantidades desde los países ricos y termina en basurales de países más pobres, como ocurre en el desierto de Atacama, en Chile. Los expertos insisten en que la solución más sostenible sigue siendo comprar menos y cuidar mejor lo que ya tenemos.",
            items: [
              { question: "Hace unos años, muchas personas…", options: ["sentían vergüenza de llevar ropa usada.", "compraban ropa usada por internet.", "preferían la ropa usada a la nueva."], answer: 0 },
              { question: "Según el texto, la industria de la moda…", options: ["contamina mucho.", "usa poca agua.", "recicla la mayoría de las prendas."], answer: 0 },
              { question: "¿Por qué Valentina Ruiz compra ropa usada?", options: ["Porque quiere tener un estilo diferente.", "Porque trabaja en una tienda de segunda mano.", "Porque no le gustan los colores modernos."], answer: 0 },
              { question: "Para las familias con niños, la ropa usada…", options: ["permite ahorrar bastante dinero.", "es más difícil de encontrar.", "es de peor calidad."], answer: 0 },
              { question: "¿Qué hacen algunas marcas conocidas?", options: ["Hacen descuentos a cambio de ropa usada.", "Venden solo ropa de segunda mano.", "Compran ropa en ferias y mercados."], answer: 0 },
              { question: "Según los expertos, lo más sostenible es…", options: ["comprar menos ropa.", "comprar solo ropa de segunda mano.", "enviar la ropa usada a otros países."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Prečítajte si, ako traja ľudia (A, B, C) rozprávajú o technológiách vo svojom živote. O kom je každá veta? (6 otázok)" },
            text: "A. Beatriz\nHace un año borré todas las redes sociales de mi teléfono. Me di cuenta de que pasaba más de cuatro horas al día mirando fotos de otras personas y que, después, me sentía peor conmigo misma. Las primeras semanas fueron raras: cada vez que tenía un minuto libre, buscaba el celular sin pensarlo. Ahora leo mucho más, he vuelto a pintar, algo que hacía de adolescente, y duermo mejor. Lo único que conservo es una aplicación de mensajes para hablar con mi familia, que vive lejos. Algunos amigos se quejan de que me entero tarde de sus fiestas, pero ya se han acostumbrado.\n\nB. Gustavo\nTrabajo como programador y me encanta probar todos los aparatos nuevos. En mi departamento casi todo funciona con la voz o desde el celular: las luces, la calefacción, la música y hasta la cafetera, que prepara el café antes de que yo me levante. Mis padres dicen que soy un perezoso, pero yo creo que la tecnología nos hace la vida más fácil y nos deja más tiempo para lo importante. Eso sí, he aprendido a tener cuidado con mis datos personales: siempre leo las condiciones de las aplicaciones y uso contraseñas diferentes. Hace dos años me robaron una cuenta y no quiero que vuelva a pasar.\n\nC. Lidia\nTengo setenta y dos años y hasta hace poco no sabía ni enviar un mensaje. Mi nieta me regaló una tableta para mi cumpleaños y se pasó una tarde entera enseñándome a usarla. Al principio me daba miedo apretar algún botón y romperla. Después me inscribí en un curso gratuito para mayores en el centro cultural del barrio, dos veces por semana. Hoy hago videollamadas con mi hijo, que vive en España, pago las cuentas por internet y hasta busco recetas nuevas. Lo que todavía no me atrevo a hacer es comprar en línea: prefiero ir a la tienda y ver lo que compro.",
            items: [
              { question: "Ha retomado una afición de su juventud.", options: ["A", "B", "C"], answer: 0 },
              { question: "Aprendió a usar la tecnología con la ayuda de un familiar.", options: ["A", "B", "C"], answer: 2 },
              { question: "Tuvo un problema de seguridad en internet.", options: ["A", "B", "C"], answer: 1 },
              { question: "Su trabajo está relacionado con la tecnología.", options: ["A", "B", "C"], answer: 1 },
              { question: "No se siente segura haciendo compras por internet.", options: ["A", "B", "C"], answer: 2 },
              { question: "Antes usaba demasiado el teléfono.", options: ["A", "B", "C"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 4. Prečítajte si článok, z ktorého sme vybrali šesť viet. Pre každú medzeru (1 – 6) vyberte z ôsmich úryvkov (A – H) ten, ktorý do nej patrí. Dva úryvky sú navyše. (6 otázok)" },
            text: "Cinco pasos para empezar a ahorrar\nMuchas personas llegan a fin de mes sin un peso en el bolsillo y se preguntan adónde se ha ido su dinero. Ahorrar no depende solo de cuánto ganamos, sino también de cómo lo gastamos. (1) ________. Estos son algunos consejos de expertos en finanzas personales.\nEl primer paso es saber exactamente en qué gastas. Durante un mes, apunta todos tus gastos, también los más pequeños, como el café de la mañana o el chicle del quiosco. Puedes hacerlo en una libreta o con una aplicación del celular. (2) ________. Muchas personas descubren, por ejemplo, que gastan más en comida a domicilio que en el supermercado.\nEl segundo paso es fijarte un objetivo concreto. No es lo mismo decir «quiero ahorrar» que «quiero juntar mil dólares para irme de vacaciones en diciembre». (3) ________. Si el objetivo es grande, divídelo en metas pequeñas: así verás tu progreso y no perderás la motivación.\nEn tercer lugar, ahorra al principio del mes, no al final. Muchos esperan a ver cuánto les sobra, pero casi nunca sobra nada. (4) ________. Lo ideal es guardar entre el diez y el veinte por ciento de lo que ganas, aunque al principio puede ser menos.\nEl cuarto consejo es revisar los gastos fijos. ¿De verdad necesitas tres plataformas de series? ¿Usas el gimnasio que pagas cada mes? Llama a tu compañía de teléfono e internet y pregunta si tienen un plan más barato. (5) ________. Al final del año, la diferencia puede ser enorme.\nPor último, evita las compras impulsivas. Antes de comprar algo que no habías planeado, espera al menos veinticuatro horas. Si al día siguiente todavía lo quieres, cómpralo; pero muchas veces te darás cuenta de que no lo necesitabas. (6) ________.\nAhorrar no significa dejar de disfrutar de la vida. Significa decidir de forma consciente qué es importante para ti, para que el dinero sirva a tus planes y no al contrario.\n\nFragmentos:\nA. Por eso, aunque tu sueldo sea modesto, siempre puedes mejorar tu situación con algunos cambios sencillos\nB. Al final del mes, revisa la lista con calma y verás que algunos gastos te sorprenden\nC. Cuando sabes para qué ahorras, es mucho más fácil resistir la tentación de gastar\nD. Por eso, el mismo día que cobras, pasa una parte del sueldo a una cuenta de ahorro\nE. Cada uno de estos cambios puede parecer pequeño, pero se repite todos los meses\nF. Y ten cuidado con las ofertas: algo que no necesitas nunca es barato, aunque tenga un gran descuento\nG. Por eso es mejor no tener ninguna tarjeta de crédito\nH. Lo mejor es pedir un préstamo al banco para pagar tus vacaciones",
            items: [
              { question: "Espacio 1", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
              { question: "Espacio 2", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 1 },
              { question: "Espacio 3", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
              { question: "Espacio 4", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
              { question: "Espacio 5", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
              { question: "Espacio 6", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 5. Prečítajte si e-mail kamarátke a pre každú medzeru (1 – 6) vyberte správnu možnosť (6 otázok)." },
            text: "Querida Carmen:\n¡Cuánto tiempo sin escribirte! Perdona que no te (1) ________ antes, pero estos dos meses han sido una locura. Como ya sabes, en septiembre empecé a trabajar en la agencia de publicidad y, aunque me encanta, salgo todos los días muy tarde.\nLa gran noticia es que por fin me he mudado. El departamento es pequeño, pero tiene mucha luz y está (2) ________ cerca del trabajo que voy caminando. Lo comparto con Lorena, una chica muy simpática que (3) ________ de Mendoza y estudia música.\nTe escribo también porque el mes que viene voy a estar unos días en tu ciudad por una reunión. ¿Te parece bien que (4) ________ a cenar el viernes 14? Si tienes otro plan, no te preocupes: podemos tomar un café el sábado por la mañana, antes de que (5) ________ mi autobús.\nCuéntame qué tal estás tú, cómo te va en el nuevo trabajo y si ya terminaste de pintar la casa. ¡Tengo muchísimas ganas de verte!\nUn abrazo muy (6) ________,\nAna",
            items: [
              { question: "Espacio 1", options: ["haya escrito", "he escrito", "había escrito"], answer: 0 },
              { question: "Espacio 2", options: ["tan", "tanto", "muy"], answer: 0 },
              { question: "Espacio 3", options: ["es", "está", "hay"], answer: 0 },
              { question: "Espacio 4", options: ["salgamos", "salimos", "saldremos"], answer: 0 },
              { question: "Espacio 5", options: ["salga", "sale", "saldrá"], answer: 0 },
              { question: "Espacio 6", options: ["fuerte", "fuertemente", "fuerza"], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 40 min, 5 tasks, 30 questions (6 each) =====
      {
        id: "listening",
        minutes: 40,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si šesť krátkych hlásení a odkazov (každý dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Banco del Sur informa a sus clientes que, por trabajos de mantenimiento, la aplicación móvil y la página web no funcionarán este domingo entre las dos y las seis de la mañana. Durante ese tiempo podrán seguir usando sus tarjetas en los cajeros automáticos y en las tiendas. Disculpen las molestias." }], question: "¿Qué no se podrá usar el domingo de madrugada?", options: ["La aplicación del banco.", "Los cajeros automáticos.", "Las tarjetas en las tiendas."], answer: 0 },
              { audio: [{ who: "A", line: "Hola, Clara, soy Pedro, el técnico de internet. Estuve en tu casa a las diez, como quedamos, pero no había nadie. Te llamé dos veces al celular y no contestaste. Hoy ya no puedo volver; si quieres, paso mañana entre las tres y las cinco. Mándame un mensaje para confirmar." }], question: "¿Qué quiere Pedro?", options: ["Que Clara confirme una nueva visita.", "Que Clara le devuelva la llamada hoy.", "Que Clara vaya a su oficina."], answer: 0 },
              { audio: [{ who: "B", line: "Atención, clientes: en la sección de electrónica tenemos hoy una oferta especial. Por la compra de cualquier televisor, les regalamos un año más de garantía y la instalación en su casa. Además, si traen su televisor viejo, les descontamos cien dólares. Oferta válida solo hasta las ocho de la noche." }], question: "¿Qué reciben los clientes si llevan su televisor viejo?", options: ["Un descuento en el precio.", "Un año más de garantía.", "La instalación gratis."], answer: 0 },
              { audio: [{ who: "B", line: "Hola, papá, soy Inés. Te llamo para decirte que aprobé el examen de manejo. ¡Por fin! Esta vez no me puse tan nerviosa. Esta noche lo vamos a celebrar con mis amigas en un restaurante del centro, así que voy a llegar tarde a casa. No me esperes despierto, ¿sí? Te quiero." }], question: "¿Por qué llama Inés a su padre?", options: ["Para darle una buena noticia.", "Para pedirle el auto esta noche.", "Para invitarlo a un restaurante."], answer: 0 },
              { audio: [{ who: "A", line: "La Biblioteca Municipal informa: durante el mes de agosto, la biblioteca cerrará por obras de renovación. Los libros prestados en julio se podrán devolver en el buzón de la entrada principal, que estará disponible las veinticuatro horas. Volveremos a abrir el primero de septiembre con una nueva sala infantil." }], question: "¿Dónde hay que devolver los libros en agosto?", options: ["En un buzón de la entrada.", "En otra biblioteca de la ciudad.", "En la nueva sala infantil."], answer: 0 },
              { audio: [{ who: "B", line: "Buenas tardes, le habla Marcela, de la inmobiliaria Hogar. Lo llamo por el departamento de la calle Bolívar que le interesaba. El dueño acepta bajar el alquiler cincuenta dólares, pero pide un contrato de dos años como mínimo. Si le interesa, podemos firmar el jueves. Llámeme cuando pueda." }], question: "¿Qué condición pone el dueño del departamento?", options: ["Un contrato de al menos dos años.", "Un alquiler cincuenta dólares más caro.", "Firmar el contrato hoy mismo."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si, ako Camila rozpráva o študijnom pobyte v Bratislave (dvakrát), a vyberte správnu odpoveď (6 otázok)." },
            audio: [
              { who: "B", line: "Me llamo Camila, soy peruana y hace dos años pasé un semestre de intercambio en Bratislava. Cuando le conté a mi familia que me iba a Eslovaquia, mi abuela me preguntó si era un país de África. La verdad es que yo tampoco sabía mucho: solo que hacía frío y que estaba en el centro de Europa. Aun así, cuando vi en internet las fotos del castillo y del río, supe que era el lugar perfecto para mí." },
              { who: "B", line: "Llegué a finales de enero, en pleno invierno. Nunca había visto la nieve y el primer día salí a la calle con unas zapatillas de tela. A los diez minutos tenía los pies congelados. Una compañera de la residencia, una chica eslovaca que se llamaba Zuzana, me llevó esa misma tarde a comprar unas botas de verdad. Desde entonces fuimos inseparables: cocinábamos juntas, estudiábamos en la biblioteca y los fines de semana viajábamos por todo el país en tren." },
              { who: "B", line: "Las clases en la universidad eran en inglés, así que no tuve grandes problemas para estudiar. Lo difícil era el idioma en la vida diaria. En el supermercado, en el correo o en el médico, muchas personas mayores solo hablaban eslovaco. Por eso me inscribí en un curso de eslovaco dos veces por semana. Es una lengua dificilísima, con muchas consonantes juntas, pero aprendí lo suficiente para saludar, pedir comida y hacer bromas con mis amigos." },
              { who: "B", line: "Lo que más me sorprendió fue lo tranquila que era la ciudad comparada con Lima. Podía ir caminando a todas partes, y los domingos la gente salía a pasear por la orilla del Danubio o subía a las colinas de los alrededores. También me encantó que hubiera tantos conciertos y obras de teatro a precios muy bajos para estudiantes." },
              { who: "B", line: "Claro que también extrañaba muchas cosas: el sol, el mar y, sobre todo, la comida peruana. Una vez, con otros estudiantes latinoamericanos, intentamos preparar ceviche en la cocina de la residencia, pero no encontramos los ingredientes adecuados y el resultado fue un desastre. Nos reímos muchísimo y al final pedimos pizza." },
              { who: "B", line: "Volví a Lima en julio, con la maleta llena de recuerdos y con muchas ganas de volver. Este verano Zuzana viene a visitarme por primera vez, y ya le estoy preparando una ruta por todo el Perú. A quien esté pensando en hacer un intercambio, le diría que no lo dude: es la mejor manera de conocerse a uno mismo." }
            ],
            items: [
              { question: "Antes de viajar, Camila…", options: ["sabía poco sobre Eslovaquia.", "había estado en Europa varias veces.", "había estudiado eslovaco en Lima."], answer: 0 },
              { question: "¿Qué le pasó el primer día?", options: ["Se le congelaron los pies.", "Se perdió en la nieve.", "No encontró la residencia."], answer: 0 },
              { question: "¿Por qué hizo un curso de eslovaco?", options: ["Para comunicarse en la vida diaria.", "Porque las clases eran en eslovaco.", "Porque se lo pidió Zuzana."], answer: 0 },
              { question: "¿Qué le sorprendió de Bratislava?", options: ["Que era una ciudad muy tranquila.", "Que los conciertos eran muy caros.", "Que nadie paseaba los domingos."], answer: 0 },
              { question: "¿Qué pasó cuando prepararon ceviche?", options: ["No les salió bien.", "Lo preparó Zuzana.", "Ganaron un concurso de cocina."], answer: 0 },
              { question: "¿Qué va a pasar este verano?", options: ["Zuzana va a visitar Perú.", "Camila va a volver a Bratislava.", "Camila va a empezar otro intercambio."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 3. Vypočujte si šesť krátkych správ z rozhlasu (každú dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Buenas noches. Comenzamos el informativo con una noticia de tecnología: a partir de enero, todos los trámites del registro civil se podrán hacer por internet, sin necesidad de ir a ninguna oficina. El Gobierno espera ahorrar así millones de horas de espera. Las personas mayores o con dificultades podrán pedir ayuda gratuita por teléfono o en las bibliotecas públicas." }], question: "¿Qué cambiará a partir de enero?", options: ["Se podrán hacer trámites en línea.", "Cerrarán todas las oficinas del registro.", "Los trámites serán más caros."], answer: 0 },
              { audio: [{ who: "A", line: "En economía, el precio de los alquileres en la capital subió un doce por ciento en el último año, según un informe publicado hoy. Los barrios más caros siguen siendo los del centro y los cercanos al mar. Los expertos recomiendan a los jóvenes compartir departamento o buscar vivienda en las afueras." }], question: "¿Qué recomiendan los expertos a los jóvenes?", options: ["Compartir vivienda o vivir lejos del centro.", "Comprar un departamento cerca del mar.", "Esperar a que bajen los precios."], answer: 0 },
              { audio: [{ who: "A", line: "Pasamos a la educación. Un colegio de Valparaíso ha decidido prohibir los celulares durante todo el horario escolar, también en los recreos. Según la directora, desde que aplican la norma, los alumnos juegan más entre ellos y hay menos peleas. Algunos padres, sin embargo, no están de acuerdo con la medida, porque quieren poder llamar a sus hijos en cualquier momento." }], question: "¿Qué ha observado la directora del colegio?", options: ["Que los alumnos juegan más juntos.", "Que los alumnos estudian más horas.", "Que los padres están contentos."], answer: 0 },
              { audio: [{ who: "A", line: "En cultura, el Museo de Arte Moderno celebra su cincuenta aniversario con una gran exposición de artistas latinoamericanos. La muestra reúne más de doscientas obras, algunas de ellas nunca vistas en público. Durante el primer fin de semana, el museo abrirá sus puertas también por la noche, hasta las doce, y habrá conciertos de jazz en el patio." }], question: "¿Qué tiene de especial el primer fin de semana?", options: ["El museo abrirá hasta la medianoche.", "La entrada será gratuita.", "Habrá visitas con los artistas."], answer: 0 },
              { audio: [{ who: "A", line: "En deportes, el tenista Lucas Herrera ganó ayer su primer torneo internacional, a los diecinueve años. Herrera, que empezó a jugar a los cinco años en un club de su barrio, le dedicó la victoria a su abuelo, que fue su primer entrenador. El próximo mes jugará en Europa por primera vez, en un torneo en Madrid." }], question: "¿A quién le dedicó Lucas Herrera su victoria?", options: ["A su abuelo.", "A su club de barrio.", "A su entrenador actual."], answer: 0 },
              { audio: [{ who: "A", line: "Y terminamos con el tiempo. Mañana continuará el calor en todo el país, con máximas de hasta treinta y cinco grados. Las autoridades recomiendan beber mucha agua, evitar el sol entre las doce y las cuatro de la tarde y no dejar nunca a niños ni a animales dentro de los autos, ni siquiera por unos pocos minutos. Gracias por su atención y buenas noches." }], question: "¿Qué recomiendan las autoridades?", options: ["No estar al sol en las horas centrales del día.", "No salir de casa en todo el día.", "Viajar en auto con las ventanas abiertas."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 4. Vypočujte si, ako šesť ľudí rozpráva o niečom, čo sa im stalo (každého dvakrát). Ku každému vyberte z deviatich viet tú, ktorá k nemu patrí. Tri vety sú navyše." },
            items: [
              { audio: [{ who: "A", line: "En mi primer viaje a Brasil quise pedir un vaso de agua en un restaurante y, como no hablo portugués, mezclé algunas palabras en español. El mesero me trajo un plato enorme de pescado. Al final me lo comí, porque tenía hambre, ¡pero todavía no sé qué palabra dije! Desde entonces llevo siempre un diccionario en el celular." }], question: "Persona 1", options: ["Rompió algo que no era suyo.", "Hizo un viaje que no había planeado.", "Se encontró por casualidad con un viejo amigo.", "Cometió un error con el idioma.", "Tuvo problemas con una compra por internet.", "Se quedó encerrado en un lugar.", "Se olvidó de un cumpleaños.", "Ganó un concurso.", "Cambió de profesión."], answer: 3 },
              { audio: [{ who: "B", line: "Hace un mes compré unas zapatillas en una tienda en línea. Me llegaron dos semanas tarde, eran de otro color y, además, de un número más pequeño. Intenté devolverlas, pero la página no respondía a mis mensajes. Al final tuve que reclamar a mi banco para recuperar el dinero, y nunca más compré en esa página." }], question: "Persona 2", options: ["Rompió algo que no era suyo.", "Hizo un viaje que no había planeado.", "Se encontró por casualidad con un viejo amigo.", "Cometió un error con el idioma.", "Tuvo problemas con una compra por internet.", "Se quedó encerrado en un lugar.", "Se olvidó de un cumpleaños.", "Ganó un concurso.", "Cambió de profesión."], answer: 4 },
              { audio: [{ who: "A", line: "El sábado pasado fui a la oficina a buscar unos documentos. Cuando quise salir, me di cuenta de que el guardia había cerrado la puerta principal con llave y se había ido. Estuve tres horas allí dentro hasta que conseguí hablar con mi jefe para que viniera a abrirme. ¡Y yo que solo quería estar diez minutos!" }], question: "Persona 3", options: ["Rompió algo que no era suyo.", "Hizo un viaje que no había planeado.", "Se encontró por casualidad con un viejo amigo.", "Cometió un error con el idioma.", "Tuvo problemas con una compra por internet.", "Se quedó encerrado en un lugar.", "Se olvidó de un cumpleaños.", "Ganó un concurso.", "Cambió de profesión."], answer: 5 },
              { audio: [{ who: "A", line: "Estaba esperando el metro en Santiago cuando escuché que alguien gritaba mi nombre. Era Rodrigo, mi compañero de banco del colegio, al que no veía desde hacía veinte años. Perdimos tres trenes hablando de los viejos tiempos, y ahora nos juntamos todos los meses a tomar un café con otros compañeros de clase." }], question: "Persona 4", options: ["Rompió algo que no era suyo.", "Hizo un viaje que no había planeado.", "Se encontró por casualidad con un viejo amigo.", "Cometió un error con el idioma.", "Tuvo problemas con una compra por internet.", "Se quedó encerrado en un lugar.", "Se olvidó de un cumpleaños.", "Ganó un concurso.", "Cambió de profesión."], answer: 2 },
              { audio: [{ who: "B", line: "Un viernes acompañé a mi hermana a la estación de autobuses, porque se iba a la costa a pasar el fin de semana. Mientras esperábamos, me dijo medio en broma que todavía quedaban asientos libres. Lo pensé cinco minutos, compré un boleto y me fui con ella, ¡sin maleta y sin traje de baño!" }], question: "Persona 5", options: ["Rompió algo que no era suyo.", "Hizo un viaje que no había planeado.", "Se encontró por casualidad con un viejo amigo.", "Cometió un error con el idioma.", "Tuvo problemas con una compra por internet.", "Se quedó encerrado en un lugar.", "Se olvidó de un cumpleaños.", "Ganó un concurso.", "Cambió de profesión."], answer: 1 },
              { audio: [{ who: "B", line: "Durante quince años fui contadora en un banco, pero nunca fui feliz entre tantos números. A los cuarenta decidí estudiar jardinería y mi familia pensó que estaba loca. Hoy tengo mi propia empresa, diseño jardines para casas y restaurantes, y por fin me levanto contenta cada mañana, aunque gano menos que antes." }], question: "Persona 6", options: ["Rompió algo que no era suyo.", "Hizo un viaje que no había planeado.", "Se encontró por casualidad con un viejo amigo.", "Cometió un error con el idioma.", "Tuvo problemas con una compra por internet.", "Se quedó encerrado en un lugar.", "Se olvidó de un cumpleaños.", "Ganó un concurso.", "Cambió de profesión."], answer: 8 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 5. Vypočujte si rozhovor Marcosa a Silvie (dvakrát). O kom je každá veta: o Marcosovi, o Silvii, alebo o nikom z nich? (6 otázok)" },
            audio: [
              { who: "A", line: "Silvia, ¿tienes un minuto? Necesito tu consejo. Quiero comprarme un celular nuevo." },
              { who: "B", line: "Claro, Marcos. ¿Qué le pasó al tuyo? ¿Se rompió?" },
              { who: "A", line: "No, funciona, pero es muy lento y la batería no me dura ni medio día. Ya tiene cinco años." },
              { who: "B", line: "Cinco años no es tanto. ¿Por qué no le cambias solo la batería? Es mucho más barato. Yo lo hice con el mío el año pasado y funciona como nuevo." },
              { who: "A", line: "Lo pensé, pero también quiero una cámara mejor. El mes que viene me voy de viaje a la Patagonia y quiero sacar buenas fotos." },
              { who: "B", line: "Ah, entonces es otra cosa. Los celulares nuevos sacan fotos muy buenas, casi como una cámara profesional. ¿Y cuánto quieres gastar?" },
              { who: "A", line: "No más de cuatrocientos dólares. No necesito el último modelo." },
              { who: "B", line: "Mi hermano trabaja en una tienda de electrónica en el centro. Si quieres, le pregunto qué te recomienda. A veces tienen modelos del año pasado con descuento." },
              { who: "A", line: "¡Sería genial! ¿Y comprar por internet no es más barato?" },
              { who: "B", line: "A veces sí, pero yo prefiero las tiendas. Una vez compré una computadora en línea y llegó rota. Tardaron dos meses en cambiármela." },
              { who: "A", line: "Uf, qué mala suerte. Bueno, pregúntale a tu hermano, por favor. ¿Puedo ir a la tienda el sábado?" },
              { who: "B", line: "El sábado él no trabaja, pero el viernes por la tarde sí. Te escribo su número esta noche." },
              { who: "A", line: "Perfecto. Te debo una. Si encuentro algo bueno, te invito a un café." },
              { who: "B", line: "¡Trato hecho! Y no te olvides de hacer una copia de tus fotos antes de cambiar de teléfono." }
            ],
            items: [
              { question: "Su teléfono tiene problemas de batería.", options: ["Marcos", "Silvia", "Ninguno de los dos"], answer: 0 },
              { question: "Le cambió la batería a su teléfono.", options: ["Marcos", "Silvia", "Ninguno de los dos"], answer: 1 },
              { question: "Se va de viaje pronto.", options: ["Marcos", "Silvia", "Ninguno de los dos"], answer: 0 },
              { question: "Trabaja en una tienda de electrónica.", options: ["Marcos", "Silvia", "Ninguno de los dos"], answer: 2 },
              { question: "Tuvo un problema con una compra en línea.", options: ["Marcos", "Silvia", "Ninguno de los dos"], answer: 1 },
              { question: "Quiere comprar el modelo más nuevo.", options: ["Marcos", "Silvia", "Ninguno de los dos"], answer: 2 }
            ]
          }
        ]
      },

      // ===== Writing: 60 min, 2 tasks =====
      {
        id: "writing",
        minutes: 60,
        tasks: [
          {
            kind: "write",
            instruction: { sk: "Úloha 1. Kamarátka Daniela vám poslala tento e-mail:\n«¡Hola! ¿Te enteraste? Nuestro amigo Tomás se va a trabajar a Canadá dentro de un mes. Estoy pensando en organizarle una fiesta de despedida sorpresa, pero no sé por dónde empezar. ¿Dónde crees que podríamos hacerla? ¿Qué le podríamos regalar entre todos? ¿Puedes ayudarme con algo? Me gustaría invitar a sus compañeros de trabajo y a sus amigos del equipo de fútbol. Él no puede enterarse de nada, así que no le comentes nada. Escríbeme pronto, por favor. Besos, Daniela»\nOdpovedzte jej (100 – 120 slov): reagujte na novinku; navrhnite miesto oslavy a povedzte prečo; navrhnite darček; napíšte, s čím môžete pomôcť; napíšte, kedy máte čas, a rozlúčte sa." },
            minWords: 100,
            maxWords: 120,
            checklist: [
              { sk: "Reagoval(a) som na novinku a rozlúčil(a) som sa." },
              { sk: "Navrhol (navrhla) som miesto oslavy a zdôvodnil(a) som to." },
              { sk: "Navrhol (navrhla) som darček." },
              { sk: "Napísal(a) som, s čím pomôžem a kedy mám čas." },
              { sk: "Text má 100 – 120 slov a použil(a) som aspoň jeden konjunktív alebo podmieňovací spôsob." }
            ],
            model: "¡Hola, Daniela!\n¡No lo sabía! Me alegro mucho por Tomás, aunque lo vamos a extrañar. Me parece una idea genial que le hagamos una fiesta sorpresa.\nCreo que podríamos hacerla en la terraza del bar Luna, donde siempre nos juntamos los viernes. Es grande, tiene buena música y a él le encanta. Como regalo, ¿qué te parece si le compramos una chaqueta de invierno muy abrigada? ¡En Canadá hace muchísimo frío!\nYo puedo encargarme de las invitaciones y de hablar con el dueño del bar para reservar. Además, podría preparar un video con fotos de todos estos años.\nEstoy libre todas las tardes después de las seis. Llámame cuando quieras y lo organizamos.\nBesos,\nLucía"
          },
          {
            kind: "write",
            instruction: { sk: "Úloha 2. Vyberte si jednu možnosť a napíšte text (130 – 150 slov).\nMožnosť A: Prečítali ste si túto správu:\n«Una empresa de tecnología ha creado un robot capaz de cuidar a personas mayores en su casa: les recuerda cuándo tomar sus medicinas, les da conversación y avisa a la familia si hay algún problema. Sus creadores creen que dentro de diez años estará en millones de hogares.»\nNapíšte text, v ktorom vyjadríte názor na takéto roboty, uvediete ich výhody a nevýhody, opíšete, ako technológie pomáhajú (alebo nepomáhajú) vašej rodine, a zakončíte vlastným záverom.\nMožnosť B: Prečítali ste si túto správu:\n«Un pueblo de montaña ofrece una casa gratis a las familias jóvenes que se comprometan a vivir allí al menos cinco años. El objetivo es evitar que el pueblo desaparezca: en los últimos treinta años, su población ha pasado de dos mil a doscientos habitantes.»\nNapíšte text, v ktorom poviete, či by ste žili na dedine, porovnáte život v meste a na vidieku, vyjadríte názor na tento nápad a napíšete, kde by ste chceli žiť v budúcnosti." },
            minWords: 130,
            maxWords: 150,
            checklist: [
              { sk: "Odpovedal(a) som na všetky body zvolenej možnosti." },
              { sk: "Porovnal(a) som výhody a nevýhody a spojil(a) som ich spojkami (por un lado…, sin embargo…, además…)." },
              { sk: "Vyjadril(a) som názor a zdôvodnil(a) som ho." },
              { sk: "Použil(a) som aspoň jeden konjunktív a jeden podmieňovací spôsob (no creo que…, me gustaría…)." },
              { sk: "Text má 130 – 150 slov a jasný záver." }
            ],
            model: "(Možnosť A) La noticia me parece interesante, pero tengo sentimientos contradictorios. Por un lado, un robot así puede ser muy útil. Muchas personas mayores viven solas y olvidan tomar sus medicinas, y el robot podría avisar a la familia si se caen o se encuentran mal. Además, sería más barato que una persona que los cuidara todo el día.\nSin embargo, no creo que una máquina pueda reemplazar el cariño de una persona. Los mayores necesitan que alguien los escuche, les dé un abrazo y comparta su tiempo con ellos.\nEn mi familia, la tecnología nos ayuda mucho: mi abuela vive a trescientos kilómetros y hablamos por videollamada casi todos los días. Gracias a eso, la vemos contenta y tranquila.\nEn conclusión, creo que los robots pueden ser una buena ayuda, siempre que no sean una excusa para visitar menos a nuestros mayores."
          }
        ]
      },

      // ===== Speaking: 15 min (+15 min to prepare), 4 tasks =====
      {
        id: "speaking",
        minutes: 30,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Krátka prezentácia (2 – 3 minúty). Na skutočnej skúške si vyberáte z dvoch tém a máte 15 minút na prípravu úloh 1 a 2. Hovorte o téme a pri tom odpovedzte na otázky." },
            topic: "La tecnología en mi vida",
            prompts: [
              "¿Qué aparatos tecnológicos usas cada día y para qué?",
              "¿Cuánto tiempo pasas al día delante de una pantalla?",
              "¿Cómo era tu vida antes de tener teléfono inteligente?",
              "¿Qué ventajas y qué peligros tiene la tecnología?",
              "¿Qué invento te gustaría que existiera en el futuro?"
            ],
            seconds: 150,
            model: "Voy a hablar de la tecnología en mi vida. Cada día uso el teléfono, la computadora del trabajo y, por la noche, la televisión. El teléfono lo uso para casi todo: para escribir a mis amigos, para leer las noticias, para pagar y para orientarme en la ciudad. Calculo que paso unas seis horas al día delante de una pantalla, y la verdad es que me parece demasiado. Cuando era adolescente no tenía teléfono inteligente: quedábamos con los amigos en la plaza a una hora fija y, si alguien llegaba tarde, simplemente esperábamos. Creo que la tecnología tiene muchas ventajas, porque nos permite estar en contacto con personas que viven lejos y aprender cualquier cosa. Pero también tiene peligros, como la falta de privacidad o la dependencia del teléfono. En el futuro me gustaría que existiera una máquina para viajar a cualquier lugar en un segundo. ¡Así podría ver a mi familia todos los días!"
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 2. Rozhovor so skúšajúcim o téme z úlohy 1 (3 – 4 minúty). Vypočujte si jeho otázky a odpovedzte nahlas celými vetami." },
            turns: [
              { line: "Dices que pasas seis horas delante de una pantalla. ¿Has intentado alguna vez reducir ese tiempo?", model: "Sí, el verano pasado pasé una semana sin teléfono en la montaña. Al principio fue difícil, pero después me sentí muy tranquilo." },
              { line: "¿Compras cosas por internet? ¿Por qué?", model: "Sí, sobre todo libros y ropa deportiva, porque es cómodo y muchas veces más barato. Pero la comida prefiero comprarla en el mercado." },
              { line: "¿Crees que los niños deberían tener teléfono? ¿A partir de qué edad?", model: "No creo que un niño de ocho años necesite un teléfono. Yo esperaría hasta los doce o trece años, y con algunas reglas." },
              { line: "¿Te preocupa la seguridad de tus datos personales?", model: "Bastante. Intento no publicar fotos de mi casa ni de mi familia, y uso contraseñas diferentes para cada cuenta." },
              { line: "Si tuvieras que vivir un mes sin internet, ¿qué extrañarías?", model: "Extrañaría sobre todo las videollamadas con mis amigos que viven en otros países. Lo demás creo que podría hacerlo de otra manera." },
              { line: "Muy bien, gracias. Pasamos ahora a la tarea siguiente.", model: "De acuerdo, gracias." }
            ]
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 3. Opis fotografie (2 – 3 minúty). Predstavte si túto fotografiu: v reštaurácii pri okne sedí pár okolo štyridsiatky. Čašník prináša na tanieri veľkú rybu, ale žena ukazuje do jedálneho lístka a krúti hlavou. Muž sa pozerá na hodinky. Pri vedľajšom stole oslavuje skupina mladých ľudí narodeniny s tortou a sviečkami. Opíšte fotografiu po španielsky a povedzte, čo sa podľa vás stalo." },
            topic: "En el restaurante",
            prompts: [
              "¿Dónde están estas personas y qué hacen?",
              "¿Cómo son? ¿Cómo se sienten?",
              "¿Qué crees que ha pasado con la comida?",
              "¿Qué celebran en la otra mesa?",
              "¿Cómo crees que va a terminar la situación?"
            ],
            seconds: 150,
            model: "En la foto se ve un restaurante bastante elegante. En una mesa al lado de la ventana hay una pareja de unos cuarenta años. El mesero les está trayendo un plato con un pescado grande, pero la mujer está señalando la carta y mueve la cabeza: parece que no es lo que había pedido. Quizá ella es vegetariana o había pedido otro plato. El hombre está mirando el reloj; creo que llevan mucho tiempo esperando y está un poco molesto. En la mesa de al lado hay un grupo de jóvenes que están celebrando un cumpleaños con un pastel y velas. Ellos, en cambio, están muy contentos, se ríen y sacan fotos. Me imagino que al final el mesero va a pedir disculpas, les va a traer el plato correcto y probablemente no les cobrará el postre."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 4. Situácia (2 – 3 minúty). Ste žena alebo muž z fotografie. Objednali ste si zeleninové rizoto, ale čašník priniesol rybu a na jedlo čakáte už 40 minút. Skúšajúci je čašník. Vypočujte si jeho repliky a odpovedzte nahlas." },
            turns: [
              { line: "Aquí tienen: el pescado a la plancha. ¡Buen provecho!", model: "Perdone, pero creo que hay un error. Yo pedí el risotto de verduras, no el pescado." },
              { line: "¿Está segura? En la comanda dice pescado.", model: "Sí, estoy segura. Soy vegetariana, así que nunca pido pescado. Además, llevamos cuarenta minutos esperando." },
              { line: "Lo siento mucho, ha sido un error de la cocina. Le traigo el risotto enseguida.", model: "Se lo agradezco, pero ¿cuánto va a tardar? Tenemos que irnos dentro de media hora." },
              { line: "Unos diez minutos. Mientras tanto, ¿quieren tomar algo?", model: "Sí, tráiganos dos aguas minerales, por favor. Y nos gustaría que no nos cobraran la espera, porque ha sido muy larga." },
              { line: "Por supuesto. Las bebidas y el postre corren por cuenta de la casa.", model: "Muy amable, muchas gracias. Así da gusto." },
              { line: "De nada. Y de nuevo, disculpen las molestias.", model: "No se preocupe, son cosas que pasan." }
            ]
          }
        ],
        checklist: [
          { sk: "V prezentácii som hovoril(a) 2 – 3 minúty a odpovedal(a) som na všetky otázky." },
          { sk: "V rozhovore som odpovedal(a) celými vetami, porovnal(a) som minulosť s prítomnosťou a zdôvodnil(a) som názor." },
          { sk: "Opísal(a) som fotografiu: miesto, ľudí, čo robia, ako sa cítia a čo sa podľa mňa stalo." },
          { sk: "V situácii som zdvorilo vysvetlil(a) problém a povedal(a), čo chcem (perdone…, me gustaría que…)." },
          { sk: "Hovoril(a) som plynulo, bez dlhých prestávok." }
        ]
      }
    ]
  };

  window.AppData.spanish = window.AppData.spanish || {};
  window.AppData.spanish.EXAM_TESTS = (window.AppData.spanish.EXAM_TESTS || []).concat([TEST_1, TEST_2, TEST_3]);
})();
