import { TEMAS, GRADOS, MATERIAS, LECTURAS, LECCIONES, generarPreguntas, generarExamen, preguntasDeLectura, tareaDelDia, buscarTemas, temasDe, PREGUNTAS_POR_PRACTICA, PREGUNTAS_TAREA, PREGUNTAS_EXAMEN, PREGUNTAS_EXAMEN_GENERAL } from '../src/contenido';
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
  if (a.preguntas.length !== PREGUNTAS_TAREA) falla(`tarea g${g}: ${a.preguntas.length} preguntas`);
  if (JSON.stringify(a.preguntas) !== JSON.stringify(b.preguntas)) falla(`tarea g${g}: no es estable`);
  if (JSON.stringify(a.preguntas) === JSON.stringify(c.preguntas)) falla(`tarea g${g}: igual al día siguiente`);
  if (new Set(a.preguntas.map((p) => p.enunciado)).size !== a.preguntas.length) falla(`tarea g${g}: repetidas`);
}


// 3b) Cada grado tiene todas las materias, y cada tema tiene lección
for (const g of GRADOS) for (const m of MATERIAS) if (temasDe(g, m).length < 2) falla(`g${g} ${m}: menos de 2 temas`);
for (const t of TEMAS) {
  const l = LECCIONES[t.id];
  if (!l) { falla(`${t.id}: sin lección`); continue; }
  if (l.resumen.length < 30 || l.puntos.length < 3 || l.practica.length < 15) falla(`${t.id}: lección incompleta`);
}
for (const id of Object.keys(LECCIONES)) if (!TEMAS.some((t) => t.id === id)) falla(`lección huérfana: ${id}`);

// 3c) Lecturas: 2 por grado, 4 preguntas válidas
for (const g of GRADOS) if (LECTURAS.filter((l) => l.grado === g).length < 2) falla(`g${g}: menos de 2 lecturas`);
for (const l of LECTURAS) {
  const ps = preguntasDeLectura(l, crearRng(7));
  if (ps.length !== 4) falla(`${l.id}: ${ps.length} preguntas`);
  for (const p of ps) {
    if (new Set(p.opciones).size !== p.opciones.length || p.opciones.length < 3) falla(`${l.id}: opciones raras`);
    if (!p.opciones[p.correcta]) falla(`${l.id}: índice inválido`);
  }
}

// 3d) Exámenes: tamaño correcto, sin repetidas
for (const g of GRADOS) {
  for (const m of [...MATERIAS, 'todas' as const]) {
    const ex = generarExamen(g, m, crearRng(5));
    const esperado = m === 'todas' ? PREGUNTAS_EXAMEN_GENERAL : PREGUNTAS_EXAMEN;
    if (ex.length < esperado - 2) falla(`examen g${g} ${m}: solo ${ex.length} preguntas`);
    if (new Set(ex.map((p) => p.enunciado)).size !== ex.length) falla(`examen g${g} ${m}: repetidas`);
  }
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
  ['volcanes', 5, 'c5-sismos'],
  ['provincias', 3, 's3-provincias'],
  ['juan santamaria', 6, 's6-campana'],
  ['ingles pasado', 4, 'i4-pasado'],
  ['sistema solar', 2, 'c2-sistema-solar'],
];
for (const [q, g, esperado] of casos) {
  const r = buscarTemas(q, g);
  if (r[0]?.tema.id !== esperado) falla(`buscar "${q}" g${g}: primero fue ${r[0]?.tema.id}, esperado ${esperado}`);
}
if (buscarTemas('dinosaurios del jurásico', 3).length !== 0) falla('buscar "dinosaurios" debería no tener resultados');

console.log(`${TEMAS.length} temas probados.`);
if (errores) { console.error(`${errores} errores`); process.exit(1); }
console.log('Todo en orden ✔');
