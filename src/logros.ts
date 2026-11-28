import type { Datos } from './almacen';
import { estrellas } from './almacen';
import { temaPorId } from './contenido';
import { notaExamen } from './contenido';
import { fechaClave } from './util';

export interface Insignia {
  id: string;
  emoji: string;
  nombre: string;
  descripcion: string;
  cumplida: (d: Datos) => boolean;
}

const dias = (d: Datos): string[] => [...new Set(d.sesiones.map((s) => s.fecha))].sort();
const diaNum = (clave: string): number => {
  const [y, m, dd] = clave.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, dd) / 86400000);
};

/** Racha más larga de días seguidos practicando, en toda la historia. */
export function mejorRacha(d: Datos): number {
  let mejor = 0;
  let actual = 0;
  let previo = -10;
  for (const f of dias(d)) {
    const n = diaNum(f);
    actual = n === previo + 1 ? actual + 1 : 1;
    previo = n;
    mejor = Math.max(mejor, actual);
  }
  return mejor;
}

/** Lunes de la semana de una fecha (AAAA-MM-DD). */
export function lunesDe(clave: string): string {
  const n = diaNum(clave);
  const dow = (new Date(n * 86400000).getUTCDay() + 6) % 7; // 0 = lunes
  const f = new Date((n - dow) * 86400000);
  return `${f.getUTCFullYear()}-${String(f.getUTCMonth() + 1).padStart(2, '0')}-${String(f.getUTCDate()).padStart(2, '0')}`;
}

/** Días distintos con práctica en la semana (lunes a domingo) de `hoy`. */
export function diasDeLaSemana(d: Datos, hoy: string = fechaClave()): number {
  const lunes = diaNum(lunesDe(hoy));
  return dias(d).filter((f) => diaNum(f) >= lunes && diaNum(f) < lunes + 7).length;
}

/** ¿Alguna semana ya cumplió la meta? */
function semanasCumplidas(d: Datos): number {
  const porSemana = new Map<string, number>();
  for (const f of dias(d)) porSemana.set(lunesDe(f), (porSemana.get(lunesDe(f)) ?? 0) + 1);
  return [...porSemana.values()].filter((n) => n >= d.metaSemanal).length;
}

const materiasPracticadas = (d: Datos): number => {
  const m = new Set<string>();
  for (const s of d.sesiones) {
    const t = temaPorId(s.temaId);
    if (t) m.add(t.materia);
  }
  return m.size;
};

export const INSIGNIAS: Insignia[] = [
  { id: 'primer-paso', emoji: '🐾', nombre: 'Primer paso', descripcion: 'Haz tu primera práctica.', cumplida: (d) => d.sesiones.length >= 1 },
  { id: 'racha-3', emoji: '🔥', nombre: 'Racha de 3', descripcion: 'Practica 3 días seguidos.', cumplida: (d) => mejorRacha(d) >= 3 },
  { id: 'racha-7', emoji: '🚀', nombre: 'Semana perfecta', descripcion: 'Practica 7 días seguidos.', cumplida: (d) => mejorRacha(d) >= 7 },
  { id: 'racha-30', emoji: '👑', nombre: 'Campeón del mes', descripcion: 'Practica 30 días seguidos.', cumplida: (d) => mejorRacha(d) >= 30 },
  { id: 'estrellas-100', emoji: '⭐', nombre: '100 estrellas', descripcion: 'Junta 100 estrellas.', cumplida: (d) => estrellas(d) >= 100 },
  { id: 'estrellas-500', emoji: '🌟', nombre: '500 estrellas', descripcion: 'Junta 500 estrellas.', cumplida: (d) => estrellas(d) >= 500 },
  { id: 'estrellas-1000', emoji: '💫', nombre: '1000 estrellas', descripcion: 'Junta 1000 estrellas.', cumplida: (d) => estrellas(d) >= 1000 },
  { id: 'tareas-10', emoji: '📝', nombre: 'Tareas al día', descripcion: 'Termina 10 tareas del día.', cumplida: (d) => d.tareasHechas.length >= 10 },
  { id: 'lector', emoji: '📚', nombre: 'Gran lector', descripcion: 'Responde 5 lecturas.', cumplida: (d) => d.sesiones.filter((s) => s.tipo === 'lectura').length >= 5 },
  { id: 'explorador', emoji: '🧭', nombre: 'Explorador', descripcion: 'Practica en 5 materias distintas.', cumplida: (d) => materiasPracticadas(d) >= 5 },
  { id: 'primer-examen', emoji: '🎓', nombre: 'Primer examen', descripcion: 'Entrega tu primer examen.', cumplida: (d) => d.examenes.length >= 1 },
  { id: 'nota-100', emoji: '🏆', nombre: 'Nota 100', descripcion: 'Saca 100 en un examen.', cumplida: (d) => d.examenes.some((e) => notaExamen(e.aciertos, e.total) === 100) },
  { id: 'meta-semana', emoji: '🎯', nombre: 'Meta cumplida', descripcion: 'Cumple tu meta semanal.', cumplida: (d) => semanasCumplidas(d) >= 1 },
  { id: 'buscador', emoji: '🔎', nombre: 'Buscador curioso', descripcion: 'Busca 5 temas que existan.', cumplida: (d) => d.busquedas.filter((b) => b.encontrado).length >= 5 },
];

export const insigniasGanadas = (d: Datos): Insignia[] => INSIGNIAS.filter((i) => i.cumplida(d));
export const insigniasNuevas = (d: Datos): Insignia[] => insigniasGanadas(d).filter((i) => !d.insigniasVistas.includes(i.id));
