import React, { useEffect } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos } from '../almacen';
import { aTextoHablado, detener, leer } from '../voz';
import { lecturaDelDia, lecturasDe, type Lectura } from '../contenido';

export function ListaLecturas({ datos, fecha, onAtras, onLectura }: { datos: Datos; fecha: string; onAtras: () => void; onLectura: (l: Lectura) => void }) {
  const grado = datos.grado ?? 1;
  const delDia = lecturaDelDia(grado, fecha);
  const lista = [...lecturasDe(grado)].sort((a, b) => (a.id === delDia?.id ? -1 : b.id === delDia?.id ? 1 : 0));
  return (
    <Pantalla>
      <Barra titulo={`Lecturas · ${nombreGrado(grado)}`} onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text style={E.suave}>Lee con calma y luego responde las preguntas:</Text>
        {lista.map((l) => {
          const hechas = datos.sesiones.filter((s) => s.temaId === `lectura:${l.id}`);
          const mejor = hechas.reduce((m, s) => Math.max(m, s.aciertos), 0);
          return (
            <Tarjeta key={l.id} onPress={() => onLectura(l)} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <Text style={{ fontSize: 36 }}>{l.emoji}</Text>
              <View style={{ flex: 1 }}>
                {l.id === delDia?.id ? <Text style={{ fontSize: 12, fontWeight: '800', color: '#9A6B00' }}>⭐ LECTURA DEL DÍA</Text> : null}
                <Text style={E.subtitulo}>{l.titulo}</Text>
                <Text style={E.suave}>{hechas.length ? `Mejor resultado: ${mejor} de ${l.preguntas.length}` : 'Aún no la has leído'}</Text>
              </View>
              {hechas.length ? <Text style={{ fontSize: 22 }}>✅</Text> : null}
            </Tarjeta>
          );
        })}
      </ScrollView>
    </Pantalla>
  );
}

function BotonVoz({ texto }: { texto: string }) {
  return (
    <Pressable
      onPress={() => leer(texto)}
      accessibilityLabel="Escuchar la lectura"
      style={{ alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 999, backgroundColor: C.azulClaro }}
    >
      <Text style={{ fontWeight: '800', color: C.azul, fontSize: 16 }}>🔊 Escuchar la lectura</Text>
    </Pressable>
  );
}

export function LeerLectura({ lectura, onAtras, onResponder }: { lectura: Lectura; onAtras: () => void; onResponder: () => void }) {
  useEffect(() => () => detener(), []);
  return (
    <Pantalla>
      <Barra titulo="Lectura" onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 56 }}>{lectura.emoji}</Text>
          <Text style={[E.titulo, { textAlign: 'center', fontSize: 24 }]}>{lectura.titulo}</Text>
        </View>
        <BotonVoz texto={`${lectura.titulo}. ${lectura.texto.map(aTextoHablado).join(' ')}`} />
        <Tarjeta>
          {lectura.texto.map((p, k) => (
            <Text key={k} style={{ fontSize: 19, lineHeight: 30, color: C.texto, marginTop: k ? 12 : 0 }}>
              {p}
            </Text>
          ))}
        </Tarjeta>
        <Text style={[E.suave, { textAlign: 'center' }]}>Cuando termines de leer, responde las preguntas.</Text>
        <Boton texto="Responder preguntas" onPress={onResponder} />
      </ScrollView>
    </Pantalla>
  );
}
