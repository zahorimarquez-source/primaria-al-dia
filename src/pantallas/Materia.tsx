import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Barra, C, Pantalla, Progreso, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos, resumenPorTema } from '../almacen';
import { NOMBRE_MATERIA, temaDelDia, temasDe, type Materia, type Tema } from '../contenido';

export default function MateriaPantalla({
  datos,
  materia,
  fecha,
  onAtras,
  onTema,
}: {
  datos: Datos;
  materia: Materia;
  fecha: string;
  onAtras: () => void;
  onTema: (t: Tema) => void;
}) {
  const grado = datos.grado ?? 1;
  const delDia = temaDelDia(grado, materia, fecha);
  const resumen = new Map(resumenPorTema(datos).map((r) => [r.temaId, r]));
  return (
    <Pantalla>
      <Barra titulo={`${NOMBRE_MATERIA[materia]} · ${nombreGrado(grado)}`} onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {delDia ? (
          <Tarjeta color={C.amarilloClaro} style={{ borderColor: C.amarillo }} onPress={() => onTema(delDia)}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#9A6B00' }}>⭐ TEMA DEL DÍA</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 6 }}>
              <Text style={{ fontSize: 36 }}>{delDia.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={E.subtitulo}>{delDia.nombre}</Text>
                <Text style={E.suave}>{delDia.descripcion}</Text>
              </View>
            </View>
          </Tarjeta>
        ) : null}
        <Text style={E.suave}>Todos los temas:</Text>
        {temasDe(grado, materia).map((t) => {
          const r = resumen.get(t.id);
          return (
            <Tarjeta key={t.id} onPress={() => onTema(t)} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <Text style={{ fontSize: 34 }}>{t.emoji}</Text>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={E.subtitulo}>{t.nombre}</Text>
                <Text style={E.suave}>{t.descripcion}</Text>
                {r ? (
                  <View style={{ marginTop: 4 }}>
                    <Progreso valor={r.porcentaje / 100} color={r.porcentaje >= 70 ? C.verde : C.amarillo} />
                  </View>
                ) : null}
              </View>
            </Tarjeta>
          );
        })}
      </ScrollView>
    </Pantalla>
  );
}
