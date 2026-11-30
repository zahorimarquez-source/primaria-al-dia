import type { Materia, Tema } from './tipos';
import { armar, banco, item as i, type ItemBanco } from './ayudas';
import { elegir, entero, fmtDec, mcd, mezclar, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Temas de 6.º grado agregados al revisar los programas de estudio del MEP
 * (Estudios Sociales y Ciencias según el programa; Matemática y Español con los contenidos habituales de 6.º).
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
  return { id: `${PREFIJO[materia]}6-${clave}`, grado: 6, materia, emoji, nombre, descripcion, palabras, crear };
}

const desdeBanco = (items: ItemBanco[], rng: Rng) => {
  const it = elegir(rng, items);
  return armar(rng, it.p, it.c, it.x, it.e);
};

const ent = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n));
const sinRepetir = (xs: (string | number)[]): string[] => [...new Set(xs.map(String))];

/* ═══════════════════════════ MATEMÁTICA ═══════════════════════════ */

const enteros = (rng: Rng) => {
  const modo = entero(rng, 0, 3);
  if (modo === 0) {
    const a = entero(rng, 1, 9);
    const b = entero(rng, a + 1, 15);
    const r = a - b;
    return armar(rng, `¿Cuánto es ${a} − ${b}?`, ent(r), sinRepetir([ent(b - a), ent(a + b), ent(r - 1), ent(r + 2)]), `${a} − ${b} da un resultado negativo porque se resta más de lo que hay: ${ent(r)}.`);
  }
  if (modo === 1) {
    const a = entero(rng, 2, 9);
    const b = entero(rng, 10, 18);
    const r = -a + b;
    return armar(rng, `¿Cuánto es ${ent(-a)} + ${b}?`, ent(r), sinRepetir([ent(-(a + b)), ent(a + b), ent(-r), ent(r + 1)]), `Partes de ${ent(-a)} y avanzas ${b}: llegas a ${r}.`);
  }
  if (modo === 2) {
    const t = entero(rng, 2, 8);
    const d = entero(rng, t + 2, t + 12);
    const r = t - d;
    return armar(rng, `En una ciudad fría la temperatura es de ${t} °C y baja ${d} grados. ¿Qué temperatura hay?`, `${ent(r)} °C`, sinRepetir([`${t + d} °C`, `${ent(-r)} °C`, `${ent(r - 2)} °C`, `${ent(r + 3)} °C`]), `${t} − ${d} = ${ent(r)}.`);
  }
  const v = mezclar(rng, Array.from({ length: 19 }, (_, k) => k - 9)).slice(0, 4);
  const menor = Math.min(...v);
  return armar(rng, `¿Cuál es el número menor: ${v.map(ent).join(', ')}?`, ent(menor), v.filter((x) => x !== menor).map(ent), 'En los enteros, entre más a la izquierda en la recta, menor es el número.');
};

const fraccionesDiv = (rng: Rng) => {
  if (rng() < 0.5) {
    const k = entero(rng, 2, 6);
    const b = entero(rng, 2, 6);
    const r = k * b;
    return armar(rng, `¿Cuántos pedazos de 1/${b} caben en ${k} enteros?`, String(r), sinRepetir([k + b, r + b, k, r - 1, r + 2]), `${k} ÷ 1/${b} = ${k} × ${b} = ${r}.`);
  }
  const c = entero(rng, 1, 5);
  const d = entero(rng, c + 1, 9);
  const k = entero(rng, 2, 6);
  return armar(rng, `¿Cuánto es ${c * k}/${d} ÷ ${c}/${d}?`, String(k), sinRepetir([k + 1, k + 2, k + 3, k - 1]), `Los denominadores son iguales: ${c * k} ÷ ${c} = ${k}.`);
};

const porcentajeDe = (rng: Rng) => {
  if (rng() < 0.6) {
    const p = elegir(rng, [10, 20, 25, 50]);
    const n = elegir(rng, [20, 40, 80, 200, 400]);
    const r = (n * p) / 100;
    return armar(rng, `¿Cuánto es el ${p} % de ${n}?`, String(r), sinRepetir([r * 2, r + 10, n - r + 1, r + 5, p]), `${n} × ${p} ÷ 100 = ${r}.`);
  }
  const p = elegir(rng, [10, 20, 25, 50]);
  const n = elegir(rng, [20, 40, 80, 200, 400]);
  const parte = (n * p) / 100;
  return armar(rng, `¿Qué porcentaje de ${n} es ${parte}?`, `${p} %`, [5, 10, 15, 20, 25, 30, 40, 50, 75].filter((x) => x !== p).map((x) => `${x} %`), `${parte} ÷ ${n} = ${p / 100}, que es ${p} %.`);
};

const razon = (rng: Rng) => {
  if (rng() < 0.55) {
    const [x, y] = elegir(rng, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 2], [1, 3]]);
    const g = entero(rng, 2, 6);
    const a = x * g;
    const b = y * g;
    return armar(rng, `En un grupo hay ${a} niñas y ${b} niños. ¿Cuál es la razón niñas : niños simplificada?`, `${x} : ${y}`, sinRepetir([`${y} : ${x}`, `${a} : ${b}`, `${x} : ${y + 1}`, `${x + 1} : ${y}`]), `Se divide ambos entre ${mcd(a, b)}: ${x} : ${y}.`);
  }
  const n = entero(rng, 3, 9);
  const k = elegir(rng, [2, 5, 20, 50]);
  const r = n * k;
  return armar(rng, `En un mapa, 1 cm representa ${k} km. Dos pueblos están a ${n} cm. ¿Qué distancia real hay?`, `${r} km`, sinRepetir([`${r + k} km`, `${r - k} km`, `${r * 2} km`, `${r + n} km`]), `${n} × ${k} = ${r} km.`);
};

const areas = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  const b = entero(rng, 3, 14);
  const h = entero(rng, 3, 12);
  if (modo === 0) {
    const bb = b % 2 === 0 ? b : b + 1;
    const a = (bb * h) / 2;
    return armar(rng, `¿Cuál es el área de un triángulo con base ${bb} cm y altura ${h} cm?`, `${a} cm²`, sinRepetir([`${bb * h} cm²`, `${bb + h} cm²`, `${(bb + h) * 2} cm²`, `${a + bb} cm²`]), `Área = base × altura ÷ 2 = ${a} cm².`);
  }
  if (modo === 1) {
    const a = b * h;
    return armar(rng, `¿Cuál es el área de un paralelogramo con base ${b} cm y altura ${h} cm?`, `${a} cm²`, sinRepetir([`${a / 2} cm²`, `${b + h} cm²`, `${(b + h) * 2} cm²`, `${a + b} cm²`]), `Área = base × altura = ${a} cm².`);
  }
  const D = entero(rng, 3, 10) * 2;
  const d = entero(rng, 2, 8);
  const a = (D * d) / 2;
  return armar(rng, `Un rombo tiene diagonales de ${D} cm y ${d} cm. ¿Cuál es su área?`, `${a} cm²`, sinRepetir([`${D * d} cm²`, `${D + d} cm²`, `${a + D} cm²`, `${2 * (D + d)} cm²`]), `Área = (D × d) ÷ 2 = ${a} cm².`);
};

const circulo = (rng: Rng) => {
  const r = elegir(rng, [2, 3, 5, 10]);
  const modo = entero(rng, 0, 2);
  const pi = 3.14;
  if (modo === 0) {
    const c = 2 * pi * r;
    return armar(rng, `Con π ≈ 3,14, ¿cuánto mide la circunferencia de un círculo de radio ${r} cm?`, `${fmtDec(c, 2)} cm`, sinRepetir([`${fmtDec(pi * r, 2)} cm`, `${fmtDec(pi * r * r, 2)} cm`, `${fmtDec(c * 2, 2)} cm`, `${fmtDec(2 * r, 2)} cm`]), `C = 2 × π × r = 2 × 3,14 × ${r}.`);
  }
  if (modo === 1) {
    const a = pi * r * r;
    return armar(rng, `Con π ≈ 3,14, ¿cuál es el área de un círculo de radio ${r} cm?`, `${fmtDec(a, 2)} cm²`, sinRepetir([`${fmtDec(2 * pi * r, 2)} cm²`, `${fmtDec(pi * r, 2)} cm²`, `${fmtDec(pi * 2 * r * 2 * r, 2)} cm²`, `${fmtDec(r * r, 2)} cm²`]), `A = π × r² = 3,14 × ${r} × ${r}.`);
  }
  return desdeBanco(
    [
      i('El diámetro de un círculo es…', 'El doble del radio', ['La mitad del radio', 'Igual al radio', 'El triple del radio'], 'd = 2 × r.'),
      i('El número π (pi) es…', 'La razón entre la circunferencia y el diámetro', ['Igual a 3 exactamente', 'Un ángulo', 'Una fracción de 1/2'], 'Es aproximadamente 3,14.'),
      i('Un radio es…', 'Un segmento del centro a la circunferencia', ['Una cuerda cualquiera', 'Una línea fuera del círculo', 'Un ángulo recto'], 'Del centro a un punto de la circunferencia.'),
    ],
    rng,
  );
};

const potencias = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const b = entero(rng, 2, 9);
    return armar(rng, `¿Cuánto es ${b}²?`, String(b * b), sinRepetir([b * 2, b + 2, b * b + b, b * b - 1]), `${b}² = ${b} × ${b} = ${b * b}.`);
  }
  if (modo === 1) {
    const b = entero(rng, 2, 5);
    return armar(rng, `¿Cuánto es ${b}³?`, String(b ** 3), sinRepetir([b * 3, b * b, b ** 3 + b, b ** 3 - 1]), `${b}³ = ${b} × ${b} × ${b} = ${b ** 3}.`);
  }
  const b = entero(rng, 2, 12);
  return armar(rng, `¿Cuál es la raíz cuadrada de ${b * b}?`, String(b), sinRepetir([b + 1, b - 1, (b * b) / 2, b * 2]), `${b} × ${b} = ${b * b}.`);
};

const estadistica = (rng: Rng) => {
  const modo = entero(rng, 0, 1);
  const pool = mezclar(rng, Array.from({ length: 20 }, (_, k) => k + 1));
  if (modo === 0) {
    const m = pool[0];
    const otros = pool.slice(1, 5);
    const lista = mezclar(rng, [m, m, m, ...otros]);
    return armar(rng, `En los datos ${lista.join(', ')}, ¿cuál es la moda?`, String(m), otros.map(String), 'La moda es el dato que más se repite.');
  }
  const datos = pool.slice(0, 5);
  const rango = Math.max(...datos) - Math.min(...datos);
  return armar(rng, `Con los datos ${datos.join(', ')}, ¿cuál es el rango?`, String(rango), sinRepetir([Math.max(...datos), Math.min(...datos), rango + 1, rango + 2, rango - 1]), `Rango = mayor − menor = ${Math.max(...datos)} − ${Math.min(...datos)} = ${rango}.`);
};

/* ═══════════════════════════ ESPAÑOL ═══════════════════════════ */

const oraciones = banco([
  i('"¡Qué hermoso día!" es una oración…', 'Exclamativa', ['Interrogativa', 'Imperativa', 'Enunciativa'], 'Expresa emoción.'),
  i('"¿Ya hiciste la tarea?" es una oración…', 'Interrogativa', ['Exclamativa', 'Enunciativa', 'Imperativa'], 'Hace una pregunta.'),
  i('"Guarda tus útiles." es una oración…', 'Imperativa', ['Interrogativa', 'Desiderativa', 'Enunciativa'], 'Da una orden o un consejo.'),
  i('"Mañana iremos a la playa." es una oración…', 'Enunciativa', ['Exclamativa', 'Interrogativa', 'Imperativa'], 'Afirma algo.'),
  i('"Ojalá llueva pronto." es una oración…', 'Desiderativa', ['Imperativa', 'Interrogativa', 'Enunciativa'], 'Expresa un deseo.'),
  i('"No hay clases el lunes." es una oración…', 'Enunciativa negativa', ['Interrogativa', 'Imperativa', 'Exclamativa'], 'Niega un hecho.'),
  i('El predicado de una oración es…', 'Lo que se dice del sujeto', ['Quien realiza la acción', 'Solo un adjetivo', 'La puntuación'], 'Incluye el verbo.'),
  i('En "Los niños juegan en el parque", el núcleo del sujeto es…', 'niños', ['juegan', 'parque', 'Los'], 'El sustantivo principal del sujeto.'),
  i('En "Ana canta una canción", el verbo es…', 'canta', ['Ana', 'canción', 'una'], 'Indica la acción.'),
]);

const verbos = banco([
  i('"Mañana estudiaré" está en tiempo…', 'Futuro', ['Pasado', 'Presente', 'Condicional'], 'Indica una acción que vendrá.'),
  i('"Ayer comimos arroz" está en tiempo…', 'Pasado', ['Futuro', 'Presente', 'Imperativo'], 'La acción ya ocurrió.'),
  i('"Ahora leo un cuento" está en tiempo…', 'Presente', ['Pasado', 'Futuro', 'Subjuntivo'], 'Ocurre ahora.'),
  i('El infinitivo de "cantamos" es…', 'cantar', ['canto', 'cantado', 'cantaré'], 'Los infinitivos terminan en -ar, -er o -ir.'),
  i('Completa: "Ayer yo ___ (correr) en el parque."', 'corrí', ['corro', 'correré', 'corría'], 'Pretérito de correr: corrí.'),
  i('Completa: "Mañana ellas ___ (viajar) a Limón."', 'viajarán', ['viajaron', 'viajan', 'viajaban'], 'Futuro.'),
  i('Los verbos terminados en -ar pertenecen a la…', 'Primera conjugación', ['Segunda', 'Tercera', 'Cuarta'], 'Hay tres conjugaciones: -ar, -er, -ir.'),
  i('"¡Ven aquí!" es un verbo en modo…', 'Imperativo', ['Indicativo', 'Subjuntivo', 'Infinitivo'], 'Expresa una orden.'),
  i('Un verbo concuerda con su sujeto en…', 'Número y persona', ['Color', 'Tamaño', 'Acento'], 'Ellos juegan, yo juego.'),
]);

const hiatos = banco([
  i('Un diptongo es…', 'La unión de dos vocales en una sílaba', ['Dos consonantes juntas', 'Tres sílabas', 'Una vocal sola'], 'Ejemplo: cuo-ta.'),
  i('Un hiato es…', 'Dos vocales que se pronuncian en sílabas distintas', ['Dos vocales en una sílaba', 'Una consonante doble', 'Un signo'], 'Ejemplo: pa-ís.'),
  i('¿Cuál palabra tiene diptongo?', 'cuidado', ['país', 'día', 'maíz'], 'cui-da-do: ui forman una sílaba.'),
  i('¿Cuál palabra tiene hiato?', 'país', ['cuidado', 'huevo', 'viaje'], 'pa-ís: la í se pronuncia aparte.'),
  i('¿Cuántas sílabas tiene "ciudad"?', 'Dos', ['Tres', 'Una', 'Cuatro'], 'ciu-dad (iu es diptongo).'),
  i('¿Cuántas sílabas tiene "poeta"?', 'Tres', ['Dos', 'Cuatro', 'Una'], 'po-e-ta (oe es hiato).'),
  i('Las vocales fuertes son…', 'a, e, o', ['i, u', 'a, i, u', 'e, i, o'], 'Las débiles son i y u.'),
  i('Dos vocales fuertes juntas forman…', 'Hiato', ['Diptongo', 'Triptongo', 'Sílaba única'], 'Ejemplo: ca-er.'),
  i('Una vocal fuerte y una débil sin tilde forman…', 'Diptongo', ['Hiato', 'Palabra aguda siempre', 'Consonante'], 'Ejemplo: aire.'),
]);

const argumentacion = banco([
  i('Un hecho es…', 'Algo que se puede comprobar', ['Lo que alguien piensa', 'Lo que alguien desea', 'Un chiste'], 'Se puede verificar.'),
  i('Una opinión es…', 'Lo que una persona piensa o siente', ['Un dato comprobado', 'Un número', 'Una fecha'], 'Puede variar de persona a persona.'),
  i('"Costa Rica tiene siete provincias" es…', 'Un hecho', ['Una opinión', 'Un deseo', 'Una rima'], 'Se puede comprobar en un mapa.'),
  i('"El helado de mora es el más rico" es…', 'Una opinión', ['Un hecho', 'Una ley', 'Un dato científico'], 'Depende del gusto personal.'),
  i('La tesis de un texto argumentativo es…', 'La idea que el autor defiende', ['El título', 'La fecha', 'La firma'], 'Se apoya con argumentos.'),
  i('Un argumento sirve para…', 'Apoyar o justificar una idea', ['Cambiar de tema', 'Terminar un texto', 'Decorar la hoja'], 'Da razones.'),
  i('Para convencer en un debate conviene…', 'Dar razones y respetar a los demás', ['Gritar', 'Interrumpir', 'Burlarte'], 'Los buenos argumentos y el respeto convencen.'),
  i('Un texto argumentativo tiene normalmente…', 'Tesis, argumentos y conclusión', ['Solo diálogos', 'Solo rimas', 'Solo números'], 'Esa es su estructura.'),
]);

const medios = banco([
  i('La noticia responde a preguntas como…', '¿Qué pasó, quién, dónde, cuándo y por qué?', ['¿Cuánto es 2 + 2?', '¿Cómo se escribe hola?', '¿Dónde vive el autor?'], 'Son las preguntas básicas de una noticia.'),
  i('¿Cuál es un medio de comunicación masiva?', 'La radio', ['Una carta privada', 'Un cuaderno', 'Una conversación'], 'Llega a muchas personas a la vez.'),
  i('Antes de compartir una noticia sorprendente, debes…', 'Verificar la fuente', ['Compartirla rápido', 'Cambiarle el título', 'Ignorar el autor'], 'Así evitas las noticias falsas.'),
  i('Una noticia falsa se llama también…', 'Desinformación', ['Reportaje oficial', 'Verdad', 'Entrevista'], 'Información engañosa.'),
  i('La publicidad busca…', 'Persuadir de comprar o usar algo', ['Informar de un sismo', 'Enseñar una receta', 'Resolver problemas'], 'Usa imágenes y frases llamativas.'),
  i('El titular de una noticia es…', 'El título que resume la noticia', ['La firma', 'La fecha', 'La última línea'], 'Debe llamar la atención sin engañar.'),
  i('Una fuente confiable es…', 'Un medio que cita datos y autores verificables', ['Un mensaje anónimo', 'Un rumor', 'Una cadena de WhatsApp'], 'Puedes comprobar sus datos.'),
  i('Al usar internet, es seguro…', 'No dar datos personales a desconocidos', ['Dar tu dirección', 'Compartir contraseñas', 'Aceptar a cualquiera'], 'Cuidar tu información te protege.'),
]);

const vocabulario = banco([
  i('Un sinónimo de "feliz" es…', 'contento', ['triste', 'enojado', 'cansado'], 'Los sinónimos significan casi lo mismo.'),
  i('Un antónimo de "grande" es…', 'pequeño', ['enorme', 'alto', 'gigante'], 'Los antónimos significan lo contrario.'),
  i('Un sinónimo de "rápido" es…', 'veloz', ['lento', 'pesado', 'tranquilo'], 'Veloz y rápido son parecidos.'),
  i('Un antónimo de "valiente" es…', 'cobarde', ['audaz', 'fuerte', 'bravo'], 'Son contrarios.'),
  i('Una palabra polisémica es la que…', 'Tiene varios significados', ['Tiene muchas letras', 'No tiene tilde', 'Rima con otra'], 'Ejemplo: "banco" (para sentarse o de dinero).'),
  i('Las palabras "pan", "panadería" y "panadero" son…', 'Una familia de palabras', ['Antónimos', 'Homófonos', 'Extranjerismos'], 'Comparten la raíz "pan".'),
  i('El prefijo "in-" en "imposible" indica…', 'Negación', ['Repetición', 'Tamaño', 'Tiempo'], 'Imposible = no posible.'),
  i('El prefijo "re-" en "releer" indica…', 'Repetición', ['Negación', 'Tamaño', 'Lugar'], 'Releer = leer otra vez.'),
  i('El sufijo "-ito" en "perrito" indica…', 'Tamaño pequeño o cariño', ['Negación', 'Futuro', 'Lugar'], 'Es un diminutivo.'),
]);

const puntuacion = banco([
  i('Se usa coma para separar…', 'Elementos de una enumeración', ['Párrafos', 'Sílabas', 'Capítulos'], 'Compré pan, leche y queso.'),
  i('¿Cuál está bien escrita?', 'Ana, ven a comer.', ['Ana ven, a comer.', 'Ana ven a, comer.', 'Ana, ven a comer,'], 'La coma separa a quien se llama (vocativo).'),
  i('En un diálogo, la raya (—) sirve para…', 'Indicar lo que dice cada personaje', ['Terminar el texto', 'Numerar páginas', 'Separar sílabas'], 'Introduce la voz de cada hablante.'),
  i('Las comillas se usan para…', 'Citar palabras textuales', ['Hacer preguntas', 'Dividir palabras', 'Terminar oraciones'], 'Ejemplo: Dijo "buenos días".'),
  i('Los paréntesis se usan para…', 'Agregar una aclaración', ['Hacer preguntas', 'Dar órdenes', 'Enumerar'], 'Ejemplo: Costa Rica (país de Centroamérica).'),
  i('El punto y coma (;) separa…', 'Ideas relacionadas más largas que una coma', ['Párrafos', 'Palabras', 'Títulos'], 'Es una pausa intermedia.'),
  i('Los signos de interrogación se escriben…', 'Al inicio y al final: ¿ ?', ['Solo al final', 'Solo al inicio', 'No se usan'], 'En español se abren y se cierran.'),
  i('Los puntos suspensivos (…) indican…', 'Que la idea queda inconclusa o hay duda', ['Que terminó el párrafo', 'Una orden', 'Un título'], 'Dejan algo en suspenso.'),
]);

/* ═══════════════════════════ CIENCIAS ═══════════════════════════ */

const endocrino = banco([
  i('El sistema endocrino produce…', 'Hormonas', ['Sangre', 'Aire', 'Huesos'], 'Las hormonas regulan funciones del cuerpo.'),
  i('Las hormonas viajan por el cuerpo a través de…', 'La sangre', ['Los huesos', 'El aire', 'Los dientes'], 'La sangre las lleva a los órganos.'),
  i('¿Qué glándula produce la insulina?', 'El páncreas', ['El tiroides', 'La hipófisis', 'El hígado'], 'La insulina regula el azúcar en la sangre.'),
  i('La glándula del cuello que regula el metabolismo es…', 'El tiroides', ['El páncreas', 'La hipófisis', 'Las suprarrenales'], 'Ayuda a usar la energía.'),
  i('La hipófisis se llama también…', 'Glándula maestra', ['Glándula pequeña', 'Glándula del sueño', 'Glándula de aire'], 'Controla a otras glándulas.'),
  i('Las glándulas suprarrenales producen…', 'Adrenalina', ['Insulina', 'Sangre', 'Saliva'], 'Prepara al cuerpo ante el peligro.'),
  i('El sistema nervioso y el endocrino…', 'Trabajan juntos para coordinar el cuerpo', ['No se relacionan', 'Solo funcionan de noche', 'Son lo mismo'], 'Uno actúa rápido y el otro más lento.'),
  i('Los cambios de la pubertad son regulados por…', 'Las hormonas', ['El viento', 'La luz solar', 'Las vitaminas únicamente'], 'Son procesos normales.'),
  i('Para mantener el equilibrio del cuerpo conviene…', 'Dormir bien, comer sano y hacer ejercicio', ['Desvelarse', 'Comer solo dulces', 'No moverse'], 'Los buenos hábitos ayudan a todos los sistemas.'),
]);

const drogas = banco([
  i('Las drogas dañan principalmente al…', 'Sistema nervioso', ['Cabello solamente', 'Color de ojos', 'Tamaño de pies'], 'Alteran el cerebro y la conducta.'),
  i('El tabaco y el alcohol son…', 'Drogas legales para adultos que dañan la salud', ['Medicinas', 'Vitaminas', 'Alimentos'], 'Son legales pero perjudiciales.'),
  i('Si alguien te ofrece una droga, lo mejor es…', 'Decir que no y buscar a un adulto de confianza', ['Probarla', 'Guardar el secreto', 'Aceptar por curiosidad'], 'Decir no te protege.'),
  i('Una consecuencia del consumo de drogas es…', 'Daños en la salud y en las relaciones', ['Más energía permanente', 'Mejores notas', 'Más amigos de verdad'], 'Afectan cuerpo, mente y familia.'),
  i('Un factor que protege es…', 'Tener actividades sanas y apoyo familiar', ['Aislarse', 'Esconder problemas', 'Callar'], 'Deporte, arte y diálogo protegen.'),
  i('La adicción es…', 'Una enfermedad que genera dependencia', ['Una gracia', 'Un juego', 'Una vitamina'], 'Se necesita ayuda profesional para superarla.'),
  i('Si un adulto cercano tiene un problema de adicción, debemos…', 'Apoyarlo para que busque ayuda profesional', ['Burlarnos', 'Rechazarlo', 'Imitarlo'], 'La adicción se trata con apoyo.'),
  i('Una medicina debe tomarse…', 'Solo con indicación de un médico o adulto responsable', ['Cuando uno quiera', 'En doble dosis', 'Con amigos'], 'Mal usada también puede dañar.'),
]);

const organizacion = banco([
  i('El conjunto de individuos de la misma especie en un lugar es…', 'Una población', ['Una comunidad', 'Un ecosistema', 'Un órgano'], 'Ejemplo: todas las lapas de un bosque.'),
  i('El conjunto de poblaciones distintas que conviven es…', 'Una comunidad', ['Un individuo', 'Una célula', 'Una población'], 'Plantas, aves e insectos juntos.'),
  i('Un ecosistema incluye…', 'Seres vivos y su ambiente no vivo', ['Solo animales', 'Solo plantas', 'Solo agua'], 'Vivos y no vivos interactúan.'),
  i('Un depredador es…', 'Un animal que caza a otro para alimentarse', ['Una planta', 'Una roca', 'Una nube'], 'El jaguar caza venados.'),
  i('Los productores de una cadena alimenticia son…', 'Las plantas', ['Los jaguares', 'Los hongos', 'Los humanos'], 'Producen su alimento con la luz solar.'),
  i('Los descomponedores como los hongos…', 'Transforman restos en nutrientes', ['Cazan', 'Hacen fotosíntesis', 'Producen luz'], 'Devuelven materia al suelo.'),
  i('Un ejemplo de simbiosis es…', 'Las abejas y las flores', ['El león y la gacela', 'La lluvia y el viento', 'La roca y el río'], 'Ambos se benefician.'),
  i('Costa Rica es famosa por su…', 'Gran biodiversidad', ['Falta de bosques', 'Desierto', 'Hielo'], 'Tiene muchísimas especies en poco territorio.'),
  i('Conservar un ecosistema ayuda a…', 'Proteger a todas las especies que viven en él', ['Eliminar plantas', 'Contaminar ríos', 'Reducir el agua'], 'Todo está relacionado.'),
]);

const cambios = banco([
  i('Un cambio físico es aquel en el que…', 'La sustancia sigue siendo la misma', ['Se forma una sustancia nueva', 'Siempre sale humo', 'Desaparece la materia'], 'Ejemplo: derretir hielo.'),
  i('Un cambio químico es aquel en el que…', 'Se forman sustancias nuevas', ['No cambia nada', 'Solo cambia la forma', 'Solo cambia el tamaño'], 'Ejemplo: quemar papel.'),
  i('Derretir un hielo es un cambio…', 'Físico', ['Químico', 'Nuclear', 'Biológico'], 'Sigue siendo agua.'),
  i('Quemar madera es un cambio…', 'Químico', ['Físico', 'Mecánico', 'Ninguno'], 'Se forman ceniza y gases.'),
  i('Una fruta que se pudre sufre un cambio…', 'Químico', ['Físico', 'De estado', 'De tamaño'], 'Se forman nuevas sustancias.'),
  i('Cortar papel es un cambio…', 'Físico', ['Químico', 'Biológico', 'Eléctrico'], 'Sigue siendo papel.'),
  i('Que un clavo se oxide es un cambio…', 'Químico', ['Físico', 'De estado', 'De tamaño'], 'El hierro forma óxido.'),
  i('Hervir agua hasta que se vuelva vapor es un cambio…', 'Físico', ['Químico', 'Nuclear', 'Orgánico'], 'Sigue siendo agua en otro estado.'),
  i('Reciclar sirve para…', 'Aprovechar los materiales y reducir la basura', ['Aumentar la basura', 'Contaminar más', 'Gastar más recursos'], 'Se usan mejor los materiales.'),
]);

const poblacion = banco([
  i('Al crecer la población humana, aumenta la demanda de…', 'Alimentos, agua y energía', ['Solo juguetes', 'Solo carros', 'Nada'], 'Se necesitan más recursos.'),
  i('Un recurso renovable es…', 'El que se regenera naturalmente, como el agua o el viento', ['El petróleo', 'El carbón', 'El gas'], 'Se renueva con el tiempo.'),
  i('Un recurso no renovable es…', 'El petróleo', ['La luz solar', 'El viento', 'El agua de lluvia'], 'Se agota porque tarda millones de años en formarse.'),
  i('Las tres R del ambiente son…', 'Reducir, reutilizar y reciclar', ['Romper, reparar y rodar', 'Reír, rodar y regalar', 'Recoger, rifar y repartir'], 'Ayudan a cuidar el planeta.'),
  i('La ciencia y la tecnología ayudan a…', 'Aprovechar mejor los materiales y la energía', ['Gastar más', 'Contaminar', 'Eliminar bosques'], 'Cuando se usan con responsabilidad.'),
  i('Un consumo responsable es…', 'Comprar lo necesario y evitar el desperdicio', ['Comprar todo', 'Botar comida', 'Usar y tirar'], 'Cuida recursos y dinero.'),
  i('Una fuente de energía limpia es…', 'La solar', ['El carbón', 'El diésel', 'La leña en exceso'], 'No produce gases contaminantes.'),
  i('Un problema del desperdicio de materiales es…', 'Más basura y más contaminación', ['Más aire limpio', 'Más bosques', 'Menos población'], 'Dañan los ecosistemas.'),
]);

const tierra = banco([
  i('Una condición de la Tierra que permite la vida es…', 'Tener agua líquida', ['Estar muy lejos del Sol', 'No tener atmósfera', 'Estar siempre congelada'], 'El agua es esencial.'),
  i('La atmósfera nos protege de…', 'Parte de la radiación del Sol', ['La lluvia', 'La noche', 'Los sismos'], 'La capa de ozono filtra rayos dañinos.'),
  i('La distancia de la Tierra al Sol es…', 'Adecuada para tener temperaturas moderadas', ['Muy corta', 'Muy larga', 'Variable por día'], 'Ni muy caliente ni muy fría.'),
  i('La edad aproximada de la Tierra es…', '4 500 millones de años', ['4 500 años', '45 millones de años', '10 000 años'], 'Se formó hace unos 4 500 millones de años.'),
  i('Los primeros seres vivos de la Tierra fueron…', 'Organismos muy simples y microscópicos', ['Dinosaurios', 'Mamíferos grandes', 'Plantas con flor'], 'La vida empezó en el agua.'),
  i('Los fósiles nos ayudan a conocer…', 'Cómo eran los seres vivos del pasado', ['El clima de mañana', 'La hora actual', 'El tamaño del Sol'], 'Son restos de seres antiguos.'),
  i('Una actividad humana que ayuda al equilibrio ecológico es…', 'Sembrar árboles', ['Talar sin control', 'Quemar basura', 'Contaminar ríos'], 'Ayuda a la vida y al clima.'),
  i('El efecto invernadero natural es…', 'Un calentamiento que mantiene la temperatura de la Tierra', ['Una tormenta', 'Un sismo', 'Una marea'], 'Se vuelve problema cuando aumentan demasiado los gases.'),
]);

const origen = banco([
  i('La teoría más aceptada sobre el origen del Universo es…', 'La Gran Explosión (Big Bang)', ['El Gran Choque de Planetas', 'La Gran Tormenta', 'La Gran Ola'], 'Ocurrió hace unos 13 800 millones de años.'),
  i('El Sistema Solar se formó hace aproximadamente…', '4 600 millones de años', ['46 millones de años', '4 600 años', '100 años'], 'Se formó a partir de una nube de gas y polvo.'),
  i('El Sistema Solar se formó a partir de…', 'Una nube de gas y polvo', ['Una bola de fuego', 'Un meteorito único', 'Un volcán'], 'La gravedad la fue juntando.'),
  i('El centro del Sistema Solar es…', 'El Sol', ['La Tierra', 'La Luna', 'Júpiter'], 'Es una estrella.'),
  i('Una galaxia es…', 'Un enorme conjunto de estrellas, gas y polvo', ['Un planeta', 'Un satélite', 'Un cometa'], 'La nuestra es la Vía Láctea.'),
  i('Un satélite natural de la Tierra es…', 'La Luna', ['Marte', 'El Sol', 'Venus'], 'Gira alrededor de la Tierra.'),
  i('Los telescopios espaciales sirven para…', 'Observar el Universo sin la interferencia de la atmósfera', ['Medir el clima', 'Ver el fondo del mar', 'Pescar'], 'Ejemplo: Hubble y James Webb.'),
  i('Un cometa es…', 'Un cuerpo de hielo y roca con cola brillante', ['Una estrella', 'Un planeta', 'Una galaxia'], 'Su cola aparece cerca del Sol.'),
  i('La exploración espacial ha permitido…', 'Conocer mejor otros planetas y desarrollar tecnología', ['Cambiar el clima', 'Aumentar las mareas', 'Detener la Luna'], 'Tiene muchos beneficios para la vida diaria.'),
]);

/* ═══════════════════════════ ESTUDIOS SOCIALES ═══════════════════════════ */

const mapas = banco([
  i('La latitud mide la distancia…', 'Al norte o al sur del Ecuador', ['Al este o al oeste del meridiano de Greenwich', 'Sobre el nivel del mar', 'Entre dos ciudades'], 'Se mide en grados con los paralelos.'),
  i('La longitud mide la distancia…', 'Al este o al oeste del meridiano de Greenwich', ['Al norte del Ecuador', 'Sobre el mar', 'Entre ríos'], 'Se mide con los meridianos.'),
  i('Los paralelos son líneas…', 'Horizontales que rodean la Tierra', ['Verticales de polo a polo', 'Diagonales', 'Curvas del mar'], 'El Ecuador es el paralelo principal.'),
  i('Los meridianos son líneas…', 'Verticales de polo a polo', ['Horizontales', 'Sobre el mar', 'De un solo país'], 'El principal es el de Greenwich.'),
  i('La escala de un mapa sirve para…', 'Saber cuánto representa en la realidad una medida del mapa', ['Colorear', 'Ver el clima', 'Nombrar ríos'], 'Relaciona el mapa con la realidad.'),
  i('La simbología de un mapa se encuentra…', 'En la leyenda', ['En el título', 'En la escala', 'En los bordes'], 'Explica el significado de los símbolos.'),
  i('Los puntos cardinales son…', 'Norte, sur, este y oeste', ['Arriba, abajo y centro', 'Frente y atrás', 'Cerca y lejos'], 'Sirven para orientarse.'),
  i('El Ecuador divide a la Tierra en…', 'Hemisferio norte y hemisferio sur', ['Este y oeste', 'Arriba y abajo', 'Tres partes'], 'Es el paralelo 0°.'),
  i('Costa Rica está en el hemisferio…', 'Norte y occidental', ['Sur y oriental', 'Solo sur', 'Solo este'], 'Está al norte del Ecuador y al oeste de Greenwich.'),
]);

const relieve = banco([
  i('La montaña más alta de Costa Rica es…', 'El cerro Chirripó', ['El volcán Irazú', 'El volcán Poás', 'El Arenal'], 'Mide unos 3 820 metros.'),
  i('Una cordillera es…', 'Un conjunto de montañas alineadas', ['Un río largo', 'Una isla', 'Una playa'], 'Costa Rica tiene varias.'),
  i('¿Cuál es una cordillera de Costa Rica?', 'Talamanca', ['Andes', 'Himalaya', 'Alpes'], 'También están Guanacaste, Tilarán y Volcánica Central.'),
  i('Una llanura es…', 'Una extensión de terreno plano', ['Una montaña', 'Un volcán', 'Un cañón'], 'Ejemplo: la llanura de San Carlos.'),
  i('El Valle Central es…', 'Una zona entre cordilleras donde vive mucha gente', ['Un mar', 'Un volcán', 'Una isla'], 'Hay una gran población.'),
  i('Un río que forma parte de la frontera con Nicaragua es…', 'El San Juan', ['El Reventazón', 'El Tempisque', 'El Pacuare'], 'Marca parte del límite norte.'),
  i('El río Sixaola separa a Costa Rica de…', 'Panamá', ['Nicaragua', 'Colombia', 'Honduras'], 'Es parte de la frontera sur.'),
  i('Una costa es…', 'La franja de tierra junto al mar', ['Una montaña', 'Un valle', 'Un río'], 'Costa Rica tiene costa en el Pacífico y en el Caribe.'),
  i('Los volcanes de Costa Rica se encuentran sobre todo en…', 'Las cordilleras volcánicas', ['Las llanuras', 'Las costas', 'Los valles secos'], 'Ejemplos: Irazú, Poás y Arenal.'),
]);

const regiones = banco([
  i('Las regiones socioeconómicas de Costa Rica son…', 'Seis', ['Tres', 'Siete', 'Doce'], 'Central, Chorotega, Pacífico Central, Brunca, Huetar Caribe y Huetar Norte.'),
  i('¿Cuál es una región socioeconómica de Costa Rica?', 'Chorotega', ['Amazónica', 'Andina', 'Patagónica'], 'Es la región de Guanacaste y parte de Puntarenas.'),
  i('La región con más población y más actividad económica es…', 'La Central', ['La Brunca', 'La Chorotega', 'La Huetar Norte'], 'Incluye gran parte del Valle Central.'),
  i('La región Huetar Caribe incluye principalmente a…', 'Limón', ['Guanacaste', 'Cartago', 'San José'], 'Está en el Caribe.'),
  i('Una actividad importante de la región Brunca es…', 'La agricultura (café, piña)', ['La minería de oro industrial', 'La industria automotriz', 'La nieve'], 'Está en el sur.'),
  i('Una región es…', 'Un territorio con características comunes', ['Una ciudad', 'Un río', 'Una calle'], 'Se agrupa por rasgos similares.'),
  i('El turismo es una actividad muy importante en…', 'Guanacaste y otras zonas costeras', ['Las cumbres frías únicamente', 'Los ríos secos', 'Los desiertos'], 'Aprovecha las playas y la naturaleza.'),
  i('La actividad ganadera es importante en…', 'Las llanuras del norte y de Guanacaste', ['Las cumbres', 'Los volcanes', 'Las islas'], 'Hay mucho terreno plano.'),
]);

const clima = banco([
  i('El tiempo atmosférico es…', 'El estado de la atmósfera en un momento', ['El promedio de muchos años', 'La estación', 'El tipo de suelo'], 'Cambia día a día.'),
  i('El clima es…', 'El promedio del tiempo atmosférico durante muchos años', ['Lo que pasa hoy', 'Una tormenta', 'La temperatura de ayer'], 'Es más estable.'),
  i('Un elemento del clima es…', 'La temperatura', ['La latitud', 'El relieve', 'La altitud'], 'Los otros son factores.'),
  i('Un factor del clima es…', 'La altitud', ['La lluvia', 'La humedad', 'El viento'], 'Influye en la temperatura.'),
  i('En Costa Rica, en tierras bajas, hace…', 'Más calor que en las montañas', ['Más frío', 'Nieve', 'Heladas'], 'La temperatura baja al subir.'),
  i('La estación seca en el Pacífico va de…', 'Diciembre a abril', ['Mayo a noviembre', 'Todo el año', 'Solo en julio'], 'El verano costarricense.'),
  i('En el Caribe llueve…', 'Casi todo el año', ['Nunca', 'Solo en enero', 'Solo en verano'], 'No tiene una estación seca definida.'),
  i('Costa Rica está en la zona…', 'Tropical', ['Polar', 'Templada', 'Desértica'], 'Está cerca del Ecuador.'),
  i('El clima influye en la vida cotidiana en…', 'La ropa, los cultivos y las viviendas', ['Solo en los deportes', 'Nada', 'Solo en las escuelas'], 'Condiciona muchas actividades.'),
]);

const mundo = banco([
  i('Costa Rica está ubicada en el continente…', 'América', ['Europa', 'Asia', 'África'], 'Está en América Central.'),
  i('Costa Rica limita al norte con…', 'Nicaragua', ['Panamá', 'Honduras', 'Colombia'], 'Y al sur con Panamá.'),
  i('Costa Rica limita al sur con…', 'Panamá', ['Nicaragua', 'Ecuador', 'Colombia'], 'Es su vecina del sur.'),
  i('Los océanos que bañan a Costa Rica son…', 'El Pacífico y el mar Caribe', ['El Atlántico Sur y el Índico', 'El Ártico y el Pacífico', 'Solo el Pacífico'], 'Tiene costas en ambos.'),
  i('Los países de Centroamérica comparten…', 'Historia, geografía y vínculos culturales', ['Solo el idioma inglés', 'Nada', 'Solo la moneda'], 'Se relacionan desde hace siglos.'),
  i('Un ciudadano global es una persona que…', 'Se preocupa por los problemas del mundo y actúa con responsabilidad', ['Solo piensa en su casa', 'Ignora a los demás', 'No respeta otras culturas'], 'Participa y cuida el planeta.'),
  i('La paz y los derechos humanos son valores…', 'Que debemos promover en todo el mundo', ['Que solo valen en Costa Rica', 'Sin importancia', 'De un solo país'], 'Costa Rica los promueve.'),
  i('Una organización internacional que busca la paz es…', 'La ONU', ['La FIFA', 'La NBA', 'La NASA'], 'Reúne a casi todos los países.'),
]);

const batallas = banco([
  i('La Campaña Nacional de 1856 fue contra…', 'Los filibusteros de William Walker', ['España', 'Inglaterra', 'Francia'], 'Walker pretendía dominar Centroamérica.'),
  i('¿Quién era el presidente de Costa Rica durante la Campaña Nacional?', 'Juan Rafael Mora Porras', ['Braulio Carrillo', 'José María Castro', 'Rafael Calderón'], 'Convocó al pueblo a defender la patria.'),
  i('La primera gran batalla de la Campaña Nacional fue en…', 'Santa Rosa (1856)', ['Rivas', 'Sardinal', 'Cartago'], 'Ocurrió el 20 de marzo de 1856.'),
  i('La batalla de Rivas, donde se destacó Juan Santamaría, fue en…', 'Nicaragua, el 11 de abril de 1856', ['Costa Rica en 1821', 'Guanacaste en 1900', 'Limón en 1948'], 'Juan Santamaría incendió el Mesón.'),
  i('¿Qué se celebra el 11 de abril?', 'El Día de Juan Santamaría', ['El Día de la Independencia', 'El Día de la Madre', 'El Día del Árbol'], 'Es una fecha de homenaje al héroe de Rivas.'),
  i('Juan Santamaría es recordado por…', 'Incendiar el Mesón donde estaban los filibusteros', ['Firmar la independencia', 'Fundar Cartago', 'Construir el ferrocarril'], 'Murió heroicamente.'),
  i('La Campaña Nacional fue importante porque…', 'Fortaleció la identidad nacional y defendió la soberanía', ['Cambió el idioma', 'Inició la Colonia', 'Creó el ferrocarril'], 'Costa Rica se unió ante la amenaza.'),
  i('El combate de la Trinidad (1856) se dio…', 'En la Vía del Tránsito, cerca del río San Juan', ['En Cartago', 'En Limón', 'En San José'], 'Se tomó el control de la ruta.'),
  i('Los costarricenses que participaron en la Campaña eran…', 'Campesinos, artesanos y trabajadores que formaron el ejército', ['Solo extranjeros', 'Solo militares españoles', 'Ninguno'], 'Fue un esfuerzo de todo el pueblo.'),
]);

const liberales = banco([
  i('Las reformas liberales ocurrieron entre…', '1870 y 1890', ['1500 y 1600', '1940 y 1950', '1990 y 2000'], 'Fue una etapa de modernización.'),
  i('Una reforma liberal importante fue…', 'La educación gratuita y obligatoria', ['La abolición del ejército', 'La independencia', 'El voto femenino'], 'Se impulsó la escuela primaria para todos.'),
  i('Mauro Fernández es recordado por…', 'Su reforma educativa de 1886', ['Ser presidente en 1948', 'Ganar la Campaña', 'Fundar Cartago'], 'Modernizó la educación.'),
  i('Una obra de la época liberal fue…', 'El ferrocarril al Atlántico', ['El Canal de Panamá', 'El Metro', 'El avión'], 'Unió el Valle Central con Limón.'),
  i('La principal fuente de riqueza en esta época era…', 'El café', ['El petróleo', 'El oro', 'La tecnología'], 'Se exportaba a Europa.'),
  i('El ferrocarril trajo trabajadores de…', 'Jamaica, China e Italia', ['Alemania', 'Canadá', 'Japón'], 'Contribuyó a la diversidad cultural.'),
  i('Las reformas liberales buscaban…', 'Modernizar el país', ['Volver a la Colonia', 'Detener el comercio', 'Cerrar escuelas'], 'Ampliaron educación y comunicaciones.'),
  i('El Teatro Nacional se inauguró en…', '1897', ['1821', '1948', '1502'], 'Es símbolo de la época cafetalera.'),
]);

const reformas40 = banco([
  i('La Caja Costarricense de Seguro Social (CCSS) se creó en…', '1941', ['1821', '1886', '1990'], 'Protege la salud de los trabajadores.'),
  i('El Código de Trabajo se aprobó en…', '1943', ['1856', '1913', '1999'], 'Reconoció derechos laborales.'),
  i('Las Garantías Sociales buscan…', 'Proteger los derechos de las personas trabajadoras', ['Cobrar impuestos', 'Fundar ciudades', 'Cambiar el idioma'], 'Incluyen salario, jornada y descanso.'),
  i('La Universidad de Costa Rica fue fundada en…', '1940', ['1886', '1950', '1856'], 'Amplió la educación superior.'),
  i('¿Qué presidente impulsó la CCSS y las Garantías Sociales?', 'Rafael Ángel Calderón Guardia', ['Juan Rafael Mora', 'Juan Santamaría', 'Mauro Fernández'], 'Gobernó de 1940 a 1944.'),
  i('El ejército se abolió el…', '1.° de diciembre de 1948', ['15 de setiembre de 1821', '11 de abril de 1856', '25 de julio de 1824'], 'José Figueres Ferrer lo proclamó.'),
  i('La Constitución Política vigente es de…', '1949', ['1821', '1848', '1990'], 'Estableció derechos como el voto de las mujeres.'),
  i('En 1949 se reconoció…', 'El voto de las mujeres', ['La independencia', 'El café', 'El ferrocarril'], 'Marcó un avance en igualdad.'),
  i('Abolir el ejército permitió invertir más en…', 'Educación y salud', ['Armas', 'Barcos de guerra', 'Fronteras militares'], 'Fortaleció la paz.'),
]);

/* ═══════════════════════════ LISTA ═══════════════════════════ */

export const TEMAS_SEXTO: Tema[] = [
  tema('matematica', 'enteros', '🌡️', 'Números enteros', 'Positivos y negativos', ['enteros', 'negativos', 'positivos', 'recta numerica', 'temperatura', 'suma', 'resta', 'menor'], enteros),
  tema('matematica', 'fracciones-div', '➗', 'División de fracciones', 'Cuántas veces cabe una fracción', ['fracciones', 'division', 'dividir fracciones', 'denominador', 'numerador'], fraccionesDiv),
  tema('matematica', 'porcentaje-de', '💯', 'Porcentajes', 'Calcular el porcentaje de una cantidad', ['porcentaje', 'por ciento', '%', 'descuento', 'proporcion'], porcentajeDe),
  tema('matematica', 'razon', '⚖️', 'Razones y escalas', 'Comparar cantidades y leer mapas', ['razon', 'proporcion', 'escala', 'mapa', 'simplificar', 'distancia'], razon),
  tema('matematica', 'areas', '📐', 'Áreas de triángulos y otras figuras', 'Triángulo, paralelogramo y rombo', ['area', 'triangulo', 'paralelogramo', 'rombo', 'base', 'altura', 'diagonal'], areas),
  tema('matematica', 'circulo', '⭕', 'El círculo', 'Circunferencia, área y π', ['circulo', 'circunferencia', 'pi', 'radio', 'diametro', 'area'], circulo),
  tema('matematica', 'potencias', '🔢', 'Potencias y raíces', 'Cuadrados, cubos y raíz cuadrada', ['potencias', 'exponente', 'raiz cuadrada', 'cuadrado', 'cubo', 'base'], potencias),
  tema('matematica', 'estadistica', '📊', 'Moda y rango', 'Resumir datos', ['estadistica', 'moda', 'rango', 'datos', 'frecuencia', 'promedio'], estadistica),

  tema('espanol', 'oraciones', '💬', 'Tipos de oración', 'Enunciativa, interrogativa, exclamativa y más', ['oracion', 'enunciativa', 'interrogativa', 'exclamativa', 'imperativa', 'desiderativa', 'sujeto', 'predicado'], oraciones),
  tema('espanol', 'verbos', '🏃', 'Tiempos verbales', 'Pasado, presente y futuro', ['verbo', 'tiempo verbal', 'pasado', 'presente', 'futuro', 'conjugacion', 'infinitivo', 'modo'], verbos),
  tema('espanol', 'hiatos', '🔤', 'Diptongos e hiatos', 'Cómo se unen las vocales', ['diptongo', 'hiato', 'vocales', 'silabas', 'vocal fuerte', 'vocal debil'], hiatos),
  tema('espanol', 'argumentacion', '🗣️', 'Hecho, opinión y argumentos', 'Convencer con razones', ['hecho', 'opinion', 'argumento', 'tesis', 'debate', 'texto argumentativo'], argumentacion),
  tema('espanol', 'medios', '📺', 'Medios de comunicación', 'Noticias, publicidad y fuentes confiables', ['medios', 'noticia', 'publicidad', 'fuente', 'desinformacion', 'internet', 'radio', 'television'], medios),
  tema('espanol', 'vocabulario', '📖', 'Sinónimos, antónimos y familias de palabras', 'Enriquecer el vocabulario', ['sinonimos', 'antonimos', 'polisemia', 'prefijo', 'sufijo', 'familia de palabras', 'vocabulario'], vocabulario),
  tema('espanol', 'signos', '✏️', 'Signos de puntuación', 'Coma, raya, comillas y más', ['signos', 'coma', 'raya', 'comillas', 'parentesis', 'punto y coma', 'interrogacion', 'puntos suspensivos'], puntuacion),

  tema('ciencias', 'endocrino', '🧬', 'Sistema endocrino', 'Glándulas y hormonas', ['endocrino', 'glandulas', 'hormonas', 'insulina', 'tiroides', 'hipofisis', 'adrenalina', 'pancreas'], endocrino),
  tema('ciencias', 'drogas', '🚫', 'Prevención de drogas', 'Cuidar el sistema nervioso', ['drogas', 'adiccion', 'prevencion', 'tabaco', 'alcohol', 'sistema nervioso', 'salud'], drogas),
  tema('ciencias', 'organizacion', '🌳', 'Niveles de organización y ecosistemas', 'Población, comunidad y ecosistema', ['ecosistema', 'poblacion', 'comunidad', 'cadena alimenticia', 'depredador', 'productor', 'descomponedor', 'simbiosis', 'biodiversidad'], organizacion),
  tema('ciencias', 'cambios', '🔥', 'Cambios físicos y químicos', 'Materiales y transformaciones', ['cambios fisicos', 'cambios quimicos', 'materia', 'oxidacion', 'reciclaje', 'materiales'], cambios),
  tema('ciencias', 'poblacion', '♻️', 'Población y recursos', 'Demanda de energía y materiales', ['poblacion', 'recursos', 'renovable', 'no renovable', 'reciclar', 'consumo', 'energia'], poblacion),
  tema('ciencias', 'tierra', '🌍', 'La Tierra y la vida', 'Condiciones y evolución del planeta', ['tierra', 'planeta', 'atmosfera', 'agua', 'fosiles', 'ozono', 'efecto invernadero', 'evolucion'], tierra),
  tema('ciencias', 'origen', '🌌', 'Origen del Universo y del Sistema Solar', 'Teorías y exploración espacial', ['universo', 'big bang', 'sistema solar', 'galaxia', 'cometa', 'telescopio', 'luna', 'exploracion espacial'], origen),

  tema('sociales', 'mapas', '🗺️', 'Mapas y coordenadas', 'Latitud, longitud, escala y símbolos', ['mapa', 'latitud', 'longitud', 'paralelos', 'meridianos', 'escala', 'simbologia', 'ecuador', 'hemisferio'], mapas),
  tema('sociales', 'relieve', '⛰️', 'Relieve de Costa Rica', 'Montañas, llanuras, costas y ríos', ['relieve', 'cordillera', 'chirripo', 'llanura', 'valle central', 'rio', 'volcan', 'costa'], relieve),
  tema('sociales', 'regiones', '🧭', 'Regiones socioeconómicas', 'Seis regiones del país', ['regiones', 'central', 'chorotega', 'brunca', 'huetar', 'pacifico central', 'economia', 'turismo'], regiones),
  tema('sociales', 'clima', '⛅', 'Clima de Costa Rica', 'Elementos, factores y tipos', ['clima', 'tiempo atmosferico', 'temperatura', 'lluvia', 'altitud', 'tropical', 'estacion seca'], clima),
  tema('sociales', 'mundo', '🌐', 'Costa Rica en el mundo', 'Ubicación, vecinos y ciudadanía global', ['ubicacion', 'continente', 'centroamerica', 'nicaragua', 'panama', 'oceanos', 'ciudadania global', 'onu'], mundo),
  tema('sociales', 'batallas', '⚔️', 'La Campaña Nacional', 'Santa Rosa, Rivas y la defensa de la patria', ['campana nacional', 'filibusteros', 'william walker', 'juan santamaria', 'juan rafael mora', 'santa rosa', 'rivas', '1856'], batallas),
  tema('sociales', 'liberales', '🚂', 'Reformas liberales', 'Educación, café y ferrocarril', ['reformas liberales', 'cafe', 'ferrocarril', 'mauro fernandez', 'teatro nacional', 'educacion', '1870'], liberales),
  tema('sociales', 'reformas40', '🏥', 'Reformas sociales de 1940 y 1948', 'CCSS, Código de Trabajo y abolición del ejército', ['reformas sociales', 'ccss', 'codigo de trabajo', 'garantias sociales', 'abolicion del ejercito', '1948', '1949', 'figueres', 'calderon guardia'], reformas40),
];

export const LECCIONES_SEXTO: Record<string, Leccion> = {
  'm6-enteros': L('Los números enteros incluyen positivos, negativos y el cero. En la recta numérica, entre más a la izquierda, menor es el número.', ['3 − 8 = −5.', '−4 + 9 = 5.', 'Una temperatura de −3 °C es menor que 0 °C.'], 'Ubica en una recta los números −5, 2, −1 y 4 y ordénalos.'),
  'm6-fracciones-div': L('Dividir fracciones es ver cuántas veces cabe una en otra. Para dividir, se multiplica por el inverso de la segunda fracción.', ['3 ÷ 1/4 = 3 × 4 = 12.', '6/8 ÷ 3/8 = 2.', 'Dividir por 1/2 es multiplicar por 2.'], 'Calcula cuántos cuartos de pizza hay en 5 pizzas.'),
  'm6-porcentaje-de': L('El porcentaje es una parte de cada 100. Para calcular el 25 % de una cantidad, la multiplicas por 25 y divides entre 100.', ['10 % de 80 = 8.', '50 % es la mitad y 25 % es la cuarta parte.', 'Para saber qué porcentaje es una parte, divide la parte entre el total.'], 'Calcula el 20 % de descuento de un producto de ₡5 000.'),
  'm6-razon': L('Una razón compara dos cantidades. Se puede simplificar como una fracción. La escala de un mapa es una razón.', ['12 : 18 se simplifica a 2 : 3.', 'Si 1 cm del mapa son 5 km, 4 cm son 20 km.', 'Las razones equivalentes tienen la misma relación.'], 'Calcula la razón entre niñas y niños de tu grupo.'),
  'm6-areas': L('El área mide la superficie. Triángulo: base × altura ÷ 2. Paralelogramo: base × altura. Rombo: diagonal mayor × diagonal menor ÷ 2.', ['Triángulo de base 8 y altura 5: 20 cm².', 'Paralelogramo de base 6 y altura 4: 24 cm².', 'El área se mide en cm², m², etc.'], 'Dibuja un triángulo en papel cuadriculado y cuenta su área.'),
  'm6-circulo': L('La circunferencia mide 2 × π × radio y el área del círculo es π × radio × radio. π es aproximadamente 3,14.', ['El diámetro es el doble del radio.', 'Radio 5: C = 31,4 y A = 78,5.', 'π es la razón entre la circunferencia y el diámetro.'], 'Mide una tapa redonda y calcula su circunferencia.'),
  'm6-potencias': L('Una potencia es una multiplicación repetida. La raíz cuadrada es la operación contraria al cuadrado.', ['4² = 4 × 4 = 16.', '2³ = 2 × 2 × 2 = 8.', 'La raíz cuadrada de 49 es 7.'], 'Escribe los cuadrados de 1 a 12.'),
  'm6-estadistica': L('La moda es el dato que más se repite. El rango es la diferencia entre el dato mayor y el menor.', ['Datos 3, 5, 5, 7: moda 5.', 'Datos 2, 9, 4: rango 9 − 2 = 7.', 'Un gráfico ayuda a ver los datos.'], 'Pregunta la edad de cinco familiares y calcula moda y rango.'),

  'e6-oraciones': L('Las oraciones se clasifican según la intención: enunciativas, interrogativas, exclamativas, imperativas y desiderativas.', ['Enunciativa: afirma o niega.', 'Interrogativa: pregunta. Exclamativa: expresa emoción.', 'Imperativa: ordena. Desiderativa: desea.'], 'Escribe una oración de cada tipo sobre tu escuela.'),
  'e6-verbos': L('El verbo indica la acción y el tiempo: pasado, presente o futuro. Los infinitivos terminan en -ar, -er o -ir.', ['Canté (pasado), canto (presente), cantaré (futuro).', 'El verbo concuerda con el sujeto en número y persona.', 'El imperativo da órdenes: ven, come.'], 'Conjuga el verbo jugar en los tres tiempos.'),
  'e6-hiatos': L('El diptongo une dos vocales en una sola sílaba; el hiato las separa en sílabas distintas.', ['Vocales fuertes: a, e, o. Débiles: i, u.', 'Diptongo: cui-da-do. Hiato: pa-ís.', 'Dos vocales fuertes juntas forman hiato: po-e-ta.'], 'Separa en sílabas diez palabras y clasifica sus vocales.'),
  'e6-argumentacion': L('Un hecho se puede comprobar; una opinión es lo que alguien piensa. Un texto argumentativo defiende una tesis con argumentos.', ['Hecho: Costa Rica tiene siete provincias.', 'Opinión: el mejor helado es el de mora.', 'Argumentar es dar razones y respetar a los demás.'], 'Escribe una opinión y dos argumentos que la apoyen.'),
  'e6-medios': L('Los medios de comunicación informan, entretienen y persuaden. Debemos verificar la información antes de compartirla.', ['La noticia responde a: qué, quién, dónde, cuándo y por qué.', 'Las noticias falsas engañan; revisa la fuente.', 'En internet, no des datos personales a desconocidos.'], 'Busca una noticia y subraya el qué, el quién y el dónde.'),
  'e6-vocabulario': L('Los sinónimos significan casi lo mismo; los antónimos, lo contrario. Los prefijos y sufijos cambian el significado de las palabras.', ['Sinónimo de feliz: contento. Antónimo: triste.', 'in- niega: imposible. re- repite: releer.', 'Familia de palabras: pan, panadero, panadería.'], 'Escribe cinco sinónimos y cinco antónimos.'),
  'e6-signos': L('Los signos de puntuación organizan el texto. La coma enumera, la raya marca diálogos y las comillas citan.', ['Ana, ven a comer: la coma separa el vocativo.', 'Los paréntesis aclaran algo.', 'Los signos de interrogación y exclamación se abren y se cierran.'], 'Escribe un diálogo corto usando rayas.'),

  'c6-endocrino': L('El sistema endocrino produce hormonas en las glándulas. Las hormonas viajan por la sangre y regulan funciones como el crecimiento y el azúcar en sangre.', ['El páncreas produce insulina; el tiroides regula el metabolismo.', 'La hipófisis controla a otras glándulas.', 'Trabaja junto con el sistema nervioso.'], 'Escribe cuatro hábitos que cuidan tu cuerpo.'),
  'c6-drogas': L('Las drogas dañan el sistema nervioso y la salud. Prevenir es decir no y pedir ayuda a un adulto de confianza.', ['Tabaco y alcohol también son drogas.', 'La adicción es una enfermedad que requiere ayuda profesional.', 'El deporte, el arte y el diálogo protegen.'], 'Escribe tres actividades sanas que te gusten.'),
  'c6-organizacion': L('Los seres vivos se organizan en individuos, poblaciones, comunidades y ecosistemas. Se relacionan por alimentación y cooperación.', ['Productores, consumidores y descomponedores forman cadenas alimenticias.', 'Simbiosis: ambos se benefician.', 'Costa Rica tiene mucha biodiversidad.'], 'Dibuja una cadena alimenticia de un bosque.'),
  'c6-cambios': L('En los cambios físicos la sustancia es la misma; en los cambios químicos se forman sustancias nuevas.', ['Físicos: derretir hielo, cortar papel.', 'Químicos: quemar madera, oxidar un clavo, pudrir una fruta.', 'Reciclar aprovecha los materiales.'], 'Anota tres cambios físicos y tres químicos de tu casa.'),
  'c6-poblacion': L('Al crecer la población aumenta la demanda de alimentos, agua, materiales y energía. Debemos usar los recursos con responsabilidad.', ['Renovables: sol, viento, agua.', 'No renovables: petróleo y carbón.', 'Reducir, reutilizar y reciclar.'], 'Haz un plan para reducir la basura en tu casa.'),
  'c6-tierra': L('La Tierra tiene condiciones que permiten la vida: agua líquida, atmósfera y distancia adecuada al Sol. Tiene unos 4 500 millones de años.', ['La atmósfera filtra radiación dañina.', 'Los fósiles muestran seres del pasado.', 'Sembrar árboles ayuda al equilibrio ecológico.'], 'Anota tres razones por las que hay vida en la Tierra.'),
  'c6-origen': L('Según la teoría del Big Bang, el Universo se originó hace unos 13 800 millones de años. El Sistema Solar se formó hace unos 4 600 millones de años a partir de una nube de gas y polvo.', ['El Sol es el centro del Sistema Solar.', 'Una galaxia agrupa estrellas, gas y polvo.', 'Los telescopios espaciales nos permiten explorar el Universo.'], 'Dibuja una línea de tiempo del Universo.'),

  's6-mapas': L('Para ubicarnos usamos coordenadas geográficas: latitud (norte o sur del Ecuador) y longitud (este u oeste de Greenwich).', ['Los paralelos son horizontales; los meridianos, verticales.', 'La escala dice cuánto representa el mapa en la realidad.', 'La leyenda explica los símbolos.'], 'Busca en un mapa tu provincia y señala sus puntos cardinales.'),
  's6-relieve': L('Costa Rica tiene cordilleras, volcanes, valles, llanuras, costas y ríos.', ['El cerro Chirripó es la montaña más alta (3 820 m).', 'Cordilleras: Guanacaste, Tilarán, Central y Talamanca.', 'Los ríos San Juan y Sixaola marcan parte de las fronteras.'], 'Dibuja un mapa con las cordilleras de Costa Rica.'),
  's6-regiones': L('Costa Rica se divide en seis regiones socioeconómicas, cada una con actividades propias.', ['Central, Chorotega, Pacífico Central, Brunca, Huetar Caribe y Huetar Norte.', 'La Región Central tiene más población.', 'Hay agricultura, ganadería, turismo e industria.'], 'Averigua a qué región pertenece tu cantón.'),
  's6-clima': L('El tiempo atmosférico es el estado de la atmósfera en un momento; el clima es el promedio de muchos años.', ['Elementos: temperatura, lluvia, viento y humedad.', 'Factores: latitud, altitud y relieve.', 'El Pacífico tiene estación seca de diciembre a abril; en el Caribe llueve casi todo el año.'], 'Anota el tiempo durante una semana y descríbelo.'),
  's6-mundo': L('Costa Rica está en América Central, entre Nicaragua y Panamá, y tiene costas en el Pacífico y el Caribe.', ['Está en el hemisferio norte y occidental.', 'Comparte historia con los demás países centroamericanos.', 'Una ciudadanía global cuida a las personas y al planeta.'], 'Pinta en un mapa los países de Centroamérica.'),
  's6-batallas': L('En 1856 Costa Rica defendió su soberanía de los filibusteros de William Walker, bajo el presidente Juan Rafael Mora Porras.', ['Santa Rosa (20 de marzo), Rivas (11 de abril) y la Trinidad.', 'En Rivas, Juan Santamaría incendió el Mesón.', 'La Campaña fortaleció la identidad nacional.'], 'Cuenta con tus palabras por qué se recuerda a Juan Santamaría.'),
  's6-liberales': L('Entre 1870 y 1890 las reformas liberales modernizaron el país: educación, ferrocarril y economía cafetalera.', ['Mauro Fernández reformó la educación en 1886.', 'El ferrocarril unió el Valle Central con Limón.', 'Llegó gente de otros países a trabajar.'], 'Compara una escuela de 1886 con la tuya.'),
  's6-reformas40': L('En la década de 1940 se crearon instituciones sociales. En 1948 se abolió el ejército y en 1949 se promulgó la Constitución vigente.', ['CCSS (1941), Universidad de Costa Rica (1940) y Código de Trabajo (1943).', 'El 1.° de diciembre de 1948 se abolió el ejército.', 'En 1949 se reconoció el voto de las mujeres.'], 'Explica cómo ayudan hoy la CCSS y las escuelas públicas.'),
};
