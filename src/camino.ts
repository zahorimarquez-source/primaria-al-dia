import type { Datos } from './almacen';
import type { Tema } from './contenido/tipos';

/** Mínimo de preguntas de una práctica para que cuente al pasar un nivel. */
export const MIN_PREGUNTAS = 5;
/** Porcentaje de aciertos para pasar un nivel. */
export const PORCENTAJE_PASAR = 70;
/** Cuántos niveles forman una "unidad" del camino. */
export const NIVELES_POR_UNIDAD = 5;

export type EstadoNivel = 'bloqueado' | 'abierto' | 'completo';

export interface NodoCamino {
  tema: Tema;
  estado: EstadoNivel;
  /** 0 a 3 estrellas según la mejor práctica. */
  estrellas: 0 | 1 | 2 | 3;
  /** ¿Es el siguiente nivel por hacer? */
  actual: boolean;
  fijado: boolean;
}

interface Mejor {
  /** Mejor porcentaje en una práctica de al menos MIN_PREGUNTAS preguntas. */
  mejor: number;
  aciertos: number;
  total: number;
  sesiones: number;
}

function estadisticas(d: Datos): Map<string, Mejor> {
  const m = new Map<string, Mejor>();
  for (const s of d.sesiones) {
    const r = m.get(s.temaId) ?? { mejor: -1, aciertos: 0, total: 0, sesiones: 0 };
    r.aciertos += s.aciertos;
    r.total += s.total;
    r.sesiones += 1;
    if (s.tipo === 'practica' && s.total >= MIN_PREGUNTAS) r.mejor = Math.max(r.mejor, Math.round((s.aciertos / s.total) * 100));
    m.set(s.temaId, r);
  }
  return m;
}

function estrellasDe(r: Mejor | undefined): 0 | 1 | 2 | 3 {
  if (!r) return 0;
  if (r.mejor >= 100) return 3;
  if (r.mejor >= 90) return 2;
  if (r.mejor >= PORCENTAJE_PASAR) return 1;
  // También pasa quien acumula varias respuestas con buen porcentaje (tareas y exámenes).
  if (r.total >= 8 && r.aciertos / r.total >= 0.8) return 1;
  return 0;
}

export const esFijado = (d: Datos, temaId: string): boolean => d.fijados.includes(temaId);

/** Marca o desmarca el tema que la niña o el niño está viendo en la escuela (uno por materia y grado). */
export function alternarFijado(d: Datos, tema: Tema, temasMismaMateria: Tema[]): Datos {
  if (esFijado(d, tema.id)) return { ...d, fijados: d.fijados.filter((x) => x !== tema.id) };
  const otros = new Set(temasMismaMateria.map((t) => t.id));
  return { ...d, fijados: [...d.fijados.filter((x) => !otros.has(x)), tema.id] };
}

/**
 * Arma el camino de una materia. Un nivel está abierto si es el primero, si el anterior ya se pasó,
 * si ya se empezó a practicar, si es el tema que se ve en la escuela o si el camino es libre.
 */
export function armarCamino(d: Datos, temas: Tema[]): NodoCamino[] {
  const est = estadisticas(d);
  let actualAsignado = false;
  const nodos: NodoCamino[] = [];
  temas.forEach((tema, i) => {
    const r = est.get(tema.id);
    const estrellas = estrellasDe(r);
    const fijado = esFijado(d, tema.id);
    const anteriorPasado = i === 0 || nodos[i - 1].estado === 'completo';
    let estado: EstadoNivel = estrellas > 0 ? 'completo' : anteriorPasado || !!r || fijado || d.caminoLibre ? 'abierto' : 'bloqueado';
    let actual = false;
    if (estado === 'abierto' && !actualAsignado) {
      actual = true;
      actualAsignado = true;
    }
    if (estado === 'bloqueado' && d.caminoLibre) estado = 'abierto';
    nodos.push({ tema, estado, estrellas, actual, fijado });
  });
  return nodos;
}

export const nivelesCompletos = (nodos: NodoCamino[]): number => nodos.filter((n) => n.estado === 'completo').length;
