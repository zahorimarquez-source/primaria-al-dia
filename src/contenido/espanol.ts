import type { Tema } from './tipos';
import { banco, item } from './ayudas';

const T = (
  grado: number,
  clave: string,
  emoji: string,
  nombre: string,
  descripcion: string,
  palabras: string[],
  crear: Tema['crear'],
): Tema => ({
  id: `e${grado}-${clave}`,
  grado,
  materia: 'espanol',
  emoji,
  nombre,
  descripcion,
  palabras,
  crear,
});

const sil1 = banco([
  item('¿Con qué vocal empieza la palabra "oso"?', 'o', ['a', 'e', 'u'], 'La palabra oso empieza con la vocal o.'),
  item('¿Cuántas sílabas tiene la palabra "mesa"?', '2', ['1', '3', '4'], 'Se separa así: me-sa. Son 2 sílabas.'),
  item('¿Cuál palabra empieza con la sílaba "ma"?', 'mano', ['pelo', 'sol', 'luna'], 'Mano empieza con ma-.'),
  item('¿Cuál palabra tiene tres sílabas?', 'pelota', ['sol', 'casa', 'pan'], 'Pe-lo-ta: tiene 3 sílabas.'),
  item('Completa la palabra: ga_o (el animal que maúlla)', 't', ['p', 'm', 's'], 'La palabra es gato.'),
  item('¿Cuál de estas letras es una vocal?', 'u', ['m', 't', 'r'], 'Las vocales son a, e, i, o, u.'),
]);

const may1 = banco([
  item('¿Cuál nombre está bien escrito?', 'María', ['maría', 'mARÍA', 'MAría'], 'Los nombres de personas empiezan con mayúscula.'),
  item('¿Con qué letra empieza una oración?', 'Con mayúscula', ['Con minúscula', 'Con un número', 'Con un punto'], 'Toda oración empieza con letra mayúscula.'),
  item('¿Qué signo va al final de una oración?', 'El punto', ['La coma', 'Los dos puntos', 'El guion'], 'El punto final cierra la oración.'),
  item(
    '¿Cuál oración está bien escrita?',
    'El perro corre en el parque.',
    ['el perro corre en el parque', 'El perro corre en el parque', 'el Perro corre en el parque.'],
    'Empieza con mayúscula y termina con punto.',
  ),
  item('¿Cuál nombre de persona se escribe bien?', 'Pedro', ['pedro', 'pEdro', 'peDRO'], 'Pedro es un nombre propio y lleva mayúscula inicial.'),
  item('¿Cuál nombre de país está bien escrito?', 'Costa Rica', ['costa rica', 'costa Rica', 'Costa rica'], 'En los nombres de lugares, cada palabra importante lleva mayúscula.'),
]);

const plural2 = banco([
  item('¿Cuál es el plural de "lápiz"?', 'lápices', ['lápizes', 'lápizs', 'lápis'], 'Las palabras que terminan en z cambian la z por c y suman -es.'),
  item('¿Cuál es el plural de "flor"?', 'flores', ['flors', 'floreses', 'flors'], 'Si termina en consonante, se agrega -es.'),
  item('¿Cuál es el singular de "casas"?', 'casa', ['casas', 'caso', 'cas'], 'Singular significa uno solo: una casa.'),
  item('Completa: Los niños ___ en el patio.', 'juegan', ['juega', 'jugar', 'jugó'], 'Los niños es plural, entonces el verbo también: juegan.'),
  item('¿Cuál es el plural de "pez"?', 'peces', ['pezes', 'pezs', 'pecs'], 'La z cambia a c: peces.'),
  item('¿Cuál de estas palabras está en plural?', 'libros', ['árbol', 'luz', 'mesa'], 'Libros se refiere a más de uno.'),
]);

const anton2 = banco([
  item('¿Cuál es el contrario (antónimo) de "grande"?', 'pequeño', ['alto', 'largo', 'enorme'], 'Grande y pequeño significan cosas opuestas.'),
  item('¿Cuál es el contrario de "alto"?', 'bajo', ['largo', 'ancho', 'gordo'], 'Alto y bajo son antónimos.'),
  item('¿Cuál es el contrario de "día"?', 'noche', ['tarde', 'sol', 'mañana'], 'Día y noche son opuestos.'),
  item('¿Cuál es el contrario de "abrir"?', 'cerrar', ['romper', 'empujar', 'pintar'], 'Abrir y cerrar son antónimos.'),
  item('¿Cuál es el contrario de "feliz"?', 'triste', ['contento', 'alegre', 'cansado'], 'Feliz y triste son opuestos.'),
  item('¿Cuál es el contrario de "lento"?', 'rápido', ['pesado', 'suave', 'débil'], 'Lento y rápido son antónimos.'),
]);

const clases3 = banco([
  item('En "La niña salta la cuerda.", ¿cuál palabra es el verbo?', 'salta', ['niña', 'cuerda', 'la'], 'El verbo dice la acción: salta.'),
  item('En "El perro negro ladra.", ¿cuál palabra es el adjetivo?', 'negro', ['perro', 'ladra', 'el'], 'El adjetivo dice cómo es el perro: negro.'),
  item('¿Cuál de estas palabras es un sustantivo?', 'mesa', ['rápido', 'comer', 'bonito'], 'Los sustantivos nombran cosas, personas o lugares.'),
  item('¿Cuál de estas palabras es un verbo?', 'correr', ['casa', 'azul', 'grande'], 'Correr es una acción.'),
  item('Completa: La flor es ___.', 'bonita', ['correr', 'mesa', 'ayer'], 'Bonita es un adjetivo que describe a la flor.'),
  item('En "Los pájaros cantan en el árbol.", ¿cuál palabra es un sustantivo de lugar?', 'árbol', ['cantan', 'los', 'en'], 'Árbol nombra el lugar donde cantan.'),
]);

const punt3 = banco([
  item('¿Qué signos se usan para hacer una pregunta?', 'Los de interrogación ¿ ?', ['Los de exclamación ¡ !', 'Las comillas " "', 'Los paréntesis ( )'], 'Las preguntas se escriben entre ¿ y ?.'),
  item('¿Cuál oración está bien escrita?', '¿Cómo te llamas?', ['Cómo te llamas?', '¿Cómo te llamas.', '¿Cómo te llamas'], 'Se abre con ¿ y se cierra con ?.'),
  item('En "Compré manzanas, peras y uvas.", ¿para qué sirven las comas?', 'Para separar los elementos de una lista', ['Para hacer una pregunta', 'Para terminar la oración', 'Para mostrar sorpresa'], 'La coma separa las frutas de la lista.'),
  item('¿Qué signos usamos para expresar sorpresa o emoción?', 'Los de exclamación ¡ !', ['Los de interrogación ¿ ?', 'Los dos puntos :', 'El guion -'], 'Se escribe entre ¡ y !.'),
  item('¿Qué signo va al final de una oración que cuenta algo?', 'El punto', ['La coma', 'Los paréntesis', 'El guion'], 'El punto cierra una oración completa.'),
  item('¿Cuál oración es exclamativa?', '¡Qué bonito día!', ['¿Qué hora es?', 'Hoy es lunes.', 'Ana come pan.'], 'Expresa emoción y va entre ¡ !.'),
]);

const tilde4 = banco([
  item('¿Cuál palabra es esdrújula?', 'teléfono', ['camino', 'canción', 'mesa'], 'Esdrújula: la sílaba más fuerte es la antepenúltima (té-le-fo-no) y siempre lleva tilde.'),
  item('¿Cuál palabra es aguda?', 'canción', ['teléfono', 'mesa', 'árbol'], 'Aguda: la sílaba más fuerte es la última (can-CIÓN).'),
  item('¿Cuál palabra es grave (llana)?', 'mesa', ['canción', 'teléfono', 'café'], 'Grave: la sílaba más fuerte es la penúltima (ME-sa).'),
  item('¿Cuál palabra está bien escrita?', 'lápiz', ['lapiz', 'lapíz', 'lápíz'], 'Lápiz es grave y termina en z, entonces lleva tilde.'),
  item('Las palabras agudas llevan tilde cuando terminan en…', 'n, s o vocal', ['z o l', 'cualquier letra', 'nunca llevan tilde'], 'Ejemplos: canción, café, compás.'),
  item('Las palabras esdrújulas llevan tilde…', 'siempre', ['nunca', 'solo si terminan en n', 'solo si terminan en vocal'], 'Ejemplos: música, pájaro, último.'),
]);

const verbos4 = banco([
  item('¿En qué tiempo está: "Ayer jugué fútbol"?', 'Pasado', ['Presente', 'Futuro', 'Condicional'], 'Ayer indica algo que ya ocurrió.'),
  item('¿En qué tiempo está: "Mañana iré a la escuela"?', 'Futuro', ['Pasado', 'Presente', 'Imperfecto'], 'Mañana indica algo que todavía no ocurre.'),
  item('¿En qué tiempo está: "Ahora estudio matemática"?', 'Presente', ['Pasado', 'Futuro', 'Condicional'], 'Ahora indica que está ocurriendo.'),
  item('¿Cuál es el pasado de "yo como"?', 'comí', ['comeré', 'comería', 'comiendo'], 'Yo comí: acción terminada.'),
  item('¿Cuál es el futuro de "ella canta"?', 'cantará', ['cantó', 'cantaba', 'cantando'], 'Cantará: lo hará más adelante.'),
  item('Completa en presente: Ellos ___ en el recreo. (jugar)', 'juegan', ['jugaron', 'jugarán', 'jugar'], 'En presente, jugar cambia la u por ue: juegan.'),
]);

const sujeto5 = banco([
  item('En "Los niños juegan en el parque.", ¿cuál es el sujeto?', 'Los niños', ['juegan', 'en el parque', 'juegan en el parque'], 'El sujeto es quien realiza la acción.'),
  item('En "Mi hermana canta muy bien.", ¿cuál es el predicado?', 'canta muy bien', ['Mi hermana', 'Mi', 'muy bien'], 'El predicado dice lo que hace el sujeto.'),
  item('En "El gato duerme en el sofá.", ¿cuál es el sujeto?', 'El gato', ['duerme', 'en el sofá', 'el sofá'], '¿Quién duerme? El gato.'),
  item('¿Quién realiza la acción en una oración?', 'El sujeto', ['El predicado', 'La coma', 'El punto'], 'El sujeto es quien hace la acción.'),
  item('En "Las flores del jardín son hermosas.", ¿cuál es el sujeto?', 'Las flores del jardín', ['son hermosas', 'del jardín', 'hermosas'], '¿Quiénes son hermosas? Las flores del jardín.'),
  item('En "Pedro y Ana estudian juntos.", ¿cuál es el sujeto?', 'Pedro y Ana', ['estudian juntos', 'Pedro', 'juntos'], 'Son dos personas las que estudian: Pedro y Ana.'),
]);

const bv5 = banco([
  item('¿Cuál de estas palabras está bien escrita? (acción de regresar)', 'volver', ['bolver', 'bolber', 'volber'], 'Volver se escribe con v.'),
  item('¿Cuál de estas palabras está bien escrita? (por donde entra la luz)', 'ventana', ['bentana', 'bentanna', 'ventanna'], 'Ventana se escribe con v.'),
  item('Los verbos terminados en -bir se escriben con b. ¿Cuál es el ejemplo correcto?', 'escribir', ['vivir', 'servir', 'hervir'], 'Excepciones: vivir, servir y hervir llevan v.'),
  item('¿Cuál de estas palabras está bien escrita? (ayer ella...)', 'cantaba', ['cantava', 'kantaba', 'cantabba'], 'Los verbos en -ar terminan en -aba en pasado.'),
  item('Completa: no_iembre', 'v', ['b', 'w', 'f'], 'Noviembre se escribe con v.'),
  item('Completa: ca_allo', 'b', ['v', 'w', 'f'], 'Caballo se escribe con b.'),
]);

const homo6 = banco([
  item('Completa: ___ muchas flores en el jardín.', 'Hay', ['Ahí', 'Ay', 'Hai'], 'Hay viene del verbo haber: existen muchas flores.'),
  item('Completa: Pon el libro ___, sobre la mesa.', 'ahí', ['hay', 'ay', 'ai'], 'Ahí indica un lugar.'),
  item('Completa: ¡___, me duele la mano!', 'Ay', ['Hay', 'Ahí', 'Ai'], 'Ay expresa dolor o sorpresa.'),
  item('Completa: Esa ___ protege el jardín.', 'valla', ['vaya', 'baya', 'balla'], 'Valla es una cerca. Vaya viene del verbo ir. Baya es un fruto.'),
  item('Completa: Corrí ___ la esquina.', 'hasta', ['asta', 'ata', 'hastá'], 'Hasta indica un límite.'),
  item('Completa: El ___ de la bandera es largo.', 'asta', ['hasta', 'asa', 'ata'], 'Asta es el palo donde se pone la bandera.'),
]);

const TEXTO_PARQUES =
  'Costa Rica tiene muchos parques nacionales. En ellos viven monos, perezosos y tucanes. Los visitantes pueden caminar por senderos y aprender a cuidar la naturaleza.';
const TEXTO_ANA =
  'Ana ahorra una moneda cada día. Quiere comprar una bicicleta para ir a la escuela. Después de seis meses, ya tiene suficiente dinero.';

const lectura6 = banco([
  item(`Lee: "${TEXTO_PARQUES}"\n\n¿Qué animales viven en los parques?`, 'Monos, perezosos y tucanes', ['Leones y tigres', 'Solo tucanes', 'Perros y gatos'], 'El texto lo dice en la segunda oración.'),
  item(`Lee: "${TEXTO_PARQUES}"\n\n¿Qué pueden hacer los visitantes?`, 'Caminar por senderos y aprender a cuidar la naturaleza', ['Acampar sin permiso', 'Cazar animales', 'Pescar en el mar'], 'Está en la última oración.'),
  item(`Lee: "${TEXTO_PARQUES}"\n\n¿Cuál es la idea principal?`, 'Costa Rica tiene parques nacionales con mucha vida silvestre', ['Los tucanes son aves', 'Hay senderos en las ciudades', 'Los monos comen frutas'], 'La idea principal resume todo el texto.'),
  item(`Lee: "${TEXTO_ANA}"\n\n¿Qué quiere comprar Ana?`, 'Una bicicleta', ['Una muñeca', 'Un cuaderno', 'Una mochila'], 'Está en la segunda oración.'),
  item(`Lee: "${TEXTO_ANA}"\n\n¿Para qué quiere Ana la bicicleta?`, 'Para ir a la escuela', ['Para vender', 'Para pasear en la playa', 'Para regalarla'], 'El texto dice: para ir a la escuela.'),
  item(`Lee: "${TEXTO_ANA}"\n\n¿Cuánto tiempo tardó Ana en ahorrar?`, 'Seis meses', ['Una semana', 'Un año', 'Dos días'], 'Después de seis meses ya tenía suficiente dinero.'),
]);

export const TEMAS_ESPANOL: Tema[] = [
  T(1, 'silabas', '🔤', 'Vocales y sílabas', 'Letras, vocales y cómo se separan las palabras', ['vocales', 'silabas', 'letras', 'abecedario', 'palabras', 'leer'], sil1),
  T(1, 'mayusculas', '🔠', 'Mayúsculas y oraciones', 'Cuándo usar mayúscula y punto', ['mayusculas', 'oraciones', 'punto', 'nombres', 'escribir'], may1),

  T(2, 'plurales', '📚', 'Singular y plural', 'Uno o muchos', ['singular', 'plural', 'plurales', 'uno', 'muchos'], plural2),
  T(2, 'antonimos', '↔️', 'Antónimos', 'Palabras con significado contrario', ['antonimos', 'antonimo', 'contrarios', 'opuestos', 'contrario'], anton2),

  T(3, 'clases', '🧩', 'Sustantivo, adjetivo y verbo', 'Para qué sirve cada palabra', ['sustantivo', 'sustantivos', 'adjetivo', 'adjetivos', 'verbo', 'verbos', 'gramatica'], clases3),
  T(3, 'puntuacion', '❓', 'Signos de puntuación', 'Punto, coma, interrogación y exclamación', ['puntuacion', 'signos', 'coma', 'punto', 'interrogacion', 'exclamacion', 'pregunta'], punt3),

  T(4, 'tildes', '✏️', 'Agudas, graves y esdrújulas', 'Cuándo llevan tilde las palabras', ['tilde', 'tildes', 'acento', 'acentos', 'agudas', 'graves', 'llanas', 'esdrujulas', 'acentuacion'], tilde4),
  T(4, 'verbos', '⏳', 'Tiempos verbales', 'Pasado, presente y futuro', ['tiempos verbales', 'verbo', 'verbos', 'pasado', 'presente', 'futuro', 'conjugar'], verbos4),

  T(5, 'sujeto', '👤', 'Sujeto y predicado', 'Las dos partes de una oración', ['sujeto', 'predicado', 'oracion', 'oraciones', 'gramatica'], sujeto5),
  T(5, 'b-v', '🅱️', 'Uso de b y v', 'Ortografía de b y v', ['b', 'v', 'b y v', 'ortografia', 'escribir', 'reglas'], bv5),

  T(6, 'homofonos', '👂', 'Palabras homófonas', 'Suenan igual y se escriben distinto', ['homofonas', 'homofonos', 'hay', 'ahi', 'ay', 'valla', 'vaya', 'hasta', 'asta', 'ortografia'], homo6),
  T(6, 'lectura', '📖', 'Comprensión de lectura', 'Leer y responder sobre el texto', ['lectura', 'comprension', 'leer', 'texto', 'idea principal', 'cuento'], lectura6),
];
