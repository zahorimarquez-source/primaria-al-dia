import { TEMAS_MATEMATICA } from './matematica';
import { TEMAS_ESPANOL } from './espanol';
import type { Materia, Pregunta, Tema } from './tipos';
import { crearRng, hashTexto, normalizar, type Rng } from '../util';

export * from './tipos';

export const TEMAS: Tema[] = [...TEMAS_MATEMATICA, ...TEMAS_ESPANOL];

export const GRADOS = [1, 2, 3, 4, 5, 6] as const;

export const temaPorId = (id: string): Tema | undefined => TEMAS.find((t) => t.id === id);

export const temasDe = (grado: number, materia?: Materia): Tema[] =>
  TEMAS.filter((t) => t.grado === grado && (!materia || t.materia === materia));

/** Genera hasta `n` preguntas distintas de un tema. */
export function generarPreguntas(tema: Tema, n: number, rng: Rng): Pregunta[] {
  const vistas = new Set<string>();
  const out: Pregunta[] = [];
  for (let intento = 0; intento < 60 && out.length < n; intento++) {
    const p = tema.crear(rng);
    if (vistas.has(p.enunciado)) continue;
    vistas.add(p.enunciado);
    out.push({ ...p, temaId: tema.id });
  }
  return out;
}

/** Cuántas preguntas tiene una práctica normal. */
export const PREGUNTAS_POR_PRACTICA = 8;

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

/**
 * La tarea del día es la misma durante todo el día para un grado:
 * 3 de matemática (tema del día), 2 de español (tema del día) y 1 de repaso.
 * `temaDebil` es el tema donde el niño más ha fallado (si hay uno).
 */
export function tareaDelDia(grado: number, fecha: string, temaDebil?: string): PlanTarea {
  const rng = crearRng(hashTexto(`${fecha}|${grado}`));
  const dia = diaDelAnio(fecha);
  const mates = temasDe(grado, 'matematica');
  const espa = temasDe(grado, 'espanol');
  const tm = mates[dia % mates.length];
  const te = espa[dia % espa.length];
  const preguntas: Pregunta[] = [...generarPreguntas(tm, 3, rng), ...generarPreguntas(te, 2, rng)];
  const temas = [tm, te];

  let repaso = temaDebil ? temaPorId(temaDebil) : undefined;
  if (!repaso || temas.includes(repaso)) {
    const otros = mates.filter((t) => t !== tm);
    repaso = otros.length ? otros[(dia + 1) % otros.length] : tm;
  }
  if (repaso) {
    const ya = new Set(preguntas.map((p) => p.enunciado));
    const extra = generarPreguntas(repaso, 4, rng).find((p) => !ya.has(p.enunciado));
    if (extra) {
      preguntas.push(extra);
      if (!temas.includes(repaso)) temas.push(repaso);
    }
  }
  return { titulo: 'Tarea de hoy', preguntas, temas };
}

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
    const campos = [
      ...t.palabras.map(normalizar),
      normalizar(t.nombre),
      normalizar(t.descripcion),
    ];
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
