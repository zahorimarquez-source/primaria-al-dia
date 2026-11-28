import type { Tema } from './tipos';
import {
  armar,
  banco,
  cercanos,
  item,
  mismaFraccion,
  simplificar,
  textoFraccion,
  type Fraccion,
} from './ayudas';
import { colones, elegir, entero, fmt, fmtDec, mcd, mcm, type Rng } from '../util';

const T = (
  grado: number,
  clave: string,
  emoji: string,
  nombre: string,
  descripcion: string,
  palabras: string[],
  crear: Tema['crear'],
): Tema => ({
  id: `m${grado}-${clave}`,
  grado,
  materia: 'matematica',
  emoji,
  nombre,
  descripcion,
  palabras,
  crear,
});

const nums = (a: number[]): string[] => a.map((x) => fmt(x));

/* ───────────────────────────── 1.º grado ───────────────────────────── */

const comparar = (rng: Rng) => {
  const a = entero(rng, 10, 99);
  let b = entero(rng, 10, 99);
  while (b === a) b = entero(rng, 10, 99);
  const mayor = rng() < 0.5;
  const c = mayor ? Math.max(a, b) : Math.min(a, b);
  const o = mayor ? Math.min(a, b) : Math.max(a, b);
  return armar(
    rng,
    `¿Cuál número es ${mayor ? 'mayor' : 'menor'}: ${a} o ${b}?`,
    String(c),
    [String(o)],
    `Compara primero las decenas. ${c} es ${mayor ? 'mayor' : 'menor'} que ${o}.`,
  );
};

const sumaResta20 = (rng: Rng) => {
  if (rng() < 0.5) {
    const a = entero(rng, 2, 15);
    const b = entero(rng, 1, 20 - a);
    const r = a + b;
    return armar(rng, `${a} + ${b} = ?`, String(r), cercanos(rng, r, [1, 2, 10]).map(String), `${a} + ${b} = ${r}.`);
  }
  const a = entero(rng, 5, 20);
  const b = entero(rng, 1, a - 1);
  const r = a - b;
  return armar(rng, `${a} − ${b} = ?`, String(r), cercanos(rng, r, [1, 2, 10]).map(String), `${a} − ${b} = ${r}.`);
};

const decenasUnidades = (rng: Rng) => {
  const d = entero(rng, 1, 9);
  let u = entero(rng, 0, 9);
  while (u === d) u = entero(rng, 0, 9);
  const n = d * 10 + u;
  return armar(
    rng,
    `¿Cuántas decenas y unidades tiene el número ${n}?`,
    `${d} decenas y ${u} unidades`,
    [`${u} decenas y ${d} unidades`, `${d + 1} decenas y ${u} unidades`, `${d} decenas y ${(u + 1) % 10} unidades`],
    `${n} = ${d} decenas (${d * 10}) + ${u} unidades.`,
  );
};

const figuras = banco([
  item('¿Cuántos lados tiene un triángulo?', '3', ['4', '5', '2'], 'Triángulo significa "tres ángulos": tiene 3 lados.'),
  item('¿Cuántos lados tiene un cuadrado?', '4', ['3', '5', '6'], 'El cuadrado tiene 4 lados iguales.'),
  item('¿Cuál figura es redonda?', 'El círculo', ['El cuadrado', 'El triángulo', 'El rectángulo'], 'El círculo no tiene lados rectos.'),
  item('¿Cuál figura tiene 3 lados?', 'El triángulo', ['El círculo', 'El cuadrado', 'El rectángulo'], 'Tri- significa tres.'),
  item('Una pelota tiene forma de…', 'esfera', ['cubo', 'cono', 'cilindro'], 'Los objetos redondos como una pelota son esferas.'),
  item('Un dado tiene forma de…', 'cubo', ['esfera', 'cono', 'cilindro'], 'Un dado tiene 6 caras cuadradas: es un cubo.'),
]);

/* ───────────────────────────── 2.º grado ───────────────────────────── */

const sumaResta1000 = (rng: Rng) => {
  if (rng() < 0.5) {
    const a = entero(rng, 100, 700);
    const b = entero(rng, 20, 999 - a);
    const r = a + b;
    return armar(rng, `${a} + ${b} = ?`, fmt(r), nums(cercanos(rng, r, [1, 10, 100])), `${a} + ${b} = ${r}. Suma unidades, decenas y centenas.`);
  }
  const a = entero(rng, 200, 999);
  const b = entero(rng, 20, a - 10);
  const r = a - b;
  return armar(rng, `${a} − ${b} = ?`, fmt(r), nums(cercanos(rng, r, [1, 10, 100])), `${a} − ${b} = ${r}.`);
};

const valorPosicional = (rng: Rng) => {
  let digs: number[] = [];
  while (new Set(digs).size < 3) digs = [entero(rng, 1, 9), entero(rng, 1, 9), entero(rng, 1, 9)];
  const n = digs[0] * 100 + digs[1] * 10 + digs[2];
  const pos = entero(rng, 0, 2); // 0 = centenas
  const d = digs[pos];
  const valor = d * [100, 10, 1][pos];
  const nombre = ['centenas', 'decenas', 'unidades'][pos];
  const otros = [d * 100, d * 10, d].filter((v) => v !== valor);
  return armar(
    rng,
    `En el número ${n}, ¿qué valor tiene el ${d}?`,
    String(valor),
    [...otros.map(String), String(digs[(pos + 1) % 3] * [100, 10, 1][pos])],
    `El ${d} está en las ${nombre}, entonces vale ${valor}.`,
  );
};

const tablasBasicas = (rng: Rng) => {
  const a = elegir(rng, [2, 3, 4, 5, 10]);
  const b = entero(rng, 1, 10);
  const r = a * b;
  return armar(rng, `${a} × ${b} = ?`, String(r), cercanos(rng, r, [a, 1, 2 * a]).map(String), `${a} × ${b} = ${r}.`);
};

const dobleMitad = (rng: Rng) => {
  if (rng() < 0.5) {
    const n = entero(rng, 5, 50);
    return armar(rng, `¿Cuál es el doble de ${n}?`, String(n * 2), cercanos(rng, n * 2, [1, 2, 10]).map(String), `El doble es ${n} + ${n} = ${n * 2}.`);
  }
  const m = entero(rng, 2, 30);
  return armar(rng, `¿Cuál es la mitad de ${m * 2}?`, String(m), cercanos(rng, m, [1, 2, 10]).map(String), `La mitad de ${m * 2} es ${m}, porque ${m} + ${m} = ${m * 2}.`);
};

/* ───────────────────────────── 3.º grado ───────────────────────────── */

const tablas10 = (rng: Rng) => {
  const a = entero(rng, 2, 10);
  const b = entero(rng, 2, 10);
  const r = a * b;
  return armar(rng, `${a} × ${b} = ?`, String(r), cercanos(rng, r, [a, b, 1, 10]).map(String), `${a} × ${b} = ${r}.`);
};

const divisionExacta = (rng: Rng) => {
  const d = entero(rng, 2, 10);
  const c = entero(rng, 2, 10);
  return armar(rng, `${d * c} ÷ ${d} = ?`, String(c), cercanos(rng, c, [1, 2, d]).map(String), `${d} × ${c} = ${d * c}, entonces ${d * c} ÷ ${d} = ${c}.`);
};

const fraccionPizza = (rng: Rng) => {
  const d = elegir(rng, [2, 3, 4, 5, 6, 8]);
  const n = entero(rng, 1, d - 1);
  const cosa = elegir(rng, ['pizza', 'barra de chocolate', 'tortilla grande']);
  return armar(
    rng,
    `Una ${cosa} se corta en ${d} partes iguales y Juan se come ${n}. ¿Qué fracción se comió?`,
    `${n}/${d}`,
    [`${d}/${n}`, `${n}/${d + 2}`, `${n}/${d + 1}`],
    `El de abajo (${d}) cuenta las partes iguales; el de arriba (${n}), las que se comió.`,
  );
};

const suma4Cifras = (rng: Rng) => {
  const a = entero(rng, 1000, 4999);
  const b = entero(rng, 1000, 4999);
  const r = a + b;
  return armar(rng, `${a} + ${b} = ?`, fmt(r), nums(cercanos(rng, r, [1, 10, 100, 1000])), `${a} + ${b} = ${r}. Suma de derecha a izquierda y lleva cuando pase de 9.`);
};

/* ───────────────────────────── 4.º grado ───────────────────────────── */

const multiplicacion = (rng: Rng) => {
  const a = rng() < 0.5 ? entero(rng, 12, 99) : entero(rng, 100, 999);
  const b = entero(rng, 2, 9);
  const r = a * b;
  return armar(rng, `${a} × ${b} = ?`, fmt(r), nums(cercanos(rng, r, [b, 10, 100, 1])), `${a} × ${b} = ${r}. Multiplica cada cifra y lleva.`);
};

const divisionResiduo = (rng: Rng) => {
  const d = entero(rng, 3, 9);
  const c = entero(rng, 5, 30);
  const r = entero(rng, 1, d - 1);
  const n = d * c + r;
  return armar(
    rng,
    `¿Cuál es el residuo de ${n} ÷ ${d}?`,
    String(r),
    [...new Set([...Array(d + 1).keys()].filter((x) => x !== r))].sort(() => rng() - 0.5).map(String),
    `${d} × ${c} = ${d * c} y ${n} − ${d * c} = ${r}. Ese es el residuo.`,
  );
};

const fraccionEquivalente = (rng: Rng) => {
  const b = elegir(rng, [2, 3, 4, 5]);
  const a = entero(rng, 1, b - 1);
  const k = entero(rng, 2, 4);
  return armar(
    rng,
    `¿Cuál fracción es equivalente a ${a}/${b}?`,
    `${a * k}/${b * k}`,
    [`${a * k}/${b * k + 1}`, `${a * k + 1}/${b * k}`, `${a + k}/${b + k}`],
    `Multiplica arriba y abajo por ${k}: ${a}/${b} = ${a * k}/${b * k}.`,
  );
};

const perimetro = (rng: Rng) => {
  const l = entero(rng, 5, 30);
  const w = entero(rng, 2, l - 1);
  const u = elegir(rng, ['cm', 'm']);
  const r = 2 * (l + w);
  return armar(
    rng,
    `¿Cuál es el perímetro de un rectángulo de ${l} ${u} de largo y ${w} ${u} de ancho?`,
    `${r} ${u}`,
    [`${l * w} ${u}`, `${l + w} ${u}`, `${2 * l + w} ${u}`],
    `Perímetro = suma de todos los lados = 2 × (${l} + ${w}) = ${r} ${u}.`,
  );
};

const redondeo = (rng: Rng) => {
  const n = entero(rng, 101, 9999);
  const base = rng() < 0.5 ? 10 : 100;
  const r = Math.round(n / base) * base;
  const nom = base === 10 ? 'la decena' : 'la centena';
  return armar(
    rng,
    `Redondea ${n} a ${nom} más cercana.`,
    fmt(r),
    nums([r + base, r - base, r === Math.floor(n / base) * base ? Math.ceil(n / base) * base : Math.floor(n / base) * base, r + 2 * base].filter((x) => x !== r && x > 0)),
    `Mira la cifra siguiente: si es 5 o más, sube; si es menos de 5, se queda. ${n} ≈ ${r}.`,
  );
};

/* ───────────────────────────── 5.º grado ───────────────────────────── */

const decimales = (rng: Rng) => {
  const a = entero(rng, 100, 4999);
  const b = entero(rng, 100, 4999);
  const suma = rng() < 0.5;
  const [x, y] = suma || a >= b ? [a, b] : [b, a];
  const r = suma ? x + y : x - y;
  const f = (c: number) => fmtDec(c / 100, 2);
  return armar(
    rng,
    `${f(x)} ${suma ? '+' : '−'} ${f(y)} = ?`,
    f(r),
    cercanos(rng, r, [10, 100, 1000]).map(f),
    `Alinea las comas y ${suma ? 'suma' : 'resta'} cifra con cifra: ${f(x)} ${suma ? '+' : '−'} ${f(y)} = ${f(r)}.`,
  );
};

const fraccionesSuma = (rng: Rng) => {
  const d1 = elegir(rng, [2, 3, 4, 5, 6]);
  const d2 = rng() < 0.5 ? d1 : d1 * 2;
  const n1 = entero(rng, 1, d1 - 1);
  const n2 = entero(rng, 1, d2 - 1);
  const m = d2 / d1;
  const r = simplificar({ n: n1 * m + n2, d: d2 });
  const malas: Fraccion[] = [
    simplificar({ n: n1 + n2, d: d1 + d2 }),
    simplificar({ n: n1 + n2, d: d2 }),
    { n: r.n + 1, d: r.d },
    { n: r.n, d: r.d + 1 },
  ].filter((f) => !mismaFraccion(f, r));
  return armar(
    rng,
    `${n1}/${d1} + ${n2}/${d2} = ?  (escribe el resultado simplificado)`,
    textoFraccion(r),
    malas.map(textoFraccion),
    `Pasa a un mismo denominador (${d2}) y suma los numeradores: ${n1 * m}/${d2} + ${n2}/${d2} = ${r.n}/${r.d}.`,
  );
};

const area = (rng: Rng) => {
  if (rng() < 0.5) {
    const l = entero(rng, 3, 20);
    const a = entero(rng, 2, 15);
    return armar(
      rng,
      `¿Cuál es el área de un rectángulo de ${l} cm por ${a} cm?`,
      `${l * a} cm²`,
      [`${2 * (l + a)} cm²`, `${l + a} cm²`, `${l * a + l} cm²`],
      `Área = largo × ancho = ${l} × ${a} = ${l * a} cm².`,
    );
  }
  const b = entero(rng, 3, 20);
  const h = entero(rng, 2, 10) * 2;
  return armar(
    rng,
    `¿Cuál es el área de un triángulo de base ${b} cm y altura ${h} cm?`,
    `${(b * h) / 2} cm²`,
    [`${b * h} cm²`, `${b + h} cm²`, `${(b * h) / 2 + b} cm²`],
    `Área = (base × altura) ÷ 2 = (${b} × ${h}) ÷ 2 = ${(b * h) / 2} cm².`,
  );
};

const porcentaje = (rng: Rng) => {
  const p = elegir(rng, [10, 20, 25, 50, 75]);
  const base = entero(rng, 2, 20) * 20;
  const r = (base * p) / 100;
  return armar(
    rng,
    `¿Cuánto es el ${p}% de ${base}?`,
    String(r),
    [String(base - r), String(r + 10), String(r * 2), String(Math.max(r - 5, 1))],
    `${p}% de ${base} = ${base} × ${p} ÷ 100 = ${r}.`,
  );
};

/* ───────────────────────────── 6.º grado ───────────────────────────── */

const fraccionesMult = (rng: Rng) => {
  const d1 = entero(rng, 2, 9);
  const d2 = entero(rng, 2, 9);
  const n1 = entero(rng, 1, d1 - 1);
  const n2 = entero(rng, 1, d2 - 1);
  const r = simplificar({ n: n1 * n2, d: d1 * d2 });
  const malas: Fraccion[] = [
    simplificar({ n: n1 + n2, d: d1 * d2 }),
    simplificar({ n: n1 * n2, d: d1 + d2 }),
    simplificar({ n: n1 * d2, d: n2 * d1 }),
    { n: r.n + 1, d: r.d },
  ].filter((f) => !mismaFraccion(f, r));
  return armar(
    rng,
    `${n1}/${d1} × ${n2}/${d2} = ?  (escribe el resultado simplificado)`,
    textoFraccion(r),
    malas.map(textoFraccion),
    `Multiplica numeradores y denominadores: ${n1 * n2}/${d1 * d2}, y simplifica: ${textoFraccion(r)}.`,
  );
};

const descuento = (rng: Rng) => {
  const precio = entero(rng, 5, 50) * 1000;
  const p = elegir(rng, [10, 20, 25, 50]);
  const desc = (precio * p) / 100;
  const pago = precio - desc;
  return armar(
    rng,
    `Una camiseta cuesta ${colones(precio)} y tiene ${p}% de descuento. ¿Cuánto se paga?`,
    colones(pago),
    [colones(desc), colones(precio + desc), colones(pago + 1000), colones(Math.max(pago - 1000, 500))],
    `El descuento es ${colones(desc)}. Se paga ${colones(precio)} − ${colones(desc)} = ${colones(pago)}.`,
  );
};

const mcmMcd = (rng: Rng) => {
  const par = elegir(rng, [
    [4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [12, 18], [9, 12], [8, 20], [15, 20], [14, 21],
  ]);
  const [a, b] = par;
  const pideMcm = rng() < 0.5;
  const r = pideMcm ? mcm(a, b) : mcd(a, b);
  const otro = pideMcm ? mcd(a, b) : mcm(a, b);
  return armar(
    rng,
    `¿Cuál es el ${pideMcm ? 'mínimo común múltiplo (m.c.m.)' : 'máximo común divisor (m.c.d.)'} de ${a} y ${b}?`,
    String(r),
    [String(otro), String(a * b), String(Math.max(a, b)), String(r + a)],
    pideMcm
      ? `El m.c.m. es el menor número que está en las tablas de ${a} y de ${b}: ${r}.`
      : `El m.c.d. es el mayor número que divide a ${a} y a ${b} a la vez: ${r}.`,
  );
};

const reglaTres = (rng: Rng) => {
  const u = elegir(rng, [300, 400, 500, 600, 800]);
  const a = entero(rng, 2, 6);
  const b = entero(rng, a + 1, 10);
  return armar(
    rng,
    `Si ${a} cuadernos cuestan ${colones(a * u)}, ¿cuánto cuestan ${b} cuadernos?`,
    colones(b * u),
    [colones((b + 1) * u), colones((b - 1) * u), colones(a * u + b), colones((b - a) * u)],
    `Un cuaderno cuesta ${colones(u)}. Entonces ${b} cuestan ${b} × ${colones(u)} = ${colones(b * u)}.`,
  );
};

const volumen = (rng: Rng) => {
  const l = entero(rng, 2, 10);
  const a = entero(rng, 2, 8);
  const h = entero(rng, 2, 8);
  return armar(
    rng,
    `¿Cuál es el volumen de una caja de ${l} cm de largo, ${a} cm de ancho y ${h} cm de alto?`,
    `${l * a * h} cm³`,
    [`${l + a + h} cm³`, `${l * a} cm³`, `${2 * (l * a + l * h + a * h)} cm³`],
    `Volumen = largo × ancho × alto = ${l} × ${a} × ${h} = ${l * a * h} cm³.`,
  );
};

const decimalesPorEntero = (rng: Rng) => {
  const a10 = entero(rng, 11, 99);
  const b = entero(rng, 2, 9);
  const p10 = a10 * b;
  return armar(
    rng,
    `${fmtDec(a10 / 10, 1)} × ${b} = ?`,
    fmtDec(p10 / 10, 1),
    [fmtDec(p10 / 100, 2), String(p10), fmtDec((p10 + 10) / 10, 1), fmtDec((p10 - 10) / 10, 1)],
    `Multiplica como si no hubiera coma (${a10} × ${b} = ${p10}) y pon la coma con 1 decimal: ${fmtDec(p10 / 10, 1)}.`,
  );
};

/* ───────────────────────────── Lista de temas ───────────────────────────── */

export const TEMAS_MATEMATICA: Tema[] = [
  T(1, 'comparar', '⚖️', 'Mayor y menor', 'Comparar números hasta el 99', ['comparar', 'mayor', 'menor', 'numeros', 'cual es mayor'], comparar),
  T(1, 'sumas-restas', '➕', 'Sumas y restas hasta 20', 'Sumar y restar números pequeños', ['suma', 'sumar', 'resta', 'restar', 'mas', 'menos', 'quitar'], sumaResta20),
  T(1, 'decenas', '🔟', 'Decenas y unidades', 'Cómo se forman los números', ['decenas', 'unidades', 'valor', 'numeros', 'formar'], decenasUnidades),
  T(1, 'figuras', '🔺', 'Figuras geométricas', 'Triángulo, cuadrado, círculo y cuerpos', ['figuras', 'geometria', 'triangulo', 'cuadrado', 'circulo', 'esfera', 'cubo', 'lados'], figuras),

  T(2, 'sumas-restas', '➕', 'Sumas y restas hasta 1000', 'Con centenas, decenas y unidades', ['suma', 'sumar', 'resta', 'restar', 'llevar', 'centenas', 'mil'], sumaResta1000),
  T(2, 'valor-posicional', '🔢', 'Valor posicional', 'Qué vale cada cifra de un número', ['valor posicional', 'posicion', 'centenas', 'decenas', 'unidades', 'cifras'], valorPosicional),
  T(2, 'tablas', '✖️', 'Tablas del 2, 3, 4, 5 y 10', 'Primeras tablas de multiplicar', ['tablas', 'multiplicar', 'multiplicacion', 'por', 'veces'], tablasBasicas),
  T(2, 'doble-mitad', '½', 'Doble y mitad', 'Encontrar el doble y la mitad', ['doble', 'mitad', 'duplicar', 'partir'], dobleMitad),

  T(3, 'tablas', '✖️', 'Tablas de multiplicar', 'Todas las tablas hasta el 10', ['tablas', 'multiplicar', 'multiplicacion', 'por', 'veces'], tablas10),
  T(3, 'division', '➗', 'División exacta', 'Repartir en partes iguales', ['dividir', 'division', 'repartir', 'entre', 'partes iguales'], divisionExacta),
  T(3, 'fracciones', '🍕', 'Fracciones', 'Partes de un entero', ['fraccion', 'fracciones', 'mitad', 'cuarto', 'partes', 'numerador', 'denominador'], fraccionPizza),
  T(3, 'suma-4-cifras', '➕', 'Sumas con números grandes', 'Sumar números de 4 cifras', ['suma', 'sumar', 'llevar', 'miles', 'grandes'], suma4Cifras),

  T(4, 'multiplicacion', '✖️', 'Multiplicar números grandes', 'Por una cifra, con llevadas', ['multiplicar', 'multiplicacion', 'por', 'llevar', 'varias cifras'], multiplicacion),
  T(4, 'division-residuo', '➗', 'División con residuo', 'Cuando sobra algo al repartir', ['dividir', 'division', 'residuo', 'sobra', 'cociente'], divisionResiduo),
  T(4, 'fracciones-equivalentes', '🍰', 'Fracciones equivalentes', 'Fracciones distintas con el mismo valor', ['fraccion', 'fracciones', 'equivalentes', 'iguales', 'simplificar', 'amplificar'], fraccionEquivalente),
  T(4, 'perimetro', '📐', 'Perímetro', 'Medir el contorno de una figura', ['perimetro', 'contorno', 'rectangulo', 'lados', 'medir', 'geometria'], perimetro),
  T(4, 'redondeo', '🎯', 'Redondeo', 'Aproximar a la decena o centena', ['redondeo', 'redondear', 'aproximar', 'decena', 'centena'], redondeo),

  T(5, 'decimales', '🔹', 'Suma y resta de decimales', 'Números con coma decimal', ['decimales', 'decimal', 'coma', 'suma', 'resta', 'punto'], decimales),
  T(5, 'fracciones-suma', '🍕', 'Suma de fracciones', 'Sumar con igual o distinto denominador', ['fraccion', 'fracciones', 'suma', 'sumar', 'denominador', 'numerador'], fraccionesSuma),
  T(5, 'area', '🟦', 'Área', 'Superficie de rectángulos y triángulos', ['area', 'superficie', 'rectangulo', 'triangulo', 'base', 'altura', 'geometria'], area),
  T(5, 'porcentaje', '💯', 'Porcentajes', 'Calcular el %, por ciento', ['porcentaje', 'por ciento', 'porciento', 'tanto por ciento', '%'], porcentaje),

  T(6, 'fracciones-mult', '✖️', 'Multiplicar fracciones', 'Producto de dos fracciones', ['fraccion', 'fracciones', 'multiplicar', 'multiplicacion', 'producto'], fraccionesMult),
  T(6, 'descuento', '🏷️', 'Descuentos y porcentajes', 'Cuánto se paga con descuento', ['descuento', 'porcentaje', 'por ciento', 'rebaja', 'precio', 'colones', 'dinero'], descuento),
  T(6, 'mcm-mcd', '🔗', 'm.c.m. y m.c.d.', 'Múltiplos y divisores comunes', ['mcm', 'mcd', 'minimo comun multiplo', 'maximo comun divisor', 'multiplos', 'divisores'], mcmMcd),
  T(6, 'regla-tres', '⚖️', 'Regla de tres', 'Proporciones y precios', ['regla de tres', 'proporcion', 'proporciones', 'razon', 'precio', 'dinero'], reglaTres),
  T(6, 'volumen', '📦', 'Volumen', 'Espacio dentro de una caja', ['volumen', 'cubo', 'prisma', 'caja', 'cm3', 'geometria'], volumen),
  T(6, 'decimales-mult', '🔹', 'Multiplicar decimales', 'Decimal por número entero', ['decimales', 'decimal', 'multiplicar', 'multiplicacion', 'coma'], decimalesPorEntero),
];
