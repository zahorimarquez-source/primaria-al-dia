import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle, type StyleProp } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const C = {
  fondo: '#F4F7FF',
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
      style={({ pressed }) => [s.boton, { backgroundColor: fondo, opacity: deshabilitado ? 0.4 : pressed ? 0.85 : 1 }, style]}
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

export const nombreGrado = (g: number): string => `${g}.º grado`;

const s = StyleSheet.create({
  barra: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  barraTitulo: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '800', color: C.texto },
  botonIcono: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.tarjeta, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.borde },
  iconoTexto: { fontSize: 22, color: C.texto },
  tarjeta: { backgroundColor: C.tarjeta, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: C.borde },
  boton: { borderRadius: 16, paddingVertical: 16, paddingHorizontal: 20, alignItems: 'center' },
  botonTexto: { fontSize: 18, fontWeight: '800' },
  progresoFondo: { height: 12, borderRadius: 6, backgroundColor: C.borde, overflow: 'hidden' },
  progresoRelleno: { height: 12, borderRadius: 6 },
});

export const estilosComunes = StyleSheet.create({
  titulo: { fontSize: 28, fontWeight: '900', color: C.texto },
  subtitulo: { fontSize: 18, fontWeight: '800', color: C.texto },
  texto: { fontSize: 16, color: C.texto },
  suave: { fontSize: 14, color: C.suave },
});
