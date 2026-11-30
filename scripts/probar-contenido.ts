import { TEMAS, GRADOS, MATERIAS, LECTURAS, LECCIONES, generarPreguntas, generarExamen, temaDelDia, lecturaDelDia, semillaExamen, preguntasDeLectura, tareaDelDia, buscarTemas, temasDe, PREGUNTAS_POR_PRACTICA, PREGUNTAS_TAREA, PREGUNTAS_EXAMEN, PREGUNTAS_EXAMEN_GENERAL } from '../src/contenido';
import { conNivel, crearRng } from '../src/util';
import { alternarFijado, armarCamino } from '../src/camino';
import { ajustes, estadoExamenes, leerFecha, nivelAutomatico } from '../src/dificultad';
import { datosVacios, registrarErrores, MAX_ERRORES } from '../src/almacen';
import { bienvenida, campeon, tranquilo } from '../src/genero';
import { crearRespaldo, leerRespaldo } from '../src/respaldo';
import { EXTRAS } from '../src/contenido/extras';
import { INSIGNIAS, diasDeLaSemana, insigniasGanadas, insigniasNuevas, lunesDe, mejorRacha } from '../src/logros';

let errores = 0;
const falla = (msg: string) => { errores++; console.error('✗', msg); };

const num = (s: string) => Number(s.replace(/\s| /g, ''));

// 1) Cada tema: 400 preguntas válidas en cada nivel (1 fácil, 2 medio, 3 difícil)
for (const t of TEMAS) {
  for (const nivel of [1, 2, 3] as const) {
    const rng = crearRng(12345);
    let mayor = 0;
    for (let i = 0; i < 400; i++) {
      const p = conNivel(nivel, () => t.crear(rng));
      mayor = Math.max(mayor, p.opciones.length);
      if (p.opciones.length < 2 || p.opciones.length > nivel + 2) falla(`${t.id} n${nivel}: ${p.opciones.length} opciones — ${p.enunciado}`);
      if (new Set(p.opciones).size !== p.opciones.length) falla(`${t.id} n${nivel}: opciones repetidas — ${p.enunciado}`);
      if (!(p.correcta >= 0 && p.correcta < p.opciones.length)) falla(`${t.id} n${nivel}: índice inválido`);
      const todo = p.enunciado + p.opciones.join('|') + p.explicacion;
      if (/NaN|undefined|Infinity|null/.test(todo)) falla(`${t.id} n${nivel}: valor raro — ${todo}`);
    }
    const n = generarPreguntas(t, PREGUNTAS_POR_PRACTICA, crearRng(1), nivel).length;
    if (n < 5) falla(`${t.id} n${nivel}: solo ${n} preguntas distintas`);
  }
}

// Niveles: más opciones y números más grandes cuanto más difícil
{
  const t = TEMAS.find((x) => x.id === 'm3-suma-4-cifras')!;
  const media = (nivel: 1 | 2 | 3) => {
    const rng = crearRng(5);
    let tot = 0;
    for (let i = 0; i < 200; i++) tot += num(conNivel(nivel, () => t.crear(rng)).enunciado.split(' ')[0]);
    return tot / 200;
  };
  if (!(media(1) < media(2) && media(2) < media(3))) falla('los números no crecen con el nivel');
  const opc = (nivel: 1 | 2 | 3) => conNivel(nivel, () => t.crear(crearRng(3))).opciones.length;
  if (!(opc(1) === 3 && opc(2) === 4 && opc(3) >= 4)) falla(`opciones por nivel: ${opc(1)},${opc(2)},${opc(3)}`);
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
for (const g of GRADOS) if (LECTURAS.filter((l) => l.grado === g).length < 10) falla(`g${g}: menos de 10 lecturas`);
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

// 3e) Contenido del día: estable en el día y rota entre días
for (const g of GRADOS) {
  for (const m of MATERIAS) {
    const a = temaDelDia(g, m, '2026-11-27');
    if (!a || a.id !== temaDelDia(g, m, '2026-11-27')!.id) falla(`tema del día g${g} ${m}: inestable`);
    const vistos = new Set<string>();
    for (let d = 1; d <= 12; d++) vistos.add(temaDelDia(g, m, `2026-12-${String(d).padStart(2, '0')}`)!.id);
    if (vistos.size < Math.min(2, temasDe(g, m).length)) falla(`tema del día g${g} ${m}: no rota`);
  }
  const ls = new Set<string>();
  for (let d = 1; d <= 12; d++) ls.add(lecturaDelDia(g, `2026-12-${String(d).padStart(2, '0')}`)!.id);
  if (ls.size < 8) falla(`lectura del día g${g}: rota poco (${ls.size})`);
  const e1 = generarExamen(g, 'matematica', crearRng(semillaExamen('2026-11-27', g, 'matematica', 0))).map((p) => p.enunciado).join('|');
  const e2 = generarExamen(g, 'matematica', crearRng(semillaExamen('2026-11-27', g, 'matematica', 0))).map((p) => p.enunciado).join('|');
  const e3 = generarExamen(g, 'matematica', crearRng(semillaExamen('2026-11-28', g, 'matematica', 0))).map((p) => p.enunciado).join('|');
  if (e1 !== e2) falla(`examen del día g${g}: no es estable`);
  if (e1 === e3) falla(`examen del día g${g}: igual al día siguiente`);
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

// 8) Preguntas adicionales: temas existentes, sin enunciados repetidos ni respuestas contradictorias
for (const [id, lista] of Object.entries(EXTRAS)) {
  const t = TEMAS.find((x) => x.id === id);
  if (!t) { falla(`extras: el tema ${id} no existe`); continue; }
  const vistos = new Set<string>();
  for (const it of lista) {
    if (vistos.has(it.p)) falla(`extras ${id}: enunciado repetido — ${it.p}`);
    vistos.add(it.p);
    if (it.x.length < 2) falla(`extras ${id}: pocos distractores — ${it.p}`);
    if (it.x.includes(it.c)) falla(`extras ${id}: la correcta está entre los distractores — ${it.p}`);
  }
  const rng = crearRng(777);
  const respuesta = new Map<string, { ok: Set<string>; mal: Set<string> }>();
  const originales = new Set<string>();
  for (let k = 0; k < 600; k++) {
    const p = t.crear(rng);
    const v = respuesta.get(p.enunciado) ?? { ok: new Set<string>(), mal: new Set<string>() };
    p.opciones.forEach((o, n) => (n === p.correcta ? v.ok : v.mal).add(o));
    for (const o of v.ok) if (v.mal.has(o)) falla(`extras ${id}: "${o}" es correcta e incorrecta a la vez en "${p.enunciado}"`);
    respuesta.set(p.enunciado, v);
    if (!lista.some((it) => it.p === p.enunciado)) originales.add(p.enunciado);
  }
  if (respuesta.size < lista.length) falla(`extras ${id}: solo salieron ${respuesta.size} preguntas distintas`);
  for (const o of originales) if (lista.some((it) => it.p === o)) falla(`extras ${id}: repite una del banco original — ${o}`);
}
const totalPreguntas = Object.values(EXTRAS).reduce((a, l) => a + l.length, 0);
console.log(`${totalPreguntas} preguntas adicionales revisadas.`);

// 7) Modo exámenes y nivel
for (const g of GRADOS) {
  const t = tareaDelDia(g, '2026-11-27', undefined, 3, 12);
  if (t.preguntas.length !== 12) falla(`tarea reforzada g${g}: ${t.preguntas.length} preguntas`);
  if (new Set(t.preguntas.map((p) => p.enunciado)).size !== t.preguntas.length) falla(`tarea reforzada g${g}: preguntas repetidas`);
  const ex = generarExamen(g, 'todas', crearRng(2), 3, 4);
  if (ex.length !== PREGUNTAS_EXAMEN_GENERAL + 4) falla(`examen reforzado g${g}: ${ex.length}`);
}
if (leerFecha('25/02/2027') !== '2027-02-25' || leerFecha('5-3-2027') !== '2027-03-05') falla('leerFecha');
if (leerFecha('31/02/2027') !== null || leerFecha('hola') !== null) falla('leerFecha acepta fechas falsas');
{
  const f = ['2027-03-01'];
  const e = (hoy: string) => estadoExamenes(f, hoy);
  if (e('2027-02-01').activo) falla('exámenes: no debería estar activo 28 días antes');
  if (!e('2027-02-15').activo || e('2027-02-15').diasFaltan !== 14) falla('exámenes: día 14 antes');
  if (e('2027-02-14').activo) falla('exámenes: 15 días antes no debe activarse');
  if (!e('2027-03-03').enSemana) falla('exámenes: dentro de la semana');
  if (e('2027-03-08').activo) falla('exámenes: ya terminó');
  const d = datosVacios();
  d.fechasExamen = f;
  const normal = ajustes(d, '2027-01-10');
  const previo = ajustes(d, '2027-02-20');
  if (normal.nivel !== 2 || previo.nivel !== 3 || previo.nPractica <= normal.nPractica || previo.nTarea <= normal.nTarea) falla('ajustes de época de exámenes');
  d.nivelFijo = 1;
  if (ajustes(d, '2027-01-10').nivel !== 1 || ajustes(d, '2027-02-20').nivel !== 2) falla('nivel fijo');
  const d2 = datosVacios();
  const ses = (a: number) => ({ fecha: '2027-01-05', hora: 1, temaId: 'x', aciertos: a, total: 10, tipo: 'practica' as const });
  d2.sesiones = [ses(10), ses(10), ses(9)];
  if (nivelAutomatico(d2, '2027-01-06') !== 3) falla('nivel automático alto');
  d2.sesiones = [ses(2), ses(3), ses(4)];
  if (nivelAutomatico(d2, '2027-01-06') !== 1) falla('nivel automático bajo');
}

// 9) Insignias y meta semanal
if (lunesDe('2026-11-29') !== '2026-11-23' || lunesDe('2026-11-23') !== '2026-11-23' || lunesDe('2026-11-27') !== '2026-11-23') falla('lunesDe');
{
  const d = datosVacios();
  if (insigniasGanadas(d).length !== 0) falla('insignias sin actividad');
  const s1 = (fecha: string, a = 5) => ({ fecha, hora: 1, temaId: 'm1-sumas-restas', aciertos: a, total: 10, tipo: 'practica' as const });
  d.sesiones = ['2026-11-22', '2026-11-23', '2026-11-24', '2026-11-25', '2026-11-27'].map((f) => s1(f));
  if (mejorRacha(d) !== 4) falla(`mejorRacha ${mejorRacha(d)}`);
  if (diasDeLaSemana(d, '2026-11-27') !== 4) falla(`diasDeLaSemana ${diasDeLaSemana(d, '2026-11-27')}`);
  const ids = insigniasGanadas(d).map((i) => i.id);
  if (!ids.includes('primer-paso') || !ids.includes('racha-3') || ids.includes('racha-7')) falla('insignias de racha');
  d.insigniasVistas = ['primer-paso'];
  if (insigniasNuevas(d).some((i) => i.id === 'primer-paso')) falla('insignia ya vista aparece como nueva');
  d.metaSemanal = 4;
  if (!insigniasGanadas(d).some((i) => i.id === 'meta-semana')) falla('meta semanal cumplida');
  if (new Set(INSIGNIAS.map((i) => i.id)).size !== INSIGNIAS.length) falla('ids de insignias repetidos');
}

// 10) Lenguaje según niña / niño / neutro
if (!bienvenida('nina').includes('Bienvenida') || !bienvenida('nino').includes('Bienvenido') || /Bienvenid[oa]/.test(bienvenida(null))) falla('bienvenida por género');
if (!campeon('nina').includes('campeona') || !campeon('nino').includes('campeón') || /campe/.test(campeon(null))) falla('campeón por género');
if (!tranquilo('nina').startsWith('Tranquila') || !tranquilo('nino').startsWith('Tranquilo') || /^Tranquil[oa]/.test(tranquilo(null))) falla('tranquilo por género');

// 13) Respaldo: ida y vuelta, sin PIN, y rechaza textos inválidos
{
  const d = datosVacios();
  d.nombre = 'Ñandú'; d.grado = 4; d.pin = '12345'; d.genero = 'nina'; d.fechasExamen = ['2027-03-01']; d.metaSemanal = 6;
  d.sesiones = [{ fecha: '2026-11-27', hora: 1, temaId: 'm4-multiplicacion', aciertos: 7, total: 8, tipo: 'practica' }];
  const txt = crearRespaldo(d);
  if (txt.includes('12345')) falla('el respaldo incluye el PIN');
  const r = leerRespaldo(txt);
  if (!r || r.nombre !== 'Ñandú' || r.grado !== 4 || r.genero !== 'nina' || r.sesiones.length !== 1 || r.metaSemanal !== 6 || r.fechasExamen[0] !== '2027-03-01') falla('respaldo ida y vuelta');
  if (leerRespaldo('hola') !== null || leerRespaldo('CHISPA-RESPALDO-V1\n{malo') !== null || leerRespaldo('CHISPA-RESPALDO-V1\n{"nombre":3}') !== null) falla('respaldo acepta textos inválidos');
}

// 12) Lecturas: ids únicos, 4 preguntas válidas cada una
{
  const ids = new Set<string>();
  for (const l of LECTURAS) {
    if (ids.has(l.id)) falla(`lectura repetida: ${l.id}`);
    ids.add(l.id);
    if (l.preguntas.length !== 4) falla(`${l.id}: ${l.preguntas.length} preguntas`);
    const enun = new Set(l.preguntas.map((q) => q.p));
    if (enun.size !== l.preguntas.length) falla(`${l.id}: preguntas repetidas`);
    for (const q of l.preguntas) {
      if (q.x.includes(q.c) || q.x.length < 2) falla(`${l.id}: pregunta mal armada — ${q.p}`);
    }
    const ps = preguntasDeLectura(l, crearRng(4));
    if (ps.length !== 4 || ps.some((p) => new Set(p.opciones).size !== p.opciones.length)) falla(`${l.id}: preguntas generadas inválidas`);
  }
}

// 11) Repasar errores: se agregan los fallos y se quitan al acertar
{
  const ps = generarPreguntas(TEMAS[0], 6, crearRng(9));
  const r = (i: number, acerto: boolean) => ({ acerto, pregunta: ps[i] });
  let e = registrarErrores([], [r(0, false), r(1, true), r(2, false), r(0, false)]);
  if (e.length !== 2) falla(`errores: esperaba 2 y hay ${e.length}`);
  e = registrarErrores(e, [r(0, true), r(3, false)]);
  if (e.length !== 2 || e.some((x) => x.enunciado === ps[0].enunciado)) falla('errores: acertar debe quitar la pregunta');
  const muchos = Array.from({ length: MAX_ERRORES + 10 }, (_, k) => ({ acerto: false, pregunta: { ...ps[0], enunciado: `p${k}` } }));
  if (registrarErrores([], muchos).length !== MAX_ERRORES) falla('errores: tope máximo');
}

// 12) Camino de niveles: se abre un nivel al pasar el anterior
{
  const temas = temasDe(1, 'matematica');
  const base = datosVacios();
  let c = armarCamino(base, temas);
  if (c[0].estado !== 'abierto' || !c[0].actual || c.slice(1).some((n) => n.estado !== 'bloqueado')) falla('camino: al inicio solo el primer nivel está abierto');
  const ses = (temaId: string, aciertos: number, total: number, tipo: 'practica' | 'tarea' = 'practica') => ({ fecha: '2026-01-01', hora: 1, temaId, aciertos, total, tipo });
  c = armarCamino({ ...base, sesiones: [ses(temas[0].id, 8, 8)] }, temas);
  if (c[0].estado !== 'completo' || c[0].estrellas !== 3 || c[1].estado !== 'abierto' || !c[1].actual || c[2].estado !== 'bloqueado') falla('camino: pasar el nivel 1 abre el 2');
  c = armarCamino({ ...base, sesiones: [ses(temas[0].id, 3, 8)] }, temas);
  if (c[0].estado !== 'abierto' || c[1].estado !== 'bloqueado') falla('camino: con 38% no se pasa el nivel');
  c = armarCamino({ ...base, sesiones: [ses(temas[0].id, 6, 8)] }, temas);
  if (c[0].estrellas !== 1) falla('camino: 75% da una estrella');
  c = armarCamino({ ...base, sesiones: [ses(temas[0].id, 2, 2, 'tarea')] }, temas);
  if (c[0].estado === 'completo') falla('camino: una tarea corta no pasa el nivel');
  c = armarCamino({ ...base, caminoLibre: true }, temas);
  if (c.some((n) => n.estado === 'bloqueado')) falla('camino libre: todo debe estar abierto');
  c = armarCamino({ ...base, fijados: [temas[3].id] }, temas);
  if (c[3].estado !== 'abierto' || c[2].estado !== 'bloqueado') falla('camino: el tema que ve en la escuela queda abierto');
  c = armarCamino({ ...base, sesiones: [ses(temas[4].id, 1, 8)] }, temas);
  if (c[4].estado !== 'abierto') falla('camino: un tema empezado queda abierto');
  let d = alternarFijado(base, temas[1], temas);
  d = alternarFijado(d, temas[2], temas);
  if (d.fijados.length !== 1 || d.fijados[0] !== temas[2].id) falla('fijar: solo un tema por materia');
  d = alternarFijado(d, temas[2], temas);
  if (d.fijados.length !== 0) falla('fijar: volver a tocar lo quita');
  // Todas las materias de todos los grados tienen camino
  for (const g of GRADOS) for (const m of MATERIAS) if (armarCamino(base, temasDe(g, m)).length === 0) falla(`camino vacío: ${g} ${m}`);
}

// 13) Preguntas de ordenar y de escuchar (inglés)
{
  for (const t of TEMAS.filter((x) => x.materia === 'ingles')) {
    for (const nivel of [1, 2, 3] as const) {
      const rng = crearRng(77);
      for (let i = 0; i < 100; i++) {
        const p = conNivel(nivel, () => t.crear(rng));
        if (p.tipo === 'ordenar') {
          const correcta = p.opciones[p.correcta];
          const pool = [...(p.fichas ?? [])];
          for (const w of correcta.split(' ')) {
            const k = pool.indexOf(w);
            if (k < 0) { falla(`${t.id}: falta la ficha «${w}» para armar «${correcta}»`); break; }
            pool.splice(k, 1);
          }
        }
        if (p.habla?.oculto && !p.habla.texto) falla(`${t.id}: audio vacío`);
      }
    }
  }
}

console.log(`${TEMAS.length} temas probados.`);
if (errores) { console.error(`${errores} errores`); process.exit(1); }
console.log('Todo en orden ✔');
