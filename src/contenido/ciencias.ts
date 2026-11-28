import type { Tema } from './tipos';
import { banco, item } from './ayudas';

const T = (grado: number, clave: string, emoji: string, nombre: string, descripcion: string, palabras: string[], crear: Tema['crear']): Tema => ({
  id: `c${grado}-${clave}`,
  grado,
  materia: 'ciencias',
  emoji,
  nombre,
  descripcion,
  palabras,
  crear,
});

const vivos1 = banco([
  item('¿Cuál de estos es un ser vivo?', 'Un árbol', ['Una piedra', 'Una mesa', 'Un lápiz'], 'Los árboles nacen, crecen y se reproducen: son seres vivos.'),
  item('¿Qué necesitan los seres vivos para vivir?', 'Alimento, agua y aire', ['Solo juguetes', 'Solo ropa', 'Nada'], 'Todos los seres vivos necesitan alimento, agua y aire.'),
  item('¿Cuál de estos NO es un ser vivo?', 'La silla', ['El perro', 'La mariposa', 'La flor'], 'La silla no nace, no crece ni se reproduce.'),
  item('¿Qué debemos hacer para cuidar el ambiente?', 'Botar la basura en su lugar', ['Tirar basura al río', 'Desperdiciar el agua', 'Cortar árboles sin necesidad'], 'Cuidar el ambiente es mantenerlo limpio.'),
  item('¿Qué hacen los seres vivos?', 'Nacen, crecen y se reproducen', ['Se quedan siempre quietos', 'No necesitan comer', 'Nunca cambian'], 'Esas son las características de los seres vivos.'),
  item('Un perezoso es…', 'un animal', ['una planta', 'una roca', 'un objeto'], 'El perezoso es un animal que vive en los árboles.'),
]);

const cuerpo1 = banco([
  item('¿Con qué nos lavamos las manos para eliminar microbios?', 'Con agua y jabón', ['Solo con agua fría', 'Con tierra', 'Con papel'], 'El jabón ayuda a quitar los microbios.'),
  item('¿Cuándo debemos cepillarnos los dientes?', 'Después de comer y antes de dormir', ['Una vez a la semana', 'Solo cuando duelen', 'Nunca'], 'Así evitamos las caries.'),
  item('¿Cuál alimento es más saludable?', 'Una fruta', ['Un confite', 'Una gaseosa', 'Un helado'], 'Las frutas tienen vitaminas que cuidan el cuerpo.'),
  item('¿Con qué parte del cuerpo olemos?', 'La nariz', ['Los ojos', 'Las manos', 'Los oídos'], 'La nariz es el órgano del olfato.'),
  item('¿Qué nos ayuda a estar sanos?', 'Hacer ejercicio y dormir bien', ['Ver televisión todo el día', 'No bañarse', 'Comer solo dulces'], 'El ejercicio y el descanso cuidan el cuerpo.'),
  item('¿Cuándo debemos lavarnos las manos?', 'Antes de comer y después de ir al baño', ['Solo en la noche', 'Nunca', 'Solo cuando están mojadas'], 'Así evitamos enfermedades.'),
]);

const estados2 = banco([
  item('¿Cuáles son los tres estados de la materia?', 'Sólido, líquido y gaseoso', ['Frío, tibio y caliente', 'Grande, mediano y pequeño', 'Suave, duro y áspero'], 'La materia se presenta como sólido, líquido o gas.'),
  item('El hielo es agua en estado…', 'sólido', ['líquido', 'gaseoso', 'blando'], 'El hielo es agua congelada: es sólida.'),
  item('Cuando el hielo se derrite, el agua pasa a estado…', 'líquido', ['sólido', 'gaseoso', 'duro'], 'Al calentarse, el hielo se vuelve líquido.'),
  item('Cuando el agua hierve y se vuelve vapor, pasa a estado…', 'gaseoso', ['sólido', 'líquido', 'congelado'], 'El vapor de agua es un gas.'),
  item('¿Cuál de estos es un líquido?', 'El jugo', ['La piedra', 'El aire', 'La madera'], 'El jugo toma la forma del vaso: es líquido.'),
  item('¿Qué necesita el hielo para derretirse?', 'Calor', ['Frío', 'Oscuridad', 'Silencio'], 'El calor derrite el hielo.'),
]);

const solar2 = banco([
  item('¿Cuál es la estrella más cercana a la Tierra?', 'El Sol', ['La Luna', 'Marte', 'Venus'], 'El Sol es la estrella que da luz y calor a la Tierra.'),
  item('¿Qué astro gira alrededor de la Tierra?', 'La Luna', ['El Sol', 'Marte', 'Júpiter'], 'La Luna es el satélite natural de la Tierra.'),
  item('¿Cómo se llama el giro de la Tierra sobre sí misma, que causa el día y la noche?', 'Rotación', ['Traslación', 'Explosión', 'Evaporación'], 'La rotación dura aproximadamente 24 horas.'),
  item('La Tierra da una vuelta completa alrededor del Sol en…', 'un año', ['un día', 'un mes', 'una semana'], 'Ese movimiento se llama traslación y dura un año.'),
  item('¿Cuántos planetas tiene el Sistema Solar?', '8', ['5', '7', '10'], 'Son Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.'),
  item('La Luna brilla porque…', 'refleja la luz del Sol', ['tiene luz propia', 'es una estrella', 'está caliente'], 'La Luna no produce luz: refleja la del Sol.'),
]);

const digestivo3 = banco([
  item('¿Qué órgano mezcla los alimentos con jugos para seguir la digestión?', 'El estómago', ['El corazón', 'El pulmón', 'El cerebro'], 'En el estómago los alimentos se convierten en una papilla.'),
  item('Los huesos sirven para…', 'sostener el cuerpo y proteger órganos', ['digerir los alimentos', 'respirar', 'ver'], 'El esqueleto da forma y protección al cuerpo.'),
  item('Los músculos permiten…', 'mover el cuerpo', ['pensar', 'respirar aire', 'oler'], 'Los músculos se contraen y así nos movemos.'),
  item('¿Dónde empieza la digestión?', 'En la boca', ['En el estómago', 'En el intestino grueso', 'En el hígado'], 'Al masticar, los dientes y la saliva empiezan a descomponer el alimento.'),
  item('¿En qué órgano se absorben la mayoría de los nutrientes?', 'El intestino delgado', ['El esófago', 'La boca', 'El riñón'], 'Los nutrientes pasan del intestino delgado a la sangre.'),
  item('¿Qué hueso protege al cerebro?', 'El cráneo', ['El fémur', 'Las costillas', 'La columna'], 'El cráneo es como un casco natural.'),
]);

const clima3 = banco([
  item('¿Qué instrumento mide la temperatura?', 'El termómetro', ['El pluviómetro', 'El anemómetro', 'La regla'], 'El termómetro mide qué tan caliente o frío está algo.'),
  item('¿Qué mide el pluviómetro?', 'La lluvia', ['El viento', 'La temperatura', 'La humedad del suelo'], 'Pluvia significa lluvia.'),
  item('¿Qué mide el anemómetro?', 'La velocidad del viento', ['La lluvia', 'La temperatura', 'El peso'], 'Sirve para saber qué tan fuerte sopla el viento.'),
  item('¿Cuáles son las dos estaciones de Costa Rica?', 'Seca y lluviosa', ['Verano e invierno', 'Primavera y otoño', 'Fría y caliente'], 'En Costa Rica hay estación seca y estación lluviosa.'),
  item('¿En qué unidad se mide la temperatura?', 'Grados Celsius (°C)', ['Kilogramos', 'Metros', 'Litros'], 'Se escribe °C.'),
  item('¿Qué unidad del Sistema Internacional se usa para medir longitud?', 'El metro', ['El litro', 'El kilogramo', 'El segundo'], 'El metro mide longitudes y distancias.'),
]);

const cuerpo4 = banco([
  item('¿Qué órganos usamos para respirar?', 'Los pulmones', ['Los riñones', 'El estómago', 'El hígado'], 'Los pulmones intercambian oxígeno y dióxido de carbono.'),
  item('¿Para qué sirve el corazón?', 'Para bombear la sangre', ['Para digerir', 'Para respirar', 'Para pensar'], 'El corazón impulsa la sangre por todo el cuerpo.'),
  item('¿Qué gas del aire necesita nuestro cuerpo?', 'Oxígeno', ['Dióxido de carbono', 'Helio', 'Nitrógeno puro'], 'El oxígeno es necesario para obtener energía.'),
  item('¿Qué células de la sangre transportan el oxígeno?', 'Los glóbulos rojos', ['Los glóbulos blancos', 'Las plaquetas', 'Los huesos'], 'Los glóbulos rojos llevan oxígeno a todo el cuerpo.'),
  item('¿Qué vasos llevan la sangre desde el corazón hacia el cuerpo?', 'Las arterias', ['Las venas', 'Los nervios', 'Los músculos'], 'Las arterias salen del corazón; las venas regresan a él.'),
  item('¿Qué gas expulsamos al exhalar?', 'Dióxido de carbono', ['Oxígeno puro', 'Hidrógeno', 'Agua líquida'], 'Es un desecho del cuerpo que sale con la respiración.'),
]);

const energia4 = banco([
  item('La energía que tiene un objeto en movimiento se llama…', 'cinética', ['potencial', 'química', 'nuclear'], 'Cinética viene de movimiento.'),
  item('La energía almacenada por la altura o posición de un objeto es…', 'potencial', ['cinética', 'sonora', 'eléctrica'], 'Una bola en lo alto de una rampa tiene energía potencial.'),
  item('¿Cuál es una fuente de energía renovable?', 'El viento', ['El petróleo', 'El carbón', 'El diésel'], 'El viento no se agota.'),
  item('Una bola quieta en lo alto de una rampa tiene energía…', 'potencial', ['cinética', 'ninguna', 'sonora'], 'Está lista para moverse: energía almacenada.'),
  item('El Sol nos da energía…', 'solar (luz y calor)', ['eólica', 'nuclear de la Tierra', 'sonora'], 'La energía solar viene de la luz del Sol.'),
  item('¿Cuál NO es una fuente renovable?', 'El petróleo', ['El agua de los ríos', 'El sol', 'El viento'], 'El petróleo se agota y tarda millones de años en formarse.'),
]);

const ecosistemas5 = banco([
  item('Un conjunto de seres vivos y el lugar donde viven se llama…', 'ecosistema', ['planeta', 'galaxia', 'continente'], 'Incluye seres vivos y su ambiente.'),
  item('En una cadena alimenticia, ¿quiénes producen su propio alimento?', 'Las plantas', ['Los leones', 'Los hongos que descomponen', 'Los pájaros'], 'Las plantas hacen fotosíntesis: son productoras.'),
  item('Un animal que solo come plantas es…', 'herbívoro', ['carnívoro', 'omnívoro', 'descomponedor'], 'Herbívoro: come hierbas y plantas.'),
  item('Un animal carnívoro se alimenta de…', 'otros animales', ['solo plantas', 'solo frutas', 'luz solar'], 'Carnívoro: come carne.'),
  item('La biodiversidad es…', 'la variedad de seres vivos', ['la cantidad de agua', 'un tipo de roca', 'la altura de un volcán'], 'Costa Rica tiene mucha biodiversidad.'),
  item('Si desaparece una especie de una cadena alimenticia…', 'se afecta el equilibrio del ecosistema', ['no pasa nada', 'todo mejora', 'aumentan las estrellas'], 'Todos los seres vivos dependen unos de otros.'),
]);

const sismos5 = banco([
  item('Un sismo o temblor es…', 'un movimiento de la corteza terrestre', ['una tormenta fuerte', 'un tipo de volcán', 'un huracán'], 'Ocurre por el movimiento de las placas.'),
  item('¿Qué expulsa un volcán en erupción?', 'Lava, ceniza y gases', ['Solo agua', 'Solo hielo', 'Solo aire frío'], 'Son materiales que salen del interior de la Tierra.'),
  item('La roca derretida bajo la superficie se llama…', 'magma', ['lava', 'ceniza', 'arena'], 'Cuando sale a la superficie se llama lava.'),
  item('¿Qué debes hacer durante un temblor?', 'Protegerte en un lugar seguro, lejos de ventanas', ['Correr por las gradas', 'Usar el elevador', 'Asomarte a la ventana'], 'Mantén la calma y busca un sitio seguro.'),
  item('Costa Rica tiene muchos sismos y volcanes porque…', 'está en una zona donde chocan placas tectónicas', ['es un país muy pequeño', 'llueve mucho', 'tiene muchos ríos'], 'Está en el Cinturón de Fuego del Pacífico.'),
  item('¿Cuál de estos es un volcán de Costa Rica?', 'Irazú', ['Everest', 'Kilimanjaro', 'Fuji'], 'El Irazú está en la provincia de Cartago.'),
]);

const nervioso6 = banco([
  item('¿Qué órgano controla las funciones del cuerpo?', 'El cerebro', ['El estómago', 'El pulmón', 'El riñón'], 'El cerebro es el centro del sistema nervioso.'),
  item('Los nervios sirven para…', 'llevar mensajes entre el cerebro y el cuerpo', ['digerir alimentos', 'bombear sangre', 'producir huesos'], 'Funcionan como cables de comunicación.'),
  item('La médula espinal pasa por…', 'la columna vertebral', ['el estómago', 'las piernas únicamente', 'el cráneo solamente'], 'La columna vertebral la protege.'),
  item('¿Qué efecto tienen las drogas en el sistema nervioso?', 'Dañan y alteran el funcionamiento del cerebro', ['Lo hacen más fuerte', 'No le hacen nada', 'Mejoran la memoria'], 'Por eso es importante prevenir su consumo.'),
  item('Si un amigo te presiona para consumir drogas, lo mejor es…', 'decir que no y buscar a un adulto de confianza', ['aceptar para no quedar mal', 'probar una sola vez', 'quedarte callado'], 'Decir no es una decisión valiente que cuida tu salud.'),
  item('Los sentidos envían información al…', 'cerebro', ['estómago', 'hueso', 'pulmón'], 'El cerebro interpreta lo que vemos, oímos, olemos, probamos y tocamos.'),
]);

const universo6 = banco([
  item('¿Cómo se llama la galaxia donde está el Sistema Solar?', 'Vía Láctea', ['Andrómeda', 'Orión', 'Sol'], 'Nuestro sistema solar está en la Vía Láctea.'),
  item('¿Cuál es el planeta más grande del Sistema Solar?', 'Júpiter', ['Tierra', 'Marte', 'Mercurio'], 'Júpiter es un gigante gaseoso.'),
  item('¿Cuál es el planeta más cercano al Sol?', 'Mercurio', ['Neptuno', 'Venus', 'Saturno'], 'Mercurio es el primer planeta desde el Sol.'),
  item('¿Qué planeta se conoce como el "planeta rojo"?', 'Marte', ['Venus', 'Júpiter', 'Urano'], 'Su suelo tiene óxido de hierro y se ve rojizo.'),
  item('El Sol es…', 'una estrella', ['un planeta', 'un satélite', 'un cometa'], 'Es la estrella del centro de nuestro Sistema Solar.'),
  item('¿Por qué hay vida en la Tierra?', 'Tiene agua líquida, atmósfera y una distancia adecuada al Sol', ['Está muy lejos del Sol', 'No tiene aire', 'Es el planeta más grande'], 'Esas condiciones permiten que existan los seres vivos.'),
]);

export const TEMAS_CIENCIAS: Tema[] = [
  T(1, 'vivos', '🌳', 'Seres vivos y no vivos', 'Qué es un ser vivo y cómo cuidar el ambiente', ['seres vivos', 'vivos', 'no vivos', 'animales', 'plantas', 'ambiente', 'naturaleza'], vivos1),
  T(1, 'cuerpo', '🧼', 'Mi cuerpo y hábitos saludables', 'Higiene, alimentación y ejercicio', ['cuerpo', 'higiene', 'salud', 'alimentacion', 'lavar manos', 'dientes', 'sentidos'], cuerpo1),
  T(2, 'estados', '🧊', 'Estados de la materia', 'Sólido, líquido, gas y cambios del agua', ['materia', 'estados', 'solido', 'liquido', 'gas', 'agua', 'hielo', 'vapor'], estados2),
  T(2, 'sistema-solar', '🌞', 'Sol, Tierra y Luna', 'Movimientos de la Tierra y la Luna', ['sol', 'luna', 'tierra', 'sistema solar', 'planetas', 'dia', 'noche', 'astros'], solar2),
  T(3, 'digestivo', '🦴', 'Huesos, músculos y digestión', 'Cómo se mueve y se alimenta el cuerpo', ['huesos', 'musculos', 'digestivo', 'digestion', 'estomago', 'cuerpo humano'], digestivo3),
  T(3, 'clima', '🌦️', 'El tiempo y su medición', 'Instrumentos y estaciones', ['clima', 'tiempo', 'lluvia', 'temperatura', 'termometro', 'viento', 'estaciones', 'medir', 'meteorologia'], clima3),
  T(4, 'cuerpo', '🫁', 'Respiración y circulación', 'Pulmones, corazón y sangre', ['respiratorio', 'respirar', 'circulatorio', 'corazon', 'sangre', 'pulmones', 'cuerpo humano'], cuerpo4),
  T(4, 'energia', '⚡', 'Tipos de energía', 'Cinética, potencial y fuentes de energía', ['energia', 'cinetica', 'potencial', 'renovable', 'solar', 'electricidad'], energia4),
  T(5, 'ecosistemas', '🦜', 'Ecosistemas y biodiversidad', 'Cadenas alimenticias y equilibrio', ['ecosistema', 'biodiversidad', 'cadena alimenticia', 'herbivoro', 'carnivoro', 'animales', 'plantas'], ecosistemas5),
  T(5, 'sismos', '🌋', 'Sismos y volcanes', 'Por qué tiembla y erupciona la tierra', ['sismos', 'temblores', 'volcanes', 'erupcion', 'placas', 'relieve', 'terremoto'], sismos5),
  T(6, 'nervioso', '🧠', 'Sistema nervioso y prevención de drogas', 'Cerebro, nervios y decisiones sanas', ['sistema nervioso', 'cerebro', 'nervios', 'drogas', 'prevencion', 'sentidos'], nervioso6),
  T(6, 'universo', '🪐', 'El Universo y el Sistema Solar', 'Planetas, estrellas y galaxias', ['universo', 'planetas', 'sistema solar', 'galaxia', 'estrellas', 'espacio', 'astronomia'], universo6),
];
