import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos } from '../almacen';
import type { Ajustes } from '../dificultad';
import { EMOJI_MATERIA, MATERIAS, NOMBRE_MATERIA, PREGUNTAS_EXAMEN, PREGUNTAS_EXAMEN_GENERAL, notaExamen, type Materia } from '../contenido';

export default function Examenes({ datos, fecha, ajustes, onAtras, onEmpezar }: { datos: Datos; fecha: string; ajustes: Ajustes; onAtras: () => void; onEmpezar: (m: Materia | 'todas') => void }) {
  const grado = datos.grado ?? 1;
  const ultima = (m: Materia | 'todas') => {
    const lista = datos.examenes.filter((e) => e.materia === m && e.grado === grado);
    return lista.length ? lista[lista.length - 1] : undefined;
  };
  const hechosHoy = (m: Materia | 'todas') => datos.examenes.filter((e) => e.materia === m && e.grado === grado && e.fecha === fecha).length;
  const opciones: (Materia | 'todas')[] = ['todas', ...MATERIAS];
  return (
    <Pantalla>
      <Barra titulo={`Exámenes · ${nombreGrado(grado)}`} onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Tarjeta color={C.amarilloClaro}>
          <Text style={E.texto}>
            📝 Cada día hay un examen nuevo. No se dice si acertaste hasta el final. Al terminar verás tu nota de 0 a 100 y podrás repasar lo que fallaste.
          </Text>
        </Tarjeta>
        {opciones.map((m) => {
          const u = ultima(m);
          const general = m === 'todas';
          return (
            <Tarjeta key={m} style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontSize: 32 }}>{general ? '🏆' : EMOJI_MATERIA[m]}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={E.subtitulo}>{general ? 'Examen general' : `Examen de ${NOMBRE_MATERIA[m]}`}</Text>
                  <Text style={E.suave}>
                    {(general ? PREGUNTAS_EXAMEN_GENERAL : PREGUNTAS_EXAMEN) + ajustes.extraExamen} preguntas{general ? ' de todas las materias' : ''}
                  </Text>
                </View>
                {u ? (
                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, fontWeight: '900', color: notaExamen(u.aciertos, u.total) >= 70 ? C.verde : C.rojo }}>{notaExamen(u.aciertos, u.total)}</Text>
                    <Text style={{ fontSize: 11, color: C.suave }}>última nota</Text>
                  </View>
                ) : null}
              </View>
              <Boton texto={hechosHoy(m) ? 'Hacer otro examen' : 'Examen de hoy'} tipo={hechosHoy(m) ? 'suave' : 'primario'} onPress={() => onEmpezar(m)} />
            </Tarjeta>
          );
        })}
      </ScrollView>
    </Pantalla>
  );
}
