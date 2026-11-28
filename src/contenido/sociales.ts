import type { Tema } from './tipos';
import { banco, item } from './ayudas';

const T = (grado: number, clave: string, emoji: string, nombre: string, descripcion: string, palabras: string[], crear: Tema['crear']): Tema => ({
  id: `s${grado}-${clave}`,
  grado,
  materia: 'sociales',
  emoji,
  nombre,
  descripcion,
  palabras,
  crear,
});

const escuela1 = banco([
  item('¿Qué es el bullying (matonismo)?', 'Maltrato repetido hacia un compañero', ['Un juego entre amigos', 'Una tarea escolar', 'Una competencia deportiva'], 'El bullying hace daño y no es un juego.'),
  item('Si ves que a un compañero lo molestan una y otra vez, ¿qué haces?', 'Aviso a una persona adulta o docente', ['Me río', 'Lo ignoro', 'Me uno a las burlas'], 'Pedir ayuda a un adulto es lo correcto.'),
  item('¿Cuál es un deber de los estudiantes?', 'Respetar a compañeros y docentes', ['Gritar en clase', 'Romper los útiles', 'Llegar siempre tarde'], 'Los deberes ayudan a convivir bien.'),
  item('¿Qué es una norma?', 'Una regla para convivir en armonía', ['Un juguete', 'Una merienda', 'Un tipo de libro'], 'Las normas nos ayudan a respetarnos.'),
  item('¿Cuál es un derecho de los niños y niñas?', 'Recibir educación', ['No ir a la escuela', 'Trabajar de tiempo completo', 'Que no los escuchen'], 'La educación es un derecho.'),
  item('¿Qué representa a una escuela?', 'Su nombre, su escudo y su bandera', ['Solo su portón', 'Solo el timbre', 'Solo los pupitres'], 'Los emblemas identifican a la escuela.'),
]);

const tiempo1 = banco([
  item('¿Cuántos días tiene una semana?', '7', ['5', '6', '10'], 'Lunes, martes, miércoles, jueves, viernes, sábado y domingo.'),
  item('¿Qué día viene después del martes?', 'Miércoles', ['Lunes', 'Jueves', 'Domingo'], 'El orden es lunes, martes, miércoles…'),
  item('¿Cuántos meses tiene un año?', '12', ['10', '11', '13'], 'Desde enero hasta diciembre.'),
  item('Hoy es viernes. ¿Qué día fue ayer?', 'Jueves', ['Sábado', 'Lunes', 'Miércoles'], 'Ayer es el día anterior a hoy.'),
  item('¿Cuál es el primer mes del año?', 'Enero', ['Marzo', 'Diciembre', 'Julio'], 'El año empieza en enero.'),
  item('Una década es un período de…', '10 años', ['1 año', '100 años', '10 días'], 'Década significa diez años.'),
]);

const canton2 = banco([
  item('Un cantón es parte de una…', 'provincia', ['escuela', 'casa', 'ciudad capital únicamente'], 'Las provincias se dividen en cantones.'),
  item('¿Cuál es una característica de un espacio rural?', 'Hay fincas, cultivos y mucho campo', ['Hay muchos edificios altos', 'Hay mucho tránsito', 'No hay naturaleza'], 'Los espacios rurales están en el campo.'),
  item('¿Cuál es una característica de un espacio urbano?', 'Muchas casas, edificios y tránsito', ['Solo montañas', 'Solo ríos', 'Pocas personas'], 'Las ciudades son espacios urbanos.'),
  item('¿Qué institución administra el cantón?', 'La municipalidad', ['La escuela', 'El hospital', 'El banco'], 'La municipalidad ayuda a que el cantón funcione.'),
  item('Una tradición es…', 'una costumbre que pasa de generación en generación', ['una noticia de hoy', 'un juguete nuevo', 'un edificio'], 'Por ejemplo, celebrar las fiestas del pueblo.'),
  item('¿Cuál es un espacio recreativo?', 'Un parque', ['Un taller', 'Una clínica', 'Un banco'], 'En los parques se juega y se hace deporte.'),
]);

const orientacion2 = banco([
  item('¿Por dónde sale el Sol?', 'Por el este', ['Por el oeste', 'Por el norte', 'Por el sur'], 'El Sol sale por el este y se oculta por el oeste.'),
  item('¿Cuáles son los cuatro puntos cardinales?', 'Norte, sur, este y oeste', ['Arriba, abajo, izquierda y derecha', 'Rojo, azul, verde y amarillo', 'Frente, atrás, centro y borde'], 'Sirven para orientarnos.'),
  item('Para cruzar la calle de forma segura debes…', 'usar el paso peatonal y mirar a ambos lados', ['correr sin mirar', 'cruzar por detrás de un bus', 'jugar en la calle'], 'La seguridad vial cuida tu vida.'),
  item('Si el semáforo peatonal está en rojo, debes…', 'esperar', ['cruzar rápido', 'correr', 'jugar en la calle'], 'Rojo significa alto.'),
  item('Un croquis es…', 'un dibujo sencillo de un lugar', ['una canción', 'un tipo de mapa del mundo', 'una medicina'], 'Un croquis te muestra cómo llegar a un sitio.'),
  item('El punto cardinal opuesto al norte es el…', 'sur', ['este', 'oeste', 'centro'], 'Norte y sur son opuestos.'),
]);

const provincias3 = banco([
  item('¿Cuántas provincias tiene Costa Rica?', '7', ['5', '6', '9'], 'San José, Alajuela, Cartago, Heredia, Guanacaste, Puntarenas y Limón.'),
  item('¿Cuál es la capital de Costa Rica?', 'San José', ['Cartago', 'Heredia', 'Liberia'], 'San José es la capital del país.'),
  item('¿Cuál de estos NO es una provincia de Costa Rica?', 'Nicoya', ['Cartago', 'Heredia', 'Limón'], 'Nicoya es un cantón de la provincia de Guanacaste.'),
  item('¿Qué provincia tiene costa en el mar Caribe?', 'Limón', ['Guanacaste', 'Alajuela', 'Heredia'], 'Limón está en la costa caribeña.'),
  item('¿Cuál es la ciudad cabecera de la provincia de Guanacaste?', 'Liberia', ['Nicoya', 'Cañas', 'Santa Cruz'], 'Liberia es la cabecera de Guanacaste.'),
  item('Un mapa sirve para…', 'ubicar lugares', ['cocinar', 'medir el peso', 'escuchar música'], 'Los mapas muestran dónde están las cosas.'),
]);

const patrimonio3 = banco([
  item('El patrimonio tangible es el que…', 'se puede tocar, como un edificio histórico', ['solo se escucha', 'solo se imagina', 'no existe'], 'Tangible significa que se puede tocar.'),
  item('¿Cuál es un ejemplo de patrimonio intangible?', 'Una danza o leyenda tradicional', ['Un museo', 'Una estatua', 'Un puente'], 'Intangible: no se toca, se vive y se transmite.'),
  item('¿Cuál es un patrimonio natural?', 'Un parque nacional', ['Una iglesia', 'Un teatro', 'Un monumento'], 'Los parques protegen la naturaleza.'),
  item('Una cuenca hidrográfica es…', 'un territorio cuyas aguas van a un mismo río', ['un tipo de montaña', 'un camino', 'una isla'], 'Un río y sus afluentes forman una cuenca.'),
  item('¿Cuál forma de relieve es plana?', 'La llanura', ['La montaña', 'El volcán', 'La cordillera'], 'Las llanuras son terrenos planos.'),
  item('¿Cuál frase describe el clima (no el tiempo de hoy)?', 'En Guanacaste casi siempre hace calor y hay una estación seca larga', ['Hoy amaneció lloviendo', 'Ahora hay una nube', 'Esta tarde ventea'], 'El clima describe lo que pasa durante muchos años.'),
]);

const ubicacion4 = banco([
  item('Costa Rica está en el continente…', 'americano, en América Central', ['europeo', 'africano', 'asiático'], 'Está entre Nicaragua y Panamá.'),
  item('¿Cuáles son los países vecinos de Costa Rica?', 'Nicaragua y Panamá', ['México y Guatemala', 'Colombia y Perú', 'Honduras y El Salvador'], 'Nicaragua al norte y Panamá al sur.'),
  item('¿Qué océano y mar bañan las costas de Costa Rica?', 'El océano Pacífico y el mar Caribe', ['Solo el océano Índico', 'El océano Ártico', 'Solo el Mediterráneo'], 'Costa Rica tiene costa en el Pacífico y en el Caribe.'),
  item('Costa Rica está ubicada en el hemisferio…', 'norte y occidental', ['sur y oriental', 'norte y oriental', 'sur y occidental'], 'Está al norte del ecuador y al oeste del meridiano de Greenwich.'),
  item('Se dice que Costa Rica es un "puente biológico" porque…', 'conecta Norte y Sur América y recibió especies de ambos', ['no tiene animales', 'es una isla', 'es muy grande'], 'Por eso tiene mucha biodiversidad.'),
  item('¿Cuál es el cerro más alto de Costa Rica?', 'Chirripó', ['Irazú', 'Poás', 'Arenal'], 'El Chirripó mide unos 3820 metros.'),
]);

const derechos4 = banco([
  item('¿Qué institución protege los derechos de niños y niñas?', 'El PANI', ['El ICE', 'El INS', 'La Cruz Roja'], 'PANI: Patronato Nacional de la Infancia.'),
  item('¿Cuál institución se encarga de la educación pública?', 'El MEP', ['El IMAS', 'El PANI', 'La CCSS'], 'MEP: Ministerio de Educación Pública.'),
  item('¿Qué atiende un EBAIS?', 'La salud básica de la comunidad', ['La educación', 'El transporte', 'Los deportes'], 'EBAIS: Equipo Básico de Atención Integral de Salud, de la CCSS.'),
  item('La Defensoría de los Habitantes…', 'defiende los derechos de las personas ante instituciones públicas', ['vende alimentos', 'construye casas', 'organiza fiestas'], 'Recibe quejas cuando se violan derechos.'),
  item('El IMAS ayuda a…', 'familias en situación de pobreza', ['empresas grandes', 'turistas', 'equipos de fútbol'], 'IMAS: Instituto Mixto de Ayuda Social.'),
  item('¿A qué número se llama en una emergencia en Costa Rica?', '911', ['100', '800', '123'], 'El 911 atiende emergencias.'),
]);

const pueblos5 = banco([
  item('¿Cuál es un pueblo originario de Costa Rica?', 'Bribri', ['Azteca', 'Inca', 'Maya'], 'Los bribri, cabécares, malekus, borucas y otros viven en Costa Rica.'),
  item('Los pueblos originarios son…', 'los primeros habitantes del territorio', ['los últimos que llegaron', 'turistas', 'extranjeros recientes'], 'Ya vivían aquí antes de la llegada de los europeos.'),
  item('Los pueblos originarios aportaron cultivos como…', 'el maíz y el cacao', ['el trigo y el arroz', 'el té y el café de Asia', 'solo manzanas'], 'El maíz y el cacao tienen origen americano.'),
  item('Muchas personas afrodescendientes llegaron a Limón para trabajar en…', 'el ferrocarril y las plantaciones', ['las minas de oro de Alaska', 'los volcanes', 'las escuelas'], 'Su cultura es muy importante en el Caribe costarricense.'),
  item('La interculturalidad es…', 'la convivencia respetuosa entre culturas', ['pelear por diferencias', 'ignorar a otros', 'hablar un solo idioma'], 'Valoramos todas las culturas.'),
  item('La tradición de los Diablitos pertenece al pueblo…', 'Boruca (brunca)', ['Bribri', 'Chorotega', 'Maleku'], 'Se celebra en Rey Curré y Boruca, con máscaras de colores.'),
]);

const independencia5 = banco([
  item('¿En qué fecha se celebra la Independencia de Costa Rica?', '15 de setiembre', ['11 de abril', '1 de diciembre', '25 de julio'], 'La independencia de Centroamérica se proclamó en 1821.'),
  item('Antes de independizarse, Costa Rica dependía de…', 'España', ['México', 'Estados Unidos', 'Brasil'], 'Era parte del Imperio español.'),
  item('La Anexión del Partido de Nicoya se celebra el…', '25 de julio', ['15 de setiembre', '11 de abril', '1 de agosto'], 'Nicoya se unió a Costa Rica en 1824; hoy es parte de Guanacaste.'),
  item('¿Cuáles son los colores de la bandera de Costa Rica?', 'Azul, blanco y rojo', ['Verde, blanco y rojo', 'Azul y amarillo', 'Rojo y negro'], 'Son azul, blanco y rojo.'),
  item('Las siete estrellas del escudo representan…', 'las siete provincias', ['los siete días', 'los siete mares', 'los siete volcanes'], 'Una estrella por cada provincia.'),
  item('¿Qué fue el Pacto de Concordia?', 'Un documento que organizó el gobierno tras la independencia', ['Una batalla', 'Un tratado de comercio', 'Una ley de tránsito'], 'Se firmó en 1821.'),
]);

const campana6 = banco([
  item('La Campaña Nacional (1856-1857) fue contra…', 'los filibusteros de William Walker', ['los españoles', 'los piratas del Caribe', 'los franceses'], 'Walker quería apoderarse de Centroamérica.'),
  item('¿Quién era el presidente de Costa Rica durante la Campaña Nacional?', 'Juan Rafael Mora Porras', ['José Figueres', 'Juan Mora Fernández', 'Tomás Guardia'], 'Mora Porras convocó al pueblo a defender la patria.'),
  item('¿En qué fecha se recuerda la acción heroica de Juan Santamaría?', '11 de abril', ['15 de setiembre', '25 de julio', '1 de diciembre'], 'Fue en 1856, en la Batalla de Rivas.'),
  item('¿Dónde ocurrió la primera gran batalla de la Campaña Nacional?', 'Santa Rosa', ['Cartago', 'Limón', 'San José'], 'La Batalla de Santa Rosa fue en marzo de 1856.'),
  item('¿Cuál aeropuerto internacional lleva el nombre de un héroe de la Campaña?', 'Juan Santamaría', ['Daniel Oduber', 'Tobías Bolaños', 'Tomás Guardia'], 'Está en Alajuela.'),
  item('Los costarricenses lucharon para…', 'defender la soberanía e independencia', ['conquistar otros países', 'cambiar de idioma', 'pagar impuestos'], 'Defendían su libertad y la de Centroamérica.'),
]);

const democracia6 = banco([
  item('¿En qué año se aprobó la Constitución Política que rige hoy en Costa Rica?', '1949', ['1821', '1856', '1990'], 'Es la Constitución de 1949.'),
  item('¿Qué decisión se tomó el 1 de diciembre de 1948?', 'Abolir el ejército', ['Crear la CCSS', 'Fundar la UCR', 'Declarar la independencia'], 'José Figueres Ferrer anunció la abolición del ejército.'),
  item('¿Qué institución fue creada en 1941?', 'La Caja Costarricense de Seguro Social (CCSS)', ['El Banco Nacional', 'El MEP', 'La Asamblea Legislativa'], 'La CCSS brinda servicios de salud y pensiones.'),
  item('¿Qué universidad pública fue fundada en 1940?', 'La Universidad de Costa Rica (UCR)', ['El TEC', 'La UNED', 'La UNA'], 'La UCR abrió en 1940.'),
  item('Las Garantías Sociales y el Código de Trabajo protegen…', 'los derechos de los trabajadores', ['a los turistas', 'a los equipos deportivos', 'solo a los empresarios'], 'Se aprobaron en la década de 1940.'),
  item('La Constitución de 1949 reconoció el derecho de las mujeres a…', 'votar', ['manejar', 'estudiar solamente', 'viajar'], 'El voto femenino quedó reconocido en 1949.'),
]);

export const TEMAS_SOCIALES: Tema[] = [
  T(1, 'escuela', '🏫', 'Mi escuela y la convivencia', 'Normas, derechos, deberes y bullying', ['escuela', 'convivencia', 'normas', 'bullying', 'matonismo', 'derechos', 'deberes', 'respeto'], escuela1),
  T(1, 'tiempo', '📅', 'Antes, ahora y después', 'Días, meses, años y décadas', ['tiempo', 'dias', 'semana', 'meses', 'calendario', 'ayer', 'manana', 'decada'], tiempo1),
  T(2, 'canton', '🏘️', 'Mi cantón: campo y ciudad', 'Espacios rurales y urbanos, tradiciones', ['canton', 'rural', 'urbano', 'campo', 'ciudad', 'municipalidad', 'tradiciones'], canton2),
  T(2, 'orientacion', '🧭', 'Puntos cardinales y seguridad vial', 'Orientarse y cruzar la calle seguro', ['puntos cardinales', 'norte', 'sur', 'este', 'oeste', 'croquis', 'seguridad vial', 'semaforo'], orientacion2),
  T(3, 'provincias', '🗺️', 'Las provincias de Costa Rica', 'Mapa, provincias y capitales', ['provincias', 'mapa', 'capital', 'san jose', 'guanacaste', 'limon', 'puntarenas', 'cartago', 'heredia', 'alajuela'], provincias3),
  T(3, 'patrimonio', '🏛️', 'Patrimonio, relieve y clima', 'Lo que heredamos y cómo es nuestro entorno', ['patrimonio', 'relieve', 'clima', 'cuenca', 'montana', 'llanura', 'cultura'], patrimonio3),
  T(4, 'ubicacion', '🌎', 'Costa Rica en el mundo', 'Continente, hemisferios y países vecinos', ['ubicacion', 'continente', 'hemisferio', 'oceano', 'caribe', 'pacifico', 'nicaragua', 'panama', 'chirripo'], ubicacion4),
  T(4, 'derechos', '🛡️', 'Instituciones que protegen derechos', 'PANI, MEP, EBAIS, IMAS y más', ['instituciones', 'derechos', 'pani', 'mep', 'ebais', 'imas', 'defensoria', '911'], derechos4),
  T(5, 'pueblos', '🪶', 'Pueblos originarios y diversidad', 'Culturas que forman Costa Rica', ['pueblos originarios', 'indigenas', 'bribri', 'boruca', 'afrodescendientes', 'interculturalidad', 'diversidad'], pueblos5),
  T(5, 'independencia', '🇨🇷', 'Independencia y símbolos patrios', 'De la colonia a la vida independiente', ['independencia', 'colonia', 'simbolos patrios', 'bandera', 'escudo', 'nicoya', 'historia', 'pacto de concordia'], independencia5),
  T(6, 'campana', '⚔️', 'La Campaña Nacional 1856-1857', 'Héroes y batallas contra los filibusteros', ['campana nacional', 'juan santamaria', 'filibusteros', 'walker', 'santa rosa', 'rivas', 'heroes', 'historia'], campana6),
  T(6, 'democracia', '🏛️', 'Reformas sociales y Constitución de 1949', 'Cómo se construyó la democracia', ['constitucion', 'democracia', 'ccss', 'ejercito', 'figueres', 'garantias sociales', 'voto', 'derechos', 'historia'], democracia6),
];
