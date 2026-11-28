import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Progreso, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos, resumenPorTema } from '../almacen';
import { NOMBRE_MATERIA, leccionDe, type Tema } from '../contenido';

/** Material de estudio de un tema: se lee primero y después se practica. */
export default function TemaPantalla({ datos, tema, onAtras, onPracticar }: { datos: Datos; tema: Tema; onAtras: () => void; onPracticar: () => void }) {
  const l = leccionDe(tema.id);
  const r = resumenPorTema(datos).find((x) => x.temaId === tema.id);
  return (
    <Pantalla>
      <Barra titulo={tema.nombre} onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <View style={{ alignItems: 'center', gap: 4 }}>
          <Text style={{ fontSize: 56 }}>{tema.emoji}</Text>
          <Text style={E.suave}>
            {NOMBRE_MATERIA[tema.materia]} · {nombreGrado(tema.grado)}
          </Text>
        </View>

        {l ? (
          <>
            <Tarjeta color={C.azulClaro} style={{ borderColor: C.azul }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: C.azul }}>📘 APRENDE</Text>
              <Text style={{ fontSize: 18, color: C.texto, lineHeight: 26, marginTop: 6 }}>{l.resumen}</Text>
            </Tarjeta>

            <Tarjeta>
              <Text style={E.subtitulo}>Lo más importante</Text>
              {l.puntos.map((p, k) => (
                <View key={k} style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                  <Text style={{ fontSize: 16, color: C.azul, fontWeight: '900' }}>•</Text>
                  <Text style={{ flex: 1, fontSize: 16, color: C.texto, lineHeight: 23 }}>{p}</Text>
                </View>
              ))}
            </Tarjeta>

            <Tarjeta color={C.verdeClaro} style={{ borderColor: C.verde }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: C.verde }}>🏠 PONLO EN PRÁCTICA</Text>
              <Text style={{ fontSize: 16, color: C.texto, lineHeight: 23, marginTop: 6 }}>{l.practica}</Text>
            </Tarjeta>
          </>
        ) : (
          <Tarjeta>
            <Text style={E.texto}>{tema.descripcion}</Text>
          </Tarjeta>
        )}

        {r ? (
          <Tarjeta>
            <Text style={E.suave}>
              Tu avance en este tema: {r.porcentaje}% de acierto en {r.sesiones} {r.sesiones === 1 ? 'práctica' : 'prácticas'}
            </Text>
            <View style={{ marginTop: 8 }}>
              <Progreso valor={r.porcentaje / 100} color={r.porcentaje >= 70 ? C.verde : C.amarillo} />
            </View>
          </Tarjeta>
        ) : null}

        <Boton texto="✏️ Practicar este tema" onPress={onPracticar} />
      </ScrollView>
    </Pantalla>
  );
}
