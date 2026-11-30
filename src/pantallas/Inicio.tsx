import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Boton, C, Insignia, Pantalla, Progreso, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos, estrellas, racha } from '../almacen';
import { EMOJI_MATERIA, MATERIAS, NOMBRE_MATERIA, temaPorId, type Materia, type Tema } from '../contenido';
import Chispa, { frasesDelDia } from '../Chispa';
import { NOMBRE_NIVEL, mostrarFecha, type Ajustes } from '../dificultad';
import { diasDeLaSemana, insigniasNuevas } from '../logros';
import { fechaClave } from '../util';

interface Props {
  datos: Datos;
  tareaHecha: boolean;
  ajustes: Ajustes;
  onTarea: () => void;
  nErrores: number;
  onErrores: () => void;
  onMateria: (m: Materia) => void;
  onBuscar: () => void;
  onTema: (t: Tema) => void;
  onLecturas: () => void;
  onExamenes: () => void;
  onLogros: () => void;
  onVistas: (ids: string[]) => void;
  onPadres: () => void;
}

const COLORES_MATERIA: [string, string][] = [
  [C.azulClaro, C.azul],
  [C.verdeClaro, C.verde],
  [C.amarilloClaro, C.amarillo],
  [C.naranjaClaro, C.naranja],
  [C.moradoClaro, C.morado],
  [C.turquesaClaro, C.turquesa],
];

function textoExamenes(a: Ajustes): string | null {
  const e = a.examenes;
  if (!e.activo) return null;
  if (e.enSemana) return '¡Esta es la semana de exámenes! Repasa todo con calma.';
  if (e.diasFaltan === 0) return '¡La semana de exámenes empieza hoy!';
  return `Faltan ${e.diasFaltan} ${e.diasFaltan === 1 ? 'día' : 'días'} para la semana de exámenes${e.inicio ? ` (${mostrarFecha(e.inicio)})` : ''}.`;
}

export default function Inicio({ datos, tareaHecha, ajustes, onTarea, nErrores, onErrores, onMateria, onBuscar, onTema, onLecturas, onExamenes, onLogros, onVistas, onPadres }: Props) {
  const r = racha(datos);
  const nuevas = insigniasNuevas(datos);
  const diasSemana = diasDeLaSemana(datos, fechaClave());
  const aviso = textoExamenes(ajustes);
  return (
    <Pantalla>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View style={{ backgroundColor: C.azul, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, padding: 16, paddingBottom: 22, gap: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 26, fontWeight: '900', color: '#fff' }}>¡Hola, {datos.nombre}! 👋</Text>
              <Text style={{ fontSize: 14, color: '#D6E0FF', fontWeight: '600' }}>{nombreGrado(datos.grado ?? 1)}</Text>
            </View>
            <Pressable
              onPress={onPadres}
              accessibilityLabel="Opciones para padres"
              style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 24 }}>⚙️</Text>
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <Insignia texto={`⭐ ${estrellas(datos)} estrellas`} />
            <Insignia texto={`🔥 ${r} ${r === 1 ? 'día' : 'días'}`} />
            <Insignia texto={`🎯 Nivel ${ajustes.nivel} · ${NOMBRE_NIVEL[ajustes.nivel]}`} />
          </View>
          <Chispa estado={tareaHecha ? 'fiesta' : 'feliz'} mensaje={frasesDelDia(datos.nombre, tareaHecha, r, new Date().getDate())} />
        </View>

        <View style={{ padding: 16, gap: 14 }}>
          {nuevas.length > 0 ? (
            <Tarjeta color={C.amarilloClaro} style={{ borderColor: C.amarillo }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: C.naranja }}>🎉 ¡NUEVA {nuevas.length > 1 ? 'S INSIGNIAS' : ' INSIGNIA'}!</Text>
              {nuevas.map((n) => (
                <Text key={n.id} style={{ fontSize: 18, fontWeight: '900', color: C.texto, marginTop: 4 }}>
                  {n.emoji} {n.nombre}
                </Text>
              ))}
              <Boton texto="¡Genial!" style={{ marginTop: 10 }} onPress={() => onVistas(nuevas.map((n) => n.id))} />
            </Tarjeta>
          ) : null}

          {aviso ? (
            <Tarjeta color={C.naranjaClaro} style={{ borderColor: C.naranja }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: C.naranja }}>📅 MODO EXÁMENES</Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.texto, marginTop: 2 }}>{aviso}</Text>
              <Text style={[E.suave, { marginTop: 4 }]}>Hoy hay más preguntas, más opciones y un nivel más difícil para entrenar mejor.</Text>
            </Tarjeta>
          ) : null}

          <Tarjeta color={tareaHecha ? C.verdeClaro : C.azulOscuro} style={{ borderColor: tareaHecha ? C.verde : C.azulOscuro }}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: tareaHecha ? C.verde : '#FFD76A' }}>{tareaHecha ? '¡LISTA!' : 'PARA HOY'}</Text>
            <Text style={{ fontSize: 24, fontWeight: '900', color: tareaHecha ? C.texto : '#fff', marginTop: 2 }}>
              {tareaHecha ? '✅ Tarea de hoy terminada' : '📝 Tarea de hoy'}
            </Text>
            <Text style={{ fontSize: 15, color: tareaHecha ? C.suave : '#D6E0FF', marginTop: 4, marginBottom: 12 }}>
              {tareaHecha ? 'Puedes repasarla o practicar un tema.' : `${ajustes.nTarea} preguntas de varias materias. ¡Toma unos ${ajustes.nTarea > 8 ? 15 : 10} minutos!`}
            </Text>
            <Boton texto={tareaHecha ? 'Repasar' : 'Empezar'} tipo="suave" onPress={onTarea} />
          </Tarjeta>

          {nErrores > 0 ? (
            <Tarjeta onPress={onErrores} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} color={C.rojoClaro}>
              <Text style={{ fontSize: 32 }}>🔁</Text>
              <View style={{ flex: 1 }}>
                <Text style={E.subtitulo}>Repasar mis errores</Text>
                <Text style={E.suave}>
                  {nErrores} {nErrores === 1 ? 'pregunta' : 'preguntas'} para volver a intentar
                </Text>
              </View>
            </Tarjeta>
          ) : null}

          <Tarjeta onPress={onBuscar} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: C.amarilloClaro, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 24 }}>🔎</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={E.subtitulo}>¿Qué estás viendo en clase?</Text>
              <Text style={E.suave}>Escribe el tema y practica sobre él</Text>
            </View>
          </Tarjeta>

          {datos.fijados
            .map((id) => temaPorId(id))
            .filter((t): t is Tema => !!t && t.grado === datos.grado)
            .map((t) => (
              <Tarjeta key={t.id} onPress={() => onTema(t)} color={C.amarilloClaro} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderColor: C.amarillo }}>
                <Text style={{ fontSize: 30 }}>{t.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: '#9A6B00' }}>📌 LO QUE VEO EN LA ESCUELA</Text>
                  <Text style={E.subtitulo}>{t.nombre}</Text>
                </View>
              </Tarjeta>
            ))}

          <Tarjeta onPress={onLogros} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={{ fontSize: 28 }}>🏅</Text>
              <View style={{ flex: 1 }}>
                <Text style={E.subtitulo}>Meta de la semana</Text>
                <Text style={E.suave}>
                  {Math.min(diasSemana, datos.metaSemanal)} de {datos.metaSemanal} días · toca para ver tus insignias
                </Text>
              </View>
            </View>
            <Progreso valor={diasSemana / datos.metaSemanal} color={diasSemana >= datos.metaSemanal ? C.verde : C.azul} />
          </Tarjeta>

          <Text style={E.subtitulo}>Materias</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {MATERIAS.map((m, k) => {
              const [claro, fuerte] = COLORES_MATERIA[k % 6];
              return (
                <Tarjeta key={m} style={{ width: '47.5%', alignItems: 'center', paddingVertical: 18 }} onPress={() => onMateria(m)}>
                  <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: claro, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: fuerte }}>
                    <Text style={{ fontSize: 34 }}>{EMOJI_MATERIA[m]}</Text>
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: '800', color: C.texto, marginTop: 10, textAlign: 'center' }}>{NOMBRE_MATERIA[m]}</Text>
                </Tarjeta>
              );
            })}
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Tarjeta style={{ flex: 1, alignItems: 'center', paddingVertical: 18 }} color={C.moradoClaro} onPress={onLecturas}>
              <Text style={{ fontSize: 36 }}>📚</Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.texto, marginTop: 4 }}>Lecturas</Text>
            </Tarjeta>
            <Tarjeta style={{ flex: 1, alignItems: 'center', paddingVertical: 18 }} color={C.naranjaClaro} onPress={onExamenes}>
              <Text style={{ fontSize: 36 }}>🎓</Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.texto, marginTop: 4 }}>Exámenes</Text>
            </Tarjeta>
          </View>
        </View>
      </ScrollView>
    </Pantalla>
  );
}
