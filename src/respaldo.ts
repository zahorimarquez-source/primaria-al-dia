import type { Datos } from './almacen';
import { datosVacios } from './almacen';

const ENCABEZADO = 'CHISPA-RESPALDO-V1';

/** Texto de respaldo del progreso (sin el PIN ni las preguntas para repasar). */
export function crearRespaldo(d: Datos): string {
  const { pin: _pin, errores: _errores, ...resto } = d;
  void _pin;
  void _errores;
  return `${ENCABEZADO}\n${JSON.stringify(resto)}`;
}

/** Lee un respaldo; devuelve null si el texto no es válido. */
export function leerRespaldo(texto: string): Omit<Datos, 'pin' | 'errores'> | null {
  const t = texto.trim();
  if (!t.startsWith(ENCABEZADO)) return null;
  let obj: unknown;
  try {
    obj = JSON.parse(t.slice(ENCABEZADO.length).trim());
  } catch {
    return null;
  }
  if (typeof obj !== 'object' || obj === null) return null;
  const o = obj as Record<string, unknown>;
  const base = datosVacios();
  const lista = (v: unknown): boolean => Array.isArray(v);
  if (typeof o.nombre !== 'string' || !lista(o.sesiones) || !lista(o.tareasHechas) || !lista(o.examenes) || !lista(o.busquedas)) return null;
  if (o.grado !== null && (typeof o.grado !== 'number' || o.grado < 1 || o.grado > 6)) return null;
  const { pin: _p, errores: _e, ...resto } = base;
  void _p;
  void _e;
  return { ...resto, ...(o as object) } as Omit<Datos, 'pin' | 'errores'>;
}
