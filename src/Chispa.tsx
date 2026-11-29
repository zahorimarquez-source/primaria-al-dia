import React, { createContext, useContext } from 'react';
import { Image, Text, View } from 'react-native';
import { C } from './ui';
import { campeon, tranquilo, type Genero } from './genero';

export type EstadoChispa = 'feliz' | 'animo' | 'fiesta';

const CARAS: Record<EstadoChispa, number> = {
  feliz: require('../assets/chispa/feliz.png'),
  animo: require('../assets/chispa/animo.png'),
  fiesta: require('../assets/chispa/fiesta.png'),
};

/** Accesorios que se desbloquean con estrellas (id, nombre, estrellas necesarias). */
export const ACCESORIOS = [
  { id: 'gafas', nombre: 'Gafas de sol', emoji: '🕶️', estrellas: 25, imagen: require('../assets/chispa/acc-gafas.png') as number },
  { id: 'mono', nombre: 'Moño', emoji: '🎀', estrellas: 75, imagen: require('../assets/chispa/acc-mono.png') as number },
  { id: 'bufanda', nombre: 'Bufanda', emoji: '🧣', estrellas: 150, imagen: require('../assets/chispa/acc-bufanda.png') as number },
  { id: 'corona', nombre: 'Corona', emoji: '👑', estrellas: 300, imagen: require('../assets/chispa/acc-corona.png') as number },
] as const;

/** Accesorio que lleva puesto Chispa en toda la app (lo elige el niño en "Mis logros"). */
export const AccesorioContext = createContext<string | null>(null);

/** Estado de ánimo de Chispa según el porcentaje de aciertos. */
export const estadoPorNota = (pct: number): EstadoChispa => (pct >= 0.8 ? 'fiesta' : pct >= 0.5 ? 'feliz' : 'animo');

/** Chispa, la perrita mascota de la app: acompaña al niño con mensajes cortos. */
export default function Chispa({ mensaje, tamano = 84, estado = 'feliz' }: { mensaje: string; tamano?: number; estado?: EstadoChispa }) {
  const acc = ACCESORIOS.find((a) => a.id === useContext(AccesorioContext));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <View style={{ width: tamano, height: tamano }} accessibilityLabel="Chispa, la perrita">
        <Image source={CARAS[estado]} style={{ width: tamano, height: tamano }} />
        {acc ? <Image source={acc.imagen} style={{ position: 'absolute', width: tamano, height: tamano }} /> : null}
      </View>
      <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: C.borde, padding: 12 }}>
        <Text style={{ fontSize: 15, fontWeight: '700', color: C.texto }}>{mensaje}</Text>
      </View>
    </View>
  );
}

/** Frase del día según la fecha, para que Chispa no diga siempre lo mismo. */
export function frasesDelDia(nombre: string, tareaHecha: boolean, racha: number, dia: number): string {
  if (tareaHecha) {
    const f = [`¡Guau, ${nombre}! Hoy lo hiciste genial. 🐾`, `¡Tarea lista! Mañana te espero con más retos.`, `¡Qué orgullosa estoy de ti, ${nombre}!`];
    return f[dia % f.length];
  }
  if (racha >= 3) return `¡Llevas ${racha} días seguidos, ${nombre}! No rompamos la racha. 🔥`;
  const f = [`¡Hola, ${nombre}! Soy Chispa. ¿Empezamos la tarea de hoy?`, `¡Guau! Hoy aprenderemos algo nuevo juntos.`, `¡Vamos, ${nombre}! Cada día aprendes un poquito más.`, `Mueve la colita: ¡hoy es un buen día para practicar! 🐶`];
  return f[dia % f.length];
}

export function frasePorNota(pct: number, g: Genero = null): string {
  if (pct >= 0.9) return campeon(g);
  if (pct >= 0.7) return '¡Muy bien! Chispa mueve la colita de alegría. 🐶';
  if (pct >= 0.4) return '¡Buen intento! Repasemos juntos lo que falló.';
  return tranquilo(g);
}
