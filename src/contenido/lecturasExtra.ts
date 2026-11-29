import { item as i } from './ayudas';
import type { Lectura } from './lecturas';

// Lecturas adicionales (textos originales escritos para esta app).
export const LECTURAS_EXTRA: Lectura[] = [
  /* ───────── 1.º grado ───────── */
  {
    id: 'l1-max', grado: 1, emoji: '🐶', titulo: 'Max y la pelota',
    texto: ['Max es un perro café. Tiene una pelota verde. Corre por el jardín y salta muy alto. Cuando se cansa, bebe agua.'],
    preguntas: [
      i('¿De qué color es Max?', 'Café', ['Negro', 'Blanco', 'Gris'], 'Max es un perro café.'),
      i('¿De qué color es la pelota?', 'Verde', ['Roja', 'Azul', 'Amarilla'], 'Tiene una pelota verde.'),
      i('¿Dónde corre Max?', 'En el jardín', ['En la escuela', 'En el mar', 'En la cocina'], 'Corre por el jardín.'),
      i('¿Qué hace Max cuando se cansa?', 'Bebe agua', ['Come pan', 'Se baña', 'Juega más'], 'Cuando se cansa, bebe agua.'),
    ],
  },
  {
    id: 'l1-familia', grado: 1, emoji: '👨‍👩‍👧', titulo: 'Mi familia',
    texto: ['Tengo una familia muy bonita. Mi papá cocina arroz. Mi mamá trabaja en un banco. Mi hermano Pablo juega fútbol. Yo los quiero mucho.'],
    preguntas: [
      i('¿Quién cocina arroz?', 'El papá', ['La mamá', 'Pablo', 'La abuela'], 'El papá cocina arroz.'),
      i('¿Dónde trabaja la mamá?', 'En un banco', ['En una escuela', 'En un hospital', 'En una tienda'], 'La mamá trabaja en un banco.'),
      i('¿Cómo se llama el hermano?', 'Pablo', ['Pedro', 'Pancho', 'Pascual'], 'Su hermano se llama Pablo.'),
      i('¿Qué juega Pablo?', 'Fútbol', ['Tenis', 'Ajedrez', 'Baloncesto'], 'Pablo juega fútbol.'),
    ],
  },
  {
    id: 'l1-mariposa', grado: 1, emoji: '🦋', titulo: 'La mariposa',
    texto: ['La mariposa tiene alas de colores. Vuela de flor en flor. Toma néctar dulce. Por la noche descansa sobre una hoja.'],
    preguntas: [
      i('¿Cómo son las alas de la mariposa?', 'De colores', ['Grises', 'Muy pesadas', 'Transparentes'], 'Tiene alas de colores.'),
      i('¿Qué toma la mariposa?', 'Néctar dulce', ['Leche', 'Agua con sal', 'Jugo de naranja'], 'Toma néctar dulce.'),
      i('¿Dónde descansa por la noche?', 'Sobre una hoja', ['En una casa', 'En el mar', 'En un nido'], 'Descansa sobre una hoja.'),
      i('¿Cómo se mueve la mariposa?', 'Vuela', ['Nada', 'Camina', 'Salta'], 'Vuela de flor en flor.'),
    ],
  },
  {
    id: 'l1-feria', grado: 1, emoji: '🍎', titulo: 'La feria del domingo',
    texto: ['Los domingos voy a la feria con mi abuela. Compramos mangos, tomates y pan. La abuela me regala una naranja. Yo siempre le doy un abrazo.'],
    preguntas: [
      i('¿Cuándo va a la feria?', 'Los domingos', ['Los lunes', 'Los viernes', 'Los sábados'], 'Va los domingos.'),
      i('¿Con quién va?', 'Con su abuela', ['Con su papá', 'Con su maestra', 'Sola'], 'Va con su abuela.'),
      i('¿Qué compran?', 'Mangos, tomates y pan', ['Carne y leche', 'Zapatos', 'Juguetes'], 'Compran mangos, tomates y pan.'),
      i('¿Qué le regala la abuela?', 'Una naranja', ['Un helado', 'Un libro', 'Una manzana'], 'La abuela le regala una naranja.'),
    ],
  },
  {
    id: 'l1-cumple', grado: 1, emoji: '🎂', titulo: 'El cumpleaños de Sofía',
    texto: ['Hoy es el cumpleaños de Sofía. Ella cumple seis años. Sus amigos llegan con regalos. Comen pastel de chocolate y cantan una canción.'],
    preguntas: [
      i('¿Cuántos años cumple Sofía?', 'Seis', ['Cuatro', 'Ocho', 'Diez'], 'Sofía cumple seis años.'),
      i('¿Qué llevan los amigos?', 'Regalos', ['Comida para perro', 'Libros de la escuela', 'Nada'], 'Llegan con regalos.'),
      i('¿De qué es el pastel?', 'De chocolate', ['De fresa', 'De vainilla', 'De limón'], 'Es un pastel de chocolate.'),
      i('¿Qué hacen al final?', 'Cantan una canción', ['Se van a dormir', 'Hacen la tarea', 'Barren'], 'Cantan una canción.'),
    ],
  },
  {
    id: 'l1-parque', grado: 1, emoji: '🌳', titulo: 'Un día en el parque',
    texto: ['Ana y su hermano van al parque. Ella usa el columpio. Él sube al tobogán. Después comen una fruta bajo un árbol.'],
    preguntas: [
      i('¿A dónde van Ana y su hermano?', 'Al parque', ['A la escuela', 'Al mercado', 'A la playa'], 'Van al parque.'),
      i('¿Qué usa Ana?', 'El columpio', ['El tobogán', 'La bicicleta', 'El balón'], 'Ana usa el columpio.'),
      i('¿Qué usa el hermano?', 'El tobogán', ['El columpio', 'La pelota', 'Los patines'], 'Él sube al tobogán.'),
      i('¿Dónde comen la fruta?', 'Bajo un árbol', ['En la casa', 'En el carro', 'En el tobogán'], 'Comen bajo un árbol.'),
    ],
  },
  {
    id: 'l1-pez', grado: 1, emoji: '🐟', titulo: 'El pez dorado',
    texto: ['Dani tiene un pez dorado en una pecera. Le da comida todos los días. El pez nada de un lado a otro. Dani lo cuida mucho.'],
    preguntas: [
      i('¿De qué color es el pez?', 'Dorado', ['Azul', 'Rojo', 'Negro'], 'Es un pez dorado.'),
      i('¿Dónde vive el pez?', 'En una pecera', ['En un río', 'En un balde', 'En una taza'], 'Vive en una pecera.'),
      i('¿Cada cuánto le da comida Dani?', 'Todos los días', ['Una vez al mes', 'Nunca', 'Los domingos'], 'Le da comida todos los días.'),
      i('¿Qué hace el pez?', 'Nada', ['Vuela', 'Salta la cuerda', 'Duerme en un árbol'], 'El pez nada de un lado a otro.'),
    ],
  },

  /* ───────── 2.º grado ───────── */
  {
    id: 'l2-abejas', grado: 2, emoji: '🐝', titulo: 'Las abejas trabajadoras',
    texto: ['Las abejas viven en colmenas. Salen a buscar néctar en las flores y con él fabrican miel. Mientras vuelan de flor en flor, llevan polen de una planta a otra. Gracias a eso, muchas plantas pueden dar frutos.'],
    preguntas: [
      i('¿Dónde viven las abejas?', 'En colmenas', ['En madrigueras', 'En nidos', 'En cuevas'], 'El texto dice que viven en colmenas.'),
      i('¿Qué buscan en las flores?', 'Néctar', ['Hojas', 'Agua', 'Semillas'], 'Salen a buscar néctar.'),
      i('¿Qué fabrican con el néctar?', 'Miel', ['Leche', 'Azúcar', 'Jugo'], 'Con el néctar fabrican miel.'),
      i('¿Por qué son importantes para las plantas?', 'Llevan polen de una planta a otra', ['Se comen las plagas', 'Riegan las flores', 'Dan sombra'], 'Llevar polen ayuda a que haya frutos.'),
    ],
  },
  {
    id: 'l2-aseo', grado: 2, emoji: '🧹', titulo: 'Cuidamos el aula',
    texto: ['En el grado de Mateo hay un rol de limpieza. Cada día, dos niños barren y borran la pizarra. Hoy les tocó a Mateo y a Valeria. Terminaron rápido porque se ayudaron. La maestra los felicitó.'],
    preguntas: [
      i('¿Qué hacen los niños del rol de limpieza?', 'Barren y borran la pizarra', ['Cocinan', 'Pintan las paredes', 'Riegan el jardín'], 'Barren y borran la pizarra.'),
      i('¿A quiénes les tocó hoy?', 'A Mateo y a Valeria', ['A Mateo y a Pedro', 'A Valeria y a Ana', 'A toda la clase'], 'Les tocó a Mateo y a Valeria.'),
      i('¿Por qué terminaron rápido?', 'Porque se ayudaron', ['Porque no hicieron nada', 'Porque jugaron', 'Porque llegó el director'], 'Se ayudaron entre los dos.'),
      i('¿Qué hizo la maestra?', 'Los felicitó', ['Los regañó', 'Los castigó', 'No dijo nada'], 'La maestra los felicitó.'),
    ],
  },
  {
    id: 'l2-mango', grado: 2, emoji: '🥭', titulo: 'El árbol de mango',
    texto: ['Frente a la casa de Lía hay un árbol de mango. En verano se llena de frutos. Lía y su abuelo los bajan con una vara larga. Después los reparten entre los vecinos.'],
    preguntas: [
      i('¿Dónde está el árbol de mango?', 'Frente a la casa de Lía', ['En la escuela', 'En el parque', 'Detrás de la iglesia'], 'Está frente a la casa de Lía.'),
      i('¿Cuándo se llena de frutos?', 'En verano', ['En invierno', 'En Navidad', 'Nunca'], 'En verano se llena de frutos.'),
      i('¿Cómo bajan los mangos?', 'Con una vara larga', ['Con una escalera', 'Con las manos', 'Con una red'], 'Los bajan con una vara larga.'),
      i('¿Qué hacen después con los mangos?', 'Los reparten entre los vecinos', ['Los venden', 'Los botan', 'Los guardan todos'], 'Los reparten entre los vecinos.'),
    ],
  },
  {
    id: 'l2-playa', grado: 2, emoji: '🏖️', titulo: 'Un día en la playa',
    texto: ['La familia de Diego viaja a la playa en Puntarenas. Construyen un castillo de arena. Diego recoge conchitas y las guarda en un balde. Al atardecer, ven el sol ocultarse en el mar.'],
    preguntas: [
      i('¿A dónde viaja la familia de Diego?', 'A una playa de Puntarenas', ['A una montaña', 'A San José', 'A Cartago'], 'Viajan a la playa en Puntarenas.'),
      i('¿Qué construyen?', 'Un castillo de arena', ['Una casa de madera', 'Un barco', 'Un puente'], 'Construyen un castillo de arena.'),
      i('¿Qué recoge Diego?', 'Conchitas', ['Piedras grandes', 'Hojas', 'Latas'], 'Diego recoge conchitas.'),
      i('¿Qué ven al atardecer?', 'El sol ocultarse en el mar', ['La luna llena', 'Una tormenta', 'Un barco'], 'Ven el sol ocultarse.'),
    ],
  },
  {
    id: 'l2-conejo', grado: 2, emoji: '🐰', titulo: 'El conejo que no quería compartir',
    texto: ['Un conejo tenía muchas zanahorias y no quería compartirlas. Cuando llegó la sequía, su huerta se secó y se quedó sin comida. Sus vecinas, las ardillas, le llevaron nueces. Desde ese día, el conejo aprendió a compartir.'],
    preguntas: [
      i('¿Qué tenía el conejo?', 'Muchas zanahorias', ['Muchas nueces', 'Mucha miel', 'Muchas lechugas'], 'Tenía muchas zanahorias.'),
      i('¿Qué le pasó a su huerta?', 'Se secó', ['Se llenó de flores', 'Se inundó', 'Se quemó'], 'La sequía secó la huerta.'),
      i('¿Quiénes le llevaron nueces?', 'Las ardillas', ['Los pájaros', 'Los ratones', 'Los zorros'], 'Las ardillas le llevaron nueces.'),
      i('¿Qué aprendió el conejo?', 'A compartir', ['A correr', 'A guardar más', 'A cantar'], 'Aprendió a compartir.'),
    ],
  },
  {
    id: 'l2-estrellas', grado: 2, emoji: '⭐', titulo: 'Las estrellas',
    texto: ['Por la noche podemos ver estrellas en el cielo. Parecen pequeñitas porque están muy lejos. El Sol también es una estrella. Está más cerca de nosotros y por eso nos da luz y calor.'],
    preguntas: [
      i('¿Cuándo vemos las estrellas?', 'Por la noche', ['Al mediodía', 'A la hora del almuerzo', 'Solo en verano'], 'Se ven por la noche.'),
      i('¿Por qué parecen pequeñas?', 'Porque están muy lejos', ['Porque son de juguete', 'Porque son frías', 'Porque se apagan'], 'La distancia las hace verse pequeñas.'),
      i('¿Qué es el Sol?', 'Una estrella', ['Un planeta', 'Una luna', 'Una nube'], 'El texto dice que el Sol es una estrella.'),
      i('¿Qué nos da el Sol?', 'Luz y calor', ['Lluvia', 'Viento', 'Sonido'], 'El Sol nos da luz y calor.'),
    ],
  },
  {
    id: 'l2-bici', grado: 2, emoji: '🚲', titulo: 'Aprendo a andar en bici',
    texto: ['Pedro quería aprender a andar en bicicleta. Su papá le puso un casco y lo sostuvo del asiento. Pedro se cayó dos veces, pero volvió a intentarlo. A la tercera vez, pedaleó solo.'],
    preguntas: [
      i('¿Qué le puso su papá a Pedro?', 'Un casco', ['Unos guantes', 'Una gorra', 'Unas gafas'], 'Le puso un casco.'),
      i('¿Cuántas veces se cayó Pedro?', 'Dos', ['Una', 'Tres', 'Ninguna'], 'Se cayó dos veces.'),
      i('¿Qué hizo Pedro después de caerse?', 'Volvió a intentarlo', ['Se rindió', 'Lloró y se fue', 'Rompió la bici'], 'Volvió a intentarlo.'),
      i('¿Qué logró al final?', 'Pedalear solo', ['Ganar una carrera', 'Comprar otra bici', 'Cruzar la calle'], 'A la tercera vez pedaleó solo.'),
    ],
  },

  /* ───────── 3.º grado ───────── */
  {
    id: 'l3-quetzal', grado: 3, emoji: '🐦', titulo: 'El quetzal',
    texto: ['El quetzal es un ave de plumas verdes brillantes y pecho rojo. Vive en bosques nublados de montaña, como los de Monteverde y la zona de Los Santos. Se alimenta de frutos silvestres, sobre todo de aguacatillos, y anida en huecos de árboles. Los machos tienen colas muy largas en la época de apareamiento.'],
    preguntas: [
      i('¿De qué color es el pecho del quetzal?', 'Rojo', ['Verde', 'Amarillo', 'Azul'], 'Tiene pecho rojo.'),
      i('¿Dónde vive el quetzal?', 'En bosques nublados de montaña', ['En playas', 'En desiertos', 'En ciudades'], 'Vive en bosques nublados de montaña.'),
      i('¿De qué se alimenta principalmente?', 'De frutos silvestres como los aguacatillos', ['De peces', 'De insectos solamente', 'De carne'], 'Come frutos silvestres.'),
      i('¿Dónde anida?', 'En huecos de árboles', ['En el suelo', 'En cuevas de mar', 'En casas'], 'Anida en huecos de árboles.'),
    ],
  },
  {
    id: 'l3-teatro', grado: 3, emoji: '🎭', titulo: 'El Teatro Nacional',
    texto: ['El Teatro Nacional está en el centro de San José y fue inaugurado en 1897. Tiene pinturas en el techo y una escalera de mármol. Allí se presentan obras de teatro, conciertos y óperas. Es uno de los edificios más hermosos del país.'],
    preguntas: [
      i('¿En qué ciudad está el Teatro Nacional?', 'San José', ['Cartago', 'Heredia', 'Limón'], 'Está en el centro de San José.'),
      i('¿En qué año se inauguró?', '1897', ['1821', '1949', '1990'], 'Fue inaugurado en 1897.'),
      i('¿Qué tiene en el techo?', 'Pinturas', ['Luces de neón', 'Plantas', 'Telas'], 'Tiene pinturas en el techo.'),
      i('¿Qué se presenta allí?', 'Obras de teatro, conciertos y óperas', ['Solo partidos', 'Solo películas', 'Ferias de comida'], 'Allí se presentan espectáculos artísticos.'),
    ],
  },
  {
    id: 'l3-tamales', grado: 3, emoji: '🫔', titulo: 'Hacemos tamales',
    texto: ['En diciembre, la familia de Karla prepara tamales. La masa se hace con maíz y se rellena con arroz, carne y chile dulce. Luego los envuelven en hojas de plátano y los atan con cuerda. Por último, los cocinan varias horas en una olla grande con agua hirviendo.'],
    preguntas: [
      i('¿Cuándo hacen los tamales?', 'En diciembre', ['En mayo', 'En julio', 'En octubre'], 'Lo hacen en diciembre.'),
      i('¿Con qué se hace la masa?', 'Con maíz', ['Con trigo', 'Con papa', 'Con yuca'], 'La masa se hace con maíz.'),
      i('¿En qué envuelven los tamales?', 'En hojas de plátano', ['En papel', 'En plástico', 'En telas'], 'Los envuelven en hojas de plátano.'),
      i('¿Cómo se cocinan?', 'En una olla con agua hirviendo', ['En el horno', 'En una sartén', 'Fritos'], 'Los cocinan en agua hirviendo.'),
    ],
  },
  {
    id: 'l3-ballenas', grado: 3, emoji: '🐋', titulo: 'Las ballenas jorobadas',
    texto: ['Cada año, las ballenas jorobadas visitan las costas del Pacífico de Costa Rica. Vienen a aguas cálidas para tener a sus crías. Se pueden ver cerca de Uvita y Bahía Ballena, en Puntarenas. Los visitantes deben mantener distancia para no asustarlas.'],
    preguntas: [
      i('¿Qué visita cada año el Pacífico de Costa Rica?', 'Las ballenas jorobadas', ['Los delfines rosados', 'Los pingüinos', 'Los lobos marinos'], 'Las jorobadas llegan cada año.'),
      i('¿Para qué vienen?', 'Para tener a sus crías en aguas cálidas', ['Para buscar hielo', 'Para pelear', 'Para pescar tiburones'], 'Vienen a tener a sus crías.'),
      i('¿Dónde se pueden ver?', 'Cerca de Uvita y Bahía Ballena', ['En el Lago Arenal', 'En Cartago', 'En el río Reventazón'], 'Se ven en la zona de Uvita y Bahía Ballena.'),
      i('¿Qué deben hacer los visitantes?', 'Mantener distancia', ['Tocarlas', 'Darles comida', 'Perseguirlas'], 'Deben mantener distancia para no asustarlas.'),
    ],
  },
  {
    id: 'l3-ajedrez', grado: 3, emoji: '♟️', titulo: 'El torneo de ajedrez',
    texto: ['Daniel participó en el torneo de ajedrez de su escuela. Había practicado cada tarde con su abuelo. En la primera partida perdió, pero aprendió de sus errores. En la final ganó la copa y su abuelo lo abrazó con orgullo.'],
    preguntas: [
      i('¿Con quién practicó Daniel?', 'Con su abuelo', ['Con su papá', 'Con su maestra', 'Solo'], 'Practicó con su abuelo.'),
      i('¿Qué pasó en su primera partida?', 'Perdió', ['Ganó', 'Empató', 'No jugó'], 'Perdió, pero aprendió.'),
      i('¿Qué hizo Daniel después de perder?', 'Aprendió de sus errores', ['Se rindió', 'Se enojó', 'Abandonó el torneo'], 'Aprendió de sus errores.'),
      i('¿Qué ganó al final?', 'La copa', ['Una medalla de bronce', 'Un libro', 'Nada'], 'En la final ganó la copa.'),
    ],
  },
  {
    id: 'l3-agua', grado: 3, emoji: '💧', titulo: 'El viaje del agua',
    texto: ['El Sol calienta el agua de mares y ríos y la convierte en vapor. El vapor sube, se enfría y forma nubes. Cuando las gotas pesan demasiado, caen como lluvia. El agua regresa a ríos y mares y el viaje empieza otra vez.'],
    preguntas: [
      i('¿Qué calienta el agua de mares y ríos?', 'El Sol', ['La Luna', 'El viento', 'Las nubes'], 'El Sol calienta el agua.'),
      i('¿En qué se convierte el agua al calentarse?', 'En vapor', ['En hielo', 'En arena', 'En nube negra'], 'Se convierte en vapor.'),
      i('¿Qué se forma cuando el vapor se enfría?', 'Nubes', ['Volcanes', 'Ríos', 'Viento'], 'El vapor enfriado forma nubes.'),
      i('¿Cómo vuelve el agua a la Tierra?', 'Como lluvia', ['Como arena', 'Como fuego', 'Como piedras'], 'Cae como lluvia.'),
    ],
  },
  {
    id: 'l3-vecinos', grado: 3, emoji: '🏘️', titulo: 'Vecinos que ayudan',
    texto: ['Una tormenta derribó la cerca de doña Rosa. Al día siguiente, sus vecinos llegaron con martillos y tablas. Entre todos la repararon en una mañana. Doña Rosa les ofreció café con pan para agradecerles.'],
    preguntas: [
      i('¿Qué derribó la tormenta?', 'La cerca de doña Rosa', ['Un árbol', 'El techo de la escuela', 'Un poste de luz'], 'Derribó la cerca.'),
      i('¿Qué llevaron los vecinos?', 'Martillos y tablas', ['Pintura', 'Comida', 'Juguetes'], 'Llegaron con martillos y tablas.'),
      i('¿Cuánto tardaron en repararla?', 'Una mañana', ['Una semana', 'Un mes', 'Una noche'], 'La repararon en una mañana.'),
      i('¿Cómo agradeció doña Rosa?', 'Les ofreció café con pan', ['Les pagó dinero', 'Les regaló plantas', 'No agradeció'], 'Ofreció café con pan.'),
    ],
  },

  /* ───────── 4.º grado ───────── */
  {
    id: 'l4-jaguar', grado: 4, emoji: '🐆', titulo: 'El jaguar',
    texto: ['El jaguar es el felino más grande de América. Vive en selvas y cerca de ríos, y nada muy bien. Caza venados, saínos y hasta peces. En Costa Rica está en peligro porque pierde su hábitat. Parques como Corcovado y Tortuguero ayudan a protegerlo.'],
    preguntas: [
      i('¿Qué animal es el jaguar?', 'El felino más grande de América', ['Un reptil', 'Un ave', 'Un perro salvaje'], 'Es el felino más grande de América.'),
      i('¿Qué habilidad tiene cerca de los ríos?', 'Nada muy bien', ['Vuela bajo', 'Se esconde en cuevas', 'Trepa hielo'], 'Nada muy bien.'),
      i('¿Por qué está en peligro en Costa Rica?', 'Pierde su hábitat', ['Hay demasiados', 'No encuentra agua', 'Hace mucho frío'], 'La pérdida de su hábitat lo amenaza.'),
      i('¿Qué lo ayuda a protegerse?', 'Los parques nacionales', ['Las ciudades', 'Los zoológicos solamente', 'Las carreteras'], 'Parques como Corcovado y Tortuguero.'),
    ],
  },
  {
    id: 'l4-tren', grado: 4, emoji: '🚂', titulo: 'El tren al Caribe',
    texto: ['En 1890 se terminó el Ferrocarril al Atlántico, que unió San José con Puerto Limón. Gracias a él, el café y el banano podían llegar al puerto para venderse en otros países. Construirlo fue muy difícil por las selvas, los ríos y enfermedades como la malaria.'],
    preguntas: [
      i('¿Qué unió el ferrocarril?', 'San José con Puerto Limón', ['Cartago con Heredia', 'Liberia con Nicoya', 'Alajuela con Orotina'], 'Unió San José con Puerto Limón.'),
      i('¿Qué productos se llevaban al puerto?', 'Café y banano', ['Arroz y frijoles', 'Carne y leche', 'Madera solamente'], 'Se transportaban café y banano.'),
      i('¿En qué año se terminó?', '1890', ['1821', '1949', '1948'], 'Se terminó en 1890.'),
      i('¿Qué dificultad tuvo su construcción?', 'Selvas, ríos y enfermedades', ['Falta de trenes', 'Falta de carreteras', 'Mucha nieve'], 'Hubo selvas, ríos y malaria.'),
    ],
  },
  {
    id: 'l4-bosques', grado: 4, emoji: '🌲', titulo: 'Bosques que dan vida',
    texto: ['Los bosques producen oxígeno, protegen el suelo y guardan agua entre las raíces. Además son el hogar de miles de especies. Cuando se talan sin control, los animales pierden su hábitat y los ríos pueden secarse. Por eso Costa Rica creó parques nacionales y áreas protegidas.'],
    preguntas: [
      i('¿Qué producen los bosques?', 'Oxígeno', ['Petróleo', 'Gas', 'Plástico'], 'Los bosques producen oxígeno.'),
      i('¿Qué guardan entre las raíces?', 'Agua', ['Dinero', 'Arena', 'Aire caliente'], 'Las raíces guardan agua.'),
      i('¿Qué pasa si se talan sin control?', 'Los animales pierden su hábitat', ['Llueve más', 'Hay más especies', 'Crece más pasto'], 'La tala destruye hábitats.'),
      i('¿Qué creó Costa Rica para proteger los bosques?', 'Parques nacionales y áreas protegidas', ['Más carreteras', 'Más fábricas', 'Más ciudades'], 'Creó parques y áreas protegidas.'),
    ],
  },
  {
    id: 'l4-experimento', grado: 4, emoji: '🌱', titulo: 'Ana y el experimento',
    texto: ['Ana quería saber qué necesita una planta para crecer. Sembró frijoles en tres vasos: uno con luz y agua, otro sin luz y otro sin agua. Después de una semana, solo el primero estaba verde y alto. Ana concluyó que las plantas necesitan luz y agua para crecer bien.'],
    preguntas: [
      i('¿Qué sembró Ana?', 'Frijoles', ['Maíz', 'Arroz', 'Lentejas'], 'Sembró frijoles.'),
      i('¿Cuántos vasos usó?', 'Tres', ['Uno', 'Dos', 'Cinco'], 'Usó tres vasos.'),
      i('¿Cuál vaso creció bien?', 'El que tenía luz y agua', ['El que no tenía luz', 'El que no tenía agua', 'Todos por igual'], 'Solo el primero creció bien.'),
      i('¿Qué concluyó Ana?', 'Las plantas necesitan luz y agua', ['Las plantas no necesitan nada', 'Solo necesitan música', 'Solo necesitan tierra'], 'Esa fue su conclusión.'),
    ],
  },
  {
    id: 'l4-alcancia', grado: 4, emoji: '🐷', titulo: 'La alcancía de Luis',
    texto: ['Luis quería comprar un balón de ₡12 000. Cada semana guardaba ₡1500 de su mesada en una alcancía. Después de 8 semanas juntó el dinero completo. Aprendió que ahorrar poco a poco permite lograr una meta.'],
    preguntas: [
      i('¿Cuánto costaba el balón?', '₡12 000', ['₡1500', '₡8000', '₡15 000'], 'El balón costaba ₡12 000.'),
      i('¿Cuánto guardaba por semana?', '₡1500', ['₡1000', '₡500', '₡2000'], 'Guardaba ₡1500 cada semana.'),
      i('¿Cuántas semanas tardó?', '8', ['4', '6', '12'], '8 × 1500 = 12 000.'),
      i('¿Qué aprendió Luis?', 'Que ahorrar poco a poco permite lograr una meta', ['Que es mejor gastar todo', 'Que los balones son caros', 'Que no sirve ahorrar'], 'Esa es la enseñanza del texto.'),
    ],
  },
  {
    id: 'l4-mascaradas', grado: 4, emoji: '🎭', titulo: 'Las mascaradas',
    texto: ['Las mascaradas son una tradición de Costa Rica. Las personas se ponen máscaras coloridas de gigantes, diablos y animales, y bailan al ritmo de la música. Cada 31 de octubre se celebra el Día de la Mascarada Tradicional Costarricense. Esta costumbre se transmite de generación en generación.'],
    preguntas: [
      i('¿Qué se ponen las personas en las mascaradas?', 'Máscaras coloridas', ['Sombreros altos', 'Trajes de baño', 'Ponchos'], 'Usan máscaras coloridas.'),
      i('¿Qué hacen con la música?', 'Bailan', ['Duermen', 'Cocinan', 'Pintan'], 'Bailan al ritmo de la música.'),
      i('¿Cuándo es el Día de la Mascarada Tradicional?', 'El 31 de octubre', ['El 15 de setiembre', 'El 25 de diciembre', 'El 1 de mayo'], 'Se celebra el 31 de octubre.'),
      i('¿Cómo se transmite esta costumbre?', 'De generación en generación', ['Por televisión', 'Con un manual', 'Por correo'], 'Pasa de generación en generación.'),
    ],
  },
  {
    id: 'l4-emergencia', grado: 4, emoji: '🎒', titulo: 'La mochila de emergencia',
    texto: ['La familia de Camila preparó una mochila de emergencia con agua, una linterna, un botiquín y copias de documentos. También acordaron un punto de encuentro fuera de la casa. Camila practicó cómo agacharse y cubrirse debajo de una mesa durante un temblor.'],
    preguntas: [
      i('¿Qué guardaron en la mochila?', 'Agua, linterna, botiquín y copias de documentos', ['Juguetes y dulces', 'Ropa de fiesta', 'Libros de cuentos'], 'Ese es el contenido que menciona el texto.'),
      i('¿Qué acordaron como familia?', 'Un punto de encuentro fuera de la casa', ['Salir cada fin de semana', 'No hablar del tema', 'Cambiar de casa'], 'Acordaron un punto de encuentro.'),
      i('¿Qué practicó Camila?', 'Agacharse y cubrirse bajo una mesa', ['Correr por las gradas', 'Subir al techo', 'Usar el ascensor'], 'Practicó cómo protegerse en un temblor.'),
      i('¿Para qué sirve la mochila?', 'Para estar preparados en una emergencia', ['Para ir a la escuela', 'Para jugar', 'Para viajar de paseo'], 'Sirve para emergencias.'),
    ],
  },

  /* ───────── 5.º grado ───────── */
  {
    id: 'l5-tortugas', grado: 5, emoji: '🐢', titulo: 'Tortugas en Tortuguero',
    texto: ['Cada año, miles de tortugas verdes llegan a las playas de Tortuguero, en el Caribe, para desovar. La hembra cava un nido en la arena, deposita decenas de huevos y regresa al mar. Casi dos meses después, las crías rompen el cascarón y corren hacia el agua. Muy pocas sobrevivirán hasta ser adultas, por eso proteger las playas es tan importante.'],
    preguntas: [
      i('¿Para qué llegan las tortugas a Tortuguero?', 'Para desovar', ['Para alimentarse de algas', 'Para dormir', 'Para migrar al norte'], 'Llegan a poner sus huevos.'),
      i('¿Dónde está Tortuguero?', 'En el Caribe', ['En el Pacífico', 'En Guanacaste', 'En la Meseta Central'], 'El texto dice que está en el Caribe.'),
      i('¿Cuánto tardan los huevos en abrirse?', 'Casi dos meses', ['Dos días', 'Un año', 'Una semana'], 'Casi dos meses después nacen las crías.'),
      i('¿Por qué es importante proteger las playas?', 'Porque muy pocas crías llegan a adultas', ['Porque hay muchas tortugas', 'Porque no hay arena', 'Porque hay mucho turismo'], 'Pocas sobreviven.'),
    ],
  },
  {
    id: 'l5-voto', grado: 5, emoji: '🗳️', titulo: 'Votar es un derecho',
    texto: ['En Costa Rica, las personas mayores de 18 años pueden votar. El Tribunal Supremo de Elecciones organiza las votaciones y cuenta los votos. Votar permite elegir a quienes gobernarán el país y participar en las decisiones de la comunidad. Por eso se dice que el voto es un derecho y también una responsabilidad.'],
    preguntas: [
      i('¿Desde qué edad se puede votar?', '18 años', ['15 años', '21 años', '12 años'], 'Se vota desde los 18 años.'),
      i('¿Quién organiza las elecciones?', 'El Tribunal Supremo de Elecciones', ['El MEP', 'La CCSS', 'El ICE'], 'Lo organiza el TSE.'),
      i('¿Para qué sirve votar?', 'Para elegir a quienes gobernarán', ['Para pagar impuestos', 'Para viajar', 'Para ganar premios'], 'Permite elegir gobernantes.'),
      i('¿El voto es un derecho y también...?', 'Una responsabilidad', ['Un castigo', 'Un juego', 'Una moda'], 'Es derecho y responsabilidad.'),
    ],
  },
  {
    id: 'l5-viento', grado: 5, emoji: '🌬️', titulo: 'La energía del viento',
    texto: ['Los aerogeneradores transforman la fuerza del viento en electricidad. En Costa Rica hay parques eólicos, por ejemplo en Guanacaste, donde sopla mucho viento. Es una fuente renovable y no produce humo. Sin embargo, solo funciona bien en lugares con vientos constantes.'],
    preguntas: [
      i('¿Qué transforman los aerogeneradores?', 'El viento en electricidad', ['El agua en vapor', 'La luz en calor', 'El gas en viento'], 'Convierten el viento en electricidad.'),
      i('¿Dónde hay parques eólicos?', 'En Guanacaste', ['En Limón', 'En el centro de San José', 'En el mar Caribe'], 'El texto menciona Guanacaste.'),
      i('¿Qué ventaja tiene esta energía?', 'Es renovable y no produce humo', ['Siempre funciona igual', 'Es muy barata en todos lados', 'No necesita aparatos'], 'Es limpia y renovable.'),
      i('¿Qué limitación tiene?', 'Necesita lugares con vientos constantes', ['Necesita carbón', 'Solo funciona de noche', 'Solo funciona con lluvia'], 'Depende de que haya viento.'),
    ],
  },
  {
    id: 'l5-biblioteca', grado: 5, emoji: '📚', titulo: 'Una biblioteca para el barrio',
    texto: ['Un grupo de estudiantes notó que su comunidad no tenía biblioteca. Pidieron libros usados a las familias y organizaron una feria para recoger fondos. Con ayuda de la municipalidad, instalaron estantes en el salón comunal. Hoy más de cien personas la usan cada mes.'],
    preguntas: [
      i('¿Qué notaron los estudiantes?', 'Que la comunidad no tenía biblioteca', ['Que sobraban libros', 'Que la escuela estaba cerrada', 'Que no había parque'], 'Notaron la falta de una biblioteca.'),
      i('¿Cómo consiguieron libros?', 'Pidiéndolos usados a las familias', ['Comprándolos todos', 'Imprimiéndolos', 'Quitándolos de otra escuela'], 'Pidieron libros usados.'),
      i('¿Cómo recogieron fondos?', 'Con una feria', ['Con una rifa de carro', 'Vendiendo la escuela', 'Con un préstamo'], 'Organizaron una feria.'),
      i('¿Qué lograron al final?', 'Una biblioteca que usan más de cien personas', ['Un parque nuevo', 'Una escuela nueva', 'Un museo'], 'Hoy la usan más de cien personas.'),
    ],
  },
  {
    id: 'l5-moho', grado: 5, emoji: '🍞', titulo: 'El hongo del pan',
    texto: ['Valeria dejó un pedazo de pan en una bolsa cerrada y húmeda. A los pocos días notó manchas verdes y pelusa: era moho, un tipo de hongo. Los hongos crecen donde hay humedad y materia orgánica. Por eso conviene guardar los alimentos en lugares secos y frescos.'],
    preguntas: [
      i('¿Dónde dejó Valeria el pan?', 'En una bolsa cerrada y húmeda', ['En el refrigerador', 'En un plato abierto', 'En el horno'], 'Estaba en una bolsa cerrada y húmeda.'),
      i('¿Qué notó a los pocos días?', 'Manchas verdes y pelusa', ['Un mal olor solamente', 'Hormigas', 'Nada'], 'Aparecieron manchas verdes.'),
      i('¿Qué es el moho?', 'Un tipo de hongo', ['Un insecto', 'Una planta', 'Una bacteria'], 'El texto lo llama un tipo de hongo.'),
      i('¿Cómo se evita que los alimentos se enmohezcan?', 'Guardándolos en lugares secos y frescos', ['Dejándolos al sol', 'Mojándolos', 'Cerrándolos en bolsas húmedas'], 'Los hongos necesitan humedad.'),
    ],
  },
  {
    id: 'l5-corales', grado: 5, emoji: '🪸', titulo: 'Los arrecifes de coral',
    texto: ['Los corales son animales muy pequeños que forman colonias en aguas cálidas y poco profundas. Los arrecifes protegen las costas de las olas fuertes y son hogar de muchos peces. El aumento de la temperatura del agua y la contaminación los dañan. En Costa Rica hay arrecifes en el Caribe y en el Pacífico.'],
    preguntas: [
      i('¿Qué son los corales?', 'Animales muy pequeños que forman colonias', ['Plantas del mar', 'Piedras sueltas', 'Algas'], 'Son animales que viven en colonias.'),
      i('¿En qué tipo de aguas viven?', 'Cálidas y poco profundas', ['Heladas y profundas', 'Dulces y frías', 'Oscuras'], 'Prefieren aguas cálidas y poco profundas.'),
      i('¿Cómo ayudan a las costas los arrecifes?', 'Las protegen de las olas fuertes', ['Las hacen más calientes', 'Les dan sombra', 'Las llenan de arena'], 'Protegen las costas.'),
      i('¿Qué los daña?', 'El aumento de la temperatura y la contaminación', ['La lluvia suave', 'La luna', 'Los peces'], 'Esas dos causas los dañan.'),
    ],
  },
  {
    id: 'l5-carta', grado: 5, emoji: '✉️', titulo: 'Una carta al futuro',
    texto: ['Mariana escribió una carta para abrirla dentro de cinco años. Contó qué le gusta, qué sueña ser y cómo se siente hoy. La guardó en una caja junto con una foto de su familia. Cuando la lea, podrá ver cuánto cambió y qué metas logró.'],
    preguntas: [
      i('¿Para cuándo escribió Mariana la carta?', 'Para abrirla dentro de cinco años', ['Para enviarla mañana', 'Para dársela a su maestra', 'Para publicarla'], 'La abrirá en cinco años.'),
      i('¿Qué contó en la carta?', 'Qué le gusta, qué sueña ser y cómo se siente', ['Solo sus notas', 'Cuentos de miedo', 'Recetas'], 'Habló de sí misma.'),
      i('¿Qué guardó junto con la carta?', 'Una foto de su familia', ['Dinero', 'Un juguete', 'Un dibujo de su casa'], 'Guardó una foto de su familia.'),
      i('¿Qué podrá ver al leerla?', 'Cuánto cambió y qué metas logró', ['Dónde vive', 'Quién ganó un partido', 'Qué hora es'], 'Podrá comparar su pasado y presente.'),
    ],
  },

  /* ───────── 6.º grado ───────── */
  {
    id: 'l6-constitucion', grado: 6, emoji: '📜', titulo: 'La Constitución de 1949',
    texto: ['Después de la guerra civil de 1948, una Asamblea Nacional Constituyente redactó una nueva Constitución Política, que sigue vigente. Entre otras decisiones, abolió el ejército como institución permanente, reconoció el voto de las mujeres y aseguró la ciudadanía plena a la población afrodescendiente. Desde entonces, el país dedica más recursos a la educación y la salud.'],
    preguntas: [
      i('¿Qué hecho precedió a la nueva Constitución?', 'La guerra civil de 1948', ['La Campaña Nacional', 'La Independencia', 'La construcción del tren'], 'El texto dice que fue después de la guerra civil de 1948.'),
      i('¿Qué institución abolió?', 'El ejército', ['El Congreso', 'Las escuelas', 'El banco central'], 'Se abolió el ejército como institución permanente.'),
      i('¿Qué reconoció para las mujeres?', 'El derecho al voto', ['El servicio militar', 'Un salario mínimo', 'La jubilación'], 'Reconoció el voto femenino.'),
      i('¿Qué sigue siendo esta Constitución?', 'La vigente (la que rige hoy)', ['Una ley derogada', 'Un proyecto', 'Un tratado con otro país'], 'Sigue vigente.'),
    ],
  },
  {
    id: 'l6-clima', grado: 6, emoji: '🌍', titulo: 'El cambio climático',
    texto: ['La Tierra se calienta porque los gases de efecto invernadero, como el dióxido de carbono, retienen calor en la atmósfera. Estos gases aumentan al quemar combustibles y talar bosques. Sus efectos incluyen sequías, lluvias intensas y el deshielo de los polos. Podemos ayudar usando menos energía, reciclando y sembrando árboles.'],
    preguntas: [
      i('¿Qué retienen los gases de efecto invernadero?', 'Calor', ['Agua', 'Luz de la Luna', 'Aire frío'], 'Retienen calor en la atmósfera.'),
      i('¿Cuál es un gas de efecto invernadero?', 'El dióxido de carbono', ['El oxígeno', 'El helio', 'El nitrógeno puro'], 'El texto menciona el dióxido de carbono.'),
      i('¿Qué actividades aumentan estos gases?', 'Quemar combustibles y talar bosques', ['Sembrar árboles', 'Reciclar', 'Caminar'], 'Esas actividades los aumentan.'),
      i('¿Qué puede hacer una persona para ayudar?', 'Usar menos energía y sembrar árboles', ['Usar más carros', 'Tirar basura', 'Quemar plástico'], 'Son acciones que reducen el problema.'),
    ],
  },
  {
    id: 'l6-galletas', grado: 6, emoji: '🍪', titulo: 'La venta de galletas',
    texto: ['Un grupo de sexto grado organizó una venta de galletas para su paseo. Gastaron ₡15 000 en ingredientes y vendieron galletas por ₡27 000. La ganancia fue la diferencia entre lo que ganaron y lo que gastaron. Decidieron guardar la mitad de la ganancia para el paseo y usar el resto para comprar libros para la biblioteca del aula.'],
    preguntas: [
      i('¿Cuánto gastaron en ingredientes?', '₡15 000', ['₡12 000', '₡27 000', '₡6000'], 'Gastaron ₡15 000.'),
      i('¿Cuánto vendieron?', '₡27 000', ['₡15 000', '₡42 000', '₡12 000'], 'Vendieron por ₡27 000.'),
      i('¿Cuál fue la ganancia?', '₡12 000', ['₡42 000', '₡15 000', '₡6000'], '27 000 − 15 000 = 12 000.'),
      i('¿Cuánto guardaron para el paseo?', '₡6000', ['₡12 000', '₡3000', '₡15 000'], 'La mitad de 12 000 es 6000.'),
    ],
  },
  {
    id: 'l6-dormir', grado: 6, emoji: '😴', titulo: 'Dormir bien',
    texto: ['Mientras dormimos, el cerebro organiza lo que aprendimos y el cuerpo se repara. Los niños en edad escolar necesitan entre 9 y 11 horas de sueño. Dormir poco causa cansancio, mal humor y dificultad para concentrarse. Para dormir mejor conviene acostarse a la misma hora y apagar las pantallas un rato antes.'],
    preguntas: [
      i('¿Qué hace el cerebro mientras dormimos?', 'Organiza lo que aprendimos', ['Se apaga por completo', 'Se hace más pequeño', 'Olvida todo'], 'El cerebro organiza lo aprendido.'),
      i('¿Cuántas horas necesitan los niños en edad escolar?', 'Entre 9 y 11', ['Entre 3 y 5', 'Entre 12 y 15', '4'], 'El texto dice entre 9 y 11 horas.'),
      i('¿Qué causa dormir poco?', 'Cansancio y dificultad para concentrarse', ['Más energía', 'Mejor memoria', 'Más altura'], 'Causa cansancio, mal humor y falta de concentración.'),
      i('¿Qué ayuda a dormir mejor?', 'Acostarse a la misma hora y apagar pantallas antes', ['Usar el celular en la cama', 'Tomar bebidas con cafeína', 'Dormir con la tele encendida'], 'Son recomendaciones del texto.'),
    ],
  },
  {
    id: 'l6-noticias', grado: 6, emoji: '📰', titulo: 'Noticias falsas',
    texto: ['Una noticia falsa es información inventada que parece verdadera. Se comparte muy rápido en las redes sociales. Para detectarla conviene revisar quién la publicó, buscar la misma noticia en medios confiables y desconfiar de títulos exagerados. Antes de compartir algo, es mejor verificarlo.'],
    preguntas: [
      i('¿Qué es una noticia falsa?', 'Información inventada que parece verdadera', ['Una noticia antigua', 'Una noticia muy corta', 'Un comentario de un amigo'], 'Es información inventada.'),
      i('¿Dónde se comparte muy rápido?', 'En las redes sociales', ['En los libros', 'En los museos', 'En la radio nacional solamente'], 'Se esparce en redes sociales.'),
      i('¿Qué conviene hacer para detectarla?', 'Buscar la noticia en medios confiables', ['Compartirla de inmediato', 'Creer el título', 'Ignorar la fuente'], 'Hay que verificar en medios confiables.'),
      i('¿Qué se debe hacer antes de compartir?', 'Verificar la información', ['Borrarla', 'Cambiarle el título', 'Enviarla a todos'], 'Verificar antes de compartir.'),
    ],
  },
  {
    id: 'l6-ecoturismo', grado: 6, emoji: '🌴', titulo: 'El ecoturismo',
    texto: ['Costa Rica recibe visitantes de todo el mundo que quieren conocer su naturaleza. El ecoturismo busca disfrutar de los lugares naturales sin dañarlos y beneficiar a las comunidades locales. Algunos ejemplos son las caminatas guiadas en parques nacionales y los hospedajes que reciclan y usan energía solar. Cuidar el ambiente también protege este trabajo.'],
    preguntas: [
      i('¿Qué busca el ecoturismo?', 'Disfrutar la naturaleza sin dañarla', ['Construir más hoteles en los bosques', 'Cazar animales', 'Vender madera'], 'Busca disfrutar sin dañar.'),
      i('¿A quiénes beneficia?', 'A las comunidades locales', ['Solo a empresas extranjeras', 'Solo a los gobiernos', 'A nadie'], 'Beneficia a las comunidades locales.'),
      i('¿Cuál es un ejemplo mencionado?', 'Caminatas guiadas en parques nacionales', ['Carreras de motos', 'Pesca sin control', 'Ventas de plástico'], 'Se citan las caminatas guiadas.'),
      i('¿Qué hacen algunos hospedajes sostenibles?', 'Reciclan y usan energía solar', ['Queman basura', 'Usan solo petróleo', 'Talan árboles'], 'Reciclan y usan energía solar.'),
    ],
  },
  {
    id: 'l6-equipo', grado: 6, emoji: '🤝', titulo: 'Un equipo diverso',
    texto: ['En un proyecto de ciencias, Tomás, Aisha y Kenji tenían ideas muy distintas. Al principio discutían, pero luego decidieron turnarse para hablar y escucharse con respeto. Combinaron sus propuestas y su maqueta de un volcán ganó el primer lugar. Aprendieron que la diversidad enriquece a un equipo.'],
    preguntas: [
      i('¿Qué problema tuvo el equipo al principio?', 'Tenían ideas distintas y discutían', ['No tenían materiales', 'Nadie quería participar', 'Perdieron la maqueta'], 'Discutían por sus ideas.'),
      i('¿Qué decidieron hacer?', 'Turnarse para hablar y escucharse con respeto', ['Trabajar por separado', 'Votar quién se iba', 'Cambiar de proyecto'], 'Se turnaron para hablar.'),
      i('¿Qué construyeron?', 'Una maqueta de un volcán', ['Un cohete', 'Un puente', 'Un cuento'], 'Hicieron la maqueta de un volcán.'),
      i('¿Qué aprendieron?', 'Que la diversidad enriquece a un equipo', ['Que es mejor trabajar solo', 'Que siempre gana el más rápido', 'Que no hay que opinar'], 'Es la enseñanza del texto.'),
    ],
  },
];
