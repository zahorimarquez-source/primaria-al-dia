import type { Rng } from '../util';

export type Materia = 'matematica' | 'espanol' | 'ciencias' | 'sociales' | 'ingles' | 'vida';

export const MATERIAS: Materia[] = ['matematica', 'espanol', 'ciencias', 'sociales', 'ingles', 'vida'];

export interface PreguntaBase {
  enunciado: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
  /** 'ordenar': el niño arma una oración tocando fichas (las opciones guardan la oración correcta y algunas incorrectas). */
  tipo?: 'ordenar';
  fichas?: string[];
  /** Texto que se lee en voz alta (en inglés o español). Si `oculto`, el niño debe escucharlo para responder. */
  habla?: { texto: string; idioma: 'en' | 'es'; oculto?: boolean };
}

export interface Palabra {
  en: string;
  es: string;
  emoji?: string;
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
  /** Vocabulario del tema (se muestra con botón para escuchar la pronunciación). */
  vocab?: Palabra[];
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
