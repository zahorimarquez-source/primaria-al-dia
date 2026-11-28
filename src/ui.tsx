import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle, type StyleProp } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const C = {
  fondo: '#F3F6FF',
  azulOscuro: '#2747B8',
  turquesa: '#35B6A7',
  turquesaClaro: '#DDF4F0',
  moradoClaro: '#ECE8FF',
  naranja: '#F28C38',
  naranjaClaro: '#FFE9D3',
  tarjeta: '#FFFFFF',
  texto: '#1F2A44',
  suave: '#6B7694',
  azul: '#3B6CF6',
  azulClaro: '#E3EBFF',
  verde: '#22A06B',
  verdeClaro: '#DDF5EA',
  rojo: '#E5484D',
  rojoClaro: '#FDE4E5',
  amarillo: '#F5B301',
  amarilloClaro: '#FFF4CC',
  morado: '#7B5CF0',
  borde: '#DDE3F2',
};

export function Pantalla({ children, scroll: _s }: { children: React.ReactNode; scroll?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.fondo, paddingTop: insets.top, paddingBottom: insets.bottom }}>
      {children}
    </View>
  );
}

export function Barra({
  titulo,
  onAtras,
  derecha,
}: {
  titulo: string;
  onAtras?: () => void;
  derecha?: React.ReactNode;
}) {
  return (
    <View style={s.barra}>
      <View style={{ width: 48 }}>
        {onAtras ? (
          <Pressable onPress={onAtras} style={s.botonIcono} accessibilityLabel="Volver">
            <Text style={s.iconoTexto}>←</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={s.barraTitulo} numberOfLines={1}>
        {titulo}
      </Text>
      <View style={{ width: 48, alignItems: 'flex-end' }}>{derecha}</View>
    </View>
  );
}

export function Tarjeta({ children, style, onPress, color }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void; color?: string }) {
  const base: StyleProp<ViewStyle> = [s.tarjeta, color ? { backgroundColor: color } : null, style];
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [base, pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] }]}>
      {children}
    </Pressable>
  );
}

export function Boton({
  texto,
  onPress,
  tipo = 'primario',
  deshabilitado,
  style,
}: {
  texto: string;
  onPress: () => void;
  tipo?: 'primario' | 'suave' | 'peligro';
  deshabilitado?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const fondo = tipo === 'primario' ? C.azul : tipo === 'peligro' ? C.rojo : C.azulClaro;
  const color = tipo === 'suave' ? C.azul : '#fff';
  return (
    <Pressable
      onPress={onPress}
      disabled={deshabilitado}
      android_ripple={{ color: 'rgba(255,255,255,0.25)', borderless: false }}
      style={({ pressed }) => [s.boton, { backgroundColor: fondo, opacity: deshabilitado ? 0.4 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] }, style]}
    >
      <Text style={[s.botonTexto, { color }]}>{texto}</Text>
    </Pressable>
  );
}

export function Progreso({ valor, color = C.azul }: { valor: number; color?: string }) {
  return (
    <View style={s.progresoFondo}>
      <View style={[s.progresoRelleno, { width: `${Math.max(0, Math.min(1, valor)) * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

/** Cápsula pequeña de información (nivel, estrellas…). */
export function Insignia({ texto, fondo = 'rgba(255,255,255,0.22)', color = '#fff' }: { texto: string; fondo?: string; color?: string }) {
  return (
    <View style={{ backgroundColor: fondo, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
      <Text style={{ color, fontWeight: '800', fontSize: 14 }}>{texto}</Text>
    </View>
  );
}

export const nombreGrado = (g: number): string => `${g}.º grado`;

const s = StyleSheet.create({
  barra: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  barraTitulo: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '800', color: C.texto },
  botonIcono: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.tarjeta, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.borde },
  iconoTexto: { fontSize: 22, color: C.texto },
  tarjeta: { backgroundColor: C.tarjeta, borderRadius: 22, padding: 16, borderWidth: 1, borderColor: 'rgba(31,42,68,0.06)', shadowColor: '#1F2A44', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  boton: { borderRadius: 18, paddingVertical: 16, paddingHorizontal: 20, alignItems: 'center', shadowColor: '#1F2A44', shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  botonTexto: { fontSize: 18, fontWeight: '800' },
  progresoFondo: { height: 14, borderRadius: 7, backgroundColor: '#E4E9F7', overflow: 'hidden' },
  progresoRelleno: { height: 14, borderRadius: 7 },
});

export const estilosComunes = StyleSheet.create({
  titulo: { fontSize: 28, fontWeight: '900', color: C.texto },
  subtitulo: { fontSize: 18, fontWeight: '800', color: C.texto },
  texto: { fontSize: 16, color: C.texto },
  suave: { fontSize: 14, color: C.suave },
});
