import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Tarjeta, estilosComunes as E } from '../ui';
import { NOMBRE_MATERIA, leccionDe, type Tema } from '../contenido';
import Chispa from '../Chispa';

/** Repaso corto de los temas de la tarea de hoy; se lee antes de contestar. */
export default function LeccionDelDia({ temas, nTarea, onAtras, onEmpezar }: { temas: Tema[]; nTarea: number; onAtras: () => void; onEmpezar: () => void }) {
  return (
    <Pantalla>
      <Barra titulo="Hoy vamos a ver" onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <Chispa mensaje="Lee con calma este repaso y luego haces la tarea. ¡Así te va mejor! 📖" />
        {temas.map((t) => {
          const l = leccionDe(t.id);
          return (
            <Tarjeta key={t.id}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontSize: 34 }}>{t.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={E.subtitulo}>{t.nombre}</Text>
                  <Text style={E.suave}>{NOMBRE_MATERIA[t.materia]}</Text>
                </View>
              </View>
              <Text style={{ fontSize: 16, color: C.texto, lineHeight: 24, marginTop: 10 }}>{l ? l.resumen : t.descripcion}</Text>
              {l ? (
                <View style={{ marginTop: 6 }}>
                  {l.puntos.slice(0, 2).map((p, k) => (
                    <View key={k} style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                      <Text style={{ fontSize: 15, color: C.azul, fontWeight: '900' }}>•</Text>
                      <Text style={{ flex: 1, fontSize: 15, color: C.texto, lineHeight: 22 }}>{p}</Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </Tarjeta>
          );
        })}
        <Boton texto={`Empezar la tarea (${nTarea} preguntas)`} onPress={onEmpezar} />
      </ScrollView>
    </Pantalla>
  );
}
