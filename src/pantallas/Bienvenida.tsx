import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Boton, C, Pantalla, estilosComunes as E, nombreGrado } from '../ui';
import { GRADOS } from '../contenido';
import Chispa from '../Chispa';
import { bienvenida, type Genero } from '../genero';

export default function Bienvenida({ onListo }: { onListo: (nombre: string, grado: number, genero: Genero) => void }) {
  const [nombre, setNombre] = useState('');
  const [grado, setGrado] = useState<number | null>(null);
  const [genero, setGenero] = useState<Genero>(null);
  return (
    <Pantalla>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 18 }} keyboardShouldPersistTaps="handled">
        <Chispa tamano={110} mensaje="¡Guau! Soy Chispa y voy a aprender contigo cada día. ¿Cómo te llamas?" />
        <Text style={[E.titulo, { textAlign: 'center' }]}>{bienvenida(genero)}</Text>
        <Text style={[E.texto, { textAlign: 'center', color: C.suave }]}>Practica cada día con tareas del grado que cursas.</Text>

        <Text style={E.subtitulo}>¿Cómo te llamas?</Text>
        <TextInput
          value={nombre}
          onChangeText={setNombre}
          placeholder="Tu nombre"
          maxLength={20}
          style={{ backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: C.borde, padding: 14, fontSize: 18, color: C.texto }}
        />

        <Text style={E.subtitulo}>Soy...</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {([['nina', '👧 Niña'], ['nino', '👦 Niño']] as const).map(([v, t]) => (
            <Pressable
              key={v}
              onPress={() => setGenero(genero === v ? null : v)}
              style={{ flex: 1, paddingVertical: 16, borderRadius: 16, alignItems: 'center', backgroundColor: genero === v ? C.azul : '#fff', borderWidth: 2, borderColor: genero === v ? C.azul : C.borde }}
            >
              <Text style={{ fontSize: 18, fontWeight: '800', color: genero === v ? '#fff' : C.texto }}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={E.subtitulo}>¿En qué grado estás?</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {GRADOS.map((g) => {
            const activo = grado === g;
            return (
              <Pressable
                key={g}
                onPress={() => setGrado(g)}
                style={{ width: '31%', paddingVertical: 20, borderRadius: 16, alignItems: 'center', backgroundColor: activo ? C.azul : '#fff', borderWidth: 2, borderColor: activo ? C.azul : C.borde }}
              >
                <Text style={{ fontSize: 28, fontWeight: '900', color: activo ? '#fff' : C.texto }}>{g}.º</Text>
                <Text style={{ fontSize: 12, color: activo ? '#fff' : C.suave }}>{nombreGrado(g).split(' ')[1]}</Text>
              </Pressable>
            );
          })}
        </View>

        <Boton texto="¡Empezar!" deshabilitado={!nombre.trim() || grado === null} onPress={() => onListo(nombre.trim(), grado as number, genero)} />
      </ScrollView>
    </Pantalla>
  );
}
