import { TEMAS, GRADOS, generarPreguntas, tareaDelDia, buscarTemas, PREGUNTAS_POR_PRACTICA } from '../src/contenido';
import { crearRng } from '../src/util';

let errores = 0;
const falla = (msg: string) => { errores++; console.error('✗', msg); };

// 1) Cada tema: 400 preguntas válidas
for (const t of TEMAS) {
  const rng = crearRng(12345);
  for (let i = 0; i < 400; i++) {
    const p = t.crear(rng);
    if (p.opciones.length < 2 || p.opciones.length > 4) falla(`${t.id}: ${p.opciones.length} opciones — ${p.enunciado}`);
    if (new Set(p.opciones).size !== p.opciones.length) falla(`${t.id}: opciones repetidas — ${p.enunciado}`);
    if (!(p.correcta >= 0 && p.correcta < p.opciones.length)) falla(`${t.id}: índice inválido`);
    const todo = p.enunciado + p.opciones.join('|') + p.explicacion;
    if (/NaN|undefined|Infinity|null/.test(todo)) falla(`${t.id}: valor raro — ${todo}`);
  }
  const n = generarPreguntas(t, PREGUNTAS_POR_PRACTICA, crearRng(1)).length;
  if (n < 5) falla(`${t.id}: solo ${n} preguntas distintas`);
}

// 2) Verificación aritmética independiente de los temas simples
const check = (id: string, re: RegExp, f: (m: RegExpMatchArray) => number) => {
  const t = TEMAS.find((x) => x.id === id)!;
  const rng = crearRng(99);
  let visto = 0;
  for (let i = 0; i < 300; i++) {
    const p = t.crear(rng);
    const m = p.enunciado.match(re);
    if (!m) continue;
    visto++;
    const esperado = f(m);
    const dado = Number(p.opciones[p.correcta].replace(/\s| /g, ''));
    if (dado !== esperado) falla(`${id}: "${p.enunciado}" marcó ${dado}, esperado ${esperado}`);
  }
  if (!visto) falla(`${id}: patrón nunca coincidió`);
};
const num = (s: string) => Number(s.replace(/\s| /g, ''));
check('m1-sumas-restas', /^(\d+) \+ (\d+) = \?$/, (m) => +m[1] + +m[2]);
check('m1-sumas-restas', /^(\d+) − (\d+) = \?$/, (m) => +m[1] - +m[2]);
check('m2-sumas-restas', /^(\d+) \+ (\d+) = \?$/, (m) => +m[1] + +m[2]);
check('m2-sumas-restas', /^(\d+) − (\d+) = \?$/, (m) => +m[1] - +m[2]);
check('m2-tablas', /^(\d+) × (\d+) = \?$/, (m) => +m[1] * +m[2]);
check('m3-tablas', /^(\d+) × (\d+) = \?$/, (m) => +m[1] * +m[2]);
check('m3-division', /^(\d+) ÷ (\d+) = \?$/, (m) => +m[1] / +m[2]);
check('m3-suma-4-cifras', /^(\d+) \+ (\d+) = \?$/, (m) => +m[1] + +m[2]);
check('m4-multiplicacion', /^(\d+) × (\d+) = \?$/, (m) => +m[1] * +m[2]);
check('m4-division-residuo', /residuo de (\d+) ÷ (\d+)\?/, (m) => +m[1] % +m[2]);
check('m5-porcentaje', /el (\d+)% de (\d+)\?/, (m) => (+m[1] * +m[2]) / 100);
check('m2-doble-mitad', /doble de (\d+)\?/, (m) => +m[1] * 2);
check('m2-doble-mitad', /mitad de (\d+)\?/, (m) => +m[1] / 2);
void num;

// 3) Tarea del día: 6 preguntas, estable el mismo día, distinta otro día
for (const g of GRADOS) {
  const a = tareaDelDia(g, '2026-11-27');
  const b = tareaDelDia(g, '2026-11-27');
  const c = tareaDelDia(g, '2026-11-28');
  if (a.preguntas.length !== 6) falla(`tarea g${g}: ${a.preguntas.length} preguntas`);
  if (JSON.stringify(a.preguntas) !== JSON.stringify(b.preguntas)) falla(`tarea g${g}: no es estable`);
  if (JSON.stringify(a.preguntas) === JSON.stringify(c.preguntas)) falla(`tarea g${g}: igual al día siguiente`);
  if (new Set(a.preguntas.map((p) => p.enunciado)).size !== a.preguntas.length) falla(`tarea g${g}: repetidas`);
}

// 4) Buscador
const casos: [string, number, string][] = [
  ['fracciones', 4, 'm4-fracciones-equivalentes'],
  ['estoy viendo las tablas de multiplicar', 3, 'm3-tablas'],
  ['Adjetivos', 3, 'e3-clases'],
  ['tildes', 4, 'e4-tildes'],
  ['porcentaje', 6, 'm6-descuento'],
  ['dividir', 4, 'm4-division-residuo'],
  ['sumar', 1, 'm1-sumas-restas'],
  ['b y v', 5, 'e5-b-v'],
  ['area', 5, 'm5-area'],
];
for (const [q, g, esperado] of casos) {
  const r = buscarTemas(q, g);
  if (r[0]?.tema.id !== esperado) falla(`buscar "${q}" g${g}: primero fue ${r[0]?.tema.id}, esperado ${esperado}`);
}
if (buscarTemas('dinosaurios del jurásico', 3).length !== 0) falla('buscar "dinosaurios" debería no tener resultados');

console.log(`${TEMAS.length} temas probados.`);
if (errores) { console.error(`${errores} errores`); process.exit(1); }
console.log('Todo en orden ✔');
