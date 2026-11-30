import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Progreso, Tarjeta, estilosComunes as E } from '../ui';
import type { Pregunta } from '../contenido';
import { detener, esPreguntaEnIngles, leer, leerIdioma, textoDePregunta } from '../voz';

export interface Respuesta {
  temaId: string;
  acerto: boolean;
  pregunta: Pregunta;
  elegida: number;
  /** Lo que el niño armó (preguntas de ordenar), para mostrarlo al repasar. */
  texto?: string;
}

/**
 * Pantalla de preguntas. En modo examen no se dice si acertó hasta el final
 * (como en una prueba de verdad); en los demás modos se explica cada respuesta.
 */
export default function Practica({
  titulo,
  preguntas,
  examen,
  onSalir,
  onTerminar,
}: {
  titulo: string;
  preguntas: Pregunta[];
  examen?: boolean;
  onSalir: () => void;
  onTerminar: (r: Respuesta[]) => void;
}) {
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  const [respuestas, setRespuestas] = useState<Respuesta[]>([]);
  const p = preguntas[i];
  const ultima = i === preguntas.length - 1;
  const respondida = elegida !== null;
  const [colocadas, setColocadas] = useState<number[]>([]);
  const ordenar = p.tipo === 'ordenar' && !!p.fichas;
  const armada = ordenar ? colocadas.map((k) => p.fichas![k]).join(' ') : '';
  useEffect(() => () => detener(), []);
  // Las preguntas de escuchar suenan solas al aparecer.
  useEffect(() => {
    if (p.habla?.oculto) {
      const t = setTimeout(() => leerIdioma(p.habla!.texto, p.habla!.idioma), 350);
      return () => clearTimeout(t);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  const aparecer = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    aparecer.setValue(0);
    Animated.timing(aparecer, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  }, [i, aparecer]);

  const elegir = (k: number, texto?: string) => {
    if (respondida) return;
    setElegida(k);
    setRespuestas((r) => [...r, { temaId: p.temaId, acerto: k === p.correcta, pregunta: p, elegida: k, texto }]);
  };

  const comprobar = () => {
    if (!colocadas.length) return;
    const idx = p.opciones.indexOf(armada);
    elegir(idx >= 0 ? idx : p.correcta === 0 ? 1 : 0, armada);
  };

  const sonar = (lento = false) => {
    if (p.habla) return leerIdioma(p.habla.texto, p.habla.idioma, lento);
    if (esPreguntaEnIngles(p.temaId, p.enunciado)) return leerIdioma(`${p.enunciado}. ${p.opciones.join('. ')}`, 'en', lento);
    return leer(textoDePregunta(p.enunciado, p.opciones));
  };

  const siguiente = () => {
    detener();
    if (ultima) return onTerminar(respuestas);
    setI(i + 1);
    setElegida(null);
    setColocadas([]);
  };

  return (
    <Pantalla>
      <Barra titulo={titulo} onAtras={onSalir} />
      <View style={{ paddingHorizontal: 16, gap: 6 }}>
        <Progreso valor={(i + (respondida ? 1 : 0)) / preguntas.length} />
        <Text style={[E.suave, { textAlign: 'right' }]}>
          Pregunta {i + 1} de {preguntas.length}
          {examen ? ' · Examen' : ''}
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Animated.View style={{ opacity: aparecer, transform: [{ translateY: aparecer.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }], gap: 12 }}>
        <Tarjeta>
          <Text style={{ fontSize: 22, fontWeight: '800', color: C.texto, lineHeight: 30 }}>{p.enunciado}</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            <Pressable
              onPress={() => sonar(false)}
              accessibilityLabel="Escuchar la pregunta"
              style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: C.azulClaro }}
            >
              <Text style={{ fontWeight: '800', color: C.azul }}>🔊 Escuchar</Text>
            </Pressable>
            {p.habla?.idioma === 'en' ? (
              <Pressable
                onPress={() => sonar(true)}
                accessibilityLabel="Escuchar despacio"
                style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: C.amarilloClaro }}
              >
                <Text style={{ fontWeight: '800', color: C.texto }}>🐢 Despacio</Text>
              </Pressable>
            ) : null}
          </View>
        </Tarjeta>

        {ordenar ? (
          <>
            <View style={{ minHeight: 70, borderRadius: 16, borderWidth: 2, borderColor: respondida && !examen ? (elegida === p.correcta ? C.verde : C.rojo) : C.borde, backgroundColor: '#fff', padding: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {colocadas.length === 0 ? <Text style={[E.suave, { alignSelf: 'center' }]}>Toca las palabras para armar la oración</Text> : null}
              {colocadas.map((k, pos) => (
                <Pressable
                  key={pos}
                  disabled={respondida}
                  onPress={() => setColocadas((c) => c.filter((_, q) => q !== pos))}
                  style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: C.azulClaro, borderWidth: 2, borderColor: C.azul }}
                >
                  <Text style={{ fontSize: 20, fontWeight: '800', color: C.texto }}>{p.fichas![k]}</Text>
                </Pressable>
              ))}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {p.fichas!.map((f, k) => {
                const usada = colocadas.includes(k);
                return (
                  <Pressable
                    key={k}
                    disabled={usada || respondida}
                    onPress={() => setColocadas((c) => [...c, k])}
                    style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: usada ? '#e5e7eb' : '#fff', borderWidth: 2, borderColor: usada ? '#e5e7eb' : C.borde }}
                  >
                    <Text style={{ fontSize: 20, fontWeight: '800', color: usada ? '#e5e7eb' : C.texto }}>{f}</Text>
                  </Pressable>
                );
              })}
            </View>
            {!respondida ? <Boton texto="Comprobar" onPress={comprobar} /> : null}
          </>
        ) : null}

        {(ordenar ? [] : p.opciones).map((o, k) => {
          const letra = String.fromCharCode(65 + k);
          let fondo = '#fff';
          let borde = C.borde;
          let marca = '';
          if (respondida) {
            if (examen) {
              if (k === elegida) {
                fondo = C.azulClaro;
                borde = C.azul;
                marca = ' ✔';
              }
            } else if (k === p.correcta) {
              fondo = C.verdeClaro;
              borde = C.verde;
              marca = ' ✅';
            } else if (k === elegida) {
              fondo = C.rojoClaro;
              borde = C.rojo;
              marca = ' ❌';
            }
          }
          return (
            <Pressable
              key={k}
              onPress={() => elegir(k)}
              style={({ pressed }) => ({
                backgroundColor: fondo,
                borderColor: borde,
                borderWidth: 2,
                borderRadius: 16,
                padding: 14,
                opacity: pressed && !respondida ? 0.8 : 1,
              })}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: borde === C.borde ? C.azulClaro : borde, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontWeight: '900', color: borde === C.borde ? C.azul : '#fff' }}>{letra}</Text>
                </View>
                <Text style={{ flex: 1, fontSize: 20, fontWeight: '700', color: C.texto }}>
                  {o}
                  {marca}
                </Text>
              </View>
            </Pressable>
          );
        })}

        {respondida && !examen ? (
          <Tarjeta color={elegida === p.correcta ? C.verdeClaro : C.amarilloClaro}>
            <Text style={{ fontSize: 18, fontWeight: '900', color: C.texto }}>{elegida === p.correcta ? '¡Muy bien! 🎉' : 'Casi. Mira cómo se resuelve:'}</Text>
            {ordenar && elegida !== p.correcta ? <Text style={{ fontSize: 17, fontWeight: '800', color: C.texto, marginTop: 4 }}>Correcta: {p.opciones[p.correcta]}</Text> : null}
            <Text style={{ fontSize: 16, color: C.texto, marginTop: 4, lineHeight: 22 }}>{p.explicacion}</Text>
          </Tarjeta>
        ) : null}

        {respondida ? <Boton texto={ultima ? (examen ? 'Entregar examen' : 'Ver resultado') : 'Siguiente'} onPress={siguiente} /> : null}
        </Animated.View>
      </ScrollView>
    </Pantalla>
  );
}
