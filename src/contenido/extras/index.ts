import type { ItemBanco } from '../ayudas';
import { EXTRAS_ESPANOL } from './espanol';
import { EXTRAS_CIENCIAS } from './ciencias';

/** Preguntas adicionales por id de tema; se suman a las del banco original del tema. */
export const EXTRAS: Record<string, ItemBanco[]> = { ...EXTRAS_ESPANOL, ...EXTRAS_CIENCIAS };
