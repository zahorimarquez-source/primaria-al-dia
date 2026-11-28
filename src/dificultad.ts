import type { Datos } from './almacen';
import type { Nivel } from './contenido';
import { PREGUNTAS_POR_PRACTICA, PREGUNTAS_TAREA } from './contenido';

export const NOMBRE_NIVEL: Record<Nivel, string> = { 1: 'Fácil', 2: 'Medio', 3: 'Difícil' };

/** Días antes de la semana de exámenes en que empieza el modo de estudio reforzado. */
export const DIAS_PREVIOS = 14;
/** La semana de exámenes dura 7 días desde su fecha de inicio. */
export const DIAS_SEMANA = 7;

const MS_DIA = 86400000;
const dia = (clave: string): number => {
  const [y, m, d] = clave.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / MS_DIA);
};

/** Convierte "25/02/2027" (o 25-2-2027) en "2027-02-25"; devuelve null si no es una fecha real. */
export function leerFecha(texto: string): string | null {
  const m = texto.trim().match(/^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})$/);
  if (!m) return null;
  const d = Number(m[1]);
  const mes = Number(m[2]);
  const y = Number(m[3]);
  const f = new Date(Date.UTC(y, mes - 1, d));
  if (f.getUTCFullYear() !== y || f.getUTCMonth() !== mes - 1 || f.getUTCDate() !== d) return null;
  return `${y}-${String(mes).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export const mostrarFecha = (clave: string): string => {
  const [y, m, d] = clave.split('-');
  return `${Number(d)}/${Number(m)}/${y}`;
};

export interface EstadoExamenes {
  /** Estamos en los 14 días previos o dentro de la semana de exámenes. */
  activo: boolean;
  /** Días que faltan para que empiece la semana (0 = empieza hoy); null si ya está dentro de ella. */
  diasFaltan: number | null;
  /** Hoy cae dentro de la semana de exámenes. */
  enSemana: boolean;
  inicio?: string;
}

export function estadoExamenes(fechas: string[], hoy: string): EstadoExamenes {
  const h = dia(hoy);
  const proximas = fechas
    .map((f) => ({ f, d: dia(f) }))
    .filter((x) => h <= x.d + DIAS_SEMANA - 1)
    .sort((a, b) => a.d - b.d);
  const x = proximas[0];
  if (!x) return { activo: false, diasFaltan: null, enSemana: false };
  if (h >= x.d) return { activo: true, diasFaltan: null, enSemana: true, inicio: x.f };
  const faltan = x.d - h;
  return { activo: faltan <= DIAS_PREVIOS, diasFaltan: faltan, enSemana: false, inicio: x.f };
}

/**
 * Nivel automático: mira las últimas prácticas y tareas anteriores a hoy.
 * Con menos de 3 sesiones empieza en nivel 2.
 */
export function nivelAutomatico(d: Datos, antesDe: string): Nivel {
  const ult = d.sesiones
    .filter((s) => s.fecha < antesDe && (s.tipo === 'practica' || s.tipo === 'tarea'))
    .slice(-10);
  if (ult.length < 3) return 2;
  const total = ult.reduce((a, s) => a + s.total, 0);
  const aciertos = ult.reduce((a, s) => a + s.aciertos, 0);
  const pct = total ? aciertos / total : 0;
  return pct >= 0.85 ? 3 : pct < 0.55 ? 1 : 2;
}

export interface Ajustes {
  /** Nivel que se usa hoy (ya sumado el refuerzo de exámenes). */
  nivel: Nivel;
  /** Nivel antes del refuerzo. */
  base: Nivel;
  automatico: boolean;
  examenes: EstadoExamenes;
  nPractica: number;
  nTarea: number;
  /** Preguntas extra que se suman a cada examen. */
  extraExamen: number;
}

export function ajustes(d: Datos, hoy: string): Ajustes {
  const automatico = d.nivelFijo === null;
  const base: Nivel = d.nivelFijo ?? nivelAutomatico(d, hoy);
  const ex = estadoExamenes(d.fechasExamen, hoy);
  return {
    nivel: ex.activo ? (Math.min(3, base + 1) as Nivel) : base,
    base,
    automatico,
    examenes: ex,
    nPractica: ex.activo ? PREGUNTAS_POR_PRACTICA + 4 : PREGUNTAS_POR_PRACTICA,
    nTarea: ex.activo ? PREGUNTAS_TAREA + 5 : PREGUNTAS_TAREA,
    extraExamen: ex.activo ? 4 : 0,
  };
}
