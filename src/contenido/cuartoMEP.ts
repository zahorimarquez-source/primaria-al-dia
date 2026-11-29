import type { Materia, Tema } from './tipos';
import { armar, banco, item as i, type ItemBanco } from './ayudas';
import { elegir, entero, fmt, mezclar, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Temas de 4.º grado agregados al revisar los programas de estudio del MEP
 * (Matemática, Español, Ciencias y Estudios Sociales y Educación Cívica).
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
  return { id: `${PREFIJO[materia]}4-${clave}`, grado: 4, materia, emoji, nombre, descripcion, palabras, crear };
}

/* ═══════════════════════════ MATEMÁTICA ═══════════════════════════ */

const POTENCIAS = ['unidades', 'decenas', 'centenas', 'unidades de millar', 'decenas de millar', 'centenas de millar'];

const numerosMillon = (rng: Rng) => {
  if (rng() < 0.55) {
    const digs = mezclar(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6);
    const n = Number(digs.join(''));
    const p = entero(rng, 0, 5);
    const d = digs[5 - p];
    const valor = d * 10 ** p;
    const otros = [d * 10 ** Math.min(p + 1, 5), d * 10 ** Math.max(p - 1, 0), d, d * 10 ** Math.min(p + 2, 5)].filter((x) => x !== valor);
    return armar(
      rng,
      `En el número ${fmt(n)}, ¿qué valor tiene la cifra ${d}?`,
      fmt(valor),
      otros.map(fmt),
      `La cifra ${d} está en las ${POTENCIAS[p]}, así que vale ${fmt(valor)}.`,
    );
  }
  const a = entero(rng, 100000, 999999);
  let b = entero(rng, 100000, 999999);
  if (rng() < 0.4) b = a + entero(rng, 1, 90) * 10; // parecidos
  if (b === a) b = a + 1;
  const sim = a > b ? '>' : '<';
  return armar(
    rng,
    `¿Qué signo completa? ${fmt(a)} ___ ${fmt(b)}`,
    sim,
    ['<', '>', '='],
    `Se compara cifra por cifra desde la izquierda: ${fmt(a)} ${sim} ${fmt(b)}.`,
  );
};

const paresMultiplos = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const k = entero(rng, 3, 9);
    const m = entero(rng, 4, 15);
    const c = k * m;
    return armar(
      rng,
      `¿Cuál de estos números es múltiplo de ${k}?`,
      fmt(c),
      [c + 1, c - 1, c + 2, c - 2].map(fmt),
      `${c} = ${k} × ${m}, por eso es múltiplo de ${k}.`,
    );
  }
  if (modo === 1) {
    const k = entero(rng, 3, 12);
    const m = entero(rng, 3, 8);
    return armar(
      rng,
      `¿Cuál es el ${m}.º múltiplo de ${k} (sin contar el cero)?`,
      fmt(k * m),
      [k * (m + 1), k * (m - 1), k + m, k * m + k + 1].map(fmt),
      `Los múltiplos de ${k} se obtienen multiplicando: ${k} × ${m} = ${k * m}.`,
    );
  }
  const par = entero(rng, 20, 499) * 2;
  const impares = [par + 1, par - 1, par + 3, par - 3];
  return armar(rng, '¿Cuál de estos números es par?', fmt(par), impares.map(fmt), `Un número es par si termina en 0, 2, 4, 6 u 8: ${par}.`);
};

const medidas = (rng: Rng) => {
  const BANCO_MEDIDAS: ItemBanco[] = [
    i('¿A cuántos grados Celsius hierve el agua?', '100 °C', ['0 °C', '50 °C', '212 °C'], 'El agua hierve a 100 °C (212 °F).'),
    i('¿A cuántos grados Celsius se congela el agua?', '0 °C', ['32 °C', '100 °C', '-10 °C'], 'El agua se congela a 0 °C (32 °F).'),
    i('¿Con qué instrumento se mide la temperatura?', 'Un termómetro', ['Una balanza', 'Un reloj', 'Una regla'], 'El termómetro mide la temperatura.'),
    i('¿A cuántos °F equivale 0 °C?', '32 °F', ['0 °F', '100 °F', '212 °F'], 'El agua se congela a 0 °C o 32 °F.'),
    i('¿Cuántos cm² tiene 1 m²?', '10 000 cm²', ['100 cm²', '1 000 cm²', '1 000 000 cm²'], '1 m = 100 cm; 100 × 100 = 10 000.'),
    i('¿Qué unidad es mejor para medir el área de un aula?', 'Metros cuadrados (m²)', ['Metros (m)', 'Litros (L)', 'Kilogramos (kg)'], 'El área se mide en unidades cuadradas.'),
    i('¿Cuántos segundos tiene 1 minuto?', '60', ['100', '30', '24'], 'Un minuto tiene 60 segundos.'),
    i('¿Cuántos meses hay en 2 años?', '24', ['12', '20', '36'], '2 × 12 = 24.'),
  ];
  if (rng() < 0.3) {
    const it = elegir(rng, BANCO_MEDIDAS);
    return armar(rng, it.p, it.c, it.x, it.e);
  }
  const T: [string, string, string, string, number][] = [
    ['metro', 'metros', 'centímetros', 'cm', 100],
    ['kilómetro', 'kilómetros', 'metros', 'm', 1000],
    ['kilogramo', 'kilogramos', 'gramos', 'g', 1000],
    ['litro', 'litros', 'mililitros', 'mL', 1000],
    ['hora', 'horas', 'minutos', 'min', 60],
    ['semana', 'semanas', 'días', 'días', 7],
    ['año', 'años', 'meses', 'meses', 12],
  ];
  const [sing, plu, destino, , f] = elegir(rng, T);
  const n = entero(rng, 2, 9);
  const r = n * f;
  return armar(
    rng,
    `¿Cuántos ${destino} hay en ${n} ${plu}?`,
    fmt(r),
    [r * 10, Number.isInteger(r / 10) ? r / 10 : r + 2 * f, r + f, r - f].map(fmt),
    `1 ${sing} equivale a ${fmt(f)} ${destino}; entonces ${n} × ${fmt(f)} = ${fmt(r)}.`,
  );
};

const estadistica = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    // media entera
    const c = entero(rng, 4, 6);
    const m = entero(rng, 6, 20);
    let vals: number[] = [];
    for (let t = 0; t < 200; t++) {
      vals = Array.from({ length: c - 1 }, () => entero(rng, Math.max(1, m - 5), m + 5));
      const ult = c * m - vals.reduce((a, b) => a + b, 0);
      if (ult >= 1 && ult <= m + 8) {
        vals.push(ult);
        break;
      }
    }
    if (vals.length !== c) vals = Array(c).fill(m);
    return armar(
      rng,
      `Los puntos de un juego fueron: ${vals.join(', ')}. ¿Cuál es la media aritmética?`,
      String(m),
      [m + 1, m - 1, m + 2, Math.max(...vals)].map(String),
      `Suma = ${vals.reduce((a, b) => a + b, 0)}; se divide entre ${c} datos: ${m}.`,
    );
  }
  if (modo === 1) {
    const moda = entero(rng, 2, 15);
    const otros = mezclar(rng, Array.from({ length: 20 }, (_, k) => k + 1).filter((x) => x !== moda)).slice(0, 4);
    const lista = mezclar(rng, [moda, moda, moda, ...otros]);
    return armar(
      rng,
      `En la lista ${lista.join(', ')}, ¿cuál es la moda?`,
      String(moda),
      otros.map(String),
      `La moda es el dato que más se repite: el ${moda} aparece 3 veces.`,
    );
  }
  const datos = Array.from({ length: 6 }, () => entero(rng, 5, 60));
  const mx = Math.max(...datos);
  const mn = Math.min(...datos);
  if (mx === mn) datos[0] = mx + 7;
  const MX = Math.max(...datos);
  const MN = Math.min(...datos);
  const rec = MX - MN;
  return armar(
    rng,
    `Las alturas (en cm) de unas plantas son: ${datos.join(', ')}. ¿Cuál es el recorrido?`,
    String(rec),
    [MX, MN, MX + MN, rec + 1].map(String),
    `Recorrido = máximo − mínimo = ${MX} − ${MN} = ${rec}.`,
  );
};

const probabilidad = banco([
  i('¿Cuál de estas situaciones es un experimento aleatorio?', 'Lanzar un dado', ['Sumar 2 + 2', 'Contar los dedos de una mano', 'Medir un lápiz'], 'No se sabe de antemano qué número saldrá.'),
  i('¿Cuántos resultados posibles tiene lanzar una moneda?', '2', ['1', '3', '6'], 'Puede caer cara o cruz.'),
  i('¿Cuántos resultados posibles tiene lanzar un dado común?', '6', ['2', '4', '12'], 'Las caras van del 1 al 6.'),
  i('En una bolsa hay 5 bolitas rojas y 1 azul. Sacas una sin mirar. ¿Qué es más probable?', 'Que salga roja', ['Que salga azul', 'Es igual de probable', 'No puede salir roja'], 'Hay más bolitas rojas, así que es más probable.'),
  i('En una bolsa hay 3 bolitas verdes y 3 amarillas. ¿Qué color es más probable?', 'Igual de probables', ['Verde', 'Amarillo', 'Ninguno'], 'Hay la misma cantidad de cada color.'),
  i('En una bolsa hay 1 bolita roja y 7 azules. Sacar roja es…', 'Menos probable que sacar azul', ['Más probable que azul', 'Igual de probable que azul', 'Imposible'], 'Hay solo una roja entre ocho bolitas.'),
  i('Al lanzar un dado, ¿cuáles resultados son números pares?', '2, 4 y 6', ['1, 3 y 5', 'Solo el 6', '1, 2 y 3'], 'Los pares del dado son 2, 4 y 6.'),
  i('Al lanzar un dado, ¿cuántos resultados son a favor de "salir un número mayor que 4"?', '2 (el 5 y el 6)', ['1', '4', '6'], 'Solo el 5 y el 6 son mayores que 4.'),
  i('¿Cómo se llama el conjunto de todos los resultados posibles de un experimento?', 'Puntos muestrales', ['Datos de la media', 'Ejes de simetría', 'Ángulos'], 'Los puntos muestrales son los resultados posibles.'),
]);

const triangulos = banco([
  i('¿Cuántos lados iguales tiene un triángulo equilátero?', 'Tres', ['Dos', 'Ninguno', 'Cuatro'], 'Equilátero: los tres lados son iguales.'),
  i('Un triángulo con dos lados iguales se llama…', 'Isósceles', ['Equilátero', 'Escaleno', 'Rectángulo'], 'Isósceles tiene dos lados iguales.'),
  i('Un triángulo con los tres lados de distinta medida se llama…', 'Escaleno', ['Equilátero', 'Isósceles', 'Acutángulo'], 'Escaleno: ningún lado es igual.'),
  i('Un triángulo con un ángulo recto (de 90°) se llama…', 'Rectángulo', ['Acutángulo', 'Obtusángulo', 'Equilátero'], 'Rectángulo tiene un ángulo de 90°.'),
  i('Un triángulo con los tres ángulos agudos es…', 'Acutángulo', ['Rectángulo', 'Obtusángulo', 'Escaleno'], 'Acutángulo: tres ángulos menores de 90°.'),
  i('Un triángulo con un ángulo obtuso (mayor de 90°) es…', 'Obtusángulo', ['Acutángulo', 'Rectángulo', 'Isósceles'], 'Obtusángulo tiene un ángulo mayor de 90°.'),
  i('¿Cuántos vértices tiene un triángulo?', '3', ['2', '4', '6'], 'Un triángulo tiene 3 vértices, 3 lados y 3 ángulos.'),
  i('Un triángulo tiene lados de 5 cm, 5 cm y 8 cm. ¿Cómo se clasifica por sus lados?', 'Isósceles', ['Equilátero', 'Escaleno', 'Rectángulo'], 'Tiene dos lados iguales.'),
  i('Un triángulo tiene lados de 4 cm, 6 cm y 9 cm. ¿Cómo se clasifica por sus lados?', 'Escaleno', ['Equilátero', 'Isósceles', 'Obtusángulo'], 'Ningún lado es igual.'),
  i('¿Qué instrumentos se usan para trazar un triángulo con exactitud?', 'Regla, compás y transportador', ['Balanza y termómetro', 'Solo lápiz', 'Calculadora'], 'Se miden lados con regla y ángulos con transportador.'),
]);

const cuadrilateros = banco([
  i('¿Cuántos lados tiene un cuadrilátero?', '4', ['3', '5', '6'], 'Cuadri- significa cuatro.'),
  i('¿Cuál es un paralelogramo?', 'El rectángulo', ['El trapecio', 'El trapezoide', 'El triángulo'], 'Un paralelogramo tiene dos pares de lados paralelos.'),
  i('Un cuadrilátero con solo un par de lados paralelos es un…', 'Trapecio', ['Cuadrado', 'Rombo', 'Rectángulo'], 'El trapecio tiene un solo par de lados paralelos.'),
  i('Un cuadrilátero sin lados paralelos es un…', 'Trapezoide', ['Trapecio', 'Rombo', 'Cuadrado'], 'El trapezoide no tiene lados paralelos.'),
  i('¿Qué cuadrilátero tiene los 4 lados iguales y 4 ángulos rectos?', 'Cuadrado', ['Rectángulo', 'Rombo', 'Romboide'], 'El cuadrado combina ambas propiedades.'),
  i('El rombo se caracteriza por tener…', 'Los cuatro lados iguales', ['Cuatro ángulos rectos', 'Solo dos lados paralelos', 'Tres lados'], 'El rombo tiene 4 lados iguales, pero sus ángulos no son rectos.'),
  i('El rectángulo tiene…', 'Cuatro ángulos rectos y lados opuestos iguales', ['Cuatro lados iguales siempre', 'Un solo par de lados paralelos', 'Ningún ángulo recto'], 'Sus lados opuestos son iguales y paralelos.'),
  i('¿Cuántas diagonales tiene un cuadrilátero?', '2', ['1', '3', '4'], 'Une vértices que no son vecinos: son 2 diagonales.'),
  i('¿Qué es una diagonal?', 'Un segmento que une dos vértices no consecutivos', ['El contorno de la figura', 'La mitad de un lado', 'Un ángulo recto'], 'Cruza la figura de vértice a vértice.'),
  i('¿Cuál es un polígono regular?', 'El cuadrado', ['El trapecio', 'El rectángulo largo', 'El trapezoide'], 'Un polígono regular tiene lados y ángulos iguales.'),
]);

const simetria = banco([
  i('¿Qué es un eje de simetría?', 'Una línea que divide la figura en dos mitades iguales', ['El contorno de la figura', 'El centro de un ángulo', 'La suma de los lados'], 'Al doblar por el eje, las dos mitades coinciden.'),
  i('¿Cuántos ejes de simetría tiene un cuadrado?', '4', ['1', '2', '8'], 'Tiene 2 diagonales, 1 vertical y 1 horizontal.'),
  i('¿Cuántos ejes de simetría tiene un rectángulo que no es cuadrado?', '2', ['1', '4', '0'], 'Uno vertical y uno horizontal.'),
  i('¿Cuántos ejes de simetría tiene un triángulo equilátero?', '3', ['1', '2', '6'], 'Uno por cada vértice.'),
  i('¿Cuántos ejes de simetría tiene un triángulo isósceles?', '1', ['3', '2', '0'], 'Solo el que pasa por el vértice entre los lados iguales.'),
  i('¿Cuántos ejes de simetría tiene un romboide (no rombo)?', '0', ['1', '2', '4'], 'No se puede doblar en dos mitades iguales.'),
  i('Si reflejas un punto en una recta, el punto homólogo queda…', 'A la misma distancia de la recta, al otro lado', ['Sobre la recta', 'Al mismo lado', 'Más lejos siempre'], 'El reflejo conserva la distancia al eje.'),
  i('¿Qué figura tiene infinitos ejes de simetría?', 'El círculo', ['El cuadrado', 'El triángulo', 'El rectángulo'], 'Cualquier diámetro es eje de simetría.'),
]);

const angulos = banco([
  i('¿Cuánto mide un ángulo recto?', '90°', ['45°', '180°', '360°'], 'El ángulo recto mide 90°.'),
  i('Un ángulo menor que 90° se llama…', 'Agudo', ['Obtuso', 'Recto', 'Llano'], 'Agudo: menor de 90°.'),
  i('Un ángulo mayor que 90° y menor que 180° se llama…', 'Obtuso', ['Agudo', 'Recto', 'Nulo'], 'Obtuso: entre 90° y 180°.'),
  i('Un ángulo de 180° se llama…', 'Llano', ['Recto', 'Agudo', 'Obtuso'], 'Llano: forma una línea recta.'),
  i('¿Con qué instrumento se miden los ángulos?', 'Transportador', ['Compás', 'Termómetro', 'Balanza'], 'El transportador mide ángulos en grados.'),
  i('Un ángulo de 35° es…', 'Agudo', ['Recto', 'Obtuso', 'Llano'], 'Es menor de 90°.'),
  i('Un ángulo de 120° es…', 'Obtuso', ['Agudo', 'Recto', 'Llano'], 'Está entre 90° y 180°.'),
  i('¿Cómo se llama el punto donde se unen los dos lados de un ángulo?', 'Vértice', ['Diagonal', 'Eje', 'Moda'], 'El vértice es el punto de unión.'),
  i('La esquina de una hoja de papel forma un ángulo…', 'Recto', ['Agudo', 'Obtuso', 'Llano'], 'Mide 90°.'),
]);

/* ═══════════════════════════ ESPAÑOL ═══════════════════════════ */

const tiposTexto = banco([
  i('Un texto que cuenta hechos con personajes, inicio, nudo y desenlace es…', 'Narrativo', ['Descriptivo', 'Expositivo', 'Instructivo'], 'El texto narrativo cuenta una historia.'),
  i('Un texto que dice cómo es una persona, lugar u objeto es…', 'Descriptivo', ['Narrativo', 'Expositivo', 'Una carta'], 'El descriptivo muestra características.'),
  i('Un texto que explica o informa sobre un tema (por ejemplo los volcanes) es…', 'Expositivo', ['Narrativo', 'Descriptivo', 'Un poema'], 'El expositivo informa.'),
  i('"Había una vez un pez que soñaba con volar" parece el inicio de un texto…', 'Narrativo', ['Descriptivo', 'Expositivo', 'Científico'], 'Empieza a contar una historia.'),
  i('"La casa es grande, de paredes azules y techo rojo" es un texto…', 'Descriptivo', ['Narrativo', 'Expositivo', 'Instructivo'], 'Dice cómo es la casa.'),
  i('"Los volcanes se forman cuando el magma sube a la superficie" es un texto…', 'Expositivo', ['Narrativo', 'Descriptivo', 'Poético'], 'Explica cómo ocurre algo.'),
  i('¿Qué partes tiene un cuento?', 'Inicio, nudo y desenlace', ['Título, firma y fecha', 'Saludo y despedida', 'Causa y efecto solamente'], 'Un cuento tiene inicio, nudo y desenlace.'),
  i('¿En qué parte del cuento ocurre el problema principal?', 'En el nudo', ['En el inicio', 'En el desenlace', 'En el título'], 'El nudo muestra el conflicto.'),
  i('¿Qué es una leyenda?', 'Un relato tradicional con elementos fantásticos', ['Un texto de ciencias', 'Una receta', 'Un aviso'], 'Las leyendas se transmiten de generación en generación.'),
]);

const ideaPrincipal = banco([
  i('¿Qué es la idea principal de un texto?', 'Lo más importante que dice el texto', ['El título solamente', 'La última palabra', 'Un dato curioso cualquiera'], 'Resume de qué trata el texto.'),
  i('Texto: "Las abejas fabrican miel, polinizan flores y viven en colmenas." ¿Cuál es la idea principal?', 'Las abejas hacen varias cosas importantes', ['Las flores son rojas', 'La miel es dulce', 'Las colmenas son de madera'], 'Resume lo que dice todo el texto.'),
  i('Texto: "Elena se levantó, se lavó los dientes y desayunó. Después caminó a la escuela." ¿De qué trata?', 'De lo que hizo Elena en la mañana', ['De los dientes', 'De una escuela nueva', 'De los desayunos del mundo'], 'Cuenta una secuencia de la mañana.'),
  i('Las ideas complementarias de un texto…', 'Dan detalles que apoyan la idea principal', ['Reemplazan la idea principal', 'No se relacionan con el texto', 'Son siempre el título'], 'Complementan y explican.'),
  i('¿Para qué sirve subrayar?', 'Para marcar las ideas importantes', ['Para decorar', 'Para borrar', 'Para saltar palabras'], 'Subrayar ayuda a encontrar la idea principal.'),
  i('Un resumen debe…', 'Decir lo esencial con pocas palabras', ['Copiar todo el texto', 'Agregar cosas nuevas', 'Ser más largo que el texto'], 'Resumir es acortar sin perder lo importante.'),
  i('Antes de leer, ¿qué ayuda a comprender mejor?', 'Recordar lo que ya sabes del tema', ['No mirar el título', 'Leer muy rápido', 'Saltarse párrafos'], 'Los conocimientos previos ayudan a comprender.'),
  i('Si no entiendes un párrafo, ¿qué puedes hacer?', 'Releerlo con calma', ['Seguir sin leerlo', 'Adivinar siempre', 'Cerrar el libro'], 'Releer es una estrategia de comprensión.'),
]);

const sinonimos = banco([
  i('Un sinónimo de "grande" es…', 'Enorme', ['Pequeño', 'Delgado', 'Rápido'], 'Enorme significa casi lo mismo que grande.'),
  i('Un antónimo de "alto" es…', 'Bajo', ['Largo', 'Grande', 'Fuerte'], 'Alto y bajo son opuestos.'),
  i('Un sinónimo de "bonito" es…', 'Hermoso', ['Feo', 'Triste', 'Sucio'], 'Hermoso y bonito se parecen.'),
  i('Un antónimo de "alegre" es…', 'Triste', ['Contento', 'Feliz', 'Gracioso'], 'Alegre y triste son opuestos.'),
  i('Un sinónimo de "rápido" es…', 'Veloz', ['Lento', 'Pesado', 'Débil'], 'Veloz significa lo mismo que rápido.'),
  i('Un antónimo de "limpio" es…', 'Sucio', ['Aseado', 'Claro', 'Nuevo'], 'Limpio y sucio son opuestos.'),
  i('Las palabras que significan casi lo mismo se llaman…', 'Sinónimos', ['Antónimos', 'Homófonas', 'Esdrújulas'], 'Sinónimos: significado parecido.'),
  i('Las palabras con significado contrario se llaman…', 'Antónimos', ['Sinónimos', 'Agudas', 'Verbos'], 'Antónimos: significado opuesto.'),
  i('Un antónimo de "abrir" es…', 'Cerrar', ['Empezar', 'Soltar', 'Mirar'], 'Abrir y cerrar son opuestos.'),
  i('Un sinónimo de "comenzar" es…', 'Iniciar', ['Terminar', 'Parar', 'Perder'], 'Comenzar e iniciar significan lo mismo.'),
]);

const gramatica = banco([
  i('¿Qué palabra es un sustantivo?', 'Perro', ['Correr', 'Rápido', 'Muy'], 'Los sustantivos nombran personas, animales o cosas.'),
  i('¿Qué palabra es un adjetivo?', 'Pequeño', ['Mesa', 'Cantar', 'Ayer'], 'El adjetivo dice cómo es el sustantivo.'),
  i('¿Qué palabra es un verbo?', 'Saltar', ['Ventana', 'Verde', 'Nube'], 'El verbo expresa acciones.'),
  i('En "La niña alta corre", ¿cuál palabra es el adjetivo?', 'alta', ['niña', 'corre', 'La'], 'Alta dice cómo es la niña.'),
  i('En "El gato duerme en el sofá", ¿cuál es el verbo?', 'duerme', ['gato', 'sofá', 'el'], 'Duerme es la acción.'),
  i('¿Cuál es el plural de "lápiz"?', 'Lápices', ['Lápizes', 'Lápizs', 'Lápis'], 'Si termina en z, se cambia por c y se agrega es.'),
  i('¿Cuál es el femenino de "profesor"?', 'Profesora', ['Profesoro', 'Profesorea', 'Profesorés'], 'Cambia la o por a.'),
  i('¿Qué palabra está en plural?', 'Casas', ['Casa', 'Cama', 'Mesa'], 'El plural suele terminar en s.'),
  i('¿Cuál de estas oraciones está bien concordada?', 'Las flores amarillas son bonitas.', ['Las flor amarillo es bonito.', 'El flores amarillas son bonita.', 'Las flores amarilla es bonitas.'], 'Artículo, sustantivo y adjetivo deben coincidir en género y número.'),
]);

const escritura = banco([
  i('¿Qué lleva una carta al principio?', 'Lugar, fecha y saludo', ['Solo la firma', 'La despedida', 'Un dibujo'], 'Una carta inicia con lugar, fecha y saludo.'),
  i('¿Con qué parte de la carta termina el mensaje?', 'Con la despedida y la firma', ['Con el saludo', 'Con la fecha', 'Con el título'], 'Se cierra con despedida y firma.'),
  i('Una noticia responde a…', 'Qué, quién, cuándo, dónde y por qué', ['Solo quién', 'Solo cuándo', 'Cómo se llama el autor'], 'Informa los datos principales de un hecho.'),
  i('El título de una noticia se llama…', 'Titular', ['Desenlace', 'Saludo', 'Firma'], 'El titular resume la noticia.'),
  i('Para escribir instrucciones debes…', 'Ordenar los pasos', ['Mezclar los pasos', 'Contar un cuento', 'Poner solo adjetivos'], 'Las instrucciones siguen un orden.'),
  i('Una receta de cocina es un texto…', 'Instructivo', ['Narrativo', 'Descriptivo', 'Poético'], 'Explica pasos para hacer algo.'),
  i('Antes de escribir un texto conviene…', 'Planear lo que vas a decir', ['Escribir sin pensar', 'Copiar a un compañero', 'Dejarlo para después'], 'Planear ayuda a organizar las ideas.'),
  i('Después de escribir un texto, ¿qué debes hacer?', 'Revisar ortografía y puntuación', ['Entregarlo sin leerlo', 'Borrar todo', 'Cambiar de tema'], 'Revisar mejora la escritura.'),
  i('¿Qué se escribe con mayúscula inicial?', 'Los nombres propios', ['Los verbos', 'Los adjetivos', 'Los días de la semana siempre'], 'Los nombres de personas y lugares llevan mayúscula.'),
]);

const puntuacion = banco([
  i('¿Qué signo se usa al final de una oración que pregunta?', '?', ['.', ',', ':'], 'Se usa ¿ al inicio y ? al final.'),
  i('¿Qué signos se usan para expresar sorpresa o emoción?', '¡ !', ['¿ ?', '« »', '( )'], 'Son los signos de exclamación.'),
  i('Al final de una oración que afirma algo se escribe…', 'Punto', ['Coma', 'Dos puntos', 'Guion'], 'El punto cierra la oración.'),
  i('La coma se usa para…', 'Separar elementos de una lista', ['Terminar el párrafo', 'Hacer preguntas', 'Marcar un título'], 'Separa elementos: manzanas, peras y uvas.'),
  i('¿Qué oración está bien escrita?', '¿Cómo te llamas?', ['Cómo te llamas?', '¿Cómo te llamas', 'Cómo te llamas.'], 'Una pregunta lleva dos signos de interrogación.'),
  i('Después de un punto se escribe…', 'Mayúscula', ['Minúscula siempre', 'Coma', 'Nada'], 'Tras un punto comienza una nueva oración.'),
  i('En la lista "pan, leche, huevos y queso", ¿para qué sirven las comas?', 'Para separar los elementos', ['Para preguntar', 'Para exclamar', 'Para terminar el texto'], 'Separan cada elemento de la lista.'),
  i('¿Qué signo se usa antes de enumerar algo, por ejemplo "Necesito: lápiz y borrador"?', 'Dos puntos', ['Punto final', 'Comillas', 'Exclamación'], 'Los dos puntos anuncian una enumeración.'),
]);

/* ═══════════════════════════ CIENCIAS ═══════════════════════════ */

const respiratorio = banco([
  i('¿Qué gas necesitamos tomar del aire para vivir?', 'Oxígeno', ['Dióxido de carbono', 'Helio', 'Humo'], 'Respiramos oxígeno.'),
  i('¿Qué órgano es el principal del sistema respiratorio?', 'Los pulmones', ['El estómago', 'El corazón', 'El hígado'], 'En los pulmones se intercambian los gases.'),
  i('¿Por dónde pasa el aire primero?', 'Nariz', ['Pulmones', 'Estómago', 'Oído'], 'El aire entra por la nariz o la boca.'),
  i('Cuando exhalamos, sacamos…', 'Dióxido de carbono', ['Oxígeno puro', 'Agua solamente', 'Nitrógeno'], 'Exhalar expulsa el dióxido de carbono.'),
  i('¿Cómo se llama el músculo que ayuda a respirar?', 'Diafragma', ['Bíceps', 'Corazón', 'Esófago'], 'El diafragma sube y baja al respirar.'),
  i('¿Qué conducto lleva el aire hacia los pulmones?', 'La tráquea', ['El esófago', 'El intestino', 'La vena'], 'La tráquea comunica la garganta con los pulmones.'),
  i('¿Cómo cuidamos el sistema respiratorio?', 'Evitando el humo del cigarrillo', ['Respirando humo', 'Sin lavarse las manos', 'Sin ventilar la casa'], 'El humo daña los pulmones.'),
  i('Al toser o estornudar, ¿qué debemos hacer?', 'Cubrirnos con el antebrazo o un pañuelo', ['Escupir al suelo', 'Hacerlo sobre otras personas', 'Taparnos los ojos'], 'Así evitamos contagiar enfermedades.'),
  i('Al hacer ejercicio, la respiración…', 'Se acelera', ['Se detiene', 'Se vuelve más lenta', 'No cambia nunca'], 'El cuerpo necesita más oxígeno.'),
]);

const circulatorio = banco([
  i('¿Qué órgano bombea la sangre?', 'El corazón', ['Los pulmones', 'El estómago', 'El cerebro'], 'El corazón es una bomba muscular.'),
  i('Los vasos que llevan la sangre desde el corazón se llaman…', 'Arterias', ['Venas', 'Tráqueas', 'Bronquios'], 'Las arterias salen del corazón.'),
  i('Los vasos que devuelven la sangre al corazón se llaman…', 'Venas', ['Arterias', 'Nervios', 'Huesos'], 'Las venas regresan la sangre.'),
  i('¿Qué células de la sangre transportan oxígeno?', 'Glóbulos rojos', ['Glóbulos blancos', 'Plaquetas', 'Pelos'], 'Los glóbulos rojos llevan oxígeno.'),
  i('¿Qué células de la sangre nos defienden de los microbios?', 'Glóbulos blancos', ['Glóbulos rojos', 'Plaquetas', 'Plasma'], 'Los glóbulos blancos defienden el cuerpo.'),
  i('¿Qué componente de la sangre ayuda a que se detenga un sangrado?', 'Las plaquetas', ['Los glóbulos rojos', 'El plasma', 'Los pulmones'], 'Las plaquetas ayudan a coagular.'),
  i('¿Dónde puedes sentir el pulso?', 'En la muñeca o el cuello', ['En el codo', 'En el cabello', 'En la rodilla'], 'Ahí las arterias están cerca de la piel.'),
  i('¿Qué ayuda a cuidar el corazón?', 'Hacer ejercicio y comer sano', ['Comer solo dulces', 'No moverse', 'Dormir muy poco'], 'Hábitos sanos protegen el corazón.'),
  i('¿Cuántas cavidades tiene el corazón humano?', 'Cuatro', ['Dos', 'Tres', 'Seis'], 'Dos aurículas y dos ventrículos.'),
]);

const luz = banco([
  i('¿Cuál es la principal fuente natural de luz en la Tierra?', 'El Sol', ['La Luna', 'Un bombillo', 'Una vela'], 'El Sol emite luz propia.'),
  i('Un material que deja pasar toda la luz es…', 'Transparente', ['Opaco', 'Translúcido', 'Rugoso'], 'Por ejemplo, un vidrio limpio.'),
  i('Un material que deja pasar solo un poco de luz es…', 'Translúcido', ['Transparente', 'Opaco', 'Pulido'], 'Por ejemplo, el papel encerado.'),
  i('Un material que no deja pasar la luz es…', 'Opaco', ['Transparente', 'Translúcido', 'Líquido'], 'Por ejemplo, la madera.'),
  i('Cuando la luz rebota en una superficie pulida, ocurre la…', 'Reflexión', ['Refracción', 'Evaporación', 'Condensación'], 'Los espejos reflejan la luz.'),
  i('Cuando la luz cambia de dirección al pasar del aire al agua, ocurre la…', 'Refracción', ['Reflexión', 'Sombra', 'Combustión'], 'Por eso un lápiz parece quebrado dentro de un vaso con agua.'),
  i('Las sombras se forman cuando la luz choca con un objeto…', 'Opaco', ['Transparente', 'Invisible', 'Líquido'], 'El objeto opaco bloquea la luz.'),
  i('¿Cuál es una fuente de luz artificial?', 'Una lámpara', ['El Sol', 'Una estrella', 'Un rayo solar'], 'La lámpara fue hecha por las personas.'),
  i('¿Qué precaución debemos tomar con la luz del sol?', 'No mirarlo directamente y usar protector solar', ['Mirarlo fijamente', 'Pasar horas al sol sin protección', 'Usar espejos para apuntarlo a los ojos'], 'La luz intensa puede dañar los ojos y la piel.'),
]);

const movimiento = (rng: Rng) => {
  if (rng() < 0.45) {
    const ciclista = rng() < 0.5;
    const v = ciclista ? entero(rng, 2, 6) * 5 : entero(rng, 4, 12) * 10;
    const t = entero(rng, 2, 6);
    const d = v * t;
    return armar(
      rng,
      `${ciclista ? 'Un ciclista' : 'Un autobús'} recorre ${d} km en ${t} horas a rapidez constante. ¿Cuál es su rapidez?`,
      `${v} km/h`,
      [`${v + 5} km/h`, `${v - 5} km/h`, `${d} km/h`, `${v * 2} km/h`],
      `Rapidez = distancia ÷ tiempo = ${d} ÷ ${t} = ${v} km/h.`,
    );
  }
  return banco([
    i('¿Qué indica la rapidez?', 'Qué tan rápido se mueve un objeto', ['Qué tan pesado es', 'De qué color es', 'Cuánto brilla'], 'Es la distancia recorrida en cierto tiempo.'),
    i('Un objeto está en reposo cuando…', 'No cambia de posición', ['Se mueve rápido', 'Cambia de color', 'Siempre cae'], 'Reposo es no moverse.'),
    i('¿En qué unidad se suele medir la rapidez de un carro?', 'Kilómetros por hora (km/h)', ['Litros', 'Kilogramos', 'Grados'], 'Indica los kilómetros recorridos en una hora.'),
    i('Si dos corredores hacen el mismo recorrido y uno llega primero, ese corredor tuvo…', 'Mayor rapidez', ['Menor rapidez', 'Más peso', 'Menos energía siempre'], 'Recorrió la misma distancia en menos tiempo.'),
    i('Un objeto está en movimiento cuando…', 'Cambia de posición con el tiempo', ['Está quieto', 'Está apagado', 'Está frío'], 'Se mueve respecto a otros objetos.'),
    i('¿Qué instrumento mide el tiempo?', 'Un cronómetro', ['Un termómetro', 'Una balanza', 'Un transportador'], 'El cronómetro mide el tiempo con exactitud.'),
    i('Para calcular la rapidez, dividimos…', 'La distancia entre el tiempo', ['El tiempo entre el peso', 'El peso entre la distancia', 'El tiempo entre la temperatura'], 'Rapidez = distancia ÷ tiempo.'),
  ])(rng);
};

const estructuraTierra = banco([
  i('¿Cómo se llama la capa externa y sólida de la Tierra?', 'Corteza', ['Manto', 'Núcleo', 'Atmósfera'], 'Vivimos sobre la corteza terrestre.'),
  i('¿Qué capa está entre la corteza y el núcleo?', 'El manto', ['La atmósfera', 'El océano', 'La biosfera'], 'El manto está debajo de la corteza.'),
  i('¿Cómo es el centro de la Tierra?', 'Muy caliente', ['Helado', 'Hueco y frío', 'Lleno de aire'], 'El núcleo tiene temperaturas muy altas.'),
  i('¿Cómo se llama la capa de aire que rodea la Tierra?', 'Atmósfera', ['Corteza', 'Núcleo', 'Hidrosfera'], 'La atmósfera contiene el aire que respiramos.'),
  i('La hidrosfera es el conjunto de…', 'Las aguas de la Tierra', ['Los gases', 'Las rocas', 'Los seres vivos'], 'Incluye océanos, ríos, lagos y hielo.'),
  i('¿Qué parte de la superficie de la Tierra está cubierta de agua, aproximadamente?', 'Más de la mitad', ['Una cuarta parte', 'Casi nada', 'Toda'], 'Cerca de tres cuartas partes son agua.'),
  i('La biosfera es…', 'El conjunto de los seres vivos del planeta', ['El centro de la Tierra', 'La capa de aire', 'Un tipo de roca'], 'Incluye plantas, animales y personas.'),
  i('¿Qué sucede en una erupción volcánica?', 'Sale material caliente del interior de la Tierra', ['Se forma un lago', 'Se pone fría la corteza', 'Aumenta el oxígeno'], 'El magma sube y sale por el volcán.'),
]);

const contaminacion = banco([
  i('¿Qué causa la contaminación del aire?', 'El humo de vehículos y fábricas', ['Sembrar árboles', 'Usar bicicleta', 'Reciclar'], 'Los gases dañan la calidad del aire.'),
  i('¿Qué causa la contaminación del agua?', 'Tirar basura y químicos a los ríos', ['Cuidar las cuencas', 'Plantar árboles', 'Ahorrar agua'], 'Los desechos ensucian el agua.'),
  i('¿Cuál es una forma de prevenir la contaminación?', 'Reciclar y no quemar basura', ['Tirar basura en la calle', 'Dejar el motor prendido', 'Quemar plásticos'], 'Evitar basura y quemas reduce la contaminación.'),
  i('Las tres R del ambiente son…', 'Reducir, reutilizar y reciclar', ['Romper, rasgar y regalar', 'Reír, rezar y rodar', 'Rápido, real y rico'], 'Ayudan a producir menos basura.'),
  i('Usar la bicicleta o caminar en lugar del carro ayuda a…', 'Reducir la contaminación del aire', ['Gastar más combustible', 'Ensuciar el agua', 'Calentar el suelo'], 'No produce humo.'),
  i('¿Cuál es un efecto de la contaminación del agua?', 'Enferma a peces y personas', ['Hace crecer más árboles', 'Limpia los ríos', 'Aumenta la luz'], 'Daña a los seres vivos.'),
  i('Separar los residuos (papel, plástico, vidrio) sirve para…', 'Poder reciclarlos', ['Hacer más basura', 'Quemarlos', 'Enterrarlos todos juntos'], 'Los residuos separados se reciclan mejor.'),
  i('Los árboles ayudan al aire porque…', 'Absorben dióxido de carbono y liberan oxígeno', ['Producen humo', 'Gastan oxígeno', 'Calientan la atmósfera'], 'Las plantas hacen fotosíntesis.'),
]);

/* ═══════════════════════════ ESTUDIOS SOCIALES ═══════════════════════════ */

const relieve = banco([
  i('¿Cómo se llaman las zonas altas de montañas unidas en forma de línea?', 'Cordilleras', ['Llanuras', 'Costas', 'Valles'], 'Una cordillera es una cadena de montañas.'),
  i('Las zonas planas y extensas se llaman…', 'Llanuras', ['Cordilleras', 'Volcanes', 'Golfos'], 'Las llanuras son terrenos muy planos.'),
  i('Las tierras bajas entre montañas se llaman…', 'Valles', ['Cordilleras', 'Costas', 'Mesetas altas'], 'El Valle Central es un ejemplo.'),
  i('La franja de tierra junto al mar se llama…', 'Costa', ['Valle', 'Cordillera', 'Llanura central'], 'Costa Rica tiene costa en dos océanos.'),
  i('¿Cuál es una cordillera de Costa Rica?', 'Cordillera de Talamanca', ['Cordillera de los Andes', 'Himalaya', 'Alpes'], 'Talamanca está al sur del país.'),
  i('¿Cuál es el cerro más alto de Costa Rica?', 'Chirripó', ['Irazú', 'Arenal', 'Poás'], 'El Chirripó es el punto más alto del país.'),
  i('¿Qué es un golfo?', 'Una parte del mar que entra en la tierra', ['Una montaña', 'Un río', 'Una llanura'], 'El golfo de Nicoya es un ejemplo.'),
  i('Las llanuras de San Carlos y Tortuguero están en la zona…', 'Norte y Caribe', ['Del Pacífico sur', 'De las montañas altas', 'Central'], 'Son llanuras de la vertiente norte y caribeña.'),
  i('¿Qué ventaja tienen las llanuras para las personas?', 'Facilitan sembrar y construir', ['No hay agua', 'Son muy frías', 'No hay suelo'], 'Su terreno plano sirve para la agricultura y las vías.'),
]);

const regiones = banco([
  i('¿Qué es una región?', 'Un territorio con características comunes', ['Un país', 'Un tipo de clima solamente', 'Una casa'], 'Una región comparte rasgos geográficos, económicos o culturales.'),
  i('¿Cuántas regiones socioeconómicas tiene Costa Rica?', 'Seis', ['Tres', 'Siete', 'Nueve'], 'Son seis regiones de planificación.'),
  i('¿Cuál es una región socioeconómica de Costa Rica?', 'Chorotega', ['Amazónica', 'Andina', 'Patagónica'], 'Es la región de Guanacaste y la península de Nicoya.'),
  i('La región Huetar Caribe corresponde principalmente a…', 'Limón y la costa caribeña', ['Guanacaste', 'Puntarenas', 'San José'], 'Está en el Caribe.'),
  i('La región Brunca se ubica en…', 'La zona sur del país', ['El Caribe', 'El norte', 'La capital'], 'Incluye Pérez Zeledón, Golfito y Osa.'),
  i('La región con más población y donde está San José es la…', 'Central', ['Brunca', 'Huetar Norte', 'Pacífico Central'], 'Es la región Central, en el Valle Central.'),
  i('La región Huetar Norte incluye cantones como…', 'San Carlos y Upala', ['Limón y Talamanca', 'Golfito y Corredores', 'Cañas y Liberia'], 'Está en la parte norte del país.'),
  i('Los hechos, personajes y manifestaciones artísticas de una zona forman su…', 'Historia y cultura regional', ['Solo el clima', 'El mapa del mundo', 'Las leyes nacionales'], 'Conocerlos fortalece la identidad regional.'),
]);

const climaCR = banco([
  i('¿Cuáles son las dos estaciones principales de Costa Rica?', 'Seca y lluviosa', ['Primavera y otoño', 'Nieve y calor', 'Invierno y verano europeos'], 'Hay estación seca y estación lluviosa.'),
  i('¿En qué meses es la estación lluviosa, aproximadamente?', 'De mayo a noviembre', ['De diciembre a abril', 'Todo el año igual', 'Solo en enero'], 'En el Valle Central llueve más de mayo a noviembre.'),
  i('¿En qué meses es la estación seca, aproximadamente?', 'De diciembre a abril', ['De mayo a agosto', 'De setiembre a noviembre', 'Todo el año'], 'Es la época de verano.'),
  i('¿Qué zona de Costa Rica es más seca?', 'Guanacaste', ['El Caribe', 'Los alrededores de Sarapiquí', 'La zona sur lluviosa'], 'Guanacaste tiene una época seca marcada.'),
  i('En el Caribe llueve…', 'Durante casi todo el año', ['Solo en diciembre', 'Nunca', 'Solo en febrero'], 'El Caribe es húmedo casi todo el año.'),
  i('Las zonas altas, como Cartago, suelen ser…', 'Más frescas', ['Más calientes que la costa', 'Siempre secas', 'Iguales a la playa'], 'La temperatura baja con la altura.'),
  i('El clima influye en la vida cotidiana porque afecta…', 'La ropa, los cultivos y las actividades', ['Solo los nombres', 'Solo el idioma', 'Nada'], 'Nos adaptamos al clima.'),
  i('En un bosque seco como el de Guanacaste, muchos árboles…', 'Pierden sus hojas en época seca', ['Nunca cambian', 'Florecen en la nieve', 'No existen'], 'Se adaptan a la falta de agua.'),
  i('¿Qué ecosistema crece cerca de la costa, en aguas saladas y bajas?', 'Manglares', ['Páramos', 'Desiertos', 'Glaciares'], 'Los manglares crecen en zonas costeras.'),
]);

const pazNaturaleza = banco([
  i('Costa Rica es conocida como un país de paz con…', 'La naturaleza', ['Los desiertos', 'La nieve', 'Los volcanes apagados'], 'Protege su ambiente y su biodiversidad.'),
  i('¿Qué es un parque nacional?', 'Un área protegida para conservar la naturaleza', ['Un lugar para construir', 'Una fábrica', 'Una calle'], 'Protege especies y paisajes.'),
  i('¿Cuál es un parque nacional famoso por sus tortugas?', 'Tortuguero', ['Corcovado', 'Chirripó', 'Arenal'], 'En Tortuguero desovan tortugas marinas.'),
  i('¿Qué institución administra las áreas protegidas?', 'SINAC', ['CCSS', 'MEP', 'PANI'], 'El Sistema Nacional de Áreas de Conservación las cuida.'),
  i('¿Cuál es una buena práctica para cuidar el ambiente?', 'Ahorrar agua y energía', ['Dejar la llave abierta', 'Tirar basura', 'Cortar árboles sin permiso'], 'Cuidar los recursos ayuda a todos.'),
  i('El 5 de junio se celebra el Día…', 'Mundial del Ambiente', ['De la Tierra', 'De la Independencia', 'De la Madre'], 'Recuerda la importancia de cuidar el ambiente.'),
  i('El 22 de abril se celebra el Día…', 'De la Tierra', ['Del Árbol', 'De la Bandera', 'Del Niño'], 'Es el Día de la Tierra.'),
  i('Sembrar árboles ayuda a…', 'Dar sombra, oxígeno y casa a los animales', ['Aumentar la basura', 'Contaminar el agua', 'Dañar el suelo'], 'Los árboles benefician al ambiente.'),
  i('Una fuente de energía renovable es…', 'El agua de los ríos (hidroeléctrica)', ['El petróleo', 'El carbón', 'El gas de los carros'], 'El agua se renueva y genera electricidad limpia.'),
]);

/* ═══════════════════════════ LISTA DE TEMAS ═══════════════════════════ */

export const TEMAS_CUARTO: Tema[] = [
  tema('matematica', 'numeros-millon', '🔢', 'Números hasta el millón', 'Valor posicional y comparación', ['millon', 'numeros grandes', 'valor posicional', 'comparar', 'centenas de millar', 'unidades de millar'], numerosMillon),
  tema('matematica', 'pares-multiplos', '✖️', 'Pares, impares y múltiplos', 'Los múltiplos de un número', ['multiplos', 'pares', 'impares', 'tablas', 'multiplicar'], paresMultiplos),
  tema('matematica', 'medidas', '📏', 'Medidas: longitud, tiempo y temperatura', 'Conversiones y temperatura', ['medidas', 'conversiones', 'metro', 'centimetro', 'kilometro', 'litro', 'tiempo', 'temperatura', 'celsius', 'area'], medidas),
  tema('matematica', 'triangulos', '🔺', 'Triángulos', 'Clasificación por lados y ángulos', ['triangulo', 'equilatero', 'isosceles', 'escaleno', 'acutangulo', 'rectangulo', 'obtusangulo', 'geometria'], triangulos),
  tema('matematica', 'cuadrilateros', '⬛', 'Cuadriláteros', 'Cuadrado, rectángulo, rombo y más', ['cuadrilatero', 'cuadrado', 'rectangulo', 'rombo', 'romboide', 'trapecio', 'trapezoide', 'paralelogramo', 'diagonal', 'poligono'], cuadrilateros),
  tema('matematica', 'angulos', '📐', 'Ángulos', 'Agudo, recto, obtuso y llano', ['angulo', 'angulos', 'agudo', 'recto', 'obtuso', 'llano', 'transportador', 'grados', 'geometria'], angulos),
  tema('matematica', 'simetria', '🦋', 'Simetría', 'Ejes de simetría y reflexión', ['simetria', 'simetrico', 'eje de simetria', 'reflexion', 'homologo', 'geometria'], simetria),
  tema('matematica', 'estadistica', '📊', 'Estadística: media, moda y recorrido', 'Resumir datos', ['estadistica', 'media', 'promedio', 'moda', 'recorrido', 'maximo', 'minimo', 'datos', 'diagrama de puntos'], estadistica),
  tema('matematica', 'probabilidad', '🎲', 'Probabilidad', 'Más, menos o igual de probable', ['probabilidad', 'azar', 'aleatorio', 'dado', 'moneda', 'evento', 'puntos muestrales'], probabilidad),

  tema('espanol', 'tipos-texto', '📚', 'Tipos de texto', 'Narrativo, descriptivo y expositivo', ['tipos de texto', 'narrativo', 'descriptivo', 'expositivo', 'cuento', 'leyenda', 'inicio nudo desenlace'], tiposTexto),
  tema('espanol', 'idea-principal', '💡', 'Idea principal y resumen', 'Comprender lo que lees', ['idea principal', 'resumen', 'comprension', 'lectura', 'subrayar', 'ideas complementarias'], ideaPrincipal),
  tema('espanol', 'sinonimos', '🔄', 'Sinónimos y antónimos', 'Palabras parecidas y opuestas', ['sinonimos', 'antonimos', 'vocabulario', 'palabras', 'opuestos'], sinonimos),
  tema('espanol', 'gramatica', '🧩', 'Sustantivo, adjetivo y verbo', 'Clases de palabras y concordancia', ['sustantivo', 'adjetivo', 'verbo', 'plural', 'singular', 'genero', 'gramatica', 'concordancia'], gramatica),
  tema('espanol', 'escritura', '✍️', 'Escribir cartas, noticias e instrucciones', 'Producir textos', ['escritura', 'carta', 'noticia', 'instrucciones', 'receta', 'redaccion', 'producir textos'], escritura),
  tema('espanol', 'puntuacion', '❓', 'Signos de puntuación', 'Punto, coma e interrogación', ['puntuacion', 'punto', 'coma', 'interrogacion', 'exclamacion', 'dos puntos', 'signos'], puntuacion),

  tema('ciencias', 'respiratorio', '🫁', 'Sistema respiratorio', 'Cómo respiramos y lo cuidamos', ['respiratorio', 'respiracion', 'pulmones', 'oxigeno', 'diafragma', 'traquea', 'aire'], respiratorio),
  tema('ciencias', 'circulatorio', '❤️', 'Sistema circulatorio', 'Corazón, sangre y vasos', ['circulatorio', 'corazon', 'sangre', 'arterias', 'venas', 'globulos', 'pulso'], circulatorio),
  tema('ciencias', 'luz', '💡', 'La luz', 'Reflexión, refracción y materiales', ['luz', 'reflexion', 'refraccion', 'transparente', 'opaco', 'translucido', 'sombra', 'espejo'], luz),
  tema('ciencias', 'movimiento', '🏃', 'Movimiento y rapidez', 'Qué tan rápido se mueve algo', ['movimiento', 'rapidez', 'velocidad', 'reposo', 'distancia', 'tiempo', 'km/h'], movimiento),
  tema('ciencias', 'tierra', '🌍', 'El planeta Tierra', 'Capas y esferas de la Tierra', ['tierra', 'planeta', 'corteza', 'manto', 'nucleo', 'atmosfera', 'hidrosfera', 'biosfera', 'volcan'], estructuraTierra),
  tema('ciencias', 'contaminacion', '♻️', 'Contaminación y cómo prevenirla', 'Aire, agua y las 3R', ['contaminacion', 'reciclar', 'basura', 'agua', 'aire', 'tres r', 'ambiente', 'prevenir'], contaminacion),

  tema('sociales', 'relieve', '⛰️', 'Relieve de Costa Rica', 'Cordilleras, valles, llanuras y costas', ['relieve', 'cordillera', 'valle', 'llanura', 'costa', 'chirripo', 'montanas', 'golfo'], relieve),
  tema('sociales', 'regiones', '🗺️', 'Regiones de Costa Rica', 'Las seis regiones socioeconómicas', ['regiones', 'region', 'chorotega', 'brunca', 'huetar', 'pacifico central', 'central', 'cultura regional'], regiones),
  tema('sociales', 'clima', '🌦️', 'Clima y biodiversidad', 'Estaciones, zonas y ecosistemas', ['clima', 'estacion seca', 'estacion lluviosa', 'lluvia', 'biodiversidad', 'bosque seco', 'manglar', 'temperatura'], climaCR),
  tema('sociales', 'paz-naturaleza', '🌳', 'Paz con la naturaleza', 'Áreas protegidas y cuidado del ambiente', ['naturaleza', 'parque nacional', 'sinac', 'ambiente', 'areas protegidas', 'reciclaje', 'dia de la tierra'], pazNaturaleza),
];

export const LECCIONES_CUARTO: Record<string, Leccion> = {
  'm4-numeros-millon': L(
    'Los números naturales menores que un millón tienen hasta seis cifras: unidades, decenas, centenas, unidades de millar, decenas de millar y centenas de millar.',
    ['Cada cifra vale según su posición: en 345 678, el 4 vale 40 000.', 'Para comparar, mira primero la cifra de más a la izquierda; si son iguales, sigue con la siguiente.', 'Los signos son > (mayor), < (menor) e = (igual).'],
    'Escribe tu número favorito de seis cifras y di cuánto vale cada cifra.',
  ),
  'm4-pares-multiplos': L(
    'Un múltiplo de un número se obtiene multiplicándolo por 1, 2, 3, 4… Los números pares terminan en 0, 2, 4, 6 u 8; los impares, en 1, 3, 5, 7 o 9.',
    ['Múltiplos de 4: 4, 8, 12, 16, 20…', 'Un múltiplo de 10 termina en 0 y uno de 5 termina en 0 o en 5.', 'Para saber si 42 es múltiplo de 7, comprueba que 7 × 6 = 42.'],
    'Escribe los primeros 10 múltiplos del 6 contando de 6 en 6.',
  ),
  'm4-medidas': L(
    'Medimos longitud, peso, capacidad, tiempo y temperatura. Para pasar de una unidad a otra se multiplica o se divide por 10, 100, 1000, 60, 7 o 12.',
    ['1 m = 100 cm; 1 km = 1 000 m; 1 kg = 1 000 g; 1 L = 1 000 mL.', '1 hora = 60 minutos; 1 minuto = 60 segundos; 1 año = 12 meses.', 'El agua se congela a 0 °C y hierve a 100 °C; el área se mide en m².'],
    'Mide con una cinta la altura de tu puerta en metros y en centímetros.',
  ),
  'm4-triangulos': L(
    'Un triángulo tiene 3 lados, 3 vértices y 3 ángulos. Se clasifica por sus lados y por sus ángulos.',
    ['Por lados: equilátero (3 iguales), isósceles (2 iguales), escaleno (ninguno).', 'Por ángulos: acutángulo (todos agudos), rectángulo (uno de 90°), obtusángulo (uno obtuso).', 'Se trazan con regla, compás y transportador.'],
    'Busca en casa 3 objetos con forma de triángulo y clasifícalos.',
  ),
  'm4-cuadrilateros': L(
    'Los cuadriláteros tienen 4 lados. Los paralelogramos tienen dos pares de lados paralelos; los no paralelogramos, no.',
    ['Paralelogramos: cuadrado, rectángulo, rombo y romboide.', 'No paralelogramos: trapecio (un par paralelo) y trapezoide (ninguno).', 'Una diagonal une dos vértices que no son vecinos.'],
    'Dibuja un cuadrilátero y traza sus dos diagonales.',
  ),
  'm4-angulos': L(
    'Un ángulo se forma cuando dos lados se unen en un vértice. Se mide en grados con el transportador.',
    ['Agudo: menor de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.', 'La esquina de una hoja es un ángulo recto.', 'Compara los ángulos a simple vista y luego mídelos para comprobar.'],
    'Abre un libro formando ángulos agudo, recto y obtuso. Mídelos con un transportador.',
  ),
  'm4-simetria': L(
    'Una figura es simétrica si al doblarla por una línea (eje de simetría) las dos mitades coinciden.',
    ['El cuadrado tiene 4 ejes; el rectángulo, 2; el triángulo equilátero, 3.', 'El reflejo de un punto queda a la misma distancia del eje, pero al otro lado.', 'El círculo tiene infinitos ejes de simetría.'],
    'Dobla una hoja, dibuja medio corazón en el doblez y recórtalo para ver la simetría.',
  ),
  'm4-estadistica': L(
    'La estadística recoge y resume datos. La moda es el dato que más se repite; la media aritmética es la suma entre la cantidad de datos; el recorrido es máximo menos mínimo.',
    ['Datos: 3, 5, 5, 7. Moda: 5. Media: (3+5+5+7) ÷ 4 = 5.', 'Máximo: 7. Mínimo: 3. Recorrido: 7 − 3 = 4.', 'Los datos se pueden representar en diagramas de puntos.'],
    'Anota cuántos años tienen 6 personas de tu familia y calcula la media, la moda y el recorrido.',
  ),
  'm4-probabilidad': L(
    'En los experimentos aleatorios (dado, moneda, bolsa con bolitas) no sabemos qué saldrá, pero sí qué resultados son posibles y cuáles son más probables.',
    ['Un dado tiene 6 resultados posibles; una moneda, 2.', 'Si hay más bolitas rojas que azules, es más probable sacar roja.', 'Si hay la misma cantidad, los eventos son igualmente probables.'],
    'Lanza una moneda 20 veces y anota cuántas veces cae cara y cuántas cruz.',
  ),

  'e4-tipos-texto': L(
    'Los textos pueden ser narrativos (cuentan una historia), descriptivos (dicen cómo es algo) y expositivos (explican o informan).',
    ['El cuento tiene inicio, nudo y desenlace.', 'La descripción usa adjetivos para mostrar cómo es algo.', 'Un texto expositivo explica con datos, como en un libro de ciencias.'],
    'Lee un párrafo de tu libro y decide si es narrativo, descriptivo o expositivo.',
  ),
  'e4-idea-principal': L(
    'La idea principal es lo más importante que dice un texto. Las ideas complementarias la explican con detalles.',
    ['Subraya lo esencial mientras lees.', 'Si no entiendes algo, relee con calma.', 'Un resumen conserva la idea principal con pocas palabras.'],
    'Lee un párrafo corto y resúmelo en una sola oración.',
  ),
  'e4-sinonimos': L(
    'Los sinónimos son palabras con significado parecido y los antónimos son palabras con significado contrario.',
    ['Sinónimos: bonito – hermoso, rápido – veloz.', 'Antónimos: alto – bajo, alegre – triste.', 'Usar sinónimos evita repetir palabras al escribir.'],
    'Escribe tres oraciones y cambia una palabra de cada una por su sinónimo.',
  ),
  'e4-gramatica': L(
    'El sustantivo nombra, el adjetivo dice cómo es y el verbo expresa acciones. Deben concordar en género y número.',
    ['Sustantivo: perro. Adjetivo: pequeño. Verbo: correr.', 'Plural de palabras con z: lápiz → lápices.', 'Masculino y femenino: profesor → profesora.'],
    'Escribe una oración con un sustantivo, un adjetivo y un verbo, y subráyalos.',
  ),
  'e4-escritura': L(
    'Al escribir textos usamos formatos: la carta tiene lugar, fecha, saludo, mensaje, despedida y firma; la noticia responde qué, quién, cuándo, dónde y por qué.',
    ['Las instrucciones se escriben en orden, paso a paso.', 'Planea antes de escribir y revisa al terminar.', 'Los nombres propios llevan mayúscula inicial.'],
    'Escríbele una carta corta a un familiar contándole algo que aprendiste esta semana.',
  ),
  'e4-puntuacion': L(
    'Los signos de puntuación ordenan lo que escribimos: el punto cierra, la coma separa, y ¿? y ¡! muestran preguntas y emociones.',
    ['Después de un punto se escribe mayúscula.', 'Las preguntas y exclamaciones llevan signo de apertura y de cierre.', 'Los dos puntos anuncian una lista.'],
    'Escribe una pregunta, una exclamación y una lista con comas.',
  ),

  'c4-respiratorio': L(
    'El sistema respiratorio toma oxígeno del aire y expulsa dióxido de carbono. El aire entra por la nariz, pasa por la tráquea y llega a los pulmones.',
    ['El diafragma ayuda a que los pulmones se llenen y se vacíen.', 'Al hacer ejercicio respiramos más rápido.', 'Evitar el humo y cubrirnos al toser cuidan nuestros pulmones.'],
    'Pon la mano en tu pecho y siente cómo sube al inhalar y baja al exhalar.',
  ),
  'c4-circulatorio': L(
    'El sistema circulatorio reparte la sangre por el cuerpo. El corazón la bombea por arterias y regresa por venas.',
    ['Glóbulos rojos: llevan oxígeno. Blancos: defienden. Plaquetas: ayudan a coagular.', 'El pulso se siente en la muñeca o el cuello.', 'El ejercicio y la alimentación sana cuidan el corazón.'],
    'Cuenta tu pulso durante 15 segundos en reposo y luego de saltar 20 veces.',
  ),
  'c4-luz': L(
    'La luz nos permite ver. Viene de fuentes naturales (el Sol) o artificiales (una lámpara). Puede reflejarse o cambiar de dirección.',
    ['Materiales: transparentes, translúcidos y opacos.', 'Reflexión: la luz rebota (espejos). Refracción: la luz cambia de dirección (lápiz en agua).', 'No debemos mirar el sol directamente.'],
    'Con una linterna prueba qué objetos de casa dejan pasar la luz, cuáles un poco y cuáles nada.',
  ),
  'c4-movimiento': L(
    'Un objeto se mueve cuando cambia de posición. La rapidez dice qué tan rápido se mueve: es la distancia recorrida dividida entre el tiempo.',
    ['Rapidez = distancia ÷ tiempo.', 'Se mide en km/h o m/s.', 'Un objeto en reposo no cambia de posición.'],
    'Mide cuánto tardas en caminar 10 metros y calcula tu rapidez.',
  ),
  'c4-tierra': L(
    'La Tierra tiene capas internas (corteza, manto y núcleo) y esferas externas: atmósfera (aire), hidrosfera (agua) y biosfera (seres vivos).',
    ['La corteza es la capa sólida donde vivimos.', 'El centro de la Tierra está muy caliente.', 'Más de la mitad de la superficie es agua.'],
    'Dibuja la Tierra cortada por la mitad y rotula sus capas.',
  ),
  'c4-contaminacion': L(
    'La contaminación daña el aire, el agua y el suelo, y enferma a los seres vivos. Podemos prevenirla con nuestras acciones.',
    ['Aire: humo de carros y quemas. Agua: basura y químicos.', 'Las tres R: reducir, reutilizar y reciclar.', 'Plantar árboles, separar residuos y ahorrar energía ayudan.'],
    'Separa la basura de tu casa en papel, plástico, vidrio y orgánicos durante un día.',
  ),

  's4-relieve': L(
    'Costa Rica tiene un relieve variado: cordilleras, valles, llanuras y costas, aun siendo un territorio pequeño.',
    ['Cordilleras: Guanacaste, Tilarán, Central y Talamanca.', 'Valles: Valle Central y Valle del General. Llanuras: San Carlos y Tortuguero.', 'El cerro Chirripó es el punto más alto del país.'],
    'Busca en un mapa el relieve de tu comunidad: ¿es montaña, valle, llanura o costa?',
  ),
  's4-regiones': L(
    'Una región es un territorio con rasgos comunes. Costa Rica tiene seis regiones socioeconómicas.',
    ['Central, Chorotega, Pacífico Central, Brunca, Huetar Caribe y Huetar Norte.', 'Cada región tiene su historia, personajes y manifestaciones artísticas.', 'Conocer tu región ayuda a valorarla.'],
    'Averigua a qué región pertenece tu cantón y nombra una tradición de allí.',
  ),
  's4-clima': L(
    'En Costa Rica hay una estación seca (diciembre a abril) y una lluviosa (mayo a noviembre), pero el clima cambia según la región.',
    ['Guanacaste es más seco; el Caribe es húmedo casi todo el año.', 'Las zonas altas son más frescas.', 'El clima y los ecosistemas (bosque seco, bosque lluvioso, manglar) se relacionan.'],
    'Anota el clima de tu región cada día durante una semana.',
  ),
  's4-paz-naturaleza': L(
    'Costa Rica protege su naturaleza con parques nacionales y reservas. Todos podemos cuidar el ambiente.',
    ['SINAC administra las áreas protegidas.', 'Ahorrar agua y energía, reciclar y sembrar árboles ayudan.', 'Día de la Tierra: 22 de abril. Día Mundial del Ambiente: 5 de junio.'],
    'Escribe tres compromisos para cuidar el ambiente en tu escuela.',
  ),
};
