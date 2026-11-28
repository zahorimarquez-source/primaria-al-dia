import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { NOMBRE_MATERIA, buscarTemas, temasDe, type Resultado, type Tema } from '../contenido';

const SUGERENCIAS = ['sumar', 'fracciones', 'tablas de multiplicar', 'tildes', 'adjetivos', 'porcentaje', 'perímetro', 'plurales'];

export default function Buscar({
  grado,
  onAtras,
  onTema,
  onRegistrar,
}: {
  grado: number;
  onAtras: () => void;
  onTema: (t: Tema) => void;
  onRegistrar: (texto: string, encontrado: boolean) => void;
}) {
  const [texto, setTexto] = useState('');
  const [resultados, setResultados] = useState<Resultado[] | null>(null);

  const buscar = (q: string) => {
    const t = q.trim();
    if (!t) return;
    setTexto(t);
    const r = buscarTemas(t, grado);
    setResultados(r);
    onRegistrar(t, r.length > 0);
  };

  return (
    <Pantalla>
      <Barra titulo="¿Qué estás viendo?" onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            value={texto}
            onChangeText={(t) => {
              setTexto(t);
              if (!t.trim()) setResultados(null);
            }}
            onSubmitEditing={() => buscar(texto)}
            returnKeyType="search"
            placeholder="Ej: fracciones, tildes, dividir…"
            style={{ flex: 1, backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: C.borde, padding: 14, fontSize: 18, color: C.texto }}
          />
          <Pressable onPress={() => buscar(texto)} style={{ width: 56, borderRadius: 14, backgroundColor: C.azul, alignItems: 'center', justifyContent: 'center' }} accessibilityLabel="Buscar">
            <Text style={{ fontSize: 24 }}>🔎</Text>
          </Pressable>
        </View>

        {resultados === null ? (
          <>
            <Text style={E.suave}>Escribe el tema que ves en clase y te muestro prácticas. Por ejemplo:</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {SUGERENCIAS.map((s) => (
                <Pressable key={s} onPress={() => buscar(s)} style={{ backgroundColor: C.azulClaro, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20 }}>
                  <Text style={{ color: C.azul, fontWeight: '700', fontSize: 15 }}>{s}</Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : resultados.length > 0 ? (
          <>
            <Text style={E.subtitulo}>Encontré esto para ti:</Text>
            {resultados.map(({ tema: t }) => (
              <Tarjeta key={t.id} onPress={() => onTema(t)} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <Text style={{ fontSize: 32 }}>{t.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={E.subtitulo}>{t.nombre}</Text>
                  <Text style={E.suave}>
                    {NOMBRE_MATERIA[t.materia]} · {nombreGrado(t.grado)}
                    {t.grado === grado ? '' : ' (otro grado)'}
                  </Text>
                </View>
              </Tarjeta>
            ))}
          </>
        ) : (
          <>
            <Tarjeta color={C.amarilloClaro}>
              <Text style={E.subtitulo}>Todavía no tengo ese tema 🤔</Text>
              <Text style={[E.texto, { marginTop: 4 }]}>Guardé tu búsqueda para que un adulto la vea y pueda agregarlo. Mientras tanto, practica alguno de tu grado:</Text>
            </Tarjeta>
            {temasDe(grado).slice(0, 5).map((t) => (
              <Tarjeta key={t.id} onPress={() => onTema(t)} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <Text style={{ fontSize: 28 }}>{t.emoji}</Text>
                <Text style={[E.subtitulo, { flex: 1 }]}>{t.nombre}</Text>
              </Tarjeta>
            ))}
            <Boton texto="Buscar otra cosa" tipo="suave" onPress={() => { setTexto(''); setResultados(null); }} />
          </>
        )}
      </ScrollView>
    </Pantalla>
  );
}
