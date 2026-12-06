/*
 * data/spanish-exam-a2.js — A2 mock tests of the Spanish course for Slovak
 * speakers (three tests since version 0.12.3).
 *
 * Format: the DELE A2 of the Instituto Cervantes ("Especificaciones DELE A2"
 * and "Guía del examen DELE A2", 2020 version; agenda.cervantes.es, read
 * 06-12-2026):
 *   reading    60 min, 4 tasks, 25 questions:
 *              1) an e-mail or letter (250-300 words), 5 questions
 *              2) eight short public texts (notices, ads, blogs), 8 questions
 *              3) three texts A / B / C (100-120 words each), 6 sentences to match
 *              4) a longer text (375-425 words), 6 questions
 *   listening  40 min, 4 tasks, 25 questions:
 *              1) six short conversations, 6 questions
 *              2) six radio messages, 6 questions
 *              3) one conversation; 6 sentences: him, her or neither
 *              4) seven short messages matched with sentences, 7 questions
 *   writing    45 min, 2 tasks (answer to a message, 60-70 words; a short text,
 *              option A or B, 70-80 words)
 *   speaking   12 min (+12 min to prepare), 3 tasks (short presentation,
 *              description of a photo, conversation with the examiner)
 * Differences with the real exam, said on screen: the options of listening
 * task 1 are pictures there (texts here); listening task 4 uses one shared
 * list of ten sentences (here each message offers three of them); the photo
 * of speaking task 2 is described in Slovak instead of shown.
 *
 * Structure: the same as the A1 tests (data/spanish-exam-a1.js), read by the
 * shared exam screens (js/screens-exam.js) with the course's A2 profile
 * (js/screens-spanish.js). Instructions and checklists are { sk }; texts,
 * questions and options are Spanish (neutral Latin American). `answer` is the
 * index of the right option. Options are shuffled on screen, except in tasks
 * with `fixedOrder: true` (A / B / C, or him / her / neither), whose options
 * keep their order.
 *
 * Load after data/spanish-exam-a1.js: the tests are added to
 * AppData.spanish.EXAM_TESTS.
 *
 * Depends on: nothing. Used by js/screens-spanish.js (through AppExamEngine).
 */

window.AppData = window.AppData || {};

(function () {
  "use strict";

  // ===== Test 1: travel, experiences and the past =====
  const TEST_1 = {
    id: "es-a2-1",
    level: "A2",
    number: 1,
    parts: [
      // ===== Reading: 60 min, 4 tasks, 25 questions (5, 8, 6, 6) =====
      {
        id: "reading",
        minutes: 60,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Prečítajte si e-mail, ktorý Valeria poslala kamarátke Martine, a vyberte správnu odpoveď (5 otázok)." },
            text: "Hola, Martina:\n¿Cómo estás? Perdón por no escribirte antes, pero estas semanas han sido muy intensas. Como sabes, en septiembre me mudé a Valparaíso por mi nuevo trabajo en una agencia de turismo. Al principio fue difícil: no conocía a nadie y el departamento que alquilé era muy oscuro y ruidoso. Por suerte, en octubre encontré otro más grande, en un cerro, con una vista increíble al mar. Lo comparto con Inés, una chica de Santiago que estudia arquitectura. Es muy simpática y cocina muy bien.\nEl trabajo me encanta. Organizo excursiones para grupos de extranjeros y a veces también hago de guía. La semana pasada acompañé a un grupo de alemanes a Viña del Mar y lo pasamos genial, aunque hizo mucho viento y uno de ellos perdió su sombrero en la playa. Mi jefe, don Raúl, es exigente pero justo, y mis compañeros me ayudan mucho.\nLo único malo es que trabajo casi todos los sábados, porque es el día con más turistas. Por eso descanso los lunes. Ese día voy al mercado, camino por el puerto o tomo clases de surf. ¡Ya me he caído muchísimas veces, pero me divierto mucho!\nTe escribo también por una razón especial: en enero tengo dos semanas de vacaciones y quiero viajar al norte, al desierto de Atacama. ¿Quieres venir conmigo? Podemos encontrarnos en Santiago el 10 de enero y viajar juntas en bus. Ya he mirado los precios y no es muy caro.\nEscríbeme pronto y cuéntame qué tal tu nuevo curso de fotografía.\nUn abrazo grande,\nValeria",
            items: [
              { question: "¿Por qué se mudó Valeria a Valparaíso?", options: ["Por un trabajo nuevo.", "Para estudiar arquitectura.", "Para vivir cerca de su familia."], answer: 0 },
              { question: "¿Cómo es el departamento donde vive ahora?", options: ["Tiene una vista muy bonita al mar.", "Es oscuro y ruidoso.", "Está en el centro, al lado del puerto."], answer: 0 },
              { question: "¿Qué pasó en la excursión a Viña del Mar?", options: ["Un turista perdió su sombrero.", "Llovió todo el día.", "El grupo perdió el bus."], answer: 0 },
              { question: "¿Qué día descansa Valeria?", options: ["El lunes.", "El sábado.", "El viernes."], answer: 0 },
              { question: "¿Qué le propone Valeria a Martina?", options: ["Viajar juntas al desierto en enero.", "Tomar clases de surf en Valparaíso.", "Hacer juntas un curso de fotografía."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si osem krátkych textov (oznamy, inzeráty, blog) a vyberte správnu odpoveď (8 otázok)." },
            items: [
              { text: "MUSEO DE BELLAS ARTES. Del 3 al 28 de marzo, exposición «Retratos de México». Horario: de martes a domingo, de 10:00 a 19:00. Entrada general: 8 €. Estudiantes y mayores de 65 años: 4 €. Los miércoles la entrada es gratis para todos. Visitas guiadas los sábados a las 12:00, con reserva en nuestra página web. No se permite hacer fotos con flash.", question: "¿Cuándo se puede ver la exposición sin pagar?", options: ["Los miércoles.", "Los sábados a las 12:00.", "Todos los días por la tarde."], answer: 0 },
              { text: "Aviso a los vecinos: el próximo lunes, de 9:00 a 14:00, no habrá agua en el edificio por obras en las tuberías. Les recomendamos guardar agua el domingo por la noche para cocinar y lavarse. Si tienen alguna pregunta, pueden hablar con el portero, que está en el edificio de 8:00 a 16:00. Disculpen las molestias. La administración.", question: "¿Qué recomienda la administración?", options: ["Guardar agua antes del lunes.", "Salir del edificio el lunes.", "Llamar a la administración el domingo."], answer: 0 },
              { text: "Se busca persona para cuidar a un perro tranquilo de lunes a viernes, de 13:00 a 15:00: sacarlo a pasear y darle de comer. Barrio Palermo. Pago semanal. Es necesario que le gusten los animales y que viva cerca. El perro se llama Toby y tiene seis años. Llamar a Graciela después de las 18:00.", question: "¿Qué tiene que hacer la persona?", options: ["Pasear al perro al mediodía.", "Cuidar al perro los fines de semana.", "Bañar al perro una vez por semana."], answer: 0 },
              { text: "Biblioteca Central. Nuevo servicio: desde el 1 de febrero puede pedir libros por internet y recogerlos en cualquier biblioteca de la ciudad en 48 horas. Solo necesita su carné de socio. El préstamo es de tres semanas y puede renovarlo dos veces por teléfono o en la web. El servicio es gratuito para todos los socios.", question: "¿Qué novedad ofrece la biblioteca?", options: ["Se pueden pedir libros en línea.", "El préstamo dura ahora tres meses.", "Ya no hace falta el carné de socio."], answer: 0 },
              { text: "Restaurante La Huerta. Menú del día de lunes a viernes: primer plato, segundo plato, postre y bebida por 12 €. Tenemos opciones vegetarianas todos los días. Los fines de semana, solo carta. Aceptamos reservas para grupos de más de seis personas. El café no está incluido en el menú y cuesta 1,50 € más.", question: "¿Qué incluye el menú del día?", options: ["Dos platos, postre y bebida.", "Solo platos vegetarianos.", "Un plato y un café."], answer: 0 },
              { text: "Blog «Viajar barato». Mi consejo de hoy: si viajan en avión, lleven solo equipaje de mano, porque las maletas grandes cuestan mucho en las compañías de bajo costo. Además, compren los pasajes con dos o tres meses de anticipación y eviten los viernes y los domingos, que son los días más caros.", question: "¿Qué recomienda el autor del blog?", options: ["No viajar los viernes ni los domingos.", "Comprar los pasajes el mismo día del viaje.", "Llevar siempre una maleta grande."], answer: 0 },
              { text: "Polideportivo municipal: este verano, cursos de natación para niños de 4 a 12 años, en grupos de ocho alumnos como máximo. Julio: de lunes a jueves por la mañana. Agosto: martes y jueves por la tarde. Inscripciones en la recepción desde el 15 de junio. Los niños tienen que traer gorro y toalla.", question: "¿Qué deben llevar los niños?", options: ["Un gorro y una toalla.", "Una foto y un documento.", "Ropa de deporte y agua."], answer: 0 },
              { text: "Foro «Vivir en la ciudad». Escribe Lucas: «Hace un mes me compré una bicicleta eléctrica y estoy muy contento. Antes tardaba cuarenta minutos en bus hasta el trabajo y ahora solo veinte. Lo malo es que en mi oficina no hay lugar para dejarla y tengo que subirla todos los días al tercer piso».", question: "¿Qué problema tiene Lucas?", options: ["No tiene dónde dejar la bicicleta en la oficina.", "Tarda más que antes en llegar al trabajo.", "Su bicicleta se rompió la semana pasada."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Prečítajte si tri ponuky cestovnej kancelárie (A, B, C). Ku ktorej ponuke sa hodí každá veta? (6 otázok)" },
            text: "A. Glaciares de la Patagonia (Argentina). Cinco días y cuatro noches en El Calafate. El precio incluye el vuelo desde Buenos Aires, el hotel con desayuno y una excursión en barco al glaciar Perito Moreno. El tercer día pueden caminar sobre el hielo con un guía: esta actividad es opcional, se paga aparte y solo es para personas de 18 a 60 años. Recomendamos llevar ropa de abrigo y lentes de sol, porque incluso en verano hace frío y el sol es muy fuerte. Salidas todos los lunes de noviembre a marzo, en grupos de doce personas como máximo. Es necesario reservar con un mes de anticipación.\n\nB. Cusco y Machu Picchu (Perú). Un viaje de una semana para conocer la historia de los incas. Dormimos en hoteles pequeños del centro de Cusco y visitamos los mercados, los museos y el Valle Sagrado. El quinto día subimos a Machu Picchu en tren y por la tarde tienen tiempo libre en Aguas Calientes. Atención: Cusco está a más de 3000 metros de altura y los primeros días algunas personas se sienten mal. Por eso el programa empieza con un día tranquilo. Las comidas no están incluidas, pero el guía les recomienda restaurantes típicos. El precio incluye también la entrada a Machu Picchu.\n\nC. Playas del Caribe (México). Diez días de descanso en la Riviera Maya, en un hotel con todo incluido: desayuno, almuerzo, cena y bebidas. El hotel tiene tres piscinas, un club para niños y clases gratis de buceo para principiantes. Desde el hotel salen excursiones a las ruinas mayas de Tulum y a los cenotes, unos lagos subterráneos de agua dulce donde se puede nadar. Es el viaje ideal para familias: los niños menores de cinco años no pagan el hotel ni las comidas. La mejor época es de diciembre a abril; de junio a octubre llueve más y hace mucho calor.",
            items: [
              { question: "En este viaje las comidas se pagan aparte.", options: ["A", "B", "C"], answer: 1 },
              { question: "Este viaje es una buena opción para ir con hijos.", options: ["A", "B", "C"], answer: 2 },
              { question: "En este viaje hay una actividad que cuesta más.", options: ["A", "B", "C"], answer: 0 },
              { question: "El programa empieza despacio por la altura.", options: ["A", "B", "C"], answer: 1 },
              { question: "Se puede aprender gratis un deporte acuático.", options: ["A", "B", "C"], answer: 2 },
              { question: "Los grupos son pequeños.", options: ["A", "B", "C"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Prečítajte si text z blogu, v ktorom Rosa rozpráva o svojej ceste, a vyberte správnu odpoveď (6 otázok)." },
            text: "Mi primer viaje sola\nMe llamo Rosa, tengo sesenta y dos años y el año pasado hice algo que nunca había imaginado: viajé sola a otro continente. Durante cuarenta años trabajé como maestra en una escuela de Montevideo. Siempre me gustaron los viajes, pero cuando era joven no tenía dinero y después, con tres hijos, no tenía tiempo. Cuando me jubilé, mis hijos me regalaron una maleta nueva y me dijeron: «Mamá, ahora te toca a ti».\nElegí España porque allí nació mi abuelo, en un pueblo pequeño de Galicia. Preparé el viaje durante seis meses: compré una guía, miré mapas en la computadora y hasta tomé un curso para usar las aplicaciones del celular. Mi nieta me enseñó a reservar hoteles por internet y a pagar con el teléfono.\nEl vuelo fue largo, de casi trece horas, pero dormí bastante. Pasé los primeros días en Madrid. Visité el Museo del Prado, caminé muchísimo por el centro y probé el chocolate con churros, que me encantó. También fui a un partido de fútbol con unos turistas argentinos que conocí en el hotel. Lo más difícil fue el horario: allí cenan muy tarde, a las nueve o a las diez de la noche, y los primeros días yo tenía hambre a las siete.\nDespués tomé un tren a Santiago de Compostela y de allí un bus al pueblo de mi abuelo. Es un lugar muy verde, con casas de piedra y mucha lluvia. En la iglesia encontré el nombre de mi bisabuela en un libro muy antiguo. También conocí a una señora que se llama igual que yo, Rosa Castro, y que resultó ser una prima lejana. Me invitó a comer a su casa y me mostró fotos de la familia que yo nunca había visto. Fue el momento más emocionante del viaje.\nPasé un mes entero en España. No todo fue fácil: un día perdí el tren porque me equivoqué de estación y otro día llovió tanto que no pude salir del hotel. Pero aprendí que puedo resolver los problemas sola y que nunca es tarde para empezar algo nuevo.\nAhora estoy preparando mi próximo viaje: quiero conocer Italia. Esta vez no voy a ir sola, porque mi prima Rosa quiere venir conmigo. Ya hemos comprado los pasajes para mayo.",
            items: [
              { question: "¿Por qué Rosa no viajaba cuando era joven?", options: ["Porque no tenía dinero.", "Porque tenía miedo de los aviones.", "Porque trabajaba en otro país."], answer: 0 },
              { question: "¿Por qué eligió España?", options: ["Porque su abuelo era de allí.", "Porque sus hijos vivían allí.", "Porque el viaje era barato."], answer: 0 },
              { question: "¿Quién le enseñó a reservar hoteles por internet?", options: ["Su nieta.", "Su hija.", "La profesora del curso."], answer: 0 },
              { question: "¿Qué le costó más en Madrid?", options: ["Acostumbrarse a la hora de la cena.", "Entender a la gente.", "Caminar por el centro."], answer: 0 },
              { question: "¿Qué pasó en el pueblo de su abuelo?", options: ["Conoció a una pariente.", "Perdió el tren.", "Compró una casa de piedra."], answer: 0 },
              { question: "¿Con quién va a viajar a Italia?", options: ["Con su prima.", "Sola.", "Con su nieta."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 40 min, 4 tasks, 25 questions (6, 6, 6, 7) =====
      {
        id: "listening",
        minutes: 40,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si šesť rozhovorov (každý dvakrát) a vyberte správnu odpoveď. Na skutočnej skúške sú možnosti obrázky." },
            items: [
              { audio: [
                  { who: "A", line: "Buenas noches. ¿Ya sabe qué va a pedir?" },
                  { who: "B", line: "Sí. Para mí, la sopa de verduras y después el pollo con papas." },
                  { who: "A", line: "Lo siento, hoy no tenemos pollo. ¿Le traigo el pescado a la plancha? Viene con ensalada." },
                  { who: "B", line: "Bueno, el pescado está bien. Pero sin ensalada, por favor; con arroz." },
                  { who: "A", line: "Perfecto. ¿Y para tomar?" },
                  { who: "B", line: "Una limonada, gracias." }
                ], question: "¿Qué va a comer de segundo plato?", options: ["Pescado con arroz.", "Pollo con papas.", "Pescado con ensalada."], answer: 0 },
              { audio: [
                  { who: "B", line: "Buenos días, un pasaje a Rosario para hoy, por favor." },
                  { who: "A", line: "El tren de las diez ya está completo. Hay lugar en el de las doce y media o en el de las cuatro." },
                  { who: "B", line: "Con el de las doce y media llego tarde a mi reunión. ¿Y en bus?" },
                  { who: "A", line: "Hay un bus a las once que llega a la una y media." },
                  { who: "B", line: "Entonces voy en bus. ¿Dónde compro el pasaje?" },
                  { who: "A", line: "En la ventanilla de enfrente." }
                ], question: "¿Cómo va a viajar la mujer?", options: ["En el bus de las once.", "En el tren de las diez.", "En el tren de las doce y media."], answer: 0 },
              { audio: [
                  { who: "A", line: "Hola, quería devolver esta camisa. Me queda chica." },
                  { who: "B", line: "¿Tiene el ticket?" },
                  { who: "A", line: "Sí, aquí está. La compré el sábado." },
                  { who: "B", line: "No podemos devolverle el dinero, pero puede cambiarla por otra talla o elegir otra prenda." },
                  { who: "A", line: "Bueno, entonces la cambio por una talla más grande. La misma, en azul." },
                  { who: "B", line: "Muy bien. Un momento, por favor." }
                ], question: "¿Qué hace al final el cliente?", options: ["Cambia la camisa por una más grande.", "Recibe su dinero.", "Elige unos pantalones."], answer: 0 },
              { audio: [
                  { who: "B", line: "Buenas tardes. Tengo tos desde hace tres días y me duele la garganta." },
                  { who: "A", line: "¿Tiene fiebre?" },
                  { who: "B", line: "No, fiebre no." },
                  { who: "A", line: "Entonces le recomiendo este jarabe: una cucharada tres veces al día, después de las comidas. Y tome mucha agua y té con miel." },
                  { who: "B", line: "¿Y si no mejoro?" },
                  { who: "A", line: "Si en cinco días sigue igual, vaya al médico." }
                ], question: "¿Cuándo tiene que tomar el jarabe?", options: ["Después de comer.", "Antes de dormir.", "Cada cinco horas."], answer: 0 },
              { audio: [
                  { who: "A", line: "Buenas noches, tengo una reserva a nombre de Ortiz." },
                  { who: "B", line: "Sí, señor Ortiz: una habitación doble para tres noches. Es la 305, en el tercer piso." },
                  { who: "A", line: "¿A qué hora es el desayuno?" },
                  { who: "B", line: "De siete a diez, en el restaurante de la planta baja. El gimnasio está en el primer piso y abre a las seis." },
                  { who: "A", line: "Gracias. ¿Me puede despertar mañana a las seis y media?" },
                  { who: "B", line: "Por supuesto." }
                ], question: "¿Dónde se sirve el desayuno?", options: ["En la planta baja.", "En el tercer piso.", "En el primer piso."], answer: 0 },
              { audio: [
                  { who: "B", line: "Hola, Nico. ¿Vamos al cine esta noche? Dan la nueva película de ciencia ficción." },
                  { who: "A", line: "Hoy no puedo, tengo que estudiar para el examen de mañana. ¿Por qué no vamos el viernes?" },
                  { who: "B", line: "El viernes ceno con mis padres. ¿Y el sábado?" },
                  { who: "A", line: "El sábado sí. ¿A la función de las ocho?" },
                  { who: "B", line: "Perfecto, a las ocho. Nos vemos en la puerta del cine." }
                ], question: "¿Cuándo van a ir al cine?", options: ["El sábado.", "Esta noche.", "El viernes."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si šesť krátkych správ z rádia (každú dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Radio Ciudad informa: por la lluvia, el concierto de rock de esta noche en el parque Central se ha cambiado al estadio cubierto. El horario es el mismo, a las nueve, y las entradas compradas siguen siendo válidas. ¡No se lo pierdan!" }], question: "¿Qué cambia en el concierto?", options: ["El lugar.", "La hora.", "El precio."], answer: 0 },
              { audio: [{ who: "B", line: "¿Quieres aprender a cocinar platos peruanos? La escuela Sabores ofrece un curso de cuatro sábados, de diez a una. Aprenderás a preparar ceviche, ají de gallina y postres típicos. Las plazas son limitadas. Inscríbete en nuestra web antes del 20 de mayo." }], question: "¿Cuándo son las clases?", options: ["Los sábados por la mañana.", "Cuatro días seguidos.", "El 20 de mayo."], answer: 0 },
              { audio: [{ who: "A", line: "Y ahora, el tiempo para mañana: en el norte, sol y temperaturas altas, hasta treinta grados. En el centro, nubes por la mañana y tormentas por la tarde. En el sur, frío y viento fuerte, con posibilidad de nieve en las montañas." }], question: "¿Qué tiempo hará en el centro por la tarde?", options: ["Habrá tormentas.", "Hará mucho sol.", "Va a nevar."], answer: 0 },
              { audio: [{ who: "B", line: "Atención, conductores: por un accidente, la autopista del Sol está cerrada entre las salidas doce y quince. La policía recomienda usar la ruta antigua por San Pedro. La autopista abrirá de nuevo a las cinco de la tarde. Les pedimos mucha paciencia." }], question: "¿Qué recomienda la policía?", options: ["Tomar otro camino.", "Esperar en la salida doce.", "Viajar antes de las cinco de la mañana."], answer: 0 },
              { audio: [{ who: "A", line: "Supermercados Ahorro celebra su aniversario: este fin de semana, todas las frutas y verduras tienen un treinta por ciento de descuento. Además, por compras de más de cincuenta euros, le regalamos una bolsa de tela. ¡Lo esperamos en todas nuestras tiendas!" }], question: "¿Qué reciben los clientes que gastan más de cincuenta euros?", options: ["Una bolsa.", "Un descuento en todos los productos.", "Fruta gratis."], answer: 0 },
              { audio: [{ who: "B", line: "Noticias locales: ayer se abrió un nuevo parque en el barrio Norte, con juegos para niños, una pista para bicicletas y un pequeño lago. El parque está abierto todos los días desde las siete de la mañana hasta las diez de la noche." }], question: "¿Qué hay en el nuevo parque?", options: ["Un lago.", "Una piscina.", "Un museo."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Vypočujte si rozhovor Tomása a Eleny (dvakrát). O kom je každá veta: o Tomásovi, o Elene, alebo o nikom z nich? (6 otázok)" },
            audio: [
              { who: "A", line: "Hola, Elena. ¡Qué sorpresa! ¿Qué haces por aquí?" },
              { who: "B", line: "Hola, Tomás. Vengo del dentista, que tiene la consulta aquí al lado. ¿Y tú?" },
              { who: "A", line: "Yo trabajo en esa oficina de enfrente. Cambié de trabajo en septiembre." },
              { who: "B", line: "¡No sabía! ¿Y qué tal? ¿Estás contento?" },
              { who: "A", line: "Sí, mucho. Gano un poco menos, pero tengo más tiempo libre. Antes trabajaba diez horas al día y ahora solo siete." },
              { who: "B", line: "¡Qué bien! Yo sigo en el hospital, con turnos de noche. Estoy muy cansada, la verdad." },
              { who: "A", line: "¿Por qué no te tomas unas vacaciones?" },
              { who: "B", line: "Eso quiero. En diciembre voy a ir a la playa con mi hermana. Ya reservamos una casa pequeña en la costa." },
              { who: "A", line: "Qué envidia. Yo este año no puedo viajar: estoy ahorrando para comprarme un auto." },
              { who: "B", line: "¿Un auto? Pero si siempre vas en bicicleta a todos lados." },
              { who: "A", line: "Sí, pero ahora vivo lejos del centro, y en invierno es complicado." },
              { who: "B", line: "Te entiendo. Yo vivo cerca del hospital y voy caminando, pero cuando llueve tomo un taxi." },
              { who: "A", line: "Qué suerte vivir tan cerca." },
              { who: "B", line: "Bueno, oye, el sábado es el cumpleaños de Marta. Hace una fiesta en su casa a las nueve. ¿Vas a ir?" },
              { who: "A", line: "Claro, ya le compré un regalo: un libro de cocina. ¿Y tú?" },
              { who: "B", line: "Yo todavía no tengo nada. Quizás le compre unas flores." },
              { who: "A", line: "Si quieres, vamos juntos. Paso por tu casa a las ocho." },
              { who: "B", line: "Perfecto. Entonces nos vemos el sábado." },
              { who: "A", line: "¡Hasta el sábado!" }
            ],
            items: [
              { question: "Cambió de trabajo hace poco.", options: ["Tomás", "Elena", "Ninguno de los dos"], answer: 0 },
              { question: "Trabaja de noche.", options: ["Tomás", "Elena", "Ninguno de los dos"], answer: 1 },
              { question: "Va a viajar con su hermana.", options: ["Tomás", "Elena", "Ninguno de los dos"], answer: 1 },
              { question: "Quiere comprarse un auto.", options: ["Tomás", "Elena", "Ninguno de los dos"], answer: 0 },
              { question: "Estuvo enfermo o enferma la semana pasada.", options: ["Tomás", "Elena", "Ninguno de los dos"], answer: 2 },
              { question: "Ya tiene un regalo para Marta.", options: ["Tomás", "Elena", "Ninguno de los dos"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Vypočujte si sedem krátkych správ (každú dvakrát). Ku každej vyberte vetu, ktorá k nej patrí. Na skutočnej skúške sa vyberá zo spoločného zoznamu desiatich viet." },
            items: [
              { audio: [{ who: "B", line: "Hola, Laura, soy Pilar, de la escuela de baile. Te llamo para avisarte que hoy no hay clase porque la profesora está enferma. La clase del jueves es normal, a las siete. ¡Hasta el jueves!" }], question: "Mensaje 1", options: ["Se cancela una clase.", "Hay que llamar para confirmar una cita.", "Hay una fiesta en el barrio."], answer: 0 },
              { audio: [{ who: "A", line: "Pasajeros del vuelo 340 con destino a Bogotá: les informamos que su vuelo saldrá con una hora y media de retraso por problemas técnicos. La nueva hora de salida es a las 15:30." }], question: "Mensaje 2", options: ["Un vuelo sale con retraso.", "El servicio de bus es gratis hoy.", "Es necesario llevar un documento."], answer: 0 },
              { audio: [{ who: "B", line: "Buenos días, le habla la secretaria del doctor Fuentes. Su cita es mañana a las diez. Por favor, llámenos hoy antes de las seis para confirmarla; si no, tenemos que darla a otro paciente." }], question: "Mensaje 3", options: ["Hay que llamar para confirmar una cita.", "Se cancela una clase.", "Alguien olvidó algo en un lugar."], answer: 0 },
              { audio: [{ who: "A", line: "Señor Gómez, lo llamamos del restaurante El Rincón. Anoche dejó su paraguas negro en la mesa. Lo tenemos aquí, en la recepción; puede pasar a buscarlo cuando quiera. Que tenga un buen día." }], question: "Mensaje 4", options: ["Alguien olvidó algo en un lugar.", "La tienda cambia su horario.", "Se busca personal."], answer: 0 },
              { audio: [{ who: "B", line: "Estimados clientes: a partir del lunes, nuestra tienda abrirá a las nueve de la mañana y cerrará a las nueve de la noche, también los domingos. Gracias por su confianza." }], question: "Mensaje 5", options: ["La tienda cambia su horario.", "Se ofrece un descuento a estudiantes.", "Hay una fiesta en el barrio."], answer: 0 },
              { audio: [{ who: "A", line: "La Cafetería Central busca camareros y camareras para el verano. Ofrecemos un contrato de tres meses, de lunes a viernes. Si te interesa, trae tu currículum a la cafetería por las mañanas." }], question: "Mensaje 6", options: ["Se busca personal.", "Se ofrece un descuento a estudiantes.", "Hay que llamar para confirmar una cita."], answer: 0 },
              { audio: [{ who: "B", line: "Para entrar al examen de mañana es obligatorio presentar el pasaporte o el documento de identidad. Sin documento no se puede hacer el examen. Lleguen media hora antes, por favor." }], question: "Mensaje 7", options: ["Es necesario llevar un documento.", "Se cancela una clase.", "Un vuelo sale con retraso."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Writing: 45 min, 2 tasks =====
      {
        id: "writing",
        minutes: 45,
        tasks: [
          {
            kind: "write",
            instruction: {
              sk: "Úloha 1. Dostali ste túto správu od kamarátky Camily:\n«¡Hola! El mes que viene me voy a vivir a tu ciudad por trabajo y no conozco a nadie. ¿Qué barrio me recomiendas para vivir? ¿Qué se puede hacer allí los fines de semana? ¿Nos vemos cuando llegue? Un beso, Camila»\nOdpovedzte jej (60 – 70 slov): pozdravte ju, odporučte jej štvrť a povedzte prečo, napíšte, čo sa dá robiť cez víkend, navrhnite stretnutie a rozlúčte sa."
            },
            minWords: 60,
            maxWords: 70,
            checklist: [
              { sk: "Pozdravil(a) som a rozlúčil(a) som sa." },
              { sk: "Odporučil(a) som štvrť a napísal(a) som prečo." },
              { sk: "Napísal(a) som, čo sa dá robiť cez víkend." },
              { sk: "Navrhol (navrhla) som, kedy a kde sa stretneme." },
              { sk: "Text má 60 – 70 slov a slovesá sú v správnom tvare." }
            ],
            model: "¡Hola, Camila!\n¡Qué buena noticia! Te recomiendo vivir en Staré Mesto, el centro histórico. Es un poco caro, pero es muy bonito y puedes ir a todos lados a pie. Los fines de semana puedes pasear junto al río, visitar el castillo o tomar un café en la plaza principal. ¿Nos vemos el primer sábado? Te invito a almorzar en mi restaurante favorito.\nUn abrazo,\nJana"
          },
          {
            kind: "write",
            instruction: {
              sk: "Úloha 2. Vyberte si jednu možnosť a napíšte text (70 – 80 slov).\nMožnosť A: Napíšte o najlepšom výlete alebo dovolenke, ktorú ste zažili: kam ste išli, s kým, čo ste robili a čo sa vám najviac páčilo.\nMožnosť B: Napíšte o človeku, ktorého obdivujete: kto je, odkiaľ ho poznáte, čo urobil a prečo ho obdivujete."
            },
            minWords: 70,
            maxWords: 80,
            checklist: [
              { sk: "Odpovedal(a) som na všetky body zvolenej možnosti." },
              { sk: "Minulý čas (pretérito indefinido a perfecto) som použil(a) správne." },
              { sk: "Napísal(a) som, čo sa mi páčilo alebo prečo niekoho obdivujem." },
              { sk: "Použil(a) som spojky ako y, pero, porque, después, al final." },
              { sk: "Text má 70 – 80 slov." }
            ],
            model: "(Možnosť A) El verano pasado fui a Croacia con mi novio y dos amigos. Alquilamos un departamento pequeño cerca del mar, en Split. Todos los días nadábamos, tomábamos sol y comíamos pescado en el puerto. Un día hicimos una excursión en barco a una isla y vimos delfines. Lo que más me gustó fue la ciudad vieja por la noche, con música en las calles. Fue un viaje muy barato y muy divertido. ¡Quiero volver el año que viene!"
          }
        ]
      },

      // ===== Speaking: 12 min (+12 min to prepare), 3 tasks =====
      {
        id: "speaking",
        minutes: 24,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Krátka prezentácia (2 – 3 minúty). Na skutočnej skúške si vyberáte z dvoch tém. Môžete sa pripraviť." },
            topic: "Mi casa y mi barrio",
            prompts: ["¿Dónde vives y desde cuándo?", "¿Cómo es tu casa o tu departamento?", "¿Qué hay en tu barrio?", "¿Qué te gusta y qué no te gusta de tu barrio?", "¿Dónde te gustaría vivir en el futuro?"],
            seconds: 150,
            model: "Vivo en Petržalka, un barrio grande de Bratislava, desde hace cinco años. Mi departamento está en un octavo piso y tiene dos dormitorios, una cocina pequeña y un balcón. Desde el balcón se ve el castillo. En mi barrio hay muchos supermercados, un parque grande con un lago y una parada de tranvía. Me gusta porque es tranquilo y verde, pero no me gustan los edificios grises. En el futuro me gustaría vivir en una casa con jardín, cerca de las montañas."
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 2. Opis fotografie (2 – 3 minúty). Predstavte si túto fotografiu: na trhu s ovocím a zeleninou predavač s fúzmi váži jablká, staršia pani s veľkou taškou platí, vedľa stojí mladý muž s bicyklom a malé dievča je banán. Je slnečný deň. Opíšte ju po španielsky." },
            topic: "En el mercado",
            prompts: ["¿Dónde están las personas?", "¿Cómo son y qué ropa llevan?", "¿Qué están haciendo?", "¿Qué hay en el puesto?", "¿Qué crees que va a pasar después?"],
            seconds: 150,
            model: "En la foto hay un mercado de frutas y verduras. Es un día de sol. Detrás del puesto hay un vendedor con bigote; está pesando unas manzanas. Delante hay una señora mayor con una bolsa grande; está pagando. Al lado hay un chico joven con una bicicleta, creo que está esperando su turno. Una niña pequeña está comiendo un plátano. En el puesto hay tomates, naranjas, papas y lechugas. Creo que después la señora va a volver a casa a cocinar."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 3. Rozhovor so skúšajúcim (3 – 4 minúty). Ste na trhu z fotografie a chcete kúpiť ovocie. Skúšajúci je predavač. Vypočujte si jeho repliky a odpovedzte nahlas." },
            turns: [
              { line: "¡Buenos días! ¿Qué le doy?", model: "Buenos días. Quería un kilo de manzanas, por favor." },
              { line: "¿Rojas o verdes?", model: "Rojas, por favor. ¿Cuánto cuestan?" },
              { line: "Dos euros el kilo. ¿Algo más?", model: "Sí, ¿tiene fresas?" },
              { line: "Hoy no, se terminaron. Pero tengo unas naranjas muy buenas.", model: "Bueno, entonces deme dos kilos de naranjas." },
              { line: "Muy bien. Son seis euros en total.", model: "¿Puedo pagar con tarjeta?" },
              { line: "Sí, claro. Aquí tiene. ¡Que tenga un buen día!", model: "Gracias, igualmente. ¡Hasta luego!" }
            ]
          }
        ],
        checklist: [
          { sk: "O téme som hovoril(a) aspoň dve minúty a pokryl(a) som všetky body." },
          { sk: "Opísal(a) som miesto, ľudí a čo robia (estar + gerundio)." },
          { sk: "V rozhovore som reagoval(a) na každú repliku predavača." },
          { sk: "Použil(a) som zdvorilé formy (quería, ¿puedo…?, por favor)." },
          { sk: "Hovoril(a) som bez dlhých prestávok." }
        ]
      }
    ]
  };

  // ===== Test 2: work, home and the city =====
  const TEST_2 = {
    id: "es-a2-2",
    level: "A2",
    number: 2,
    parts: [
      // ===== Reading: 60 min, 4 tasks, 25 questions (5, 8, 6, 6) =====
      {
        id: "reading",
        minutes: 60,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Prečítajte si e-mail, ktorý Diego poslal sesternici Ane, a vyberte správnu odpoveď (5 otázok)." },
            text: "Querida Ana:\n¡Hola! ¿Cómo están tú y los niños? Te escribo desde Monterrey, donde vivo desde hace un mes. Como te conté por teléfono, me ofrecieron un puesto de ingeniero en una fábrica de muebles y acepté enseguida, aunque me daba un poco de pena dejar Guadalajara.\nEl trabajo es interesante, pero muy diferente del anterior. Antes pasaba todo el día delante de la computadora; ahora paso la mitad del tiempo en la fábrica, hablando con los trabajadores y revisando las máquinas. Empiezo a las siete de la mañana, así que me levanto a las cinco y media. ¡Tú sabes que nunca me gustó madrugar! Pero salgo a las tres y tengo toda la tarde libre.\nPor ahora vivo en un hotel que paga la empresa, pero solo puedo quedarme hasta fin de mes. Por eso estoy buscando departamento. Ayer vi dos: uno en el centro, moderno pero carísimo y sin estacionamiento, y otro en un barrio tranquilo, más lejos, con un pequeño jardín. Creo que voy a elegir el segundo, porque es más barato y puedo ir a la fábrica en auto en quince minutos.\nLos fines de semana estoy conociendo la ciudad. El domingo pasado subí al cerro de la Silla con unos compañeros del trabajo. La subida fue durísima, pero la vista desde arriba es maravillosa.\nTe quería pedir un favor: ¿podrías mandarme la receta de los tamales de tu mamá? Quiero prepararlos para mis compañeros en la fiesta de Navidad de la empresa.\nSaludos a todos y un abrazo fuerte,\nDiego",
            items: [
              { question: "¿Por qué está Diego en Monterrey?", options: ["Porque consiguió un trabajo nuevo.", "Porque estudia en la universidad.", "Porque su familia vive allí."], answer: 0 },
              { question: "¿Qué es diferente en su trabajo nuevo?", options: ["Pasa menos tiempo delante de la computadora.", "Gana mucho más dinero.", "Trabaja por la noche."], answer: 0 },
              { question: "¿Qué piensa Diego de levantarse temprano?", options: ["No le gusta.", "Le encanta.", "Le da igual."], answer: 0 },
              { question: "¿Qué departamento va a elegir probablemente?", options: ["El del barrio tranquilo.", "El del centro.", "Ninguno de los dos."], answer: 0 },
              { question: "¿Qué le pide Diego a Ana?", options: ["Una receta.", "Dinero para el departamento.", "Que lo visite en Navidad."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si osem krátkych textov (oznamy, inzeráty, blog) a vyberte správnu odpoveď (8 otázok)." },
            items: [
              { text: "Hotel Mirador busca recepcionista con inglés y portugués. Horario de tarde, de 15:00 a 23:00. No es necesario tener experiencia: las dos primeras semanas ofrecemos un curso de formación pagado. Envíe su currículum con foto a nuestra dirección de correo electrónico antes del 30 de abril. Se ofrece un contrato de un año y un buen sueldo.", question: "¿Qué ofrece el hotel?", options: ["Un curso al principio.", "Trabajo por la mañana.", "Clases de portugués."], answer: 0 },
              { text: "Lavandería Burbujas: lavamos, secamos y planchamos su ropa en 24 horas. Si deja la ropa antes de las 10:00, la tiene lista el mismo día a las 19:00. Servicio a domicilio gratis para pedidos de más de cinco kilos. Abierto de lunes a sábado. También limpiamos alfombras y cortinas. Pregunte por nuestros precios especiales para familias.", question: "¿Cuándo se puede recoger la ropa el mismo día?", options: ["Si se deja antes de las diez.", "Si son más de cinco kilos.", "Si se pide el servicio a domicilio."], answer: 0 },
              { text: "Se alquila departamento de dos dormitorios en el centro, cerca del metro. Cocina equipada, calefacción y balcón. No se aceptan mascotas. Precio: 650 € al mes, con todos los gastos incluidos (agua, luz y gas). Disponible desde el 1 de junio. Visitas solo los sábados. Para más información, llamar al propietario por la tarde.", question: "¿Qué está incluido en el precio?", options: ["El agua, la luz y el gas.", "Los muebles de los dormitorios.", "Un lugar para estacionar."], answer: 0 },
              { text: "Universidad Popular: curso de fotografía digital para principiantes. Ocho clases, los lunes de 19:00 a 21:00. Cada estudiante tiene que traer su propia cámara; no se puede hacer el curso con el celular. Precio: 90 €. Descuento del 20 % para personas sin trabajo. Al final del curso hacemos una exposición con las mejores fotos de los alumnos.", question: "¿Qué necesitan los estudiantes?", options: ["Una cámara.", "Un celular moderno.", "Experiencia en fotografía."], answer: 0 },
              { text: "Aviso a los usuarios: a partir del 1 de marzo, el bus número 7 ya no para en la calle Colón, porque allí empiezan unas obras que van a durar seis meses. La nueva parada está en la plaza San Martín, a cien metros. Los horarios del bus no cambian. Disculpen las molestias.", question: "¿Qué cambia?", options: ["El lugar de una parada.", "El horario del bus.", "El número del bus."], answer: 0 },
              { text: "Mercado de pulgas: el primer domingo de cada mes, en el patio de la escuela Belgrano, de 9:00 a 14:00. Puede vender ropa, libros, juguetes y otros objetos de segunda mano. Para tener un puesto hay que inscribirse antes por teléfono; el puesto cuesta 5 €. No se pueden vender comida ni bebidas en el mercado.", question: "¿Qué hay que hacer para vender en el mercado?", options: ["Inscribirse por teléfono.", "Ir a la escuela el lunes.", "Vender solo cosas nuevas."], answer: 0 },
              { text: "Del blog de Marisol: «Este mes probé a trabajar desde casa tres días por semana. Lo mejor: ya no pierdo dos horas al día en el tráfico. Lo peor: extraño mucho a mis compañeros y a veces trabajo más horas que en la oficina, porque no sé cuándo parar. El mes que viene voy a probar con dos días».", question: "¿Qué es lo negativo para Marisol?", options: ["Extraña a sus compañeros.", "Pierde mucho tiempo en el tráfico.", "Gana menos dinero."], answer: 0 },
              { text: "Tienda TecnoPlus: si su celular se rompe, se lo reparamos en una hora. Le decimos el precio antes de empezar, sin cobrarle nada por ese presupuesto. Todas las reparaciones tienen seis meses de garantía. También vendemos fundas, cargadores y auriculares a muy buen precio. Abierto de lunes a sábado, de 10:00 a 20:00.", question: "¿Cuánto cuesta saber el precio de la reparación?", options: ["Nada.", "Seis euros.", "Depende del celular."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Prečítajte si tri pracovné ponuky (A, B, C). Ku ktorej ponuke sa hodí každá veta? (6 otázok)" },
            text: "A. Profesor o profesora de inglés para academia infantil. Buscamos una persona alegre y paciente para dar clases a niños de 6 a 12 años. Las clases son por la tarde, de lunes a jueves, de 16:00 a 20:00. Es necesario tener un título universitario y un nivel C1 de inglés. No importa la experiencia, porque al principio trabajará con otro profesor que le enseñará nuestro método. Ofrecemos un contrato fijo después de seis meses. La academia está en el centro de la ciudad, al lado de la estación de metro. Buscamos a alguien que pueda empezar en septiembre. Si le interesa, envíenos su currículum y una carta en inglés.\n\nB. Repartidor o repartidora en bicicleta. Empresa de comida a domicilio necesita repartidores para las noches y los fines de semana. Usted elige cuántas horas quiere trabajar: desde diez hasta treinta por semana. Necesita tener bicicleta propia y un celular con internet; nosotros le damos la mochila y la ropa. Se paga por cada pedido entregado, más las propinas. Es un trabajo ideal para estudiantes o para personas que buscan ganar un dinero extra. No es necesario hablar otros idiomas. Los pedidos se reciben en una aplicación muy fácil de usar. Si quiere empezar pronto, venga a nuestra oficina el lunes o el martes por la mañana.\n\nC. Recepcionista en clínica dental. Buscamos una persona organizada para atender el teléfono, dar citas a los pacientes y cobrar. Horario de mañana, de 8:00 a 14:00, de lunes a viernes. Se valora la experiencia en un puesto parecido y los conocimientos de informática. Es importante saber inglés, porque muchos de nuestros pacientes son extranjeros. Ofrecemos un buen ambiente de trabajo, un sueldo fijo y tratamientos dentales gratis para el trabajador y su familia. La clínica está en un barrio tranquilo, a cinco minutos de la estación de tren, y tiene estacionamiento gratis para el personal. Empezamos a trabajar con la nueva persona en enero.",
            items: [
              { question: "En este trabajo uno decide cuántas horas trabaja.", options: ["A", "B", "C"], answer: 1 },
              { question: "Este trabajo es solo por la mañana.", options: ["A", "B", "C"], answer: 2 },
              { question: "Al principio se trabaja con un compañero que enseña.", options: ["A", "B", "C"], answer: 0 },
              { question: "La empresa da la ropa de trabajo.", options: ["A", "B", "C"], answer: 1 },
              { question: "La familia del trabajador recibe un servicio sin pagar.", options: ["A", "B", "C"], answer: 2 },
              { question: "Hay que tener estudios universitarios.", options: ["A", "B", "C"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Prečítajte si článok o Daniele a jej káve a vyberte správnu odpoveď (6 otázok)." },
            text: "El café de la abuela\nDaniela Ramírez creció en una finca de café en el Quindío, una región verde y montañosa de Colombia. Su abuelo plantó los primeros árboles hace más de sesenta años, y su padre siguió con el trabajo. Sin embargo, cuando Daniela terminó el colegio, decidió irse a Bogotá para estudiar administración de empresas. «Quería vivir en una ciudad grande y no quería pasar mi vida en el campo», cuenta.\nDespués de la universidad, trabajó cinco años en un banco. Ganaba bien, pero no era feliz: pasaba muchas horas en la oficina y casi no veía a su familia. En 2019 su padre se enfermó y Daniela volvió a la finca para ayudar. Allí descubrió un problema: la familia vendía el café a un precio muy bajo a grandes empresas, que después lo vendían caro en otros países.\nEntonces tuvo una idea. Con sus ahorros compró una pequeña máquina para tostar el café y diseñó, con ayuda de una amiga, unas bolsas con un nombre nuevo: «Café La Abuela», en honor a su abuela Rosario. Al principio vendía las bolsas a los turistas que visitaban la región. Luego abrió una tienda en internet y empezó a enviar café a clientes de todo el país.\nLos primeros meses fueron difíciles. Una vez se rompió la máquina y tuvo que esperar tres semanas una pieza que llegó de Alemania. Otra vez envió cien bolsas a una dirección equivocada. Pero poco a poco el negocio creció. Hoy «Café La Abuela» vende a cafeterías de Bogotá, Medellín y Cali, y el año pasado hizo su primer envío a España.\nAdemás, Daniela convenció a otras ocho familias de la zona para trabajar juntas. Ahora todas venden su café con la misma marca y reciben el triple de dinero que antes. Los fines de semana organizan visitas para turistas: les muestran cómo se cultiva el café, cómo se recoge a mano y cómo se tuesta, y al final todos prueban diferentes tipos de café.\nSu padre ya está bien y sigue trabajando en la finca, aunque ahora menos horas. «Mi papá dice que soy más terca que el abuelo», dice Daniela riéndose. «Yo creo que eso es un cumplido». Su próximo objetivo es abrir una pequeña cafetería en el pueblo, para que los visitantes puedan tomar un buen café todo el año.",
            items: [
              { question: "¿Por qué se fue Daniela a Bogotá?", options: ["Para estudiar en la universidad.", "Para trabajar en un banco.", "Para vender café."], answer: 0 },
              { question: "¿Por qué volvió a la finca?", options: ["Porque su padre se enfermó.", "Porque perdió su trabajo.", "Porque su abuelo la llamó."], answer: 0 },
              { question: "¿Qué problema tenía la familia?", options: ["Recibía poco dinero por su café.", "No tenía clientes.", "Su café era de mala calidad."], answer: 0 },
              { question: "¿Qué pasó con la máquina de tostar?", options: ["Se rompió y tuvo que esperar una pieza.", "La compró en Alemania.", "La regaló a otra familia."], answer: 0 },
              { question: "¿Qué ganaron las otras familias al trabajar con Daniela?", options: ["Ganan más dinero.", "Tienen una cafetería en el pueblo.", "Viajan a España."], answer: 0 },
              { question: "¿Qué quiere hacer Daniela en el futuro?", options: ["Abrir una cafetería.", "Volver a Bogotá.", "Comprar otra finca."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 40 min, 4 tasks, 25 questions (6, 6, 6, 7) =====
      {
        id: "listening",
        minutes: 40,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si šesť rozhovorov (každý dvakrát) a vyberte správnu odpoveď. Na skutočnej skúške sú možnosti obrázky." },
            items: [
              { audio: [
                  { who: "B", line: "Buenos días, quiero mandar este paquete a Lima." },
                  { who: "A", line: "¿Normal o urgente? El normal tarda diez días y cuesta quince euros; el urgente llega en tres días y cuesta treinta." },
                  { who: "B", line: "Es un regalo de cumpleaños y el cumpleaños es en una semana." },
                  { who: "A", line: "Entonces le conviene el urgente." },
                  { who: "B", line: "Sí, tiene razón. Urgente, por favor." }
                ], question: "¿Cuánto paga la mujer?", options: ["Treinta euros.", "Quince euros.", "Diez euros."], answer: 0 },
              { audio: [
                  { who: "A", line: "Este es el dormitorio principal. Como ve, es muy luminoso." },
                  { who: "B", line: "Sí, me gusta. ¿Y la cocina?" },
                  { who: "A", line: "Está al final del pasillo. Es pequeña, pero tiene lavaplatos." },
                  { who: "B", line: "¿El edificio tiene ascensor? Vivo con mi madre y ella camina con dificultad." },
                  { who: "A", line: "No, lamentablemente no. Es un cuarto piso sin ascensor." },
                  { who: "B", line: "Ah, entonces no me sirve. Es una pena." }
                ], question: "¿Por qué no le sirve el departamento?", options: ["Porque no hay ascensor.", "Porque la cocina es pequeña.", "Porque es oscuro."], answer: 0 },
              { audio: [
                  { who: "A", line: "Perdón, ¿dónde está el aceite?" },
                  { who: "B", line: "En el pasillo cinco, al lado del arroz." },
                  { who: "A", line: "¿Y los huevos? No los encuentro." },
                  { who: "B", line: "Los huevos están al fondo, junto a la leche y el yogur." },
                  { who: "A", line: "Muchas gracias. ¿Y a qué hora cierran hoy?" },
                  { who: "B", line: "Hoy es sábado, así que cerramos a las ocho de la noche." }
                ], question: "¿Dónde están los huevos?", options: ["Al lado de la leche.", "Al lado del arroz.", "En el pasillo cinco."], answer: 0 },
              { audio: [
                  { who: "A", line: "¿Por qué quiere trabajar en nuestra empresa?" },
                  { who: "B", line: "Porque me interesa mucho el turismo y hablo tres idiomas: español, inglés y francés." },
                  { who: "A", line: "¿Tiene experiencia?" },
                  { who: "B", line: "Sí, trabajé dos años en una agencia de viajes en Cartagena." },
                  { who: "A", line: "Muy bien. ¿Puede empezar el lunes que viene?" },
                  { who: "B", line: "Sí, sin problema. ¿A qué hora empiezo?" },
                  { who: "A", line: "A las nueve." }
                ], question: "¿Dónde trabajó antes la candidata?", options: ["En una agencia de viajes.", "En un hotel.", "En una escuela de idiomas."], answer: 0 },
              { audio: [
                  { who: "B", line: "¿Tienen estos zapatos en el número treinta y ocho?" },
                  { who: "A", line: "En negro, no. Solo en marrón." },
                  { who: "B", line: "Mmm… ¿Y estas botas?" },
                  { who: "A", line: "Esas sí, en treinta y ocho, en negro y en gris." },
                  { who: "B", line: "Me pruebo las grises." },
                  { who: "A", line: "Aquí tiene. ¿Qué tal le quedan?" },
                  { who: "B", line: "Muy bien, son muy cómodas. ¿Cuánto cuestan?" },
                  { who: "A", line: "Sesenta y cinco euros." }
                ], question: "¿Qué se va a probar la clienta?", options: ["Unas botas grises.", "Unos zapatos marrones.", "Unos zapatos negros."], answer: 0 },
              { audio: [
                  { who: "B", line: "Buenas tardes. Al aeropuerto, por favor." },
                  { who: "A", line: "¿A qué terminal?" },
                  { who: "B", line: "A la terminal dos. ¿Cuánto tardamos?" },
                  { who: "A", line: "Con este tráfico, unos cuarenta minutos." },
                  { who: "B", line: "Uy, mi vuelo sale en una hora y media. ¿Puede ir por la autopista?" },
                  { who: "A", line: "Sí, por la autopista llegamos en media hora." },
                  { who: "B", line: "Perfecto, entonces vamos por la autopista, por favor." }
                ], question: "¿Cuánto tardan por la autopista?", options: ["Media hora.", "Cuarenta minutos.", "Una hora y media."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si šesť krátkych správ z rádia (každú dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "La Feria del Libro se celebra del 5 al 15 de octubre en el centro de exposiciones. Hay más de doscientas editoriales, charlas con escritores y talleres para niños. La entrada es gratuita de lunes a jueves; los fines de semana cuesta tres euros." }], question: "¿Cuándo hay que pagar la entrada?", options: ["Los fines de semana.", "De lunes a jueves.", "Todos los días."], answer: 0 },
              { audio: [{ who: "B", line: "Este domingo se corre la maratón de la ciudad. Por eso, entre las siete de la mañana y las dos de la tarde, muchas calles del centro estarán cerradas al tráfico. Les recomendamos usar el metro, que ese día funcionará con más trenes." }], question: "¿Qué se recomienda?", options: ["Viajar en metro.", "Salir antes de las siete.", "Ir en auto por el centro."], answer: 0 },
              { audio: [{ who: "A", line: "¿Busca trabajo? La municipalidad organiza el miércoles un taller gratuito para preparar el currículum y las entrevistas de trabajo. Es en la biblioteca municipal, a las seis de la tarde. Las plazas son limitadas, así que llamen pronto para reservar su lugar." }], question: "¿Para qué sirve el taller?", options: ["Para preparar una entrevista de trabajo.", "Para aprender a usar la biblioteca.", "Para conocer empresas."], answer: 0 },
              { audio: [{ who: "B", line: "Noticia: a partir del próximo año, los estudiantes universitarios podrán viajar gratis en los buses de la ciudad. Solo tendrán que mostrar su carné de estudiante. La medida empieza el 1 de enero. Los estudiantes de colegio ya viajaban gratis desde el año pasado." }], question: "¿Quién viajará gratis?", options: ["Los estudiantes universitarios.", "Todos los jóvenes.", "Las personas mayores."], answer: 0 },
              { audio: [{ who: "A", line: "Muebles Casa Linda cierra su tienda del centro y lo vende todo: sofás, mesas, sillas y camas, con hasta un cincuenta por ciento de descuento. Solo hasta el 31 de enero. La tienda de la avenida del Sur sigue abierta como siempre. ¡Vengan pronto!" }], question: "¿Por qué hay descuentos?", options: ["Porque la tienda cierra.", "Porque es el aniversario de la tienda.", "Porque abre una tienda nueva."], answer: 0 },
              { audio: [{ who: "B", line: "En el zoológico de la ciudad nacieron dos tigres blancos. Los visitantes podrán verlos a partir de marzo; ahora están con su madre en una zona tranquila. Mientras tanto, el zoológico ha abierto un concurso para elegir sus nombres. Las propuestas se pueden enviar por la web." }], question: "¿Qué pueden hacer ahora los visitantes?", options: ["Proponer nombres para los tigres.", "Ver a los tigres.", "Dar de comer a los tigres."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Vypočujte si rozhovor Andrésa a Lucíe (dvakrát). O kom je každá veta: o Andrésovi, o Lucíi, alebo o nikom z nich? (6 otázok)" },
            audio: [
              { who: "A", line: "Hola, Lucía. Te veo muy cargada. ¿Qué compraste?" },
              { who: "B", line: "Hola, Andrés. Unas cortinas y unas lámparas para el departamento nuevo. Me mudo el sábado." },
              { who: "A", line: "¿Ya? ¡Qué rápido! ¿Dónde está?" },
              { who: "B", line: "En el barrio del río. Es más pequeño que el otro, pero tiene una terraza enorme. Voy a poner muchas plantas." },
              { who: "A", line: "A mí me encantan las plantas, pero en mi casa siempre se mueren. No tengo paciencia." },
              { who: "B", line: "Ja, ja. Oye, ¿tú todavía tienes auto? Necesito llevar unas cajas el viernes." },
              { who: "A", line: "Lo vendí el mes pasado. Ahora voy a todos lados en metro. Pero mi hermano tiene una camioneta. Si quieres, le pregunto." },
              { who: "B", line: "¿De verdad? Me harías un gran favor." },
              { who: "A", line: "No hay problema. Él siempre me pide ayuda con su computadora, así que me debe varios favores." },
              { who: "A", line: "Claro. ¿Y quién te ayuda con la mudanza?" },
              { who: "B", line: "Mis primos. Pero son solo dos y los muebles pesan mucho. Y el sofá es enorme; no sé cómo lo vamos a subir al tercer piso." },
              { who: "A", line: "¿No hay ascensor?" },
              { who: "B", line: "Sí, pero es muy pequeño." },
              { who: "A", line: "Yo puedo ir el sábado por la mañana. Por la tarde trabajo." },
              { who: "B", line: "¡Genial! Y después te invito a almorzar. Hay un restaurante peruano muy bueno al lado de mi casa nueva." },
              { who: "A", line: "Me encanta la comida peruana. ¡Trato hecho!" },
              { who: "B", line: "Perfecto. Te mando la dirección por mensaje esta noche. Gracias, Andrés, eres un sol." },
              { who: "A", line: "De nada. Y el viernes te digo qué dice mi hermano de la camioneta." }
            ],
            items: [
              { question: "Se cambia de casa este fin de semana.", options: ["Andrés", "Lucía", "Ninguno de los dos"], answer: 1 },
              { question: "No sabe cuidar las plantas.", options: ["Andrés", "Lucía", "Ninguno de los dos"], answer: 0 },
              { question: "Ya no tiene auto.", options: ["Andrés", "Lucía", "Ninguno de los dos"], answer: 0 },
              { question: "Tiene una camioneta.", options: ["Andrés", "Lucía", "Ninguno de los dos"], answer: 2 },
              { question: "Trabaja el sábado por la tarde.", options: ["Andrés", "Lucía", "Ninguno de los dos"], answer: 0 },
              { question: "Va a invitar a almorzar.", options: ["Andrés", "Lucía", "Ninguno de los dos"], answer: 1 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Vypočujte si sedem krátkych správ (každú dvakrát). Ku každej vyberte vetu, ktorá k nej patrí. Na skutočnej skúške sa vyberá zo spoločného zoznamu desiatich viet." },
            items: [
              { audio: [{ who: "B", line: "Hola, Carlos, soy Ana, la vecina del segundo piso. Me voy de viaje una semana. ¿Podrías regar mis plantas? Te dejo la llave en tu buzón. Vuelvo el domingo por la noche. ¡Mil gracias!" }], question: "Mensaje 1", options: ["Alguien pide un favor a un vecino.", "Se invita a una celebración.", "Una persona llama para cambiar una cita."], answer: 0 },
              { audio: [{ who: "A", line: "Atención, por favor: el tren con destino a Valparaíso saldrá hoy del andén cuatro, y no del andén dos como estaba anunciado. El horario no cambia: sale a las diez y cuarto. Repetimos: andén número cuatro." }], question: "Mensaje 2", options: ["Se informa de un cambio de andén.", "Un servicio no funciona hoy.", "Se pide silencio."], answer: 0 },
              { audio: [{ who: "A", line: "Buenas tardes, soy Marcos Díaz. Tenía cita con la doctora el martes a las cinco, pero no puedo ir. ¿Sería posible pasarla al jueves? Pueden llamarme a este número después de las tres. Gracias." }], question: "Mensaje 3", options: ["Una persona llama para cambiar una cita.", "Hay que pagar una factura.", "Alguien pide un favor a un vecino."], answer: 0 },
              { audio: [{ who: "B", line: "Les informamos que hoy el ascensor está fuera de servicio por mantenimiento. Por favor, usen las escaleras. Funcionará de nuevo mañana a las ocho. Si necesitan ayuda, llamen al portero." }], question: "Mensaje 4", options: ["Un servicio no funciona hoy.", "Se pide silencio.", "Se informa de un cambio de andén."], answer: 0 },
              { audio: [{ who: "A", line: "Queridos amigos: el sábado cumplo cuarenta años y lo quiero celebrar con ustedes en mi casa, a partir de las nueve. Si no saben cómo llegar, llámenme. ¡Traigan ganas de bailar!" }], question: "Mensaje 5", options: ["Se invita a una celebración.", "Se anuncia una oferta en una tienda.", "Se recuerda un plazo de inscripción."], answer: 0 },
              { audio: [{ who: "B", line: "Les recordamos que el plazo para inscribirse en los cursos de verano termina este viernes. Pueden hacerlo en la secretaría o en nuestra página web. Las clases empiezan el 1 de julio." }], question: "Mensaje 6", options: ["Se recuerda un plazo de inscripción.", "Hay que pagar una factura.", "Se invita a una celebración."], answer: 0 },
              { audio: [{ who: "A", line: "Por favor, les pedimos que apaguen los celulares y que no hablen durante la función. La función empieza en cinco minutos y dura dos horas, con un descanso de quince minutos. Gracias y disfruten del espectáculo." }], question: "Mensaje 7", options: ["Se pide silencio.", "Se busca a un niño perdido.", "Un servicio no funciona hoy."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Writing: 45 min, 2 tasks =====
      {
        id: "writing",
        minutes: 45,
        tasks: [
          {
            kind: "write",
            instruction: {
              sk: "Úloha 1. Dostali ste túto správu od nového kolegu Sergia:\n«Hola: soy Sergio, tu nuevo compañero de trabajo. El viernes es mi primer día y tengo algunas preguntas: ¿a qué hora empiezan a trabajar? ¿Dónde almuerzan? ¿Cómo es el jefe? ¡Gracias y hasta el viernes!»\nOdpovedzte mu (60 – 70 slov): pozdravte ho, odpovedzte na jeho tri otázky, dajte mu jednu radu na prvý deň a rozlúčte sa."
            },
            minWords: 60,
            maxWords: 70,
            checklist: [
              { sk: "Pozdravil(a) som a rozlúčil(a) som sa." },
              { sk: "Odpovedal(a) som na všetky tri otázky." },
              { sk: "Dal(a) som mu radu (napríklad: Te recomiendo… / Es mejor…)." },
              { sk: "Použil(a) som správne prítomný čas." },
              { sk: "Text má 60 – 70 slov." }
            ],
            model: "¡Hola, Sergio!\nBienvenido a la empresa. Empezamos a trabajar a las ocho y media, pero muchos llegan un poco antes para tomar un café. Almorzamos a la una en el comedor del segundo piso; la comida es buena y barata. El jefe se llama Martin y es muy amable, aunque es bastante serio en las reuniones. Te recomiendo traer tu computadora el primer día.\n¡Hasta el viernes!\nPetra"
          },
          {
            kind: "write",
            instruction: {
              sk: "Úloha 2. Vyberte si jednu možnosť a napíšte text (70 – 80 slov).\nMožnosť A: Opíšte svoj ideálny byt alebo dom: kde je, aký je, aké má miestnosti a čo by ste v ňom robili.\nMožnosť B: Napíšte o svojom prvom zamestnaní: kde to bolo, čo ste robili, akí boli kolegovia a čo ste sa naučili."
            },
            minWords: 70,
            maxWords: 80,
            checklist: [
              { sk: "Odpovedal(a) som na všetky body zvolenej možnosti." },
              { sk: "Opisy som napísal(a) so ser, estar a hay správne." },
              { sk: "Pri možnosti B som použil(a) správne minulý čas." },
              { sk: "Použil(a) som spojky ako y, pero, porque, además." },
              { sk: "Text má 70 – 80 slov." }
            ],
            model: "(Možnosť B) Mi primer trabajo fue en una heladería de Bratislava, cuando tenía diecisiete años. Trabajé allí dos veranos, de lunes a viernes por la tarde. Servía helados, limpiaba las mesas y a veces cobraba. Mis compañeros eran estudiantes como yo y nos divertíamos mucho. La dueña era estricta, pero nos regalaba un helado cada día. En ese trabajo aprendí a ser paciente con los clientes y a contar dinero muy rápido. ¡Todavía me encanta el helado de pistacho!"
          }
        ]
      },

      // ===== Speaking: 12 min (+12 min to prepare), 3 tasks =====
      {
        id: "speaking",
        minutes: 24,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Krátka prezentácia (2 – 3 minúty). Na skutočnej skúške si vyberáte z dvoch tém. Môžete sa pripraviť." },
            topic: "Mi trabajo o mis estudios",
            prompts: ["¿Qué haces y dónde?", "¿Cómo es un día normal?", "¿Cómo son tus compañeros?", "¿Qué te gusta y qué no te gusta?", "¿Qué te gustaría hacer en el futuro?"],
            seconds: 150,
            model: "Soy contadora y trabajo en una empresa de transporte en Bratislava. Llegué a la empresa hace tres años. Normalmente empiezo a las ocho, leo los correos y después preparo facturas y reviso los pagos. Al mediodía almuerzo con mis compañeros en un restaurante cerca de la oficina. Mis compañeros son simpáticos y nos ayudamos mucho. Me gusta mi trabajo porque es tranquilo, pero a veces es un poco aburrido. En el futuro me gustaría trabajar en una empresa internacional y viajar más."
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 2. Opis fotografie (2 – 3 minúty). Predstavte si túto fotografiu: na železničnej stanici sa rodina s dvoma deťmi a veľkými kuframi pozerá na tabuľu odchodov, muž v obleku kupuje lístok v automate a pani v uniforme ukazuje cestu starému pánovi. Na hodinách je 8:15. Opíšte ju po španielsky." },
            topic: "En la estación de tren",
            prompts: ["¿Dónde están las personas?", "¿Quiénes son y cómo son?", "¿Qué están haciendo?", "¿Qué hora es y adónde crees que viajan?", "¿Qué va a pasar después?"],
            seconds: 150,
            model: "La foto es de una estación de tren. Son las ocho y cuarto de la mañana. A la izquierda hay una familia con dos niños y unas maletas muy grandes; están mirando el panel de salidas. Creo que se van de vacaciones, quizás a la playa. Un hombre con traje está comprando un pasaje en la máquina; seguramente va al trabajo. Una mujer con uniforme le está explicando el camino a un señor mayor. Creo que después todos van a subir al tren."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 3. Rozhovor so skúšajúcim (3 – 4 minúty). Ste na stanici z fotografie a chcete kúpiť lístok. Skúšajúci je pokladník. Vypočujte si jeho repliky a odpovedzte nahlas." },
            turns: [
              { line: "Buenos días. ¿En qué le puedo ayudar?", model: "Buenos días. Quería un pasaje a Košice para hoy." },
              { line: "¿Solo ida, o ida y vuelta?", model: "Ida y vuelta, por favor. Vuelvo el domingo." },
              { line: "Hay un tren a las nueve y otro a las once. ¿Cuál prefiere?", model: "El de las nueve, por favor. ¿A qué hora llega?" },
              { line: "Llega a la una y cuarto. ¿Quiere asiento junto a la ventana?", model: "Sí, junto a la ventana, por favor." },
              { line: "Son cuarenta y dos euros. ¿Cómo va a pagar?", model: "Con tarjeta. ¿De qué andén sale el tren?" },
              { line: "Del andén tres. ¡Buen viaje!", model: "Muchas gracias. ¡Hasta luego!" }
            ]
          }
        ],
        checklist: [
          { sk: "O téme som hovoril(a) aspoň dve minúty a pokryl(a) som všetky body." },
          { sk: "Opísal(a) som miesto, ľudí a čo robia (estar + gerundio)." },
          { sk: "V rozhovore som reagoval(a) na každú repliku pokladníka." },
          { sk: "Opýtal(a) som sa aspoň na jednu vec (čas, nástupište, cenu)." },
          { sk: "Hovoril(a) som bez dlhých prestávok." }
        ]
      }
    ]
  };

  // ===== Test 3: health, free time, plans and childhood =====
  const TEST_3 = {
    id: "es-a2-3",
    level: "A2",
    number: 3,
    parts: [
      // ===== Reading: 60 min, 4 tasks, 25 questions (5, 8, 6, 6) =====
      {
        id: "reading",
        minutes: 60,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Prečítajte si e-mail, ktorý Sergio poslal kamarátke Paule, a vyberte správnu odpoveď (5 otázok)." },
            text: "Hola, Paula:\n¿Qué tal todo por Buenos Aires? Te escribo con la pierna en alto y un yeso que me llega hasta la rodilla. ¿Te acuerdas de que en julio iba a ir a esquiar a Bariloche con mis compañeros de la universidad? Pues fui, pero el viaje no terminó muy bien. El segundo día bajé por una pista demasiado difícil para mí, me caí y me rompí la pierna. Un señor muy amable llamó a los médicos de la pista, que me llevaron al hospital en una especie de trineo. ¡Qué vergüenza!\nEn el hospital me trataron muy bien. Me operaron al día siguiente y tuve que quedarme tres días allí. Mis compañeros siguieron esquiando, pero venían a visitarme todas las tardes con chocolates y revistas. Al final volví a casa en avión con mi madre, que viajó a Bariloche para buscarme.\nAhora estoy en casa y no puedo salir mucho. Mis amigos vienen a verme los fines de semana. El médico dice que tengo que llevar el yeso seis semanas más y después hacer ejercicios con un fisioterapeuta. Lo peor es que no puedo jugar al fútbol con mi equipo hasta noviembre. Lo mejor es que tengo mucho tiempo para leer: ya he terminado cuatro novelas. También estoy aprendiendo a tocar la guitarra con videos de internet.\nPor cierto, ¿todavía piensas venir a Córdoba en septiembre? Me encantaría verte. Para esa fecha ya voy a caminar sin muletas y podemos ir juntos al concierto del día 20. Mi hermano tiene entradas.\nEscríbeme pronto.\nUn abrazo,\nSergio",
            items: [
              { question: "¿Qué le pasó a Sergio en Bariloche?", options: ["Se rompió la pierna esquiando.", "Perdió el avión de vuelta.", "Se enfermó en el hotel."], answer: 0 },
              { question: "¿Cómo llegó al hospital?", options: ["Lo llevaron los médicos de la pista.", "En el auto de un señor.", "Caminando con sus compañeros."], answer: 0 },
              { question: "¿Qué hacían sus compañeros por la tarde?", options: ["Iban a visitarlo.", "Esquiaban en otra ciudad.", "Volvían a casa."], answer: 0 },
              { question: "¿Qué no puede hacer Sergio hasta noviembre?", options: ["Jugar al fútbol.", "Tocar la guitarra.", "Leer novelas."], answer: 0 },
              { question: "¿Qué le propone a Paula?", options: ["Ir juntos a un concierto.", "Esquiar en invierno.", "Visitarla en Buenos Aires."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Prečítajte si osem krátkych textov (oznamy, inzeráty, fórum) a vyberte správnu odpoveď (8 otázok)." },
            items: [
              { text: "Centro de salud San Isidro: a partir de octubre, las citas con el médico de familia solo se pueden pedir por teléfono o con la aplicación del centro. Para urgencias, venga directamente, sin cita. Horario: de lunes a viernes, de 8:00 a 20:00. Recuerde traer siempre su tarjeta sanitaria a la consulta.", question: "¿Qué se necesita para una urgencia?", options: ["Nada, se puede ir sin cita.", "Llamar antes por teléfono.", "Pedir cita con la aplicación."], answer: 0 },
              { text: "Gimnasio Activo: ¡el primer mes es gratis para los socios nuevos! Clases de yoga, spinning y pilates, y un entrenador personal para quien lo necesite. Abrimos todos los días, desde muy temprano hasta las once de la noche. Oferta válida solo hasta el 15 de enero. Para aprovecharla es necesario firmar un contrato de un año.", question: "¿Cuál es la condición de la oferta?", options: ["Firmar un contrato de un año.", "Venir al gimnasio todos los días.", "Tener un entrenador personal."], answer: 0 },
              { text: "Excursión al volcán: salida el sábado a las 6:00 desde la plaza principal. Caminata de cinco horas, nivel medio. Lleven zapatillas de montaña, agua y comida. Si llueve, la excursión se pasa al domingo a la misma hora. Precio: 25 €, con transporte. Es necesario inscribirse antes del jueves en la oficina de turismo.", question: "¿Qué pasa si llueve?", options: ["La excursión se hace otro día.", "La excursión se cancela.", "La caminata es más corta."], answer: 0 },
              { text: "Farmacia de turno: esta semana la farmacia abierta las 24 horas es la Farmacia Central, en la avenida Libertad 230. Por la noche la puerta está cerrada: toque el timbre y le atenderán por la ventanilla. Para algunos medicamentos necesita receta. Durante el día puede ir a cualquier farmacia del barrio, que abren de 9:00 a 21:00.", question: "¿Qué hay que hacer por la noche?", options: ["Tocar el timbre.", "Llamar por teléfono.", "Esperar hasta la mañana."], answer: 0 },
              { text: "Taller de cocina saludable: aprenda a preparar comidas rápidas, baratas y sanas para toda la semana. Jueves 18 de mayo, de 18:00 a 21:00. Al final cenamos juntos lo que hemos preparado. Traigan recipientes para llevarse comida a casa. Precio: 15 €, con todos los ingredientes incluidos. Inscripciones en la recepción del centro cultural, de lunes a viernes.", question: "¿Qué hacen los participantes al final?", options: ["Cenan juntos.", "Compran recipientes.", "Reciben un libro de recetas."], answer: 0 },
              { text: "Club de lectura de la biblioteca: nos reunimos el último viernes de cada mes para hablar del libro del mes. Este mes leemos una novela corta de una autora chilena. La participación es gratis, pero hay que avisar por correo electrónico si vas a venir. Puedes pedir prestado el libro en la biblioteca.", question: "¿Qué tienen que hacer los interesados?", options: ["Avisar por correo electrónico.", "Comprar el libro en la biblioteca.", "Pagar la inscripción."], answer: 0 },
              { text: "Foro «Dormir mejor». Escribe Clara: «Durante años dormí muy mal. Probé muchas cosas, pero lo que más me ayudó fue dejar el celular fuera del dormitorio y no tomar café después de las cuatro de la tarde. También hago yoga diez minutos antes de acostarme. Ahora duermo siete horas seguidas. Lo recomiendo».", question: "¿Qué ayudó a Clara?", options: ["No tener el celular en el dormitorio.", "Tomar café por la tarde.", "Dormir menos horas."], answer: 0 },
              { text: "Campamento de verano para chicos de 8 a 14 años en las sierras. Dos semanas de deportes, juegos y naturaleza. Las habitaciones son para cuatro personas. Los padres pueden visitar a los chicos solo el domingo de la segunda semana, de 11:00 a 17:00. El precio incluye el transporte, la comida y todas las actividades.", question: "¿Cuándo pueden ir los padres al campamento?", options: ["Un domingo.", "Todos los fines de semana.", "Cuando quieran."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Prečítajte si, ako traja ľudia píšu na blogu o svojich koníčkoch (A, B, C). Ku ktorému textu sa hodí každá veta? (6 otázok)" },
            text: "A. Martina, 29 años. Empecé a escalar hace tres años, cuando unos amigos me llevaron a un gimnasio de escalada. Al principio tenía miedo de las alturas, pero poco a poco lo superé. Ahora voy dos veces por semana después del trabajo y, los fines de semana, si hace buen tiempo, escalo en la montaña. Lo que más me gusta es que tienes que concentrarte totalmente y te olvidas de los problemas. Además, conocí a mi novio escalando. Eso sí, el equipo es bastante caro: los zapatos, la cuerda y el arnés cuestan mucho dinero. Mi sueño es escalar algún día en la Patagonia.\n\nB. Joaquín, 67 años. Cuando me jubilé no sabía qué hacer con tanto tiempo libre. Mi esposa me animó a entrar en el coro del barrio. Yo nunca había cantado delante de otras personas, solo en la ducha. Ensayamos todos los martes y jueves en la iglesia, y en Navidad damos un concierto. Somos treinta personas de todas las edades. Cantar me ha hecho más feliz y, según mi médico, también me ayuda a respirar mejor. Lo mejor es que no cuesta nada: solo hay que tener ganas y ser puntual. También hemos viajado juntos a cantar en otras ciudades del país.\n\nC. Teresa, 41 años. Vivo en un departamento sin jardín, pero hace dos años alquilé una pequeña parcela en un huerto comunitario, a diez minutos de casa. Allí cultivo tomates, lechugas, zanahorias y hierbas para cocinar. Voy casi todas las tardes con mis hijos, que han aprendido mucho sobre las plantas. Lo difícil es el verano, porque hay que regar todos los días y no podemos irnos de vacaciones mucho tiempo. Pero no hay nada como comer una ensalada con verduras que tú misma has cultivado. Además, ahorramos dinero en el supermercado y toda la familia come más sano que antes.",
            items: [
              { question: "Esta persona comparte su afición con su familia.", options: ["A", "B", "C"], answer: 2 },
              { question: "Su afición le ayudó a superar un miedo.", options: ["A", "B", "C"], answer: 0 },
              { question: "Hace esta actividad sin gastar dinero.", options: ["A", "B", "C"], answer: 1 },
              { question: "Por su afición no puede viajar mucho en una época del año.", options: ["A", "B", "C"], answer: 2 },
              { question: "Gracias a su afición encontró pareja.", options: ["A", "B", "C"], answer: 0 },
              { question: "Empezó su afición después de dejar de trabajar.", options: ["A", "B", "C"], answer: 1 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Prečítajte si text z blogu, v ktorom Andrés spomína na detstvo, a vyberte správnu odpoveď (6 otázok)." },
            text: "Los veranos en la casa de mis abuelos\nCuando era niño, pasaba todos los veranos en la casa de mis abuelos, en un pueblo pequeño del sur de Chile. Mis padres trabajaban en Santiago y no tenían vacaciones tan largas, así que en cuanto terminaban las clases, mi hermana y yo tomábamos el tren con mi tía Carmen. El viaje duraba toda la noche y para nosotros era la mayor aventura del año.\nLa casa de mis abuelos era de madera y estaba al lado de un río. No había televisión y el teléfono funcionaba solo cuando quería. Por la mañana ayudábamos a mi abuelo con los animales: dábamos de comer a las gallinas, buscábamos los huevos y a veces ordeñábamos la vaca, aunque yo nunca aprendí a hacerlo bien. Mi abuela, mientras tanto, hacía pan en un horno de barro. Todavía recuerdo el olor del pan caliente por toda la casa.\nPor las tardes nos bañábamos en el río con los niños del pueblo. El agua estaba helada, pero no nos importaba. Construíamos barcos con trozos de madera y organizábamos carreras. Cuando llovía, que era bastante a menudo, jugábamos a las cartas con el abuelo, que siempre hacía trampa y siempre ganaba.\nLo que más me gustaba eran las noches. Después de cenar, nos sentábamos alrededor de la estufa y mi abuelo contaba historias de cuando era joven: cómo había cruzado la cordillera a caballo, el oso que había visto en el bosque y cómo conoció a mi abuela en una fiesta. Mi hermana decía que la mitad eran inventadas, pero a mí no me importaba.\nUn verano, cuando yo tenía doce años, mi abuelo me regaló su vieja bicicleta. Era demasiado grande para mí y me caí muchas veces, pero al final del verano ya podía ir solo hasta el pueblo a comprar el pan y el periódico. Me sentía la persona más libre del mundo.\nMis abuelos murieron hace muchos años y la casa se vendió. Hoy vivo en Santiago y tengo dos hijos que pasan las vacaciones con tabletas y videojuegos. A veces les cuento las historias de mi abuelo. Ellos me escuchan con los ojos muy abiertos y, como mi hermana, me preguntan si son verdad. Yo siempre les contesto que sí.",
            items: [
              { question: "¿Por qué pasaban los niños el verano con los abuelos?", options: ["Porque sus padres trabajaban.", "Porque vivían en el mismo pueblo.", "Porque sus padres estaban enfermos."], answer: 0 },
              { question: "¿Qué hacían los niños por la mañana?", options: ["Ayudaban con los animales.", "Se bañaban en el río.", "Hacían pan con la abuela."], answer: 0 },
              { question: "¿Qué hacían cuando llovía?", options: ["Jugaban a las cartas.", "Construían barcos.", "Veían televisión."], answer: 0 },
              { question: "¿Qué pensaba la hermana de las historias del abuelo?", options: ["Que muchas no eran verdad.", "Que eran aburridas.", "Que todas eran reales."], answer: 0 },
              { question: "¿Qué pudo hacer el narrador al final de aquel verano?", options: ["Ir solo en bicicleta al pueblo.", "Ordeñar la vaca.", "Cruzar la cordillera."], answer: 0 },
              { question: "¿Qué hace hoy con sus hijos?", options: ["Les cuenta las historias del abuelo.", "Juega a videojuegos con ellos.", "Los lleva al sur cada verano."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Listening: 40 min, 4 tasks, 25 questions (6, 6, 6, 7) =====
      {
        id: "listening",
        minutes: 40,
        tasks: [
          {
            kind: "choice",
            instruction: { sk: "Úloha 1. Vypočujte si šesť rozhovorov (každý dvakrát) a vyberte správnu odpoveď. Na skutočnej skúške sú možnosti obrázky." },
            items: [
              { audio: [
                  { who: "A", line: "¿Qué le pasa?" },
                  { who: "B", line: "Me duele mucho la espalda desde el lunes. Creo que levanté una caja muy pesada." },
                  { who: "A", line: "A ver… No es nada grave. Le voy a recetar unas pastillas para el dolor. Tome una cada ocho horas. Y nada de deporte esta semana." },
                  { who: "B", line: "¿Ni siquiera nadar?" },
                  { who: "A", line: "Nadar sí; eso le va a hacer bien." }
                ], question: "¿Qué puede hacer el paciente?", options: ["Nadar.", "Levantar cajas.", "Correr."], answer: 0 },
              { audio: [
                  { who: "B", line: "Dos entradas para la película de las siete, por favor." },
                  { who: "A", line: "Lo siento, para las siete ya no quedan. Hay para las nueve y media." },
                  { who: "B", line: "Es muy tarde, mañana trabajo. ¿Y para mañana a las siete?" },
                  { who: "A", line: "Sí, para mañana quedan muchas." },
                  { who: "B", line: "Entonces dos para mañana, por favor." },
                  { who: "A", line: "Muy bien. Son dieciséis euros." },
                  { who: "B", line: "Aquí tiene." }
                ], question: "¿Cuándo van a ver la película?", options: ["Mañana a las siete.", "Hoy a las nueve y media.", "Hoy a las siete."], answer: 0 },
              { audio: [
                  { who: "B", line: "Hola, quisiera información sobre las clases de yoga." },
                  { who: "A", line: "Hay clases los lunes y miércoles a las ocho de la mañana, y los martes y jueves a las siete de la tarde." },
                  { who: "B", line: "Por la mañana trabajo. ¿Cuánto cuestan las de la tarde?" },
                  { who: "A", line: "Treinta euros al mes, dos días por semana." },
                  { who: "B", line: "Perfecto, me inscribo." }
                ], question: "¿Qué días va a ir a yoga?", options: ["Los martes y jueves.", "Los lunes y miércoles.", "Todos los días."], answer: 0 },
              { audio: [
                  { who: "A", line: "¿Qué hacemos el domingo? ¿Vamos a la playa?" },
                  { who: "B", line: "Dicen que va a llover todo el día." },
                  { who: "A", line: "Uf… ¿Y si vamos al museo de ciencias? Hay una exposición sobre el espacio." },
                  { who: "B", line: "Ya la vi con mi sobrino. ¿Por qué no cocinamos algo en mi casa y vemos una película?" },
                  { who: "A", line: "Buena idea. Yo llevo el postre." }
                ], question: "¿Qué van a hacer el domingo?", options: ["Cocinar y ver una película.", "Ir a la playa.", "Ir al museo de ciencias."], answer: 0 },
              { audio: [
                  { who: "A", line: "Restaurante El Puerto, buenas noches." },
                  { who: "B", line: "Buenas noches. Quería reservar una mesa para seis personas el viernes a las nueve." },
                  { who: "A", line: "El viernes a las nueve está completo. Tengo mesa a las ocho o a las diez y media." },
                  { who: "B", line: "A las ocho, entonces. A nombre de Ramírez." },
                  { who: "A", line: "Muy bien, señora Ramírez: mesa para seis el viernes a las ocho." }
                ], question: "¿A qué hora es la reserva?", options: ["A las ocho.", "A las nueve.", "A las diez y media."], answer: 0 },
              { audio: [
                  { who: "B", line: "Buenos días. Queremos alquilar dos bicicletas para toda la tarde." },
                  { who: "A", line: "Por hora cuestan cuatro euros; la tarde completa, doce euros cada una." },
                  { who: "B", line: "¿El casco está incluido?" },
                  { who: "A", line: "Sí, el casco y el candado están incluidos. Solo necesito un documento." },
                  { who: "B", line: "Aquí tiene mi pasaporte." },
                  { who: "A", line: "Perfecto. Las bicicletas tienen que estar aquí antes de las ocho." }
                ], question: "¿Cuánto cuesta una bicicleta por la tarde completa?", options: ["Doce euros.", "Cuatro euros.", "Veinticuatro euros."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 2. Vypočujte si šesť krátkych správ z rádia (každú dvakrát) a vyberte správnu odpoveď." },
            items: [
              { audio: [{ who: "A", line: "Campaña de vacunación contra la gripe: desde el lunes, las personas mayores de sesenta años pueden vacunarse gratis en todos los centros de salud. No es necesario pedir cita; solo hay que llevar el documento de identidad. La campaña dura hasta el 30 de noviembre." }], question: "¿Qué necesitan las personas mayores?", options: ["Su documento.", "Una cita.", "Dinero para la vacuna."], answer: 0 },
              { audio: [{ who: "B", line: "Este fin de semana llega a la ciudad el festival de cine latinoamericano. Se proyectarán treinta películas en cinco cines diferentes. Las entradas cuestan cuatro euros y los niños menores de doce años entran gratis. El programa completo está en la página web del festival." }], question: "¿Quién no paga la entrada?", options: ["Los niños pequeños.", "Los estudiantes.", "Nadie."], answer: 0 },
              { audio: [{ who: "A", line: "Atención: por la ola de calor, la municipalidad recomienda no hacer deporte al aire libre entre las doce y las cinco de la tarde, beber mucha agua y no salir sin sombrero. Las piscinas municipales abrirán hasta las diez de la noche." }], question: "¿Qué cambia en las piscinas?", options: ["Cierran más tarde.", "Son gratis.", "Abren más temprano."], answer: 0 },
              { audio: [{ who: "B", line: "Noticias deportivas: el equipo de básquet de la ciudad ganó anoche la final del campeonato. Miles de aficionados celebraron en la plaza principal hasta la madrugada. Hoy a las seis de la tarde, los jugadores recorrerán el centro en un bus abierto." }], question: "¿Qué pasa hoy por la tarde?", options: ["Los jugadores pasean por el centro.", "Se juega la final.", "Hay un concierto en la plaza."], answer: 0 },
              { audio: [{ who: "A", line: "¿Quiere dejar de fumar? El hospital San Juan ofrece un programa gratuito de ocho semanas con médicos y psicólogos. Las reuniones son en grupo, los martes por la tarde. Las plazas son limitadas, así que llame pronto. Más información en el teléfono del hospital." }], question: "¿Cómo son las reuniones del programa?", options: ["En grupo.", "Individuales.", "Por internet."], answer: 0 },
              { audio: [{ who: "B", line: "El pronóstico para el fin de semana: el sábado será un día de sol, ideal para ir a la playa, con temperaturas de hasta veintiocho grados. El domingo llegarán las nubes y por la tarde puede haber lluvias fuertes. Para el lunes se espera de nuevo buen tiempo." }], question: "¿Qué día es mejor para ir a la playa?", options: ["El sábado.", "El domingo por la mañana.", "El domingo por la tarde."], answer: 0 }
            ]
          },
          {
            kind: "choice",
            fixedOrder: true,
            instruction: { sk: "Úloha 3. Vypočujte si rozhovor Pabla a Inés (dvakrát). O kom je každá veta: o Pablovi, o Inés, alebo o nikom z nich? (6 otázok)" },
            audio: [
              { who: "A", line: "Inés, ¡qué bueno verte! ¿Cómo estás? Hace tiempo que no vienes a la clase de baile." },
              { who: "B", line: "Hola, Pablo. Es que estuve enferma, con una gripe muy fuerte. Pasé diez días en cama." },
              { who: "A", line: "¡Pobre! ¿Y ya estás bien?" },
              { who: "B", line: "Sí, ya casi. Todavía me canso un poco, pero el lunes vuelvo a trabajar." },
              { who: "A", line: "Me alegro. Te extrañamos mucho en clase: aprendimos dos bailes nuevos." },
              { who: "A", line: "Yo también estuve fatal la semana pasada, pero por el trabajo. Teníamos una revisión importante y salía de la oficina a las diez de la noche." },
              { who: "B", line: "Necesitas vacaciones." },
              { who: "A", line: "¡Ya las tengo! En agosto me voy tres semanas a Brasil. Voy a hacer un curso de portugués en Salvador." },
              { who: "B", line: "¡Qué lindo! Yo este año me quedo aquí. Quiero ahorrar para pintar mi departamento y comprar un sofá nuevo." },
              { who: "A", line: "¿Y no te vas a ir ni siquiera unos días?" },
              { who: "B", line: "Quizás un fin de semana a la montaña con mis padres, nada más." },
              { who: "A", line: "Bueno, también está bien. Oye, ¿vas a venir a la fiesta de fin de curso de la escuela de baile?" },
              { who: "B", line: "¿Cuándo es?" },
              { who: "A", line: "El último sábado de junio. La organiza la profesora y cada uno lleva algo de comer. Yo voy a hacer empanadas." },
              { who: "B", line: "Entonces yo llevo una torta de chocolate. Me sale muy rica." },
              { who: "A", line: "¡Perfecto! Y si quieres, antes practicamos juntos los pasos nuevos, porque te perdiste dos clases." },
              { who: "B", line: "Sí, por favor. No quiero hacer el ridículo." }
            ],
            items: [
              { question: "Estuvo enfermo o enferma.", options: ["Pablo", "Inés", "Ninguno de los dos"], answer: 1 },
              { question: "Trabajó hasta muy tarde la semana pasada.", options: ["Pablo", "Inés", "Ninguno de los dos"], answer: 0 },
              { question: "Va a estudiar un idioma en vacaciones.", options: ["Pablo", "Inés", "Ninguno de los dos"], answer: 0 },
              { question: "Quiere comprar un mueble.", options: ["Pablo", "Inés", "Ninguno de los dos"], answer: 1 },
              { question: "Organiza la fiesta de fin de curso.", options: ["Pablo", "Inés", "Ninguno de los dos"], answer: 2 },
              { question: "Va a preparar empanadas.", options: ["Pablo", "Inés", "Ninguno de los dos"], answer: 0 }
            ]
          },
          {
            kind: "choice",
            instruction: { sk: "Úloha 4. Vypočujte si sedem krátkych správ (každú dvakrát). Ku každej vyberte vetu, ktorá k nej patrí. Na skutočnej skúške sa vyberá zo spoločného zoznamu desiatich viet." },
            items: [
              { audio: [{ who: "B", line: "Hola, Javier. Te llamamos de la clínica dental Sonrisa para recordarte tu cita de mañana jueves, a las cuatro y media. Si no puedes venir, avísanos, por favor. ¡Gracias y hasta mañana!" }], question: "Mensaje 1", options: ["Una clínica recuerda una cita.", "Alguien no puede ir a una reunión.", "Se cambia la fecha de un evento."], answer: 0 },
              { audio: [{ who: "A", line: "Se ha perdido un gato gris con un collar rojo en la zona de la plaza Italia. Se llama Pelusa. Si lo ve, por favor, llame a su dueña. ¡Gracias!" }], question: "Mensaje 2", options: ["Se pide ayuda para buscar un animal.", "Se informa sobre un objeto encontrado.", "Se explica cómo llegar a un lugar."], answer: 0 },
              { audio: [{ who: "B", line: "Atención: el partido de fútbol del domingo se juega finalmente el sábado a las cinco de la tarde, en el mismo estadio, porque para el domingo se espera mucha lluvia." }], question: "Mensaje 3", options: ["Se cambia la fecha de un evento.", "Se ofrecen entradas a mitad de precio.", "Un tren se retrasa."], answer: 0 },
              { audio: [{ who: "A", line: "Hola, María, soy Lucas. Lo siento muchísimo, pero no voy a poder ir a la reunión de esta tarde. Mi hijo está enfermo y me quedo en casa con él." }], question: "Mensaje 4", options: ["Alguien no puede ir a una reunión.", "Una clínica recuerda una cita.", "Se ofrece una clase de prueba."], answer: 0 },
              { audio: [{ who: "B", line: "Estamos en la calle Mitre, número 450. Si vienes en metro, bájate en la estación Plaza y camina dos cuadras hacia el río. Es un edificio blanco con una puerta verde." }], question: "Mensaje 5", options: ["Se explica cómo llegar a un lugar.", "Se pide ayuda para buscar un animal.", "Se informa sobre un objeto encontrado."], answer: 0 },
              { audio: [{ who: "A", line: "Escuela de tango Arrabal: ¿nunca bailaste tango? Ven el lunes a las ocho a tu primera clase sin pagar. Solo necesitas zapatos cómodos y ganas de aprender. ¡Te esperamos con mucha alegría!" }], question: "Mensaje 6", options: ["Se ofrece una clase de prueba.", "Se ofrecen entradas a mitad de precio.", "Se anuncia el cierre de una piscina."], answer: 0 },
              { audio: [{ who: "B", line: "Aviso a los usuarios: la piscina municipal estará cerrada durante todo el mes de septiembre por obras. Abrirá de nuevo el 1 de octubre. Durante ese mes, los socios pueden usar gratis la piscina del barrio Sur." }], question: "Mensaje 7", options: ["Se anuncia el cierre de una piscina.", "Se cambia la fecha de un evento.", "Se ofrece una clase de prueba."], answer: 0 }
            ]
          }
        ]
      },

      // ===== Writing: 45 min, 2 tasks =====
      {
        id: "writing",
        minutes: 45,
        tasks: [
          {
            kind: "write",
            instruction: {
              sk: "Úloha 1. Dostali ste túto správu od kamarátky Juliety:\n«¡Hola! Ya sé que te gusta mucho el deporte. Yo quiero empezar a hacer algo, porque paso todo el día sentada en la oficina. ¿Qué deporte me recomiendas? ¿Dónde y cuándo lo practicas tú? ¿Quieres hacerlo conmigo algún día? Besos, Julieta»\nOdpovedzte jej (60 – 70 slov): pozdravte ju, odporučte jej šport a povedzte prečo, napíšte, kde a kedy športujete vy, navrhnite, kedy môžete ísť spolu, a rozlúčte sa."
            },
            minWords: 60,
            maxWords: 70,
            checklist: [
              { sk: "Pozdravil(a) som a rozlúčil(a) som sa." },
              { sk: "Odporučil(a) som šport a napísal(a) som prečo." },
              { sk: "Napísal(a) som, kde a kedy športujem." },
              { sk: "Navrhol (navrhla) som konkrétny deň a čas." },
              { sk: "Text má 60 – 70 slov." }
            ],
            model: "¡Hola, Julieta!\n¡Qué buena idea! Te recomiendo nadar, porque es bueno para la espalda y no es aburrido. Yo voy a la piscina del barrio los martes y jueves después del trabajo, a las seis y media. La entrada cuesta cinco euros y hay clases para principiantes. ¿Quieres venir conmigo el jueves que viene? Podemos tomar algo después.\n¡Nos vemos!\nZuzana"
          },
          {
            kind: "write",
            instruction: {
              sk: "Úloha 2. Vyberte si jednu možnosť a napíšte text (70 – 80 slov).\nMožnosť A: Napíšte, ako ste trávili leto, keď ste boli dieťa: kde, s kým, čo ste robili a na čo najradšej spomínate.\nMožnosť B: Napíšte o svojich plánoch na najbližšiu dovolenku: kam pôjdete, s kým, čo budete robiť a prečo ste si vybrali toto miesto."
            },
            minWords: 70,
            maxWords: 80,
            checklist: [
              { sk: "Odpovedal(a) som na všetky body zvolenej možnosti." },
              { sk: "Pri možnosti A som použil(a) imperfecto (iba, jugaba, era…), pri možnosti B budúci čas alebo „ir a“." },
              { sk: "Napísal(a) som, prečo sa mi to páči alebo páčilo." },
              { sk: "Použil(a) som spojky ako y, pero, porque, cuando, después." },
              { sk: "Text má 70 – 80 slov." }
            ],
            model: "(Možnosť A) Cuando era niña, pasaba los veranos en la casa de mis abuelos, en un pueblo cerca de Žilina. Iba con mi hermano y mis primos. Por la mañana ayudábamos a mi abuela en el jardín y por la tarde nadábamos en el río. Los domingos íbamos al bosque a buscar hongos. Lo que más recuerdo son las noches: mi abuelo tocaba el acordeón y todos cantábamos. Eran los mejores días del año. ¡Todavía extraño ese pueblo!"
          }
        ]
      },

      // ===== Speaking: 12 min (+12 min to prepare), 3 tasks =====
      {
        id: "speaking",
        minutes: 24,
        tasks: [
          {
            kind: "monologue",
            instruction: { sk: "Úloha 1. Krátka prezentácia (2 – 3 minúty). Na skutočnej skúške si vyberáte z dvoch tém. Môžete sa pripraviť." },
            topic: "Mi tiempo libre",
            prompts: ["¿Qué haces en tu tiempo libre?", "¿Con quién y dónde?", "¿Desde cuándo lo haces?", "¿Qué hacías en tu tiempo libre cuando eras niño o niña?", "¿Qué te gustaría aprender en el futuro?"],
            seconds: 150,
            model: "En mi tiempo libre me gusta mucho caminar por la montaña. Normalmente voy los fines de semana con mi novio o con unos amigos a los Pequeños Cárpatos, que están muy cerca de Bratislava. Lo hago desde hace unos diez años. Entre semana, por la noche, leo novelas o veo series. Cuando era niño jugaba al fútbol todos los días con mis vecinos y coleccionaba estampillas. En el futuro me gustaría aprender a tocar el piano y, claro, hablar muy bien español."
          },
          {
            kind: "monologue",
            instruction: { sk: "Úloha 2. Opis fotografie (2 – 3 minúty). Predstavte si túto fotografiu: v nedeľu v parku rodina robí piknik na deke, chlapec sa hrá s loptou so psom, dve ženy v športovom oblečení behajú a starší pán číta noviny na lavičke. Svieti slnko. Opíšte ju po španielsky." },
            topic: "Un domingo en el parque",
            prompts: ["¿Dónde están las personas y qué día es?", "¿Quiénes son y cómo son?", "¿Qué están haciendo?", "¿Qué tiempo hace?", "¿Qué crees que van a hacer después?"],
            seconds: 150,
            model: "En la foto hay un parque grande y verde. Es domingo y hace sol. Delante hay una familia: el padre, la madre y una niña están sentados en una manta; están haciendo un picnic y comiendo sándwiches. Un poco más lejos, un chico está jugando a la pelota con su perro. Dos mujeres con ropa de deporte están corriendo. A la derecha, un señor mayor está leyendo el periódico en un banco. Creo que después la familia va a tomar un helado."
          },
          {
            kind: "roleplay",
            instruction: { sk: "Úloha 3. Rozhovor so skúšajúcim (3 – 4 minúty). Skúšajúci je váš kamarát a pozýva vás na piknik do parku z fotografie. Vypočujte si jeho repliky a odpovedzte nahlas." },
            turns: [
              { line: "¡Hola! ¿Qué haces este domingo? Quiero hacer un picnic en el parque.", model: "¡Hola! Todavía no tengo planes. ¡Me encanta la idea!" },
              { line: "¡Genial! ¿A qué hora te viene bien?", model: "Me viene bien a la una, antes tengo que ir a comprar." },
              { line: "Perfecto. ¿Qué puedes llevar tú?", model: "Puedo llevar una ensalada de papas y fruta." },
              { line: "Muy bien. ¿Invitamos también a Marta y a su novio?", model: "Sí, claro. Yo le escribo a Marta esta noche." },
              { line: "¿Y si llueve? Dicen que el domingo puede llover.", model: "Si llueve, podemos comer en mi casa y ver una película." },
              { line: "Buena idea. Entonces, nos vemos el domingo a la una en la entrada del parque.", model: "De acuerdo. ¡Hasta el domingo!" }
            ]
          }
        ],
        checklist: [
          { sk: "O téme som hovoril(a) aspoň dve minúty a pokryl(a) som všetky body." },
          { sk: "Opísal(a) som miesto, ľudí a čo robia (estar + gerundio)." },
          { sk: "V rozhovore som reagoval(a) na každú repliku kamaráta." },
          { sk: "Navrhol (navrhla) som niečo a dohodli sme sa na čase a mieste." },
          { sk: "Hovoril(a) som bez dlhých prestávok." }
        ]
      }
    ]
  };

  window.AppData.spanish = window.AppData.spanish || {};
  window.AppData.spanish.EXAM_TESTS = (window.AppData.spanish.EXAM_TESTS || []).concat([TEST_1, TEST_2, TEST_3]);
})();
