import { item, type ItemBanco } from './ayudas';

export interface Lectura {
  id: string;
  grado: number;
  emoji: string;
  titulo: string;
  texto: string[]; // párrafos
  preguntas: ItemBanco[];
}

// Textos originales escritos para esta app.
export const LECTURAS: Lectura[] = [
  {
    id: 'l1-tomas',
    grado: 1,
    emoji: '🐱',
    titulo: 'El gato Tomás',
    texto: ['Tomás es un gato gris. Le gusta jugar con una bola roja. Cada mañana toma leche en su plato. Luego duerme al sol.'],
    preguntas: [
      item('¿De qué color es Tomás?', 'Gris', ['Negro', 'Blanco', 'Verde'], 'El texto dice que Tomás es un gato gris.'),
      item('¿Con qué juega Tomás?', 'Con una bola roja', ['Con un hueso', 'Con una pelota azul', 'Con un ratón'], 'Le gusta jugar con una bola roja.'),
      item('¿Qué toma Tomás cada mañana?', 'Leche', ['Agua', 'Jugo', 'Café'], 'Toma leche en su plato.'),
      item('¿Dónde duerme Tomás?', 'Al sol', ['En la cama', 'En el río', 'En la escuela'], 'Después de la leche duerme al sol.'),
    ],
  },
  {
    id: 'l1-escuela',
    grado: 1,
    emoji: '🎒',
    titulo: 'Mi día en la escuela',
    texto: ['Me llamo Lucía. Voy a la escuela con mi mamá. En clase leo y dibujo. En el recreo juego con mis amigas. Al final del día regreso feliz a mi casa.'],
    preguntas: [
      item('¿Cómo se llama la niña?', 'Lucía', ['Ana', 'María', 'Sofía'], 'Dice: Me llamo Lucía.'),
      item('¿Con quién va a la escuela?', 'Con su mamá', ['Con su papá', 'Sola', 'Con su abuela'], 'Va con su mamá.'),
      item('¿Qué hace en clase?', 'Lee y dibuja', ['Come y duerme', 'Corre y salta', 'Cocina'], 'En clase lee y dibuja.'),
      item('¿Cómo regresa a casa?', 'Feliz', ['Triste', 'Enojada', 'Cansada'], 'Regresa feliz.'),
    ],
  },
  {
    id: 'l2-perezoso',
    grado: 2,
    emoji: '🦥',
    titulo: 'El perezoso que quería correr',
    texto: [
      'En un árbol del bosque vivía un perezoso llamado Beto. Él se movía muy despacio y sus amigos, los monos, corrían por las ramas.',
      'Un día Beto dijo: "Quiero correr como ellos". Practicó cada mañana un poquito más. Aunque nunca fue el más rápido, aprendió algo importante: cada animal es bueno en algo distinto.',
    ],
    preguntas: [
      item('¿Quién es Beto?', 'Un perezoso', ['Un mono', 'Un pájaro', 'Un tigre'], 'Beto es el perezoso del cuento.'),
      item('¿Cómo se movía Beto?', 'Muy despacio', ['Muy rápido', 'Saltando', 'Volando'], 'Se movía muy despacio.'),
      item('¿Qué quería hacer Beto?', 'Correr como los monos', ['Dormir todo el día', 'Nadar', 'Cantar'], 'Quería correr como sus amigos.'),
      item('¿Qué aprendió Beto?', 'Cada animal es bueno en algo distinto', ['Que correr es malo', 'Que los monos son lentos', 'Que no debía practicar'], 'Ese es el mensaje final del cuento.'),
    ],
  },
  {
    id: 'l2-mercado',
    grado: 2,
    emoji: '🍎',
    titulo: 'Un día en el mercado',
    texto: [
      'Los sábados voy al mercado con mi abuela. Ella compra tomates, papas y plátanos. Yo cargo la bolsa de tela porque no queremos usar plástico.',
      'Al terminar, tomamos un fresco de cas y regresamos a casa caminando.',
    ],
    preguntas: [
      item('¿Con quién va el niño al mercado?', 'Con su abuela', ['Con su tía', 'Con su mamá', 'Con su maestra'], 'Va con su abuela.'),
      item('¿Qué compra la abuela?', 'Tomates, papas y plátanos', ['Zapatos', 'Libros', 'Juguetes'], 'Compra verduras y plátanos.'),
      item('¿Por qué usan una bolsa de tela?', 'Porque no quieren usar plástico', ['Porque es más bonita', 'Porque es gratis', 'Porque pesa menos'], 'Quieren cuidar el ambiente.'),
      item('¿Cómo regresan a casa?', 'Caminando', ['En bus', 'En bicicleta', 'En carro'], 'Regresan caminando.'),
    ],
  },
  {
    id: 'l3-guardianes',
    grado: 3,
    emoji: '🌲',
    titulo: 'Los guardianes del bosque',
    texto: [
      'En un parque nacional de Costa Rica trabajan los guardaparques. Cada día recorren los senderos para cuidar a los animales y las plantas.',
      'También ayudan a los visitantes. Les explican que no deben dar comida a los animales ni dejar basura. "El bosque es la casa de muchos seres vivos", dicen.',
      'Gracias a su trabajo, los monos, los tucanes y los perezosos viven tranquilos.',
    ],
    preguntas: [
      item('¿Quiénes trabajan en el parque nacional?', 'Los guardaparques', ['Los bomberos', 'Los maestros', 'Los doctores'], 'El texto habla de los guardaparques.'),
      item('¿Qué hacen cada día?', 'Recorren los senderos', ['Venden entradas', 'Cocinan', 'Pintan carteles'], 'Recorren los senderos para cuidar el bosque.'),
      item('¿Qué no deben hacer los visitantes?', 'Dar comida a los animales ni dejar basura', ['Caminar', 'Tomar fotos', 'Hablar'], 'Eso dicen los guardaparques.'),
      item('¿Cuál es la idea principal?', 'Los guardaparques cuidan el bosque y a sus animales', ['Los tucanes son bonitos', 'Hay que visitar la playa', 'Los monos viven en casas'], 'Resume todo el texto.'),
    ],
  },
  {
    id: 'l3-carreta',
    grado: 3,
    emoji: '🐂',
    titulo: 'La carreta de don Pedro',
    texto: [
      'Don Pedro vive en Sarchí y fabrica carretas pintadas de colores. Primero corta la madera, luego la pule y al final dibuja con pincel figuras de flores y estrellas.',
      'Las carretas se usaban para llevar café a los puertos. Hoy son un símbolo de Costa Rica y muchas personas las compran como recuerdo.',
    ],
    preguntas: [
      item('¿Dónde vive don Pedro?', 'En Sarchí', ['En Limón', 'En Liberia', 'En Cartago'], 'El texto dice que vive en Sarchí.'),
      item('¿Qué fabrica?', 'Carretas pintadas', ['Zapatos', 'Sillas', 'Barcos'], 'Fabrica carretas de colores.'),
      item('¿Qué hace primero don Pedro?', 'Corta la madera', ['Dibuja flores', 'Vende la carreta', 'Pule la madera'], 'Primero corta la madera.'),
      item('¿Para qué se usaban antes las carretas?', 'Para llevar café a los puertos', ['Para pasear', 'Para ir a la escuela', 'Para jugar'], 'Servían para transportar café.'),
    ],
  },
  {
    id: 'l4-volcan',
    grado: 4,
    emoji: '🌋',
    titulo: 'El volcán dormido',
    texto: [
      'Mariana vive cerca de un volcán. Su abuelo le contó que muchos años atrás el volcán hizo erupción y cubrió de ceniza los campos. Después de la erupción, la tierra quedó muy fértil y las familias pudieron sembrar café y flores.',
      'Hoy los científicos vigilan el volcán con instrumentos que miden los temblores y los gases. Si algo cambia, avisan a la comunidad para que todos sepan qué hacer.',
      'Mariana aprendió que los volcanes pueden ser peligrosos, pero también ayudan a formar suelos ricos para la agricultura.',
    ],
    preguntas: [
      item('¿Qué cubrió los campos después de la erupción?', 'Ceniza', ['Agua', 'Nieve', 'Arena del mar'], 'La ceniza cubrió los campos.'),
      item('¿Por qué la tierra quedó fértil?', 'Por los materiales que dejó el volcán', ['Por la lluvia', 'Por los animales', 'Por el viento'], 'El suelo volcánico es rico en nutrientes.'),
      item('¿Qué hacen los científicos hoy?', 'Vigilan el volcán con instrumentos', ['Cierran el parque', 'Siembran café', 'Construyen casas'], 'Miden temblores y gases.'),
      item('¿Qué aprendió Mariana?', 'Que los volcanes pueden ser peligrosos pero también útiles', ['Que no existen los volcanes', 'Que son siempre buenos', 'Que no sirven'], 'Ese es el mensaje del texto.'),
    ],
  },
  {
    id: 'l4-reciclaje',
    grado: 4,
    emoji: '♻️',
    titulo: 'La escuela que aprendió a reciclar',
    texto: [
      'En la escuela de Daniel había montones de botellas y papeles en el patio. La maestra propuso un proyecto: instalar tres recipientes de colores, uno para papel, otro para plástico y otro para vidrio.',
      'Los estudiantes aprendieron a separar sus desechos y cada viernes llevaban el material a un centro de acopio. En un mes lograron reciclar más de cien kilos.',
      'Ahora la escuela está más limpia y los niños cuidan el ambiente con orgullo.',
    ],
    preguntas: [
      item('¿Qué problema había en la escuela?', 'Había basura en el patio', ['No había agua', 'No había maestros', 'Había goteras'], 'Había botellas y papeles regados.'),
      item('¿Qué propuso la maestra?', 'Instalar recipientes de colores para reciclar', ['Cerrar el patio', 'Comprar más basureros iguales', 'Quemar la basura'], 'Propuso separar papel, plástico y vidrio.'),
      item('¿Cuántos kilos lograron reciclar en un mes?', 'Más de cien', ['Diez', 'Cincuenta', 'Mil'], 'Reciclaron más de cien kilos.'),
      item('¿Cómo quedó la escuela?', 'Más limpia', ['Más sucia', 'Más ruidosa', 'Más pequeña'], 'La escuela está más limpia.'),
    ],
  },
  {
    id: 'l5-rio',
    grado: 5,
    emoji: '🏞️',
    titulo: 'El río que quería ser mar',
    texto: [
      'En lo alto de una montaña nació un riachuelo diminuto. Cada día bajaba un poco más, uniéndose con otros hilos de agua. Al pasar por los pueblos, los niños jugaban en sus orillas y los agricultores regaban sus cultivos.',
      'El río soñaba con llegar al mar. Atravesó cañones, cascadas y llanuras. Cuando por fin desembocó en el océano, comprendió que su viaje había sido lo más valioso: durante todo el camino había dado vida a lo que encontró.',
      'Esta historia nos recuerda que las metas son importantes, pero también lo es lo que aportamos mientras las alcanzamos.',
    ],
    preguntas: [
      item('¿Dónde nació el riachuelo?', 'En lo alto de una montaña', ['En el mar', 'En una ciudad', 'En un desierto'], 'Nació en la montaña.'),
      item('¿Quiénes usaban el agua del río?', 'Niños y agricultores', ['Solo turistas', 'Solo pescadores', 'Nadie'], 'Los niños jugaban y los agricultores regaban.'),
      item('¿Cuál era el sueño del río?', 'Llegar al mar', ['Volverse hielo', 'Quedarse en la montaña', 'Secarse'], 'Soñaba con llegar al mar.'),
      item('¿Cuál es el mensaje del texto?', 'Lo que aportamos en el camino también es valioso', ['Hay que rendirse pronto', 'Solo importa llegar rápido', 'Los ríos no sirven'], 'La moraleja destaca el valor del camino.'),
    ],
  },
  {
    id: 'l5-inventor',
    grado: 5,
    emoji: '💡',
    titulo: 'Un inventor en Cartago',
    texto: [
      'Hace unos años, un joven de Cartago llamado Andrés observó que las personas de su barrio caminaban mucho para conseguir agua limpia. Pensó que podía fabricar un filtro con materiales sencillos: arena, carbón y piedras.',
      'Después de varios intentos, su filtro funcionó. Con ayuda de su maestro de ciencias, lo probó en el laboratorio y comprobó que eliminaba la mayoría de las impurezas.',
      'Hoy Andrés enseña a otros niños a construir sus propios filtros. Cree que la ciencia sirve para resolver problemas reales.',
    ],
    preguntas: [
      item('¿Qué problema observó Andrés?', 'Las personas caminaban mucho para conseguir agua limpia', ['Había mucho tránsito', 'No había escuelas', 'Faltaban médicos'], 'Ese fue el problema que lo motivó.'),
      item('¿Con qué materiales construyó el filtro?', 'Arena, carbón y piedras', ['Plástico y vidrio', 'Papel y pegamento', 'Metal y madera'], 'Usó materiales sencillos.'),
      item('¿Quién lo ayudó a probar el filtro?', 'Su maestro de ciencias', ['Su vecino', 'Un doctor', 'Su abuelo'], 'Lo probó en el laboratorio con su maestro.'),
      item('¿Qué piensa Andrés de la ciencia?', 'Que sirve para resolver problemas reales', ['Que es aburrida', 'Que es difícil e inútil', 'Que es solo para adultos'], 'Esa es su opinión al final.'),
    ],
  },
  {
    id: 'l6-sofia',
    grado: 6,
    emoji: '🎓',
    titulo: 'El último año de escuela de Sofía',
    texto: [
      'Sofía comenzó sexto grado con una mezcla de nervios y emoción. Sabía que sería su último año en la escuela y que, al terminar, pasaría al colegio.',
      'Para prepararse, organizó un horario de estudio y se propuso leer un libro cada mes. También se unió al grupo de teatro, donde descubrió que le encantaba hablar en público.',
      'Cuando llegó el acto de graduación, sus compañeros la eligieron para dar el discurso. Dijo que lo más importante de la escuela no eran solo las notas, sino las amistades y los valores que aprendieron. Todos aplaudieron de pie.',
    ],
    preguntas: [
      item('¿Cómo empezó Sofía sexto grado?', 'Con nervios y emoción', ['Con enojo', 'Con aburrimiento', 'Con miedo a su maestra'], 'Sentía una mezcla de nervios y emoción.'),
      item('¿Qué hizo Sofía para prepararse?', 'Organizó un horario de estudio y leyó un libro cada mes', ['Dejó de estudiar', 'Faltó a clases', 'Se cambió de escuela'], 'Se organizó y se puso metas de lectura.'),
      item('¿Qué descubrió en el grupo de teatro?', 'Que le encantaba hablar en público', ['Que no le gustaba actuar', 'Que tenía miedo escénico', 'Que prefería cantar'], 'Descubrió su gusto por hablar en público.'),
      item('Según Sofía, ¿qué fue lo más importante de la escuela?', 'Las amistades y los valores aprendidos', ['Solo las notas', 'Los recreos', 'Los exámenes'], 'Lo dijo en su discurso.'),
    ],
  },
  {
    id: 'l6-heroes',
    grado: 6,
    emoji: '🦸',
    titulo: 'Héroes de todos los días',
    texto: [
      'Cuando pensamos en héroes, imaginamos personajes con capas o soldados valientes. Sin embargo, hay héroes cerca de nosotros: la enfermera que atiende de madrugada, el bombero que arriesga su vida y el docente que enseña con paciencia.',
      'En Costa Rica recordamos a figuras como Juan Santamaría, quien se sacrificó por la patria en 1856. Pero también son heroicas las personas comunes que ayudan a un vecino durante una emergencia o cuidan los ríos de su comunidad.',
      'Ser héroe no siempre significa hacer cosas extraordinarias; muchas veces consiste en actuar con valentía y solidaridad en lo cotidiano.',
    ],
    preguntas: [
      item('Según el texto, ¿quiénes pueden ser héroes?', 'Personas comunes que ayudan a los demás', ['Solo los soldados', 'Solo personajes de películas', 'Únicamente los presidentes'], 'El texto habla de héroes cotidianos.'),
      item('¿Qué héroe nacional se menciona?', 'Juan Santamaría', ['José Figueres', 'Tomás Guardia', 'Mora Fernández'], 'Se sacrificó en 1856.'),
      item('¿Qué ejemplo de héroe cotidiano da el texto?', 'La enfermera que atiende de madrugada', ['El actor famoso', 'El jugador de fútbol', 'El vendedor de helados'], 'Es uno de los ejemplos que se mencionan.'),
      item('¿Cuál es la idea principal?', 'Ser héroe es actuar con valentía y solidaridad, también en lo cotidiano', ['Los héroes ya no existen', 'Solo hay héroes en el pasado', 'Los héroes tienen poderes'], 'Es el mensaje final del texto.'),
    ],
  },
];

export const lecturasDe = (grado: number): Lectura[] => LECTURAS.filter((l) => l.grado === grado);
export const lecturaPorId = (id: string): Lectura | undefined => LECTURAS.find((l) => l.id === id);
