import * as Speech from 'expo-speech';

/** Convierte símbolos matemáticos en palabras para que la voz los lea bien. */
export function aTextoHablado(t: string): string {
  return t
    .replace(/×/g, ' por ')
    .replace(/÷/g, ' entre ')
    .replace(/−/g, ' menos ')
    .replace(/\s\+\s/g, ' más ')
    .replace(/\s=\s/g, ' igual a ')
    .replace(/</g, ' menor que ')
    .replace(/>/g, ' mayor que ')
    .replace(/₡\s?/g, ' colones ')
    .replace(/%/g, ' por ciento')
    .replace(/_{2,}/g, ' blanco ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Texto que se lee de una pregunta: el enunciado y luego cada opción con su letra. */
export function textoDePregunta(enunciado: string, opciones: string[]): string {
  const letras = ['A', 'B', 'C', 'D', 'E'];
  return `${aTextoHablado(enunciado)}. ${opciones.map((o, k) => `Opción ${letras[k]}: ${aTextoHablado(o)}`).join('. ')}.`;
}

/** Lee un texto en voz alta (cortando lo que se estuviera leyendo antes). */
export function leer(texto: string): void {
  try {
    Speech.stop();
    Speech.speak(texto, { language: 'es-419', rate: 0.9, pitch: 1.05 });
  } catch {
    // Si el teléfono no tiene voz instalada, la app sigue funcionando.
  }
}

export function detener(): void {
  try {
    Speech.stop();
  } catch {
    // nada
  }
}
