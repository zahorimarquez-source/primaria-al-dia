import type { Pregunta } from './contenido/tipos';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fechaClave } from './util';
import type { Materia } from './contenido/tipos';

export interface Sesion {
  fecha: string; // AAAA-MM-DD
  hora: number; // marca de tiempo
  temaId: string;
  aciertos: number;
  total: number;
  tipo: 'practica' | 'tarea' | 'examen' | 'lectura';
}

export interface RegistroExamen {
  fecha: string;
  hora: number;
  materia: Materia | 'todas';
  grado: number;
  aciertos: number;
  total: number;
}

export interface Busqueda {
  texto: string;
  fecha: string;
  encontrado: boolean;
}

export interface Datos {
  nombre: string;
  /** Para dirigirse a la niña o al niño con las palabras correctas (null = lenguaje neutro). */
  genero: 'nina' | 'nino' | null;
  grado: number | null;
  pin: string;
  sesiones: Sesion[];
  tareasHechas: string[];
  busquedas: Busqueda[];
  examenes: RegistroExamen[];
  /** Nivel fijado por el padre (1 a 3); null = automático según los aciertos. */
  nivelFijo: 1 | 2 | 3 | null;
  /** Primer día (AAAA-MM-DD) de cada semana de exámenes del colegio. */
  fechasExamen: string[];
  /** Insignias cuyo aviso de "¡nueva insignia!" ya se mostró. */
  insigniasVistas: string[];
  /** Días de práctica que la persona se propone cada semana (3 a 7). */
  metaSemanal: number;
  /** Preguntas que falló y aún no ha acertado (máximo 40, las más recientes). */
  errores: Pregunta[];
  /** Accesorio que lleva puesto Chispa (null = ninguno). */
  accesorio: string | null;
  /** Temas que está viendo en la escuela (uno por materia y grado); siempre quedan abiertos en el camino. */
  fijados: string[];
  /** El padre abrió todos los niveles del camino. */
  caminoLibre: boolean;
}

export const PIN_INICIAL = '11111';
const CLAVE = 'primaria-al-dia/v1';

export const datosVacios = (): Datos => ({
  nombre: '',
  genero: null,
  grado: null,
  pin: PIN_INICIAL,
  sesiones: [],
  tareasHechas: [],
  busquedas: [],
  examenes: [],
  nivelFijo: null,
  fechasExamen: [],
  insigniasVistas: [],
  metaSemanal: 5,
  errores: [],
  accesorio: null,
  fijados: [],
  caminoLibre: false,
});

export async function cargar(): Promise<Datos> {
  try {
    const t = await AsyncStorage.getItem(CLAVE);
    if (!t) return datosVacios();
    return { ...datosVacios(), ...JSON.parse(t) };
  } catch {
    return datosVacios();
  }
}

export async function guardar(d: Datos): Promise<void> {
  try {
    await AsyncStorage.setItem(CLAVE, JSON.stringify(d));
  } catch {
    // Si no se puede guardar, la app sigue funcionando con lo que tiene en memoria.
  }
}

/* ───────────── Cálculos de progreso ───────────── */

export const estrellas = (d: Datos): number => d.sesiones.reduce((s, x) => s + x.aciertos, 0);

export function racha(d: Datos, hoy: string = fechaClave()): number {
  const dias = new Set(d.sesiones.map((s) => s.fecha));
  const cursor = new Date(hoy + 'T12:00:00');
  if (!dias.has(fechaClave(cursor))) cursor.setDate(cursor.getDate() - 1); // hoy aún cuenta
  let n = 0;
  while (dias.has(fechaClave(cursor))) {
    n++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}

export interface ResumenTema {
  temaId: string;
  aciertos: number;
  total: number;
  sesiones: number;
  porcentaje: number;
}

export function resumenPorTema(d: Datos): ResumenTema[] {
  const m = new Map<string, ResumenTema>();
  for (const s of d.sesiones) {
    const r = m.get(s.temaId) ?? { temaId: s.temaId, aciertos: 0, total: 0, sesiones: 0, porcentaje: 0 };
    r.aciertos += s.aciertos;
    r.total += s.total;
    r.sesiones += 1;
    m.set(s.temaId, r);
  }
  return [...m.values()].map((r) => ({ ...r, porcentaje: r.total ? Math.round((r.aciertos / r.total) * 100) : 0 }));
}

/**
 * El tema con peor porcentaje (mínimo 3 respuestas), para el repaso de la tarea.
 * Solo cuenta lo anterior a `antesDe`, así la tarea de hoy no cambia durante el día.
 */
export function temaMasDebil(d: Datos, antesDe: string): string | undefined {
  const flojos = resumenPorTema({ ...d, sesiones: d.sesiones.filter((s) => s.fecha < antesDe) })
    .filter((r) => r.total >= 3 && r.porcentaje < 70)
    .sort((a, b) => a.porcentaje - b.porcentaje);
  return flojos[0]?.temaId;
}

export function actividadUltimosDias(d: Datos, dias = 7): { fecha: string; preguntas: number }[] {
  const out: { fecha: string; preguntas: number }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() - (dias - 1));
  for (let i = 0; i < dias; i++) {
    const f = fechaClave(cursor);
    const preguntas = d.sesiones.filter((s) => s.fecha === f).reduce((a, s) => a + s.total, 0);
    out.push({ fecha: f, preguntas });
    cursor.setDate(cursor.getDate() + 1);
  }
  return out;
}

/** Máximo de preguntas falladas que se guardan para repasar. */
export const MAX_ERRORES = 40;

/**
 * Actualiza la lista de errores con las respuestas de una sesión:
 * lo que falló se agrega y lo que acertó se quita (así el repaso termina cuando ya lo sabe).
 */
export function registrarErrores(errores: Pregunta[], respuestas: { acerto: boolean; pregunta: Pregunta }[], soloQuitar = false): Pregunta[] {
  const acertadas = new Set(respuestas.filter((r) => r.acerto).map((r) => r.pregunta.enunciado));
  let lista = errores.filter((e) => !acertadas.has(e.enunciado));
  if (!soloQuitar) {
    const ya = new Set(lista.map((e) => e.enunciado));
    for (const r of respuestas) {
      if (r.acerto || acertadas.has(r.pregunta.enunciado) || ya.has(r.pregunta.enunciado)) continue;
      ya.add(r.pregunta.enunciado);
      lista.push(r.pregunta);
    }
  }
  return lista.slice(-MAX_ERRORES);
}
