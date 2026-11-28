import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Boton, C, Pantalla, estilosComunes as E } from '../ui';

export default function Resultado({
  titulo,
  aciertos,
  total,
  onRepetir,
  onInicio,
}: {
  titulo: string;
  aciertos: number;
  total: number;
  onRepetir?: () => void;
  onInicio: () => void;
}) {
  const pct = total ? aciertos / total : 0;
  const estrellas = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
  const mensaje =
    pct >= 0.9 ? '¡Excelente trabajo!' : pct >= 0.7 ? '¡Muy bien, sigue así!' : pct >= 0.4 ? '¡Buen intento! Con un poco más de práctica lo logras.' : 'No te preocupes, practicar es la mejor forma de aprender.';
  return (
    <Pantalla>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 14, color: C.suave, fontWeight: '700' }}>{titulo.toUpperCase()}</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {[1, 2, 3].map((n) => (
            <Text key={n} style={{ fontSize: 56, opacity: n <= estrellas ? 1 : 0.2 }}>
              ⭐
            </Text>
          ))}
        </View>
        <Text style={E.titulo}>
          {aciertos} de {total}
        </Text>
        <Text style={[E.texto, { textAlign: 'center' }]}>{mensaje}</Text>
        <View style={{ alignSelf: 'stretch', gap: 10, marginTop: 8 }}>
          {onRepetir ? <Boton texto="Practicar otra vez" onPress={onRepetir} /> : null}
          <Boton texto="Ir al inicio" tipo="suave" onPress={onInicio} />
        </View>
      </ScrollView>
    </Pantalla>
  );
}
