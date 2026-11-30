import type { Materia, Tema } from './tipos';
import { armar, banco, item as i, type ItemBanco } from './ayudas';
import { elegir, entero, fmt, mezclar, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Temas de 5.º grado agregados al revisar los programas de estudio del MEP
 * (Matemática: números; Español; Ciencias y Estudios Sociales y Educación Cívica).
 * Geometría, medidas, estadística y probabilidad se armaron con lo que se enseña normalmente en 5.º.
 */

const PREFIJO: Record<string, string> = { matematica: 'm', espanol: 'e', ciencias: 'c', sociales: 's' };

const L = (resumen: string, puntos: string[], practica: string): Leccion => ({ resumen, puntos, practica });

function tema(
  materia: Materia,
  clave: string,
  emoji: string,
  nombre: string,
  descripcion: string,
  palabras: string[],
  crear: Tema['crear'],
): Tema {
  return { id: `${PREFIJO[materia]}5-${clave}`, grado: 5, materia, emoji, nombre, descripcion, palabras, crear };
}

const desdeBanco = (items: ItemBanco[], rng: Rng) => {
  const it = elegir(rng, items);
  return armar(rng, it.p, it.c, it.x, it.e);
};

/* ═══════════════════════════ MATEMÁTICA ═══════════════════════════ */

const operaciones = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const a = entero(rng, 2, 20);
    const b = entero(rng, 2, 9);
    const c = entero(rng, 2, 9);
    const r = a + b * c;
    return armar(rng, `¿Cuánto es ${a} + ${b} × ${c}?`, String(r), [(a + b) * c, a + b + c, r + b, r - c].map(String), `Primero se multiplica: ${b} × ${c} = ${b * c}; luego se suma ${a}: ${r}.`);
  }
  if (modo === 1) {
    const a = entero(rng, 2, 12);
    const b = entero(rng, 2, 12);
    const c = entero(rng, 2, 9);
    const r = (a + b) * c;
    return armar(rng, `¿Cuánto es (${a} + ${b}) × ${c}?`, String(r), [a + b * c, a + b + c, r + c, r - a].map(String), `Primero el paréntesis: ${a} + ${b} = ${a + b}; luego × ${c} = ${r}.`);
  }
  const a = entero(rng, 3, 9);
  const b = entero(rng, 3, 9);
  const c = entero(rng, 2, a * b - 1);
  const r = a * b - c;
  return armar(rng, `¿Cuánto es ${a} × ${b} − ${c}?`, String(r), [a * (b - c), a + b - c, r + 2, r - 2].map(String), `Primero ${a} × ${b} = ${a * b}; luego restas ${c}: ${r}.`);
};

const distributiva = (rng: Rng) => {
  if (rng() < 0.7) {
    const a = entero(rng, 3, 9);
    const b = elegir(rng, [10, 20, 30]);
    const c = entero(rng, 2, 9);
    const r = a * (b + c);
    return armar(rng, `Con la propiedad distributiva, ¿cuánto es ${a} × (${b} + ${c})?`, String(r), [a * b + c, a * b, a * c + b, r + a].map(String), `${a} × ${b} + ${a} × ${c} = ${a * b} + ${a * c} = ${r}.`);
  }
  return desdeBanco(
    [
      i('¿Qué dice la propiedad distributiva?', 'a × (b + c) = a × b + a × c', ['a + b = b + a', 'a × b = a + b', 'a − b = b − a'], 'Multiplicar una suma es multiplicar cada sumando.'),
      i('¿Cuál igualdad es cierta?', '5 × (4 + 3) = 5 × 4 + 5 × 3', ['5 × (4 + 3) = 5 × 4 + 3', '5 × (4 + 3) = 5 + 4 × 3', '5 × (4 + 3) = 5 × 4 × 3'], 'Se multiplica 5 por cada sumando.'),
      i('Calcula 6 × 12 separando 12 como 10 + 2:', '6 × 10 + 6 × 2 = 72', ['6 × 10 + 2 = 62', '6 + 10 × 2 = 26', '6 × 10 × 2 = 120'], 'Se usa la propiedad distributiva.'),
    ],
    rng,
  );
};

const divisoresMultiplos = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const n = elegir(rng, [12, 18, 20, 24, 30, 36, 40, 45, 48, 60]);
    const divs = Array.from({ length: n }, (_, k) => k + 1).filter((d) => n % d === 0 && d > 1 && d < n);
    const no = Array.from({ length: 14 }, (_, k) => k + 3).filter((d) => n % d !== 0);
    const d = elegir(rng, divs);
    return armar(rng, `¿Cuál de estos números es divisor de ${n}?`, String(d), mezclar(rng, no).slice(0, 4).map(String), `${n} ÷ ${d} = ${n / d}, la división es exacta.`);
  }
  if (modo === 1) {
    const k = entero(rng, 3, 12);
    const m = entero(rng, 3, 12);
    const c = k * m;
    return armar(rng, `¿Cuál de estos números es múltiplo de ${k}?`, String(c), [c + 1, c - 1, c + 2, c - 2].map(String), `${c} = ${k} × ${m}.`);
  }
  return desdeBanco(
    [
      i('Un divisor de un número es…', 'Un número que lo divide exactamente', ['El doble del número', 'El número más 1', 'Un número impar'], 'La división no deja residuo.'),
      i('¿Cuáles son los divisores de 6?', '1, 2, 3 y 6', ['1, 2 y 6', '2, 3 y 6', '6, 12 y 18'], '6 ÷ 1, 2, 3 y 6 es exacto.'),
      i('Un número par es el que…', 'Es divisible entre 2', ['Termina en 5', 'Es múltiplo de 3 solamente', 'Es mayor de 10'], 'Los pares terminan en 0, 2, 4, 6 u 8.'),
      i('¿Cuál es múltiplo de 5?', '35', ['32', '36', '38'], 'Los múltiplos de 5 terminan en 0 o 5.'),
      i('El número 1 es divisor de…', 'Todos los números', ['Solo los pares', 'Solo los impares', 'Ninguno'], 'Todo número es divisible entre 1.'),
    ],
    rng,
  );
};

const divisibilidad = (rng: Rng) => {
  const modo = entero(rng, 0, 3);
  if (modo === 0) {
    const m = entero(rng, 40, 300) * 3;
    const no = [m + 1, m + 2, m - 1, m + 4].filter((x) => x % 3 !== 0);
    return armar(rng, '¿Cuál número es divisible entre 3?', String(m), no.map(String), `La suma de sus cifras es múltiplo de 3 (${String(m).split('').map(Number).reduce((a, b) => a + b, 0)}).`);
  }
  if (modo === 1) {
    const m = entero(rng, 20, 400) * 5;
    return armar(rng, '¿Cuál número es divisible entre 5?', String(m), [m + 1, m + 2, m + 3, m - 1].map(String), 'Un número es divisible entre 5 si termina en 0 o en 5.');
  }
  if (modo === 2) {
    const m = entero(rng, 12, 300) * 10;
    return armar(rng, '¿Cuál número es divisible entre 10?', String(m), [m + 5, m + 2, m + 1, m - 4].map(String), 'Un número es divisible entre 10 si termina en 0.');
  }
  const n = entero(rng, 100, 999);
  const por2 = n % 2 === 0;
  return armar(rng, `¿El número ${n} es divisible entre 2?`, por2 ? 'Sí' : 'No', [por2 ? 'No' : 'Sí'], `Termina en ${n % 10}: ${por2 ? 'es par' : 'es impar'}.`);
};

const problemas = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const a = entero(rng, 12, 40);
    const b = entero(rng, 12, 60);
    const c = entero(rng, 3, 9);
    const r = a * c + b;
    return armar(rng, `Un paquete trae ${a} galletas. Ana compra ${c} paquetes y le regalan ${b} galletas más. ¿Cuántas tiene?`, String(r), [a * (c + b), a + b + c, r + a, r - c].map(String), `${a} × ${c} + ${b} = ${r}.`);
  }
  if (modo === 1) {
    const k = entero(rng, 3, 9);
    const q = entero(rng, 12, 60);
    const e = entero(rng, 2, 9) * 10;
    const t = k * q + e;
    return armar(rng, `En una escuela hay ${t} libros y se reparten ${e} libros al comedor. El resto se reparte igual entre ${k} aulas. ¿Cuántos recibe cada aula?`, String(q), [q + 1, q - 1, t / k, q + e].map((x) => String(Math.round(x))), `(${t} − ${e}) ÷ ${k} = ${q}.`);
  }
  const p = entero(rng, 3, 9);
  const c = entero(rng, 5, 25) * 100;
  const d = entero(rng, 2, 9) * 100;
  const r = p * c - d;
  return armar(rng, `Un cuaderno cuesta ₡${fmt(c)}. Compras ${p} y recibes un descuento de ₡${fmt(d)} en total. ¿Cuánto pagas?`, `₡${fmt(r)}`, [p * c + d, p * (c - d), r + d, r - d].map((x) => `₡${fmt(x)}`), `${p} × ${fmt(c)} − ${fmt(d)} = ${fmt(r)}.`);
};

const estadistica = (rng: Rng) => {
  const modo = entero(rng, 0, 1);
  if (modo === 0) {
    const vals = mezclar(rng, Array.from({ length: 30 }, (_, k) => k + 1)).slice(0, 5);
    const orden = [...vals].sort((a, b) => a - b);
    const med = orden[2];
    return armar(rng, `Los datos son: ${vals.join(', ')}. ¿Cuál es la mediana?`, String(med), [orden[1], orden[3], orden[0], orden[4]].map(String), `Se ordenan (${orden.join(', ')}) y se toma el dato del medio: ${med}.`);
  }
  const n = entero(rng, 4, 6);
  const m = entero(rng, 8, 20);
  let vals: number[] = [];
  for (let t = 0; t < 200; t++) {
    vals = Array.from({ length: n - 1 }, () => entero(rng, Math.max(1, m - 5), m + 5));
    const ult = n * m - vals.reduce((a, b) => a + b, 0);
    if (ult >= 1 && ult <= m + 8) {
      vals.push(ult);
      break;
    }
  }
  if (vals.length !== n) vals = Array(n).fill(m);
  return armar(rng, `Las notas de un estudiante son ${vals.join(', ')}. ¿Cuál es el promedio?`, String(m), [m + 1, m - 1, m + 2, Math.max(...vals)].map(String), `La suma es ${vals.reduce((a, b) => a + b, 0)} y se divide entre ${n}: ${m}.`);
};

const geometria = banco([
  i('Un ángulo agudo mide…', 'Menos de 90°', ['Exactamente 90°', 'Entre 90° y 180°', '180°'], 'Agudo: menor de 90°.'),
  i('Un ángulo obtuso mide…', 'Entre 90° y 180°', ['Menos de 90°', '90°', '360°'], 'Obtuso: entre 90° y 180°.'),
  i('Los ángulos de un triángulo suman…', '180°', ['90°', '360°', '100°'], 'La suma de ángulos de un triángulo es 180°.'),
  i('Un triángulo tiene ángulos de 60° y 70°. ¿Cuánto mide el tercero?', '50°', ['60°', '40°', '130°'], '180° − 60° − 70° = 50°.'),
  i('Los ángulos de un cuadrilátero suman…', '360°', ['180°', '90°', '270°'], 'Un cuadrilátero se divide en dos triángulos.'),
  i('Un polígono regular tiene…', 'Todos sus lados y ángulos iguales', ['Solo dos lados iguales', 'Lados curvos', 'Un ángulo recto'], 'Por ejemplo, el cuadrado.'),
  i('Un hexágono tiene…', '6 lados', ['5 lados', '8 lados', '7 lados'], 'Hexa- significa seis.'),
  i('Un octágono tiene…', '8 lados', ['6 lados', '10 lados', '5 lados'], 'Octo- significa ocho.'),
  i('El perímetro de un cuadrado de lado 6 cm es…', '24 cm', ['12 cm', '36 cm', '6 cm'], '4 × 6 = 24.'),
  i('Un círculo se mide con…', 'Radio y diámetro', ['Solo vértices', 'Solo lados', 'Ángulos rectos'], 'El diámetro es el doble del radio.'),
]);

const medidas = (rng: Rng) => {
  const T: [string, string, number][] = [
    ['kilómetros', 'metros', 1000],
    ['metros', 'centímetros', 100],
    ['centímetros', 'milímetros', 10],
    ['litros', 'mililitros', 1000],
    ['kilogramos', 'gramos', 1000],
    ['horas', 'minutos', 60],
    ['días', 'horas', 24],
  ];
  if (rng() < 0.75) {
    const [a, b, f] = elegir(rng, T);
    const n = entero(rng, 2, 12);
    const r = n * f;
    return armar(rng, `¿Cuántos ${b} hay en ${n} ${a}?`, fmt(r), [r * 10, r / 10, r + f, r - f].map((x) => fmt(Math.round(x))), `Se multiplica por ${fmt(f)}: ${n} × ${fmt(f)} = ${fmt(r)}.`);
  }
  return desdeBanco(
    [
      i('1 tonelada equivale a…', '1 000 kg', ['100 kg', '10 kg', '10 000 kg'], 'Una tonelada son mil kilogramos.'),
      i('¿Qué unidad usarías para medir la distancia entre dos ciudades?', 'Kilómetros', ['Milímetros', 'Gramos', 'Litros'], 'Las distancias largas se miden en km.'),
      i('¿Qué unidad usarías para medir el grosor de una hoja?', 'Milímetros', ['Kilómetros', 'Litros', 'Toneladas'], 'Se usa una unidad muy pequeña.'),
      i('Un lapso de 3 horas y 15 minutos son…', '195 minutos', ['315 minutos', '165 minutos', '135 minutos'], '3 × 60 + 15 = 195.'),
    ],
    rng,
  );
};

const probabilidad = banco([
  i('Si lanzas un dado, ¿cuál es la probabilidad de sacar un número par?', '3 de 6 (la mitad)', ['1 de 6', '2 de 6', '5 de 6'], 'Hay tres pares (2, 4, 6) entre seis resultados.'),
  i('En una bolsa hay 3 bolitas rojas y 1 azul. ¿Qué es más probable?', 'Sacar roja', ['Sacar azul', 'Es igual', 'Imposible sacar roja'], 'Hay más rojas.'),
  i('Un evento imposible tiene probabilidad…', 'Cero', ['Uno', 'Un medio', 'Tres'], 'No puede ocurrir.'),
  i('Un evento seguro tiene probabilidad…', 'Uno (100 %)', ['Cero', 'Un cuarto', 'Un medio'], 'Siempre ocurre.'),
  i('Al lanzar una moneda, la probabilidad de cara es…', 'Un medio', ['Uno', 'Cero', 'Un cuarto'], 'Hay dos resultados igualmente probables.'),
  i('En una ruleta con 4 colores iguales, ¿cuál es la probabilidad de uno de ellos?', '1 de 4', ['1 de 2', '2 de 4', '4 de 1'], 'Son cuatro partes iguales.'),
  i('Si en una caja hay 5 papelitos numerados del 1 al 5, la probabilidad de sacar el 3 es…', '1 de 5', ['1 de 3', '3 de 5', '5 de 5'], 'Hay un papelito 3 entre cinco.'),
  i('Se lanza un dado. ¿Cuál es más probable?', 'Salir un número menor que 5', ['Salir el 6', 'Salir el 1', 'Salir el 5'], 'Hay 4 resultados (1, 2, 3, 4) favorables.'),
]);

/* ═══════════════════════════ ESPAÑOL ═══════════════════════════ */

const generos = banco([
  i('Un texto con personajes y un problema, que cuenta una historia inventada, es…', 'Un cuento', ['Una noticia', 'Una receta', 'Un aviso'], 'El cuento es un género narrativo.'),
  i('Un texto escrito en versos es…', 'Un poema', ['Una carta', 'Una noticia', 'Un informe'], 'La poesía usa versos y estrofas.'),
  i('Una fábula siempre termina con…', 'Una moraleja', ['Una receta', 'Una dirección', 'Un número'], 'La moraleja es la enseñanza.'),
  i('En una fábula, los personajes suelen ser…', 'Animales que actúan como personas', ['Solo científicos', 'Solo reyes', 'Objetos de oficina'], 'Los animales representan actitudes humanas.'),
  i('Una leyenda es…', 'Un relato tradicional con elementos fantásticos', ['Una noticia del día', 'Una receta', 'Un resumen'], 'Se transmite de generación en generación.'),
  i('Una obra de teatro se escribe para…', 'Ser representada por actores', ['Ser solo leída en silencio', 'Resolver problemas', 'Hacer un mapa'], 'Tiene diálogos y acotaciones.'),
  i('Una novela es…', 'Una narración larga dividida en capítulos', ['Un poema corto', 'Una receta', 'Un chiste'], 'Es más extensa que un cuento.'),
  i('Una estrofa es…', 'Un grupo de versos', ['Un capítulo', 'Una palabra', 'Un párrafo'], 'La estrofa agrupa versos.'),
  i('La rima se produce cuando…', 'Los versos terminan con sonidos parecidos', ['Hay muchas comas', 'Las palabras son largas', 'Se usan mayúsculas'], 'La rima une los versos por el sonido.'),
]);

const textos = banco([
  i('El emisor de un mensaje es…', 'Quien lo envía', ['Quien lo recibe', 'El papel donde se escribe', 'El título'], 'Emisor: envía.'),
  i('El receptor o destinatario es…', 'Quien recibe el mensaje', ['Quien lo escribe', 'El tema', 'La firma'], 'Destinatario: recibe.'),
  i('La intención comunicativa de una noticia es…', 'Informar', ['Entretener con rimas', 'Convencer de comprar', 'Dar órdenes'], 'Cuenta hechos reales.'),
  i('Un anuncio publicitario busca…', 'Convencer de comprar o usar algo', ['Contar un cuento', 'Informar un hecho histórico', 'Enseñar a escribir'], 'Persuade.'),
  i('Una receta busca…', 'Dar instrucciones', ['Entretener', 'Opinar', 'Describir un paisaje'], 'Es un texto instructivo.'),
  i('Una carta a un amigo es un texto…', 'Epistolar o personal', ['Científico', 'Instructivo', 'Publicitario'], 'Se escribe a un destinatario conocido.'),
  i('Un texto expositivo…', 'Explica un tema con datos', ['Cuenta una aventura', 'Usa solo rimas', 'Da órdenes siempre'], 'Informa y explica.'),
  i('Una entrevista consiste en…', 'Preguntas y respuestas', ['Un solo párrafo', 'Un poema', 'Una receta'], 'Un entrevistador pregunta y alguien responde.'),
]);

const parrafo = banco([
  i('Un párrafo es…', 'Un conjunto de oraciones sobre una idea', ['Una sola palabra', 'Un título', 'Un signo'], 'Desarrolla una idea principal.'),
  i('Un párrafo termina con…', 'Punto y aparte', ['Coma', 'Dos puntos', 'Nada'], 'El punto y aparte cierra el párrafo.'),
  i('La coherencia en un texto significa que…', 'Las ideas tienen sentido y se relacionan', ['Todas las palabras son largas', 'Hay muchas comas', 'Hay muchos párrafos'], 'Las ideas se conectan lógicamente.'),
  i('La cohesión se logra con…', 'Conectores y referencias', ['Dibujos', 'Mayúsculas', 'Subrayados'], 'Unen las oraciones.'),
  i('¿Cuál es un conector de causa?', 'porque', ['pero', 'luego', 'además'], 'Porque introduce la causa.'),
  i('¿Cuál es un conector de contraste?', 'pero', ['porque', 'también', 'entonces'], 'Pero opone ideas.'),
  i('¿Cuál es un conector de orden?', 'primero', ['porque', 'sin embargo', 'por eso'], 'Primero, luego, finalmente ordenan.'),
  i('La idea principal de un párrafo…', 'Resume de qué trata', ['Es siempre la última palabra', 'No existe', 'Es un número'], 'Los demás datos la apoyan.'),
  i('Concisión significa…', 'Decir lo necesario con pocas palabras', ['Repetir todo', 'Escribir de más', 'Dar vueltas'], 'Evita repeticiones.'),
]);

const lectura = banco([
  i('Una conjetura es…', 'Una idea que supones a partir de pistas', ['Un dato seguro', 'Un título', 'Una moraleja'], 'Por ejemplo, adivinar el final.'),
  i('Una analogía es…', 'Una comparación entre dos cosas', ['Un error', 'Una rima', 'Un resumen'], 'Relaciona por semejanza.'),
  i('La secuencia de los hechos de un cuento es…', 'El orden en que ocurren', ['El título', 'El autor', 'El color de la portada'], 'Inicio, desarrollo y final.'),
  i('El conflicto de una historia es…', 'El problema que viven los personajes', ['El saludo', 'La portada', 'El nombre del autor'], 'Impulsa la trama.'),
  i('Antes de leer, ¿qué ayuda?', 'Recordar lo que ya sabes del tema', ['No mirar el título', 'Leer sin atención', 'Saltarte párrafos'], 'Los conocimientos previos ayudan.'),
  i('Una costumbre de la época en un cuento muestra…', 'Cómo vivía la gente entonces', ['El futuro', 'Una receta', 'La hora'], 'Refleja la vida de otro tiempo.'),
  i('Para saber si una estrategia de lectura funcionó, debes…', 'Comprobar si entendiste el texto', ['No hacer nada', 'Leer más rápido', 'Cambiar de libro siempre'], 'Evalúas tu comprensión.'),
  i('La información explícita de un texto es la que…', 'Está escrita directamente', ['Debes adivinar', 'Se ve en dibujos', 'No existe'], 'Aparece en el texto.'),
  i('La información implícita es la que…', 'Se deduce, no está dicha directamente', ['Está subrayada', 'Aparece en el título', 'Es copiada'], 'Hay que inferirla.'),
]);

const acentuacion = banco([
  i('Una palabra aguda lleva la fuerza en…', 'La última sílaba', ['La primera', 'La penúltima', 'La antepenúltima'], 'Ejemplo: can-ción.'),
  i('Una palabra grave (llana) lleva la fuerza en…', 'La penúltima sílaba', ['La última', 'La antepenúltima', 'Ninguna'], 'Ejemplo: ár-bol.'),
  i('Una palabra esdrújula lleva la fuerza en…', 'La antepenúltima sílaba', ['La última', 'La penúltima', 'La primera siempre'], 'Ejemplo: pá-ja-ro.'),
  i('Las palabras esdrújulas…', 'Siempre llevan tilde', ['Nunca llevan tilde', 'A veces', 'Solo en mayúscula'], 'Ejemplo: teléfono.'),
  i('Una palabra aguda lleva tilde si termina en…', 'n, s o vocal', ['Consonante cualquiera', 'z', 'r'], 'Ejemplos: café, canción, compás.'),
  i('¿Cuál lleva tilde?', 'camión', ['camion', 'camiòn', 'cámion'], 'Aguda terminada en n.'),
  i('¿Cuál lleva tilde?', 'árbol', ['arbol', 'arból', 'arbôl'], 'Grave que no termina en n, s ni vocal.'),
  i('¿Cuál NO lleva tilde?', 'mesa', ['página', 'teléfono', 'canción'], 'Grave terminada en vocal.'),
  i('Una palabra grave lleva tilde si termina en…', 'Consonante distinta de n o s', ['Vocal', 'n', 's'], 'Ejemplos: lápiz, árbol, útil.'),
]);

const puntuacion = banco([
  i('Se escribe mayúscula en…', 'Nombres propios y al inicio de oración', ['Todos los verbos', 'Todos los adjetivos', 'Los días de la semana'], 'Son las normas de las mayúsculas.'),
  i('Los días de la semana y los meses se escriben con…', 'Minúscula inicial', ['Mayúscula siempre', 'Todas mayúsculas', 'Subrayado'], 'lunes, enero.'),
  i('Una abreviatura de "doctor" es…', 'Dr.', ['Dc.', 'Doc', 'Dr'], 'Dr. con punto.'),
  i('Una abreviatura de "página" es…', 'pág.', ['pg', 'p.p', 'pagina'], 'pág.'),
  i('Después de un punto y seguido se escribe…', 'En la misma línea, con mayúscula', ['En otro párrafo', 'Con minúscula', 'Sin espacio'], 'El punto y seguido separa oraciones en un párrafo.'),
  i('Después de un punto y aparte se escribe…', 'En un nuevo párrafo', ['En la misma línea', 'Con minúscula siempre', 'Con coma'], 'Se cambia de renglón.'),
  i('Los dos puntos se usan para…', 'Anunciar una enumeración o una cita', ['Terminar el texto', 'Hacer preguntas', 'Separar sílabas'], 'Ejemplo: Compré: pan, leche y queso.'),
  i('La coma se usa para…', 'Separar elementos de una lista', ['Terminar un párrafo', 'Hacer preguntas', 'Empezar una oración'], 'Pan, leche y huevos.'),
]);

const ortografiaLiteral = banco([
  i('Para el lugar con muchos árboles, ¿cuál se escribe bien?', 'bosque', ['vosque', 'bozque', 'bosqe'], 'Bosque lleva b.'),
  i('Para la acción de mirar con los ojos, ¿cuál se escribe bien?', 'ver', ['ber', 'verr', 'veér'], 'Ver con v.'),
  i('Para quien enseña en una escuela, ¿cuál se escribe bien?', 'maestro', ['maestrro', 'maetro', 'maestto'], 'Se escribe maestro.'),
  i('Para la herramienta que sirve para cortar, ¿cuál se escribe bien?', 'cuchillo', ['cuchiyo', 'cuchillio', 'kuchillo'], 'Lleva ll.'),
  i('Para el ave que vuela muy alto, ¿cuál se escribe bien?', 'águila', ['aguila', 'águilla', 'aguíla'], 'Es esdrújula y lleva tilde.'),
  i('Se escribe con z o c: "feli_idad"', 'c', ['z', 's', 'x'], 'Felicidad se escribe con c.'),
  i('Se escribe con h: "___ermano"', 'h', ['j', 'g', 'v'], 'Hermano lleva h inicial.'),
  i('Se escribe con j o g: "co_er" (tomar algo)', 'g', ['j', 'x', 'h'], 'Coger lleva g.'),
  i('Se escribe con s o z: "abra_o"', 'z', ['s', 'c', 'x'], 'Abrazo lleva z.'),
]);

/* ═══════════════════════════ CIENCIAS ═══════════════════════════ */

const pubertad = banco([
  i('La pubertad es…', 'Una etapa de cambios del cuerpo y las emociones', ['Una enfermedad', 'Una estación del año', 'Un tipo de alimento'], 'Es una etapa normal del crecimiento.'),
  i('Durante la pubertad el cuerpo…', 'Cambia y crece rápidamente', ['No cambia', 'Deja de crecer para siempre', 'Se enferma siempre'], 'Aparecen cambios físicos.'),
  i('¿Qué hábito ayuda en la pubertad?', 'Una buena higiene personal', ['No bañarse', 'No dormir', 'No comer'], 'El aseo es muy importante.'),
  i('Si tienes dudas sobre los cambios de tu cuerpo, lo mejor es…', 'Preguntar a un adulto de confianza o a un profesional de salud', ['No preguntar', 'Buscar rumores', 'Burlarte de otros'], 'Así recibes información correcta.'),
  i('El respeto al cuerpo propio y ajeno significa…', 'Cuidarlo y no permitir que nos toquen sin permiso', ['Burlarnos', 'Compararnos', 'Ocultar problemas'], 'Nadie debe tocarte si no quieres.'),
  i('Si alguien te toca o te hace sentir incómodo, debes…', 'Decir no y contárselo a un adulto de confianza', ['Guardar el secreto', 'Quedarte callado', 'Culparte'], 'Pedir ayuda protege.'),
  i('Todas las personas merecen…', 'Respeto sin importar su cuerpo o su forma de ser', ['Burlas', 'Rechazo', 'Exclusión'], 'La diversidad merece respeto.'),
  i('El sexo biológico se refiere a…', 'Características del cuerpo', ['Gustos musicales', 'La ropa', 'El idioma'], 'Es la parte biológica; el género incluye aspectos sociales y culturales.'),
]);

const urinario = banco([
  i('El sistema urinario sirve para…', 'Eliminar desechos líquidos del cuerpo', ['Respirar', 'Digerir', 'Mover el cuerpo'], 'Elimina la orina.'),
  i('¿Qué órganos filtran la sangre y producen la orina?', 'Los riñones', ['Los pulmones', 'El estómago', 'El corazón'], 'Hay dos riñones.'),
  i('¿Dónde se almacena la orina?', 'En la vejiga', ['En el estómago', 'En el hígado', 'En el pulmón'], 'La vejiga guarda la orina.'),
  i('¿Qué conducto lleva la orina de los riñones a la vejiga?', 'Los uréteres', ['La tráquea', 'El esófago', 'Las arterias'], 'Son dos uréteres.'),
  i('¿Qué conducto expulsa la orina?', 'La uretra', ['El uréter', 'La tráquea', 'El intestino'], 'La uretra la saca del cuerpo.'),
  i('Para cuidar los riñones, debemos…', 'Tomar suficiente agua', ['No tomar agua', 'Comer mucha sal', 'Aguantar siempre'], 'El agua ayuda a filtrar.'),
  i('La excreción es…', 'La eliminación de desechos', ['La respiración', 'La digestión', 'El sueño'], 'Es la salida de desechos.'),
  i('El color muy oscuro de la orina puede indicar…', 'Poca hidratación', ['Mucha energía', 'Buen sueño', 'Buen ánimo'], 'Conviene tomar más agua.'),
]);

const biodiversidad = banco([
  i('Los animales con columna vertebral se llaman…', 'Vertebrados', ['Invertebrados', 'Vegetales', 'Minerales'], 'Tienen esqueleto con columna.'),
  i('¿Cuál es un invertebrado?', 'La mariposa', ['El perro', 'El pez', 'La rana'], 'No tiene columna vertebral.'),
  i('Los mamíferos se caracterizan porque…', 'Tienen pelo y amamantan a sus crías', ['Ponen huevos siempre', 'Tienen escamas', 'No respiran'], 'Ejemplo: perros, monos, perezosos.'),
  i('Las aves tienen…', 'Plumas y pico', ['Pelo', 'Escamas', 'Caparazón'], 'Ejemplo: lapas, tucanes.'),
  i('Los anfibios, como la rana, viven…', 'En el agua y en la tierra', ['Solo en el aire', 'Solo en el desierto', 'Solo en el mar'], 'Anfibio significa doble vida.'),
  i('Un ejemplo de interdependencia entre seres vivos es…', 'Las abejas polinizan las flores', ['La piedra rueda', 'El agua hierve', 'El aire sopla'], 'Cada especie necesita de las otras.'),
  i('Usar racionalmente la flora y la fauna significa…', 'Aprovecharlas sin acabarlas', ['Cazar todo lo que se pueda', 'Talar sin control', 'Ignorarlas'], 'Se conserva para el futuro.'),
  i('Las plantas se clasifican, entre otras formas, en…', 'Con flor y sin flor', ['Pequeñas y rojas', 'Rápidas y lentas', 'Ruidosas y silenciosas'], 'Hay plantas con flores y sin flores.'),
]);

const energiaTipos = banco([
  i('La energía que producen el Sol y un bombillo es…', 'Luminosa', ['Química', 'Mecánica', 'Sonora'], 'La luz es energía luminosa.'),
  i('La energía del movimiento es…', 'Mecánica o cinética', ['Térmica', 'Química', 'Luminosa'], 'Se relaciona con el movimiento.'),
  i('La energía de los alimentos y de la gasolina es…', 'Química', ['Eólica', 'Sonora', 'Solar'], 'Está guardada en las sustancias.'),
  i('La energía del calor es…', 'Térmica', ['Sonora', 'Luminosa', 'Eólica'], 'Se relaciona con la temperatura.'),
  i('Un panel solar transforma…', 'Luz solar en electricidad', ['Electricidad en luz', 'Agua en vapor', 'Calor en sonido'], 'Es una transformación de energía.'),
  i('Una licuadora transforma…', 'Energía eléctrica en energía de movimiento', ['Luz en calor', 'Calor en luz', 'Sonido en electricidad'], 'Mueve las cuchillas.'),
  i('La energía del viento se llama…', 'Eólica', ['Solar', 'Hidráulica', 'Química'], 'Se usa en parques eólicos.'),
  i('Una planta hidroeléctrica usa la energía…', 'Del agua en movimiento', ['Del carbón', 'Del viento', 'De los volcanes'], 'Costa Rica genera mucha electricidad así.'),
  i('Una transformación de energía en una vela es…', 'Química a luz y calor', ['Eléctrica a sonido', 'Solar a química', 'Mecánica a química'], 'Al quemarse produce luz y calor.'),
]);

const energiaEficiente = banco([
  i('Usar eficientemente la energía significa…', 'Aprovecharla sin desperdiciarla', ['Gastar más', 'No usarla nunca', 'Dejar todo encendido'], 'Se logra el mismo resultado con menos energía.'),
  i('¿Qué bombillo gasta menos energía?', 'LED', ['Incandescente', 'De velas', 'De querosén'], 'El LED es más eficiente.'),
  i('Para ahorrar electricidad, debemos…', 'Apagar luces y aparatos que no usamos', ['Dejar todo encendido', 'Usar más aparatos', 'Abrir la refrigeradora'], 'Evita desperdicio.'),
  i('Una fuente de energía renovable es…', 'La solar', ['El petróleo', 'El carbón', 'La gasolina'], 'Se renueva de manera natural.'),
  i('Una fuente de energía no renovable es…', 'El petróleo', ['El sol', 'El viento', 'El agua de ríos'], 'Se agota con el tiempo.'),
  i('Secar la ropa al sol en lugar de usar secadora…', 'Ahorra energía', ['Gasta más energía', 'Contamina más', 'No sirve'], 'Aprovecha la energía solar.'),
  i('Usar el transporte público ayuda a…', 'Gastar menos combustible por persona', ['Gastar más combustible', 'Aumentar el humo', 'Hacer más ruido'], 'Muchas personas comparten un viaje.'),
  i('Un electrodoméstico eficiente…', 'Usa menos energía para hacer lo mismo', ['Usa más energía', 'No funciona', 'Es más caro siempre'], 'Eso ahorra en la factura.'),
]);

const agentesRelieve = banco([
  i('Un agente interno que modifica el relieve es…', 'Un volcán', ['La lluvia', 'El viento', 'Un río'], 'Los agentes internos vienen del interior de la Tierra.'),
  i('Un agente externo que modifica el relieve es…', 'El agua', ['Un sismo', 'Un volcán', 'El magma'], 'Actúa desde la superficie.'),
  i('La erosión es…', 'El desgaste y arrastre de las rocas y el suelo', ['La formación de nubes', 'La caída de un meteorito', 'El nacimiento de un volcán'], 'La causan el agua, el viento y el hielo.'),
  i('Un sismo ocurre por…', 'El movimiento de las placas', ['El viento', 'La lluvia', 'La marea'], 'Las placas tectónicas se mueven.'),
  i('Un beneficio de los volcanes es…', 'Suelos fértiles', ['Más basura', 'Más ruido', 'Menos plantas'], 'Las cenizas enriquecen el suelo.'),
  i('Los ríos con el tiempo pueden…', 'Formar valles', ['Crear volcanes', 'Mover placas', 'Apagar el sol'], 'Erosionan el terreno.'),
  i('El viento puede modificar el relieve en…', 'Las dunas de arena', ['Los volcanes', 'Las placas', 'Los sismos'], 'Mueve la arena.'),
  i('Para estar preparados ante un sismo conviene…', 'Tener un plan familiar y una zona segura', ['Ignorarlo', 'Correr al azar', 'Esconderse bajo una ventana'], 'Prepararse salva vidas.'),
]);

const astronomia = banco([
  i('¿Cuántos planetas tiene el Sistema Solar?', 'Ocho', ['Nueve', 'Siete', 'Diez'], 'Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.'),
  i('¿Cuál es el planeta más cercano al Sol?', 'Mercurio', ['Venus', 'Marte', 'Júpiter'], 'Mercurio es el primero.'),
  i('¿Cuál es el planeta más grande?', 'Júpiter', ['Saturno', 'Tierra', 'Marte'], 'Júpiter es gigante.'),
  i('¿Qué es el Sol?', 'Una estrella', ['Un planeta', 'Un satélite', 'Un cometa'], 'Es el centro del Sistema Solar.'),
  i('¿En qué galaxia está el Sistema Solar?', 'La Vía Láctea', ['Andrómeda', 'La Osa Mayor', 'Orión'], 'La Vía Láctea es nuestra galaxia.'),
  i('¿Quién fue el primer ser humano en el espacio?', 'Yuri Gagarin', ['Neil Armstrong', 'Galileo', 'Chang-Díaz'], 'Lo hizo en 1961.'),
  i('¿En qué año llegó el ser humano a la Luna?', '1969', ['1957', '1985', '2001'], 'Fue con el Apolo 11.'),
  i('¿Quién es un astronauta costarricense?', 'Franklin Chang-Díaz', ['Neil Armstrong', 'Yuri Gagarin', 'Buzz Aldrin'], 'Participó en siete misiones espaciales.'),
  i('Galileo Galilei usó el telescopio para…', 'Observar los astros', ['Medir el tiempo', 'Navegar', 'Pesar planetas'], 'Descubrió lunas de Júpiter.'),
]);

/* ═══════════════════════════ ESTUDIOS SOCIALES ═══════════════════════════ */

const tiempoHistorico = banco([
  i('Una década tiene…', '10 años', ['100 años', '1 000 años', '5 años'], 'Década: 10 años.'),
  i('Un siglo tiene…', '100 años', ['10 años', '1 000 años', '50 años'], 'Siglo: 100 años.'),
  i('Un milenio tiene…', '1 000 años', ['100 años', '10 años', '500 años'], 'Milenio: mil años.'),
  i('El año 1821 pertenece al siglo…', 'XIX', ['XVIII', 'XX', 'XVII'], 'El siglo XIX va de 1801 a 1900.'),
  i('El año 1502 pertenece al siglo…', 'XVI', ['XV', 'XVII', 'XIV'], 'El siglo XVI va de 1501 a 1600.'),
  i('¿Qué significa a. C.?', 'Antes de Cristo', ['Años cumplidos', 'Año corriente', 'Antes de la Colonia'], 'Se usa en fechas muy antiguas.'),
  i('Una línea de tiempo sirve para…', 'Ordenar hechos en el tiempo', ['Medir distancias', 'Dibujar mapas', 'Calcular áreas'], 'Muestra el orden de los hechos.'),
  i('Las civilizaciones antiguas de Costa Rica pertenecen a la historia…', 'Antigua o precolombina', ['Moderna', 'Contemporánea', 'Futura'], 'Es la historia anterior a la llegada de los europeos.'),
]);

const pueblosActuales = banco([
  i('¿Cuántos pueblos indígenas hay en Costa Rica?', 'Ocho', ['Tres', 'Doce', 'Veinte'], 'Hay ocho pueblos indígenas.'),
  i('¿Cuál es un pueblo indígena de Costa Rica?', 'Cabécar', ['Azteca', 'Maya de Yucatán', 'Inca'], 'Los cabécares viven en Talamanca.'),
  i('¿Cuál pueblo indígena vive en Guatuso?', 'Maleku', ['Bribri', 'Ngäbe', 'Chorotega'], 'Los maleku viven en el norte.'),
  i('¿Qué pueblo vive en la zona sur, cerca de Panamá?', 'Ngäbe', ['Maleku', 'Huetar', 'Chorotega'], 'Los ngäbe viven en la zona sur.'),
  i('La cosmovisión de un pueblo es…', 'Su forma de ver y entender el mundo', ['Su comida solamente', 'Su ropa', 'Su ciudad'], 'Incluye sus creencias y tradiciones.'),
  i('El arte de los pueblos originarios incluye…', 'Cerámica, tejidos y esculturas de piedra', ['Rascacielos', 'Robots', 'Fotografía digital'], 'Son manifestaciones artísticas.'),
  i('¿Qué fueron las esferas de piedra?', 'Obras de los pueblos del sur, del Diquís', ['Juguetes modernos', 'Bolas de nieve', 'Meteoritos'], 'Son patrimonio de la humanidad.'),
  i('Las lenguas indígenas que todavía se hablan, como el bribri…', 'Son parte de nuestra identidad', ['Ya no existen', 'No se pueden escribir', 'No tienen valor'], 'Debemos respetarlas y protegerlas.'),
]);

const intercultural = banco([
  i('Una sociedad intercultural es aquella donde…', 'Conviven personas de distintas culturas', ['Todos son iguales', 'Solo hay una lengua', 'No hay respeto'], 'Se respetan y comparten culturas.'),
  i('Una sociedad multiétnica es…', 'Una con varios grupos étnicos', ['Una sin gente', 'Una de un solo grupo', 'Una muy pequeña'], 'Reúne diferentes etnias.'),
  i('Una sociedad plurilingüe es…', 'Una donde se hablan varias lenguas', ['Una sin idioma', 'Una que solo habla español', 'Una que no escribe'], 'Hay muchas lenguas.'),
  i('Las personas afrocostarricenses llegaron en gran número a…', 'Limón', ['Guanacaste', 'Alajuela', 'Cartago'], 'Trabajaron en la construcción del ferrocarril.'),
  i('El criollo limonense es…', 'Una lengua hablada en la costa caribeña', ['Un baile', 'Una comida', 'Un mapa'], 'Es parte de la identidad afrocostarricense.'),
  i('Los inmigrantes de origen chino llegaron a Costa Rica…', 'En el siglo XIX para trabajar', ['En 1502', 'En 1900 a nadar', 'En el siglo XXI'], 'Participaron en obras del ferrocarril.'),
  i('Un aporte de las culturas a la identidad nacional es…', 'La música, la comida y las tradiciones', ['Solo los edificios', 'Solo el clima', 'Ninguno'], 'Todos los grupos aportan.'),
  i('Para convivir en una sociedad diversa debemos…', 'Respetar las diferencias', ['Burlarnos', 'Ignorar a los demás', 'Excluir'], 'El respeto fortalece la convivencia.'),
]);

const colonia = banco([
  i('¿En qué año llegó Cristóbal Colón a Costa Rica?', '1502', ['1492', '1821', '1948'], 'Llegó en su cuarto viaje.'),
  i('La conquista española de Costa Rica fue…', 'Lenta y difícil', ['Muy rápida', 'Sin resistencia', 'Pacífica siempre'], 'Los pueblos originarios resistieron.'),
  i('¿Quién fundó la ciudad de Cartago en 1563?', 'Juan Vázquez de Coronado', ['Juan Santamaría', 'Cristóbal Colón', 'Rafael Obregón'], 'Cartago fue la capital colonial.'),
  i('Durante la Colonia, la economía de Costa Rica era…', 'De subsistencia y pobre', ['Muy rica por el oro', 'Industrial', 'De exportación de tecnología'], 'Había pocas riquezas y la gente cultivaba para vivir.'),
  i('¿Qué fue la encomienda?', 'Un sistema en el que los indígenas debían trabajar o tributar a un español', ['Una escuela', 'Un mercado', 'Una iglesia'], 'Fue un sistema de dominación.'),
  i('Un producto importante de la Colonia en Costa Rica fue…', 'El cacao', ['El petróleo', 'El banano', 'El acero'], 'Sobre todo en el Caribe.'),
  i('En la Colonia, las clases sociales se diferenciaban por…', 'El origen y el color de piel', ['La edad', 'El deporte', 'El idioma'], 'Esto generó discriminación.'),
  i('En la Colonia, los pueblos originarios y los esclavizados…', 'Sufrieron discriminación', ['Gobernaron', 'Fueron dueños de tierras', 'Eran los más ricos'], 'No tenían los mismos derechos.'),
  i('Las mujeres de la época colonial…', 'Tenían menos derechos', ['Eran gobernadoras', 'Votaban', 'Eran dueñas de todo'], 'Había dominación sobre la mujer.'),
]);

const independencia = banco([
  i('¿Qué día se celebra la Independencia de Costa Rica?', '15 de setiembre', ['25 de julio', '1 de diciembre', '11 de abril'], 'Se firmó el acta en 1821.'),
  i('¿Cómo se enteró Costa Rica de su independencia?', 'Por una carta que llegó desde Nicaragua', ['Por teléfono', 'Por radio', 'Por periódico digital'], 'La noticia llegó en octubre de 1821.'),
  i('El Pacto de Concordia de 1821 fue…', 'Un acuerdo basado en el diálogo para organizar el nuevo Estado', ['Una guerra', 'Un tratado con España', 'Una ley de tránsito'], 'Es la base de la vida independiente.'),
  i('¿Qué se celebra el 25 de julio?', 'La Anexión del Partido de Nicoya', ['La Independencia', 'El Día del Ambiente', 'El Día del Padre'], 'Guanacaste se anexó en 1824.'),
  i('¿Por qué es importante la independencia?', 'Porque Costa Rica empezó a gobernarse a sí misma', ['Porque llegó el ferrocarril', 'Porque cambió el clima', 'Porque se hizo el mapa'], 'Se inició la vida independiente.'),
  i('Negociar y dialogar para llegar a acuerdos fue la base de…', 'El Pacto de Concordia', ['La guerra civil', 'La conquista', 'La Campaña'], 'Fue una forma pacífica de organizar el país.'),
  i('Al Partido de Nicoya hoy lo conocemos como…', 'Guanacaste', ['Limón', 'Puntarenas', 'Cartago'], 'Se anexó a Costa Rica en 1824.'),
  i('Una consecuencia de la anexión del Partido de Nicoya fue…', 'Ampliar el territorio del país', ['Reducir el territorio', 'Cambiar el idioma', 'Cerrar las escuelas'], 'Guanacaste pasó a ser parte de Costa Rica.'),
]);

const simbolos = banco([
  i('Los símbolos patrios de Costa Rica incluyen…', 'Escudo, bandera e himno nacional', ['Solo la bandera', 'Solo el himno', 'Un mapa y un reloj'], 'Representan la identidad nacional.'),
  i('Las siete estrellas del escudo representan…', 'Las siete provincias', ['Los siete días', 'Los siete mares', 'Los siete volcanes'], 'Costa Rica tiene siete provincias.'),
  i('¿Qué colores tiene la bandera?', 'Azul, blanco y rojo', ['Verde, blanco y rojo', 'Azul y amarillo', 'Negro y rojo'], 'Son azul, blanco y rojo.'),
  i('¿Quién escribió la letra del Himno Nacional?', 'José María Zeledón', ['Manuel María Gutiérrez', 'Juan Mora', 'Pío Fernández'], 'Zeledón escribió la letra actual.'),
  i('¿Quién compuso la música del Himno Nacional?', 'Manuel María Gutiérrez', ['José María Zeledón', 'Juan Santamaría', 'José Figueres'], 'Gutiérrez compuso la música.'),
  i('La bandera actual fue adoptada en…', '1848', ['1821', '1948', '1502'], 'Durante el gobierno de José María Castro Madriz.'),
  i('El escudo muestra…', 'Volcanes, dos océanos y barcos', ['Montañas nevadas', 'Un desierto', 'Un castillo'], 'Representa la geografía del país.'),
  i('Los símbolos nacionales sirven para…', 'Fortalecer nuestra identidad', ['Decorar solamente', 'Dividir al país', 'No tienen función'], 'Unen a las personas.'),
]);

/* ═══════════════════════════ LISTA ═══════════════════════════ */

export const TEMAS_QUINTO: Tema[] = [
  tema('matematica', 'operaciones', '🧮', 'Operaciones combinadas', 'El orden de las operaciones', ['operaciones combinadas', 'jerarquia', 'parentesis', 'orden', 'suma', 'resta', 'multiplicacion', 'division'], operaciones),
  tema('matematica', 'distributiva', '🧩', 'Propiedad distributiva', 'Multiplicar una suma', ['distributiva', 'propiedad', 'multiplicacion', 'suma', 'parentesis'], distributiva),
  tema('matematica', 'divisores', '🔟', 'Múltiplos, divisores, pares e impares', 'Relaciones entre números', ['multiplos', 'divisores', 'pares', 'impares', 'factores'], divisoresMultiplos),
  tema('matematica', 'divisibilidad', '✅', 'Reglas de divisibilidad', 'Del 2, 3, 5 y 10', ['divisibilidad', 'divisible', 'reglas', 'entre 2', 'entre 3', 'entre 5', 'entre 10'], divisibilidad),
  tema('matematica', 'problemas', '🧠', 'Problemas con varias operaciones', 'Resolver y plantear', ['problemas', 'operaciones', 'plantear', 'resolver', 'dinero', 'compras'], problemas),
  tema('matematica', 'estadistica', '📊', 'Promedio y mediana', 'Resumir datos', ['estadistica', 'promedio', 'media', 'mediana', 'moda', 'datos'], estadistica),
  tema('matematica', 'geometria', '📐', 'Ángulos y polígonos', 'Suma de ángulos y polígonos regulares', ['geometria', 'angulos', 'triangulo', 'poligono', 'hexagono', 'octagono', 'perimetro', 'circulo'], geometria),
  tema('matematica', 'medidas', '📏', 'Medidas y conversiones', 'Km, m, cm, mm, L, kg y tiempo', ['medidas', 'conversiones', 'kilometro', 'metro', 'milimetro', 'litro', 'kilogramo', 'horas', 'tonelada'], medidas),
  tema('matematica', 'probabilidad', '🎲', 'Probabilidad', 'Qué tan probable es algo', ['probabilidad', 'azar', 'dado', 'moneda', 'ruleta', 'seguro', 'imposible'], probabilidad),

  tema('espanol', 'generos', '📚', 'Géneros literarios', 'Cuento, poema, fábula, leyenda y más', ['generos literarios', 'cuento', 'poema', 'fabula', 'leyenda', 'novela', 'teatro', 'verso', 'estrofa', 'rima'], generos),
  tema('espanol', 'textos', '✉️', 'Tipos de texto y comunicación', 'Emisor, receptor e intención', ['tipos de texto', 'emisor', 'receptor', 'intencion', 'noticia', 'anuncio', 'receta', 'carta', 'entrevista'], textos),
  tema('espanol', 'parrafo', '🧱', 'El párrafo: coherencia y cohesión', 'Conectores y claridad', ['parrafo', 'coherencia', 'cohesion', 'conectores', 'idea principal', 'concision'], parrafo),
  tema('espanol', 'lectura', '🔎', 'Comprender lo que lees', 'Conjeturas, secuencia y conflicto', ['lectura', 'conjeturas', 'analogias', 'secuencia', 'conflicto', 'costumbres', 'inferencia', 'explicita', 'implicita'], lectura),
  tema('espanol', 'acentuacion', '´', 'Acentuación', 'Agudas, graves y esdrújulas', ['acentuacion', 'tilde', 'agudas', 'graves', 'llanas', 'esdrujulas', 'silaba tonica'], acentuacion),
  tema('espanol', 'puntuacion', '❓', 'Mayúsculas, abreviaturas y puntuación', 'Ortografía puntual', ['puntuacion', 'mayusculas', 'abreviaturas', 'punto', 'coma', 'dos puntos', 'punto y aparte'], puntuacion),
  tema('espanol', 'ortografia', '🔡', 'Ortografía de letras', 'c, s, z, h, j, g, b y v', ['ortografia', 'ortografia literal', 'h', 'c', 's', 'z', 'j', 'g', 'b', 'v'], ortografiaLiteral),

  tema('ciencias', 'pubertad', '🌱', 'Pubertad y cuidado del cuerpo', 'Cambios, respeto y protección', ['pubertad', 'cambios', 'cuerpo', 'higiene', 'respeto', 'sistema reproductor', 'prevencion', 'sexualidad'], pubertad),
  tema('ciencias', 'urinario', '💧', 'Sistema urinario', 'Riñones, vejiga y excreción', ['urinario', 'rinones', 'vejiga', 'excrecion', 'orina', 'ureteres', 'uretra'], urinario),
  tema('ciencias', 'biodiversidad', '🦜', 'Clasificar seres vivos', 'Vertebrados, invertebrados e interdependencia', ['biodiversidad', 'vertebrados', 'invertebrados', 'mamiferos', 'aves', 'anfibios', 'flora', 'fauna', 'clasificar'], biodiversidad),
  tema('ciencias', 'energia-tipos', '⚡', 'Tipos de energía y transformaciones', 'Luminosa, térmica, mecánica y más', ['energia', 'tipos', 'luminosa', 'termica', 'mecanica', 'quimica', 'electrica', 'eolica', 'transformacion'], energiaTipos),
  tema('ciencias', 'energia-eficiente', '💡', 'Uso eficiente de la energía', 'Ahorrar y usar energías renovables', ['energia', 'ahorro', 'eficiente', 'renovable', 'led', 'solar', 'electricidad'], energiaEficiente),
  tema('ciencias', 'agentes-relieve', '🏔️', 'Cómo cambia el relieve', 'Agentes internos y externos', ['relieve', 'agentes internos', 'agentes externos', 'erosion', 'volcan', 'sismo', 'placas', 'viento', 'agua'], agentesRelieve),
  tema('ciencias', 'astronomia', '🚀', 'El Universo y la exploración espacial', 'Sistema Solar y astronomía', ['universo', 'sistema solar', 'planetas', 'astronomia', 'telescopio', 'luna', 'galaxia', 'espacio', 'astronauta'], astronomia),

  tema('sociales', 'tiempo-historico', '⏳', 'Tiempo histórico', 'Décadas, siglos y líneas de tiempo', ['tiempo historico', 'decada', 'siglo', 'milenio', 'linea de tiempo', 'a. c.', 'historia antigua'], tiempoHistorico),
  tema('sociales', 'pueblos-actuales', '🪶', 'Pueblos originarios hoy', 'Los ocho pueblos indígenas', ['pueblos indigenas', 'bribri', 'cabecar', 'maleku', 'ngabe', 'brunca', 'teribe', 'huetar', 'chorotega', 'cosmovision', 'esferas de piedra'], pueblosActuales),
  tema('sociales', 'intercultural', '🌎', 'Una sociedad intercultural', 'Culturas, lenguas y aportes', ['intercultural', 'multietnica', 'plurilingue', 'afrocostarricense', 'chino', 'inmigrantes', 'criollo limonense', 'identidad'], intercultural),
  tema('sociales', 'colonia', '🏰', 'Conquista y Colonia', 'El contacto, la sociedad colonial y sus problemas', ['colonia', 'conquista', 'colon', 'cartago', 'encomienda', 'cacao', 'esclavitud', 'discriminacion', 'espanoles'], colonia),
  tema('sociales', 'independencia', '🕊️', 'Pacto de Concordia y Anexión', 'Primeros pasos de la vida independiente', ['independencia', 'pacto de concordia', 'anexion', 'nicoya', 'guanacaste', '1821', '1824', 'dialogo'], independencia),
  tema('sociales', 'simbolos', '🇨🇷', 'Escudo, bandera e himno', 'Símbolos de la identidad nacional', ['simbolos patrios', 'escudo', 'bandera', 'himno nacional', 'zeledon', 'identidad', 'estrellas'], simbolos),
];

export const LECCIONES_QUINTO: Record<string, Leccion> = {
  'm5-operaciones': L('En las operaciones combinadas se hace primero lo que está entre paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.', ['2 + 3 × 4 = 2 + 12 = 14.', '(2 + 3) × 4 = 5 × 4 = 20.', 'Si no hay paréntesis, multiplica antes de sumar.'], 'Calcula 5 + 2 × 6 y (5 + 2) × 6 y compara.'),
  'm5-distributiva': L('La propiedad distributiva dice que multiplicar una suma es multiplicar cada sumando: a × (b + c) = a × b + a × c.', ['6 × 12 = 6 × 10 + 6 × 2 = 72.', 'Sirve para hacer cálculos mentales.', 'No cambia el resultado.'], 'Calcula 7 × 13 separando 13 como 10 + 3.'),
  'm5-divisores': L('Un divisor de un número lo divide exactamente. Un múltiplo se obtiene al multiplicarlo. Los pares son divisibles entre 2.', ['Divisores de 12: 1, 2, 3, 4, 6 y 12.', 'Múltiplos de 5: 5, 10, 15, 20…', 'El 1 divide a todos los números.'], 'Escribe todos los divisores de 18 y 24.'),
  'm5-divisibilidad': L('Hay reglas para saber si un número se divide exactamente sin hacer la división.', ['Entre 2: termina en 0, 2, 4, 6 u 8.', 'Entre 3: la suma de sus cifras es múltiplo de 3.', 'Entre 5: termina en 0 o 5. Entre 10: termina en 0.'], 'Aplica las reglas al número 135 y a tu número de casa.'),
  'm5-problemas': L('Para resolver problemas: lee, identifica los datos, elige las operaciones, resuelve y comprueba.', ['Usa el orden de las operaciones.', 'Revisa si la respuesta tiene sentido.', 'Los problemas pueden mezclar sumas, restas, multiplicaciones y divisiones.'], 'Inventa un problema con compras de cuadernos y descuento.'),
  'm5-estadistica': L('El promedio suma todos los datos y divide entre la cantidad. La mediana es el dato del medio al ordenar.', ['Promedio de 6, 8 y 10: (6+8+10) ÷ 3 = 8.', 'Mediana de 3, 5, 9, 11, 14: 9.', 'La moda es el dato más frecuente.'], 'Calcula el promedio de tus últimas cinco notas.'),
  'm5-geometria': L('Los ángulos se clasifican en agudos, rectos, obtusos y llanos. Los ángulos de un triángulo suman 180° y los de un cuadrilátero 360°.', ['Si dos ángulos de un triángulo miden 60° y 70°, el tercero mide 50°.', 'Un polígono regular tiene lados y ángulos iguales.', 'Perímetro es la suma de los lados.'], 'Dibuja un triángulo, mide sus ángulos y suma.'),
  'm5-medidas': L('Para convertir unidades se multiplica o divide por 10, 100, 1 000, 60 o 24.', ['1 km = 1 000 m; 1 m = 100 cm; 1 cm = 10 mm.', '1 L = 1 000 mL; 1 kg = 1 000 g; 1 tonelada = 1 000 kg.', '1 hora = 60 minutos; 1 día = 24 horas.'], 'Convierte 3,5 km a metros mentalmente.'),
  'm5-probabilidad': L('La probabilidad dice qué tan posible es que algo ocurra: va de 0 (imposible) a 1 (seguro).', ['Moneda: cara tiene probabilidad de 1 de 2.', 'Dado: salir par es 3 de 6.', 'Si hay más bolitas de un color, es más probable sacarlo.'], 'Lanza un dado 30 veces y anota cuántas veces sale cada número.'),

  'e5-generos': L('Los géneros literarios son el narrativo (cuento, novela, fábula, leyenda), el lírico (poema) y el dramático (teatro).', ['La fábula termina con una moraleja.', 'El poema tiene versos, estrofas y rima.', 'El teatro se escribe para ser representado.'], 'Lee un cuento y una fábula y compara cómo terminan.'),
  'e5-textos': L('Cada texto tiene un emisor, un receptor y una intención: informar, convencer, entretener o instruir.', ['Noticia: informar. Anuncio: convencer.', 'Receta: instruir. Cuento: entretener.', 'La entrevista usa preguntas y respuestas.'], 'Escribe un anuncio para vender tu juguete favorito.'),
  'e5-parrafo': L('Un párrafo desarrolla una idea. Debe ser coherente (ideas lógicas) y cohesionado (conectores).', ['Conectores: porque, pero, además, primero.', 'Termina con punto y aparte.', 'Sé conciso: di lo necesario con pocas palabras.'], 'Escribe un párrafo de cinco oraciones sobre tu escuela con conectores.'),
  'e5-lectura': L('Al leer hacemos conjeturas, relacionamos con lo que ya sabemos y seguimos la secuencia de los hechos.', ['Información explícita: está escrita. Implícita: se deduce.', 'El conflicto es el problema de la historia.', 'Las costumbres muestran cómo vivía la gente.'], 'Lee un cuento y escribe cuál es el conflicto y cómo termina.'),
  'e5-acentuacion': L('Según dónde cae la fuerza de la voz, las palabras son agudas, graves o esdrújulas.', ['Aguda: última sílaba (canción) y lleva tilde si termina en n, s o vocal.', 'Grave: penúltima (árbol) y lleva tilde si no termina en n, s o vocal.', 'Esdrújula: antepenúltima (teléfono) y siempre lleva tilde.'], 'Clasifica diez palabras de tu libro como agudas, graves o esdrújulas.'),
  'e5-puntuacion': L('Usamos mayúsculas al iniciar y en nombres propios, y puntos y comas para organizar. Las abreviaturas acortan palabras.', ['Días y meses van con minúscula.', 'Punto y seguido: misma línea. Punto y aparte: nuevo párrafo.', 'Dr., pág., Sra. son abreviaturas.'], 'Copia un párrafo y corrígele la puntuación.'),
  'e5-ortografia': L('Algunas palabras se escriben con c, s, z, h, j, g, b, v o ll según su regla.', ['Felicidad con c; hermano con h.', 'Abrazo con z; coger con g.', 'Consulta el diccionario si dudas.'], 'Busca cinco palabras con h y cinco con v y escríbelas.'),

  'c5-pubertad': L('La pubertad es una etapa de cambios del cuerpo y las emociones. Es normal y todas las personas la viven.', ['Cuida tu higiene personal.', 'Si tienes dudas, pregunta a un adulto de confianza o a un profesional de salud.', 'Nadie debe tocarte sin tu permiso; si pasa, cuéntalo a un adulto.'], 'Anota quién es tu adulto de confianza.'),
  'c5-urinario': L('El sistema urinario elimina desechos líquidos. Los riñones filtran la sangre y producen orina, que va por los uréteres a la vejiga y sale por la uretra.', ['Toma suficiente agua.', 'Excreción: eliminar desechos.', 'La orina muy oscura puede indicar poca agua.'], 'Cuenta cuántos vasos de agua tomas en un día.'),
  'c5-biodiversidad': L('Los seres vivos se clasifican por sus características. Dependen unos de otros.', ['Vertebrados (con columna) e invertebrados.', 'Mamíferos, aves, reptiles, anfibios y peces.', 'Las abejas polinizan; todos dependemos de las plantas.'], 'Clasifica diez animales que conozcas.'),
  'c5-energia-tipos': L('La energía se presenta de varias formas y se transforma.', ['Luminosa, térmica, mecánica, química, eléctrica, sonora.', 'Panel solar: luz → electricidad.', 'Licuadora: electricidad → movimiento.'], 'Identifica en tu casa dos transformaciones de energía.'),
  'c5-energia-eficiente': L('Usar la energía eficientemente es lograr lo mismo gastando menos.', ['Apaga luces y aparatos.', 'Usa bombillos LED.', 'Prefiere energías renovables: sol, viento y agua.'], 'Apaga todo lo que no uses durante un día.'),
  'c5-agentes-relieve': L('El relieve cambia por agentes internos (volcanes, sismos) y agentes externos (agua, viento, hielo).', ['Los sismos ocurren por el movimiento de las placas.', 'La erosión desgasta y arrastra rocas y suelo.', 'Los volcanes enriquecen el suelo, pero hay que estar preparados.'], 'Haz un plan familiar ante un sismo.'),
  'c5-astronomia': L('El Sistema Solar tiene al Sol y ocho planetas, y está en la galaxia Vía Láctea.', ['Mercurio es el más cercano y Júpiter el más grande.', 'Gagarin (1961) fue el primer humano en el espacio; el Apolo 11 llegó a la Luna en 1969.', 'Franklin Chang-Díaz es un astronauta costarricense.'], 'Dibuja el Sistema Solar con los planetas en orden.'),

  's5-tiempo-historico': L('El tiempo histórico se mide en décadas (10 años), siglos (100) y milenios (1 000).', ['El año 1821 es del siglo XIX.', 'a. C. significa antes de Cristo.', 'Una línea de tiempo ordena los hechos.'], 'Haz una línea de tiempo de tu vida.'),
  's5-pueblos-actuales': L('En Costa Rica viven ocho pueblos indígenas, con lenguas y tradiciones propias.', ['Bribri, cabécar, maleku, ngäbe, brunca, teribe, huetar y chorotega.', 'La cosmovisión es su forma de ver el mundo.', 'Las esferas de piedra son patrimonio de la humanidad.'], 'Averigua dónde vive uno de los pueblos indígenas.'),
  's5-intercultural': L('Costa Rica es una sociedad intercultural, multiétnica y plurilingüe.', ['Los aportes indígenas, afrocostarricenses, asiáticos e inmigrantes forman nuestra identidad.', 'El criollo limonense es una lengua del Caribe.', 'Respetar las diferencias fortalece la convivencia.'], 'Nombra una tradición de otra cultura que te guste.'),
  's5-colonia': L('Con el contacto de 1502 empezó la conquista. En la Colonia, Costa Rica fue pobre y con diferencias de clase, discriminación y esclavitud.', ['Cartago fue fundada en 1563.', 'La economía era de subsistencia, con cacao.', 'Hubo discriminación contra indígenas, afrodescendientes y mujeres.'], 'Compara la vida de una familia colonial con la tuya.'),
  's5-independencia': L('Centroamérica se independizó el 15 de setiembre de 1821. Costa Rica organizó su gobierno con el Pacto de Concordia y en 1824 se anexó el Partido de Nicoya.', ['La noticia llegó por carta desde Nicaragua.', 'El Pacto de Concordia usó el diálogo y el acuerdo.', 'El 25 de julio se recuerda la Anexión.'], 'Explica con tus palabras por qué se celebra el 25 de julio.'),
  's5-simbolos': L('Los símbolos patrios representan la identidad nacional: escudo, bandera e himno.', ['El escudo tiene siete estrellas, por las provincias.', 'La bandera tiene franjas azul, blanca y roja.', 'La letra del himno es de José María Zeledón y la música, de Manuel María Gutiérrez.'], 'Dibuja el escudo y explica qué significa cada parte.'),
};
