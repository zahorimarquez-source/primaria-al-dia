import { Rng, elegir, mezclar, mcd, obtenerNivel } from '../util';
import type { PreguntaBase } from './tipos';

/** Arma una pregunta: mezcla las opciones y calcula el índice correcto. */
export function armar(
  rng: Rng,
  enunciado: string,
  correcta: string,
  distractores: string[],
  explicacion: string,
): PreguntaBase {
  // Nivel 1: 3 opciones · nivel 2: 4 opciones · nivel 3: hasta 5 opciones (si hay distractores).
  const maxD = obtenerNivel() + 1;
  const todos = Array.from(new Set(distractores.filter((d) => d !== correcta)));
  const unicos = (todos.length > maxD ? mezclar(rng, todos) : todos).slice(0, maxD);
  if (unicos.length < 1) throw new Error('Faltan distractores: ' + enunciado);
  const opciones = mezclar(rng, [correcta, ...unicos]);
  return { enunciado, opciones, correcta: opciones.indexOf(correcta), explicacion };
}

/** Números cercanos a c (para distractores), ya mezclados. */
export function cercanos(rng: Rng, c: number, pasos: number[] = [1, 10, 2], min = 0): number[] {
  const cand = new Set<number>();
  for (const p of pasos) {
    cand.add(c + p);
    cand.add(c - p);
  }
  return mezclar(
    rng,
    [...cand].filter((x) => x !== c && x >= min),
  );
}

export interface ItemBanco {
  p: string; // pregunta
  c: string; // respuesta correcta
  x: string[]; // respuestas incorrectas
  e: string; // explicación
}

export const item = (p: string, c: string, x: string[], e: string): ItemBanco => ({ p, c, x, e });

/** Convierte una lista fija de preguntas en un generador (elige una al azar). */
export function banco(items: ItemBanco[]): (rng: Rng) => PreguntaBase {
  return (rng) => {
    const it = elegir(rng, items);
    return armar(rng, it.p, it.c, it.x, it.e);
  };
}

export interface Fraccion {
  n: number;
  d: number;
}

export function simplificar(f: Fraccion): Fraccion {
  const g = mcd(f.n, f.d) || 1;
  return { n: f.n / g, d: f.d / g };
}

export const textoFraccion = (f: Fraccion): string => (f.d === 1 ? String(f.n) : `${f.n}/${f.d}`);

export const mismaFraccion = (a: Fraccion, b: Fraccion): boolean => a.n * b.d === b.n * a.d;
