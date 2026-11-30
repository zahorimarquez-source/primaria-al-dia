import { TEMAS_MATEMATICA } from './matematica';
import { TEMAS_ESPANOL } from './espanol';
import { TEMAS_CIENCIAS } from './ciencias';
import { TEMAS_SOCIALES } from './sociales';
import { TEMAS_INGLES } from './ingles';
import { TEMAS_VIDA } from './vida';
import { TEMAS_CUARTO } from './cuartoMEP';
import { TEMAS_TERCERO } from './terceroMEP';
import { TEMAS_PRIMERO } from './primeroMEP';
import { TEMAS_SEGUNDO } from './segundoMEP';
import { TEMAS_QUINTO } from './quintoMEP';
import { TEMAS_SEXTO } from './sextoMEP';
import { TEMAS_INGLES_MEP } from './inglesMEP';
import { TEMAS_INGLES_JUEGO } from './inglesJuego';
import { lecturaPorId, lecturasDe, type Lectura } from './lecturas';
import { armar, type ItemBanco } from './ayudas';
import { EXTRAS } from './extras';
import { MATERIAS, type Materia, type Pregunta, type Tema } from './tipos';
import { conNivel, crearRng, hashTexto, mezclar, normalizar, type Rng } from '../util';

export type Nivel = 1 | 2 | 3;

export * from './tipos';
export { LECTURAS, lecturaPorId, lecturasDe, type Lectura } from './lecturas';
export { leccionDe, LECCIONES, type Leccion } from './lecciones';

/** Cuántas preguntas fijas tiene el banco original de cada tema (para repartir bien con las adicionales). */
const BASE_BANCO = 6;

/** Suma las preguntas adicionales al generador del tema, en proporción al tamaño de cada grupo. */
function conExtras(t: Tema): Tema {
  const extra: ItemBanco[] | undefined = EXTRAS[t.id];
  if (!extra?.length) return t;
  const original = t.crear;
  const pExtra = extra.length / (extra.length + BASE_BANCO);
  return {
    ...t,
    crear: (rng) => {
      if (rng() >= pExtra) return original(rng);
      const it = extra[Math.floor(rng() * extra.length)];
      return armar(rng, it.p, it.c, it.x, it.e);
    },
  };
}

export const TEMAS: Tema[] = [...TEMAS_MATEMATICA, ...TEMAS_ESPANOL, ...TEMAS_CIENCIAS, ...TEMAS_SOCIALES, ...TEMAS_INGLES, ...TEMAS_VIDA, ...TEMAS_CUARTO, ...TEMAS_TERCERO, ...TEMAS_PRIMERO, ...TEMAS_SEGUNDO, ...TEMAS_QUINTO, ...TEMAS_SEXTO, ...TEMAS_INGLES_MEP, ...TEMAS_INGLES_JUEGO].map(conExtras);

export const GRADOS = [1, 2, 3, 4, 5, 6] as const;

export const temaPorId = (id: string): Tema | undefined => TEMAS.find((t) => t.id === id);

export const temasDe = (grado: number, materia?: Materia): Tema[] =>
  TEMAS.filter((t) => t.grado === grado && (!materia || t.materia === materia));

/** Nombre legible de un tema o de una lectura (para el panel de padres). */
export function nombreDeTema(id: string): string {
  if (id.startsWith('lectura:')) return `Lectura: ${lecturaPorId(id.slice(8))?.titulo ?? id}`;
  return temaPorId(id)?.nombre ?? id;
}

/** Genera hasta `n` preguntas distintas de un tema. */
export function generarPreguntas(tema: Tema, n: number, rng: Rng, nivel: Nivel = 3): Pregunta[] {
  return conNivel(nivel, () => {
    const vistas = new Set<string>();
    const out: Pregunta[] = [];
    for (let intento = 0; intento < 60 && out.length < n; intento++) {
      const p = tema.crear(rng);
      if (vistas.has(p.enunciado)) continue;
      vistas.add(p.enunciado);
      out.push({ ...p, temaId: tema.id });
    }
    return out;
  });
}

/** Cuántas preguntas tiene una práctica normal. */
export const PREGUNTAS_POR_PRACTICA = 8;

/* ───────────────────────── Lecturas ───────────────────────── */

/** Preguntas de comprensión de una lectura, con las opciones mezcladas. */
export function preguntasDeLectura(l: Lectura, rng: Rng): Pregunta[] {
  return l.preguntas.map((it) => ({ ...armar(rng, it.p, it.c, it.x, it.e), temaId: `lectura:${l.id}` }));
}

/* ───────────────────────── Contenido del día ───────────────────────── */

/** Tema destacado de una materia: cambia cada día y es el mismo para todo el día. */
export function temaDelDia(grado: number, materia: Materia, fecha: string): Tema | undefined {
  const lista = temasDe(grado, materia);
  if (!lista.length) return undefined;
  return lista[(diaDelAnio(fecha) + MATERIAS.indexOf(materia)) % lista.length];
}

/** Lectura destacada del día para un grado. */
export function lecturaDelDia(grado: number, fecha: string): Lectura | undefined {
  const lista = lecturasDe(grado);
  return lista.length ? lista[diaDelAnio(fecha) % lista.length] : undefined;
}

/**
 * Semilla del examen: depende del día, grado, materia y de cuántos exámenes
 * se han hecho hoy de esa materia, así cada día (y cada intento) trae uno distinto.
 */
export const semillaExamen = (fecha: string, grado: number, materia: Materia | 'todas', intento: number): number =>
  hashTexto(`${fecha}|${grado}|${materia}|${intento}`);

/* ───────────────────────── Tarea del día ───────────────────────── */

export interface PlanTarea {
  titulo: string;
  preguntas: Pregunta[];
  temas: Tema[];
}

function diaDelAnio(clave: string): number {
  const [y, m, d] = clave.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

export const PREGUNTAS_TAREA = 7;

/**
 * La tarea del día es la misma durante todo el día para un grado:
 * 2 de matemática, 2 de español, 2 de una materia que rota cada día
 * (ciencias, sociales, inglés o vida cotidiana) y 1 de repaso del tema más flojo.
 * `temaDebil` es el tema donde el niño más ha fallado (si hay uno).
 */
export function tareaDelDia(grado: number, fecha: string, temaDebil?: string, nivel: Nivel = 3, total: number = PREGUNTAS_TAREA): PlanTarea {
  const rng = crearRng(hashTexto(`${fecha}|${grado}`));
  const dia = diaDelAnio(fecha);
  const elegirTema = (m: Materia, desplazo = 0): Tema => {
    const lista = temasDe(grado, m);
    return lista[(dia + desplazo) % lista.length];
  };
  const rotante: Materia = (['ciencias', 'sociales', 'ingles', 'vida'] as const)[dia % 4];
  const tm = elegirTema('matematica');
  const te = elegirTema('espanol');
  const tr = elegirTema(rotante, Math.floor(dia / 4));
  // 7 preguntas: 2+2+2 y 1 de repaso. Con más preguntas (época de exámenes): 3+3+3 y el resto de repaso.
  const por = total > PREGUNTAS_TAREA ? 3 : 2;
  const nRepaso = Math.max(1, total - por * 3);
  const preguntas: Pregunta[] = [
    ...generarPreguntas(tm, por, rng, nivel),
    ...generarPreguntas(te, por, rng, nivel),
    ...generarPreguntas(tr, por, rng, nivel),
  ];
  const temas = [tm, te, tr];

  let repaso = temaDebil ? temaPorId(temaDebil) : undefined;
  if (!repaso || temas.includes(repaso)) {
    const otros = temasDe(grado, 'matematica').filter((t) => t !== tm);
    repaso = otros.length ? otros[(dia + 1) % otros.length] : tm;
  }
  const ya = new Set(preguntas.map((p) => p.enunciado));
  const extras = generarPreguntas(repaso, nRepaso + 5, rng, nivel).filter((p) => !ya.has(p.enunciado)).slice(0, nRepaso);
  if (extras.length) {
    preguntas.push(...extras);
    if (!temas.includes(repaso)) temas.push(repaso);
  }
  return { titulo: 'Tarea de hoy', preguntas, temas };
}

/* ───────────────────────── Exámenes ───────────────────────── */

export const PREGUNTAS_EXAMEN = 12;
export const PREGUNTAS_EXAMEN_GENERAL = 20;

/**
 * Examen de una materia (o `todas`) para un grado: mezcla preguntas de todos
 * sus temas, sin repetir. Se corrige al final, con nota de 0 a 100.
 */
export function generarExamen(grado: number, materia: Materia | 'todas', rng: Rng, nivel: Nivel = 3, extra = 0): Pregunta[] {
  return conNivel(nivel, () => armarExamen(grado, materia, rng, extra));
}

function armarExamen(grado: number, materia: Materia | 'todas', rng: Rng, extra: number): Pregunta[] {
  const n = (materia === 'todas' ? PREGUNTAS_EXAMEN_GENERAL : PREGUNTAS_EXAMEN) + extra;
  const temas = materia === 'todas' ? MATERIAS.flatMap((m) => temasDe(grado, m)) : temasDe(grado, materia);
  const vistas = new Set<string>();
  const out: Pregunta[] = [];
  let sinProgreso = 0;
  let i = 0;
  while (out.length < n && sinProgreso < temas.length * 12) {
    const t = temas[i++ % temas.length];
    const p = t.crear(rng);
    if (vistas.has(p.enunciado)) {
      sinProgreso++;
      continue;
    }
    sinProgreso = 0;
    vistas.add(p.enunciado);
    out.push({ ...p, temaId: t.id });
  }
  return mezclar(rng, out);
}

export const notaExamen = (aciertos: number, total: number): number => (total ? Math.round((aciertos / total) * 100) : 0);

/* ───────────────────────── Buscador ───────────────────────── */

export interface Resultado {
  tema: Tema;
  puntos: number;
}

function comparten(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 4 || b.length < 4) return false;
  const m = Math.min(a.length, b.length, 5);
  return a.slice(0, m) === b.slice(0, m);
}

/**
 * Busca temas por lo que el niño escribe ("estoy viendo fracciones").
 * Compara por palabras (ignorando tildes y mayúsculas) y por raíz,
 * y prefiere los temas de su grado.
 */
export function buscarTemas(texto: string, grado: number): Resultado[] {
  const consulta = normalizar(texto);
  if (!consulta) return [];
  const palabrasConsulta = consulta.split(' ').filter((w) => w.length > 1 || w === 'b' || w === 'v');
  const vacias = new Set(['estoy', 'viendo', 'quiero', 'practicar', 'sobre', 'tema', 'de', 'del', 'la', 'el', 'los', 'las', 'con', 'una', 'un', 'en', 'mi', 'para', 'que', 'como', 'se']);
  const clave = palabrasConsulta.filter((w) => !vacias.has(w));
  if (clave.length === 0) return [];

  const res: Resultado[] = [];
  for (const t of TEMAS) {
    const campos = [...t.palabras.map(normalizar), normalizar(t.nombre), normalizar(t.descripcion)];
    const bolsa = new Set(campos.flatMap((c) => c.split(' ')));
    let puntos = 0;
    for (const w of clave) {
      if (campos.some((c) => c === w || c === consulta)) puntos += 5;
      else if ([...bolsa].some((b) => comparten(b, w))) puntos += 2;
    }
    if (campos.some((c) => c.length > 3 && consulta.includes(c))) puntos += 4;
    if (puntos > 0) {
      if (t.grado === grado) puntos += 3;
      else puntos -= Math.min(Math.abs(t.grado - grado), 2) * 0.5;
      if (puntos > 0) res.push({ tema: t, puntos });
    }
  }
  return res.sort((a, b) => b.puntos - a.puntos).slice(0, 8);
}
