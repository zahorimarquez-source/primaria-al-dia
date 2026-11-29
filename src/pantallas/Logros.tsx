import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Pressable } from 'react-native';
import { Barra, C, Pantalla, Progreso, Tarjeta, estilosComunes as E } from '../ui';
import { Datos, estrellas, racha } from '../almacen';
import Chispa, { ACCESORIOS } from '../Chispa';
import { INSIGNIAS, diasDeLaSemana, insigniasGanadas, mejorRacha } from '../logros';

export default function Logros({ datos, hoy, onAtras, onVestir }: { datos: Datos; hoy: string; onAtras: () => void; onVestir: (id: string | null) => void }) {
  const tengo = estrellas(datos);
  const ganadas = new Set(insigniasGanadas(datos).map((i) => i.id));
  const dias = diasDeLaSemana(datos, hoy);
  const meta = datos.metaSemanal;
  const cumplida = dias >= meta;
  return (
    <Pantalla>
      <Barra titulo="Mis logros" onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <Chispa
          estado={cumplida ? 'fiesta' : 'feliz'}
          mensaje={
            cumplida
              ? `¡Cumpliste tu meta de la semana, ${datos.nombre}! 🎉`
              : `Te faltan ${meta - dias} ${meta - dias === 1 ? 'día' : 'días'} para tu meta de la semana. ¡Tú puedes!`
          }
        />
        <Tarjeta color={cumplida ? C.verdeClaro : C.azulClaro}>
          <Text style={E.subtitulo}>🎯 Meta de la semana</Text>
          <Text style={[E.texto, { marginTop: 4 }]}>
            Practica {meta} días esta semana: llevas {Math.min(dias, meta)} de {meta}.
          </Text>
          <View style={{ marginTop: 10 }}>
            <Progreso valor={dias / meta} color={cumplida ? C.verde : C.azul} />
          </View>
          <Text style={[E.suave, { marginTop: 8 }]}>
            Racha actual: {racha(datos)} · Mejor racha: {mejorRacha(datos)}
          </Text>
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>🎩 Vestir a Chispa</Text>
          <Text style={[E.suave, { marginTop: 4 }]}>Junta estrellas para desbloquear accesorios. Tienes {tengo} ⭐.</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            <Pressable onPress={() => onVestir(null)} style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: datos.accesorio === null ? C.azul : C.azulClaro }}>
              <Text style={{ fontWeight: '800', color: datos.accesorio === null ? '#fff' : C.azul }}>Sin accesorio</Text>
            </Pressable>
            {ACCESORIOS.map((a) => {
              const libre = tengo >= a.estrellas;
              const puesto = datos.accesorio === a.id;
              return (
                <Pressable
                  key={a.id}
                  disabled={!libre}
                  onPress={() => onVestir(a.id)}
                  style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: puesto ? C.azul : C.azulClaro, opacity: libre ? 1 : 0.5 }}
                >
                  <Text style={{ fontWeight: '800', color: puesto ? '#fff' : C.azul }}>{libre ? `${a.emoji} ${a.nombre}` : `🔒 ${a.estrellas} ⭐`}</Text>
                </Pressable>
              );
            })}
          </View>
        </Tarjeta>

        <Text style={E.subtitulo}>
          Insignias ({ganadas.size} de {INSIGNIAS.length})
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {INSIGNIAS.map((i) => {
            const ok = ganadas.has(i.id);
            return (
              <Tarjeta key={i.id} style={{ width: '47.5%', alignItems: 'center', opacity: ok ? 1 : 0.55 }} color={ok ? C.amarilloClaro : '#fff'}>
                <Text style={{ fontSize: 40 }}>{ok ? i.emoji : '🔒'}</Text>
                <Text style={{ fontSize: 15, fontWeight: '900', color: C.texto, marginTop: 4, textAlign: 'center' }}>{i.nombre}</Text>
                <Text style={[E.suave, { textAlign: 'center', marginTop: 2 }]}>{i.descripcion}</Text>
              </Tarjeta>
            );
          })}
        </View>
      </ScrollView>
    </Pantalla>
  );
}
