import type { Rng } from '../util';

export type Materia = 'matematica' | 'espanol' | 'ciencias' | 'sociales' | 'ingles' | 'vida';

export const MATERIAS: Materia[] = ['matematica', 'espanol', 'ciencias', 'sociales', 'ingles', 'vida'];

export interface PreguntaBase {
  enunciado: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
}

export interface Pregunta extends PreguntaBase {
  temaId: string;
}

export interface Tema {
  id: string;
  grado: number;
  materia: Materia;
  emoji: string;
  nombre: string;
  descripcion: string;
  /** Palabras que el niño podría escribir en el buscador. */
  palabras: string[];
  crear: (rng: Rng) => PreguntaBase;
}

export const NOMBRE_MATERIA: Record<Materia, string> = {
  matematica: 'Matemática',
  espanol: 'Español',
  ciencias: 'Ciencias',
  sociales: 'Estudios Sociales',
  ingles: 'Inglés',
  vida: 'Vida Cotidiana',
};

export const EMOJI_MATERIA: Record<Materia, string> = {
  matematica: '🧮',
  espanol: '📖',
  ciencias: '🔬',
  sociales: '🌎',
  ingles: '🔤',
  vida: '🏡',
};
