import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Progreso, Tarjeta, estilosComunes as E } from '../ui';
import type { Pregunta } from '../contenido';

export interface Respuesta {
  temaId: string;
  acerto: boolean;
  pregunta: Pregunta;
  elegida: number;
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

  const elegir = (k: number) => {
    if (respondida) return;
    setElegida(k);
    setRespuestas((r) => [...r, { temaId: p.temaId, acerto: k === p.correcta, pregunta: p, elegida: k }]);
  };

  const siguiente = () => {
    if (ultima) return onTerminar(respuestas);
    setI(i + 1);
    setElegida(null);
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
        <Tarjeta>
          <Text style={{ fontSize: 22, fontWeight: '800', color: C.texto, lineHeight: 30 }}>{p.enunciado}</Text>
        </Tarjeta>

        {p.opciones.map((o, k) => {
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
                padding: 16,
                opacity: pressed && !respondida ? 0.8 : 1,
              })}
            >
              <Text style={{ fontSize: 20, fontWeight: '700', color: C.texto }}>
                {o}
                {marca}
              </Text>
            </Pressable>
          );
        })}

        {respondida && !examen ? (
          <Tarjeta color={elegida === p.correcta ? C.verdeClaro : C.amarilloClaro}>
            <Text style={{ fontSize: 18, fontWeight: '900', color: C.texto }}>{elegida === p.correcta ? '¡Muy bien! 🎉' : 'Casi. Mira cómo se resuelve:'}</Text>
            <Text style={{ fontSize: 16, color: C.texto, marginTop: 4, lineHeight: 22 }}>{p.explicacion}</Text>
          </Tarjeta>
        ) : null}

        {respondida ? <Boton texto={ultima ? (examen ? 'Entregar examen' : 'Ver resultado') : 'Siguiente'} onPress={siguiente} /> : null}
      </ScrollView>
    </Pantalla>
  );
}
