import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Boton, C, Pantalla, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos, estrellas, racha } from '../almacen';
import type { Materia } from '../contenido';

interface Props {
  datos: Datos;
  tareaHecha: boolean;
  onTarea: () => void;
  onMateria: (m: Materia) => void;
  onBuscar: () => void;
  onPadres: () => void;
}

export default function Inicio({ datos, tareaHecha, onTarea, onMateria, onBuscar, onPadres }: Props) {
  const r = racha(datos);
  return (
    <Pantalla>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Text style={E.titulo}>¡Hola, {datos.nombre}! 👋</Text>
            <Text style={E.suave}>{nombreGrado(datos.grado ?? 1)}</Text>
          </View>
          <Pressable
            onPress={onPadres}
            accessibilityLabel="Opciones para padres"
            style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#fff', borderWidth: 1, borderColor: C.borde, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ fontSize: 24 }}>⚙️</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Tarjeta style={{ flex: 1, alignItems: 'center' }} color={C.amarilloClaro}>
            <Text style={{ fontSize: 28 }}>⭐</Text>
            <Text style={{ fontSize: 24, fontWeight: '900', color: C.texto }}>{estrellas(datos)}</Text>
            <Text style={E.suave}>estrellas</Text>
          </Tarjeta>
          <Tarjeta style={{ flex: 1, alignItems: 'center' }} color={C.rojoClaro}>
            <Text style={{ fontSize: 28 }}>🔥</Text>
            <Text style={{ fontSize: 24, fontWeight: '900', color: C.texto }}>{r}</Text>
            <Text style={E.suave}>{r === 1 ? 'día seguido' : 'días seguidos'}</Text>
          </Tarjeta>
        </View>

        <Tarjeta color={tareaHecha ? C.verdeClaro : C.azul} style={{ borderColor: tareaHecha ? C.verde : C.azul }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: tareaHecha ? C.verde : '#fff' }}>{tareaHecha ? '¡LISTA!' : 'PARA HOY'}</Text>
          <Text style={{ fontSize: 24, fontWeight: '900', color: tareaHecha ? C.texto : '#fff', marginTop: 2 }}>
            {tareaHecha ? '✅ Tarea de hoy terminada' : '📝 Tarea de hoy'}
          </Text>
          <Text style={{ fontSize: 15, color: tareaHecha ? C.suave : '#E3EBFF', marginTop: 4, marginBottom: 12 }}>
            {tareaHecha ? 'Puedes repasarla o practicar un tema.' : '6 preguntas de matemática y español. ¡Toma unos 10 minutos!'}
          </Text>
          <Boton texto={tareaHecha ? 'Repasar' : 'Empezar'} tipo={tareaHecha ? 'suave' : 'suave'} onPress={onTarea} />
        </Tarjeta>

        <Pressable onPress={onBuscar}>
          <Tarjeta style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 24 }}>🔎</Text>
            <View style={{ flex: 1 }}>
              <Text style={E.subtitulo}>¿Qué estás viendo en clase?</Text>
              <Text style={E.suave}>Escribe el tema y practica sobre él</Text>
            </View>
          </Tarjeta>
        </Pressable>

        <Text style={E.subtitulo}>Materias</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Tarjeta style={{ flex: 1, alignItems: 'center', paddingVertical: 24 }} color={C.azulClaro} onPress={() => onMateria('matematica')}>
            <Text style={{ fontSize: 44 }}>🧮</Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: C.texto, marginTop: 6 }}>Matemática</Text>
          </Tarjeta>
          <Tarjeta style={{ flex: 1, alignItems: 'center', paddingVertical: 24 }} color={C.verdeClaro} onPress={() => onMateria('espanol')}>
            <Text style={{ fontSize: 44 }}>📖</Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: C.texto, marginTop: 6 }}>Español</Text>
          </Tarjeta>
        </View>
      </ScrollView>
    </Pantalla>
  );
}
