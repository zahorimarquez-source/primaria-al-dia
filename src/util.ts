export type Rng = () => number;

export function hashTexto(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function crearRng(semilla: number): Rng {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const rngAleatorio = (): Rng => crearRng((Math.random() * 4294967296) >>> 0);

/**
 * Nivel de dificultad con el que se están generando preguntas ahora mismo.
 * 3 = el más difícil (rangos completos del grado); 1 = el más fácil.
 */
let nivelActual: 1 | 2 | 3 = 3;
export const fijarNivel = (n: 1 | 2 | 3): void => {
  nivelActual = n;
};
export const obtenerNivel = (): 1 | 2 | 3 => nivelActual;

/** Ejecuta `f` generando con un nivel y vuelve siempre al nivel 3 al terminar. */
export function conNivel<T>(n: 1 | 2 | 3, f: () => T): T {
  const antes = nivelActual;
  nivelActual = n;
  try {
    return f();
  } finally {
    nivelActual = antes;
  }
}

export const entero = (rng: Rng, min: number, max: number): number => {
  // En niveles fáciles los números llegan menos lejos (nunca más allá del grado).
  if (nivelActual < 3 && max - min >= 6) max = min + Math.max(3, Math.round((max - min) * (nivelActual === 1 ? 0.5 : 0.75)));
  return Math.floor(rng() * (max - min + 1)) + min;
};

export function elegir<T>(rng: Rng, a: readonly T[]): T {
  return a[Math.floor(rng() * a.length)];
}

export function mezclar<T>(rng: Rng, a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** Números enteros: de 5 cifras en adelante se separan los miles con espacio fino (norma RAE). */
export function fmt(n: number): string {
  const s = Math.abs(Math.round(n)).toString();
  const signo = n < 0 ? '-' : '';
  if (s.length < 5) return signo + s;
  return signo + s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export const fmtDec = (n: number, dec: number): string => n.toFixed(dec).replace('.', ',');

export const colones = (n: number): string => `₡${fmt(n)}`;

export function mcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : mcd(b, a % b);
}

export const mcm = (a: number, b: number): number => (a / mcd(a, b)) * b;

export function fechaClave(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

/** Normaliza texto para buscar: minúsculas, sin tildes ni signos. */
export function normalizar(t: string): string {
  return t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
