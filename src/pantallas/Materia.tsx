import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { Barra, C, Pantalla, Progreso, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos } from '../almacen';
import { NOMBRE_MATERIA, temasDe, type Materia, type Tema } from '../contenido';
import { NIVELES_POR_UNIDAD, PORCENTAJE_PASAR, armarCamino, nivelesCompletos, type NodoCamino } from '../camino';

/** Desplazamiento horizontal de cada nivel para que el camino zigzaguee. */
const ZIGZAG = [0, 46, 74, 46, 0, -46, -74, -46];

function Nivel({ nodo, previo, onTema }: { nodo: NodoCamino; previo?: NodoCamino; onTema: (t: Tema) => void }) {
  const { tema, estado, estrellas, actual, fijado } = nodo;
  const fondo = estado === 'completo' ? C.verde : estado === 'abierto' ? C.azul : '#cbd5e1';
  const tocar = () => {
    if (estado !== 'bloqueado') return onTema(tema);
    Alert.alert(
      '🔒 Nivel bloqueado',
      `Para abrirlo, pasa «${previo?.tema.nombre ?? 'el nivel anterior'}» con ${PORCENTAJE_PASAR}% de aciertos.\n\nSi estás viendo este tema en la escuela, puedes verlo ahora.`,
      [
        { text: 'Ahora no', style: 'cancel' },
        { text: 'Verlo ahora', onPress: () => onTema(tema) },
      ],
    );
  };
  return (
    <Pressable onPress={tocar} accessibilityLabel={`${tema.nombre}, ${estado}`} style={{ alignItems: 'center', width: 230 }}>
      {actual ? (
        <View style={{ backgroundColor: C.amarillo, paddingHorizontal: 12, paddingVertical: 3, borderRadius: 999, marginBottom: 6 }}>
          <Text style={{ fontWeight: '900', color: C.texto, fontSize: 13 }}>▶ ¡EMPIEZA AQUÍ!</Text>
        </View>
      ) : null}
      <View style={{ width: 82, height: 82, borderRadius: 41, backgroundColor: fondo, alignItems: 'center', justifyContent: 'center', borderWidth: 5, borderColor: estado === 'completo' ? '#15803d' : estado === 'abierto' ? '#1d4ed8' : '#94a3b8' }}>
        <Text style={{ fontSize: 36, opacity: estado === 'bloqueado' ? 0.45 : 1 }}>{estado === 'bloqueado' ? '🔒' : tema.emoji}</Text>
      </View>
      <Text style={{ marginTop: 4, fontSize: 15 }}>{estado === 'completo' ? '⭐'.repeat(estrellas) + '☆'.repeat(3 - estrellas) : ' '}</Text>
      <Text style={{ fontSize: 16, fontWeight: '800', color: estado === 'bloqueado' ? '#64748b' : C.texto, textAlign: 'center' }}>{tema.nombre}</Text>
      {fijado ? <Text style={{ fontSize: 12, fontWeight: '800', color: C.azul }}>📌 Lo veo en la escuela</Text> : null}
    </Pressable>
  );
}

export default function MateriaPantalla({
  datos,
  materia,
  onAtras,
  onTema,
  onBuscar,
}: {
  datos: Datos;
  materia: Materia;
  fecha?: string;
  onAtras: () => void;
  onTema: (t: Tema) => void;
  onBuscar: () => void;
}) {
  const grado = datos.grado ?? 1;
  const temas = temasDe(grado, materia);
  const camino = armarCamino(datos, temas);
  const hechos = nivelesCompletos(camino);
  const fijados = camino.filter((n) => n.fijado);
  const unidades: NodoCamino[][] = [];
  for (let i = 0; i < camino.length; i += NIVELES_POR_UNIDAD) unidades.push(camino.slice(i, i + NIVELES_POR_UNIDAD));

  return (
    <Pantalla>
      <Barra titulo={`${NOMBRE_MATERIA[materia]} · ${nombreGrado(grado)}`} onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Tarjeta>
          <Text style={E.subtitulo}>
            🏁 {hechos} de {camino.length} niveles pasados
          </Text>
          <View style={{ marginTop: 8 }}>
            <Progreso valor={camino.length ? hechos / camino.length : 0} color={C.verde} />
          </View>
          <Text style={[E.suave, { marginTop: 6 }]}>
            Pasa cada nivel con {PORCENTAJE_PASAR}% de aciertos para abrir el siguiente. {datos.caminoLibre ? 'Hoy todos los niveles están abiertos.' : ''}
          </Text>
        </Tarjeta>

        <Tarjeta onPress={onBuscar} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} color={C.azulClaro}>
          <Text style={{ fontSize: 30 }}>🔎</Text>
          <View style={{ flex: 1 }}>
            <Text style={E.subtitulo}>¿Qué estás viendo en la escuela?</Text>
            <Text style={E.suave}>Búscalo y estudia ese tema cuando quieras</Text>
          </View>
        </Tarjeta>

        {fijados.length ? (
          <Tarjeta color={C.amarilloClaro} style={{ borderColor: C.amarillo }}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#9A6B00' }}>📌 LO QUE VEO EN LA ESCUELA</Text>
            {fijados.map((n) => (
              <Pressable key={n.tema.id} onPress={() => onTema(n.tema)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 }}>
                <Text style={{ fontSize: 34 }}>{n.tema.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={E.subtitulo}>{n.tema.nombre}</Text>
                  <Text style={E.suave}>Toca para repasar</Text>
                </View>
              </Pressable>
            ))}
          </Tarjeta>
        ) : null}

        {unidades.map((u, ui) => {
          const completa = u.every((n) => n.estado === 'completo');
          return (
            <View key={ui} style={{ gap: 6 }}>
              <View style={{ backgroundColor: completa ? C.verde : C.azulOscuro, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 14, marginTop: 8 }}>
                <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>
                  {completa ? '🏆' : '📍'} Unidad {ui + 1}
                </Text>
              </View>
              {u.map((n, k) => {
                const idx = ui * NIVELES_POR_UNIDAD + k;
                return (
                  <View key={n.tema.id} style={{ alignItems: 'center' }}>
                    {k > 0 ? <View style={{ width: 6, height: 22, borderRadius: 3, backgroundColor: n.estado === 'bloqueado' ? '#cbd5e1' : C.verde, marginBottom: 6 }} /> : null}
                    <View style={{ transform: [{ translateX: ZIGZAG[idx % ZIGZAG.length] }] }}>
                      <Nivel nodo={n} previo={camino[idx - 1]} onTema={onTema} />
                    </View>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </Pantalla>
  );
}
