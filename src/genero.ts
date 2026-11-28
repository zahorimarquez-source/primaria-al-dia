/** Cómo se dirige la app al estudiante: niña, niño o sin especificar (lenguaje neutro). */
export type Genero = 'nina' | 'nino' | null;

/** Elige la palabra según el género: a = niña, o = niño, n = neutro. */
export const segun = (g: Genero, a: string, o: string, n: string): string => (g === 'nina' ? a : g === 'nino' ? o : n);

export const bienvenida = (g: Genero): string => segun(g, '¡Bienvenida a Chispa!', '¡Bienvenido a Chispa!', '¡Te damos la bienvenida a Chispa!');
export const campeon = (g: Genero): string => segun(g, '¡Guau, guau! ¡Eres una campeona! 🏆', '¡Guau, guau! ¡Eres un campeón! 🏆', '¡Guau, guau! ¡Eres increíble! 🏆');
export const tranquilo = (g: Genero): string => segun(g, 'Tranquila, yo también me equivoco. ¡Intentemos otra vez! 💪', 'Tranquilo, yo también me equivoco. ¡Intentemos otra vez! 💪', 'Con calma: yo también me equivoco. ¡Intentemos otra vez! 💪');
export const elEstudiante = (g: Genero): string => segun(g, 'la niña', 'el niño', 'el niño o la niña');
export const alEstudiante = (g: Genero): string => segun(g, 'a la niña', 'al niño', 'al niño o a la niña');
