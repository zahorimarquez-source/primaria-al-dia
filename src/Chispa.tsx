import React from 'react';
import { Image, Text, View } from 'react-native';
import { C } from './ui';
import { campeon, tranquilo, type Genero } from './genero';

/** Chispa, la perrita mascota de la app: acompaña al niño con mensajes cortos. */
export default function Chispa({ mensaje, tamano = 84 }: { mensaje: string; tamano?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Image source={require('../assets/adaptive-icon.png')} style={{ width: tamano, height: tamano }} accessibilityLabel="Chispa, la perrita" />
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
