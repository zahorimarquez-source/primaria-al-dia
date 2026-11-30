import React, { useEffect, useRef } from 'react';
import { Animated, ScrollView, Text, View } from 'react-native';
import { Boton, C, Pantalla, Tarjeta, estilosComunes as E } from '../ui';
import type { Respuesta } from './Practica';
import Chispa, { estadoPorNota, frasePorNota } from '../Chispa';
import type { Genero } from '../genero';

export default function Resultado({
  titulo,
  aciertos,
  total,
  examen,
  genero = null,
  fallos,
  onRepetir,
  onInicio,
}: {
  titulo: string;
  aciertos: number;
  total: number;
  examen?: boolean;
  genero?: Genero;
  fallos?: Respuesta[];
  onRepetir?: () => void;
  onInicio: () => void;
}) {
  const pct = total ? aciertos / total : 0;
  const saltos = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;
  const nota = Math.round(pct * 100);
  const estrellas = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
  const mensaje =
    pct >= 0.9 ? '¡Excelente trabajo!' : pct >= 0.7 ? '¡Muy bien, sigue así!' : pct >= 0.4 ? '¡Buen intento! Con un poco más de práctica lo logras.' : 'No te preocupes, practicar es la mejor forma de aprender.';
  useEffect(() => {
    Animated.stagger(
      250,
      saltos.map((v) => Animated.spring(v, { toValue: 1, friction: 4, tension: 120, useNativeDriver: true })),
    ).start();
  }, [saltos]);
  return (
    <Pantalla>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 14, color: C.suave, fontWeight: '700' }}>{titulo.toUpperCase()}</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {[1, 2, 3].map((n) => (
            <Animated.Text key={n} style={{ fontSize: 56, opacity: n <= estrellas ? 1 : 0.2, transform: [{ scale: saltos[n - 1].interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) }] }}>
              ⭐
            </Animated.Text>
          ))}
        </View>
        {examen ? (
          <>
            <Text style={E.titulo}>Nota: {nota}</Text>
            <Text style={E.suave}>
              {aciertos} de {total} correctas
            </Text>
          </>
        ) : (
          <Text style={E.titulo}>
            {aciertos} de {total}
          </Text>
        )}
        <Text style={[E.texto, { textAlign: 'center' }]}>{mensaje}</Text>
        <View style={{ alignSelf: 'stretch' }}>
          <Chispa estado={estadoPorNota(pct)} mensaje={frasePorNota(pct, genero)} />
        </View>

        {fallos && fallos.length > 0 ? (
          <View style={{ alignSelf: 'stretch', gap: 10 }}>
            <Text style={E.subtitulo}>Repasa lo que fallaste</Text>
            {fallos.map((f, k) => (
              <Tarjeta key={k} color={C.rojoClaro}>
                <Text style={{ fontSize: 16, fontWeight: '800', color: C.texto }}>{f.pregunta.habla?.oculto ? `🎧 ${f.pregunta.habla.texto}` : f.pregunta.enunciado}</Text>
                <Text style={[E.texto, { marginTop: 6 }]}>
                  Tu respuesta: <Text style={{ color: C.rojo, fontWeight: '800' }}>{f.texto ?? f.pregunta.opciones[f.elegida]}</Text>
                </Text>
                <Text style={E.texto}>
                  Correcta: <Text style={{ color: C.verde, fontWeight: '800' }}>{f.pregunta.opciones[f.pregunta.correcta]}</Text>
                </Text>
                <Text style={[E.suave, { marginTop: 4 }]}>{f.pregunta.explicacion}</Text>
              </Tarjeta>
            ))}
          </View>
        ) : null}

        <View style={{ alignSelf: 'stretch', gap: 10, marginTop: 8 }}>
          {onRepetir ? <Boton texto={examen ? 'Hacer otro examen' : 'Practicar otra vez'} onPress={onRepetir} /> : null}
          <Boton texto="Ir al inicio" tipo="suave" onPress={onInicio} />
        </View>
      </ScrollView>
    </Pantalla>
  );
}
