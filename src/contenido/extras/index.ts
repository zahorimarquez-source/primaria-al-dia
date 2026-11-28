import type { ItemBanco } from '../ayudas';
import { EXTRAS_ESPANOL } from './espanol';
import { EXTRAS_CIENCIAS } from './ciencias';
import { EXTRAS_SOCIALES } from './sociales';
import { EXTRAS_INGLES } from './ingles';
import { EXTRAS_VIDA } from './vida';

/** Preguntas adicionales por id de tema; se suman a las del banco original del tema. */
export const EXTRAS: Record<string, ItemBanco[]> = { ...EXTRAS_ESPANOL, ...EXTRAS_CIENCIAS, ...EXTRAS_SOCIALES, ...EXTRAS_INGLES, ...EXTRAS_VIDA };
