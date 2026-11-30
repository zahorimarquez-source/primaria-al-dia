import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, Share, Text, TextInput, View } from 'react-native';
import { Barra, Boton, C, Pantalla, Progreso, Tarjeta, estilosComunes as E, nombreGrado } from '../ui';
import { Datos, PIN_INICIAL, actividadUltimosDias, estrellas, racha, resumenPorTema } from '../almacen';
import { GRADOS, NOMBRE_MATERIA, nombreDeTema, notaExamen } from '../contenido';
import { DIAS_PREVIOS, NOMBRE_NIVEL, ajustes as calcularAjustes, leerFecha, mostrarFecha } from '../dificultad';
import { fechaClave } from '../util';
import { elEstudiante } from '../genero';
import { crearRespaldo, leerRespaldo } from '../respaldo';

const DIAS = ['D', 'L', 'K', 'M', 'J', 'V', 'S'];

function Pin({ onOk, pinCorrecto, onAtras }: { onOk: () => void; pinCorrecto: string; onAtras: () => void }) {
  const [v, setV] = useState('');
  const [error, setError] = useState(false);
  const cambiar = (t: string) => {
    const limpio = t.replace(/\D/g, '').slice(0, 5);
    setV(limpio);
    setError(false);
    if (limpio.length === 5) {
      if (limpio === pinCorrecto) onOk();
      else {
        setError(true);
        setTimeout(() => setV(''), 400);
      }
    }
  };
  return (
    <Pantalla>
      <Barra titulo="Para padres" onAtras={onAtras} />
      <View style={{ padding: 24, gap: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 52 }}>🔒</Text>
        <Text style={E.subtitulo}>Escribe la clave de 5 números</Text>
        <TextInput
          value={v}
          onChangeText={cambiar}
          keyboardType="number-pad"
          secureTextEntry
          autoFocus
          maxLength={5}
          style={{ width: 220, textAlign: 'center', fontSize: 32, letterSpacing: 10, backgroundColor: '#fff', borderRadius: 14, borderWidth: 2, borderColor: error ? C.rojo : C.borde, padding: 12, color: C.texto }}
        />
        {error ? <Text style={{ color: C.rojo, fontWeight: '700' }}>Clave incorrecta</Text> : null}
      </View>
    </Pantalla>
  );
}

export default function Padres({
  datos,
  onAtras,
  onCambiar,
  onBorrar,
}: {
  datos: Datos;
  onAtras: () => void;
  onCambiar: (parcial: Partial<Datos>) => void;
  onBorrar: () => void;
}) {
  const [ok, setOk] = useState(false);
  const [nuevoPin, setNuevoPin] = useState('');
  const [nombre, setNombre] = useState(datos.nombre);
  const [fechaTexto, setFechaTexto] = useState('');
  const [codigo, setCodigo] = useState('');

  if (!ok) return <Pin pinCorrecto={datos.pin} onOk={() => setOk(true)} onAtras={onAtras} />;

  const sesiones = datos.sesiones;
  const preguntas = sesiones.reduce((a, s) => a + s.total, 0);
  const aciertos = sesiones.reduce((a, s) => a + s.aciertos, 0);
  const pct = preguntas ? Math.round((aciertos / preguntas) * 100) : 0;
  const actividad = actividadUltimosDias(datos, 7);
  const maxAct = Math.max(1, ...actividad.map((a) => a.preguntas));
  const porTema = resumenPorTema(datos).sort((a, b) => b.sesiones - a.sesiones);
  const reforzar = porTema.filter((r) => r.total >= 3 && r.porcentaje < 70);
  const ultimas = [...sesiones].sort((a, b) => b.hora - a.hora).slice(0, 8);
  const sinResultado = datos.busquedas.filter((b) => !b.encontrado);
  const sinResultadoUnicos = [...new Set(sinResultado.map((b) => b.texto.toLowerCase()))];

  const aj = calcularAjustes(datos, fechaClave());
  const agregarFecha = () => {
    const f = leerFecha(fechaTexto);
    if (!f) return Alert.alert('Fecha no válida', 'Escríbela así: día/mes/año. Por ejemplo: 25/02/2027');
    if (!datos.fechasExamen.includes(f)) onCambiar({ fechasExamen: [...datos.fechasExamen, f].sort() });
    setFechaTexto('');
  };

  const compartirRespaldo = () => {
    Share.share({ message: crearRespaldo(datos), title: 'Respaldo de Chispa' }).catch(() => Alert.alert('No se pudo compartir', 'Inténtalo de nuevo.'));
  };
  const restaurar = () => {
    const r = leerRespaldo(codigo);
    if (!r) return Alert.alert('Respaldo no válido', 'Pega el texto completo del respaldo, empezando por CHISPA-RESPALDO-V1.');
    Alert.alert('¿Restaurar el respaldo?', 'Se reemplaza el progreso actual por el del respaldo. Tu PIN no cambia.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Restaurar',
        onPress: () => {
          onCambiar({ ...r, errores: [] });
          setCodigo('');
          Alert.alert('Listo', 'El progreso se restauró.');
        },
      },
    ]);
  };

  const guardarPin = () => {
    if (nuevoPin.length !== 5) return Alert.alert('La clave debe tener 5 números.');
    onCambiar({ pin: nuevoPin });
    setNuevoPin('');
    Alert.alert('Listo', 'La clave se cambió.');
  };

  const confirmarBorrar = () =>
    Alert.alert('¿Borrar todo el progreso?', 'Se borran las prácticas, estrellas y búsquedas. Esta acción no se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar', style: 'destructive', onPress: onBorrar },
    ]);

  return (
    <Pantalla>
      <Barra titulo={`Progreso de ${datos.nombre}`} onAtras={onAtras} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
        {datos.pin === PIN_INICIAL ? (
          <Tarjeta color={C.amarilloClaro}>
            <Text style={E.texto}>🔐 Aún usas la clave inicial (11111). Te recomendamos cambiarla abajo, en Ajustes.</Text>
          </Tarjeta>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 10 }}>
          {[
            ['Prácticas', String(sesiones.length)],
            ['Acierto', `${pct}%`],
            ['Racha', `${racha(datos)} d`],
            ['Estrellas', String(estrellas(datos))],
          ].map(([t, v]) => (
            <Tarjeta key={t} style={{ flex: 1, alignItems: 'center', padding: 10 }}>
              <Text style={{ fontSize: 20, fontWeight: '900', color: C.texto }}>{v}</Text>
              <Text style={{ fontSize: 12, color: C.suave }}>{t}</Text>
            </Tarjeta>
          ))}
        </View>

        <Tarjeta>
          <Text style={E.subtitulo}>Últimos 7 días (preguntas)</Text>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 100, marginTop: 12, gap: 8 }}>
            {actividad.map((a) => (
              <View key={a.fecha} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                <Text style={{ fontSize: 11, color: C.suave }}>{a.preguntas || ''}</Text>
                <View style={{ width: '100%', height: Math.max(4, (a.preguntas / maxAct) * 64), backgroundColor: a.preguntas ? C.azul : C.borde, borderRadius: 6 }} />
                <Text style={{ fontSize: 12, color: C.suave, marginTop: 2 }}>{DIAS[new Date(a.fecha + 'T12:00:00').getDay()]}</Text>
              </View>
            ))}
          </View>
        </Tarjeta>

        {reforzar.length > 0 ? (
          <Tarjeta color={C.rojoClaro}>
            <Text style={E.subtitulo}>Temas para reforzar</Text>
            {reforzar.map((r) => (
              <Text key={r.temaId} style={[E.texto, { marginTop: 4 }]}>
                • {nombreDeTema(r.temaId)} ({r.porcentaje}% de acierto)
              </Text>
            ))}
            <Text style={[E.suave, { marginTop: 6 }]}>La tarea de hoy incluye un repaso del tema más flojo.</Text>
          </Tarjeta>
        ) : null}

        <Tarjeta>
          <Text style={E.subtitulo}>Por tema</Text>
          {porTema.length === 0 ? <Text style={[E.suave, { marginTop: 6 }]}>Aún no hay prácticas.</Text> : null}
          {porTema.map((r) => (
            <View key={r.temaId} style={{ marginTop: 10, gap: 4 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={[E.texto, { flex: 1 }]}>{nombreDeTema(r.temaId)}</Text>
                <Text style={{ fontWeight: '800', color: r.porcentaje >= 70 ? C.verde : C.rojo }}>{r.porcentaje}%</Text>
              </View>
              <Progreso valor={r.porcentaje / 100} color={r.porcentaje >= 70 ? C.verde : C.amarillo} />
              <Text style={E.suave}>
                {r.sesiones} {r.sesiones === 1 ? 'práctica' : 'prácticas'} · {r.aciertos}/{r.total} correctas
              </Text>
            </View>
          ))}
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>Exámenes</Text>
          {datos.examenes.length === 0 ? <Text style={[E.suave, { marginTop: 6 }]}>Aún no ha hecho exámenes.</Text> : null}
          {[...datos.examenes].reverse().slice(0, 8).map((e, k) => {
            const nota = notaExamen(e.aciertos, e.total);
            return (
              <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                <Text style={[E.texto, { flex: 1 }]}>
                  {e.fecha} · {e.materia === 'todas' ? 'General' : NOMBRE_MATERIA[e.materia]} ({e.grado}.º)
                </Text>
                <Text style={{ fontWeight: '900', color: nota >= 70 ? C.verde : C.rojo }}>{nota}</Text>
              </View>
            );
          })}
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>Últimas prácticas</Text>
          {ultimas.length === 0 ? <Text style={[E.suave, { marginTop: 6 }]}>Aún no hay prácticas.</Text> : null}
          {ultimas.map((s, k) => (
            <Text key={k} style={[E.texto, { marginTop: 6 }]}>
              {s.fecha} · {s.tipo === 'tarea' ? '📝 ' : s.tipo === 'examen' ? '🎓 ' : s.tipo === 'lectura' ? '📚 ' : ''}
              {nombreDeTema(s.temaId)}: {s.aciertos}/{s.total}
            </Text>
          ))}
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>Lo que ha buscado</Text>
          {datos.busquedas.length === 0 ? <Text style={[E.suave, { marginTop: 6 }]}>Aún no hay búsquedas.</Text> : null}
          {sinResultadoUnicos.length > 0 ? (
            <Text style={[E.texto, { marginTop: 6 }]}>
              Temas que no encontró: <Text style={{ fontWeight: '800' }}>{sinResultadoUnicos.join(', ')}</Text>
            </Text>
          ) : null}
          {datos.busquedas.slice(-6).reverse().map((b, k) => (
            <Text key={k} style={[E.suave, { marginTop: 4 }]}>
              {b.fecha} · “{b.texto}” {b.encontrado ? '✔' : '✖ sin resultado'}
            </Text>
          ))}
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>🎯 Dificultad</Text>
          <Text style={[E.suave, { marginTop: 4 }]}>
            Hoy se usa el nivel {aj.nivel} ({NOMBRE_NIVEL[aj.nivel]}){aj.examenes.activo ? ' — reforzado por la época de exámenes' : ''}. En automático sube o baja según los aciertos de los últimos días.
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            {([null, 1, 2, 3] as const).map((n) => {
              const activo = datos.nivelFijo === n;
              return (
                <Pressable key={String(n)} onPress={() => onCambiar({ nivelFijo: n })} style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: activo ? C.azul : C.azulClaro }}>
                  <Text style={{ fontWeight: '800', color: activo ? '#fff' : C.azul }}>{n === null ? 'Automático' : `${n} · ${NOMBRE_NIVEL[n]}`}</Text>
                </Pressable>
              );
            })}
          </View>
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>🗺️ Camino de niveles</Text>
          <Text style={[E.suave, { marginTop: 4 }]}>
            Cada nivel se abre al pasar el anterior con 70% de aciertos. Si prefieres que todos los niveles estén abiertos, activa el camino libre.
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            {[false, true].map((v) => (
              <Pressable key={String(v)} onPress={() => onCambiar({ caminoLibre: v })} style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: datos.caminoLibre === v ? C.azul : C.azulClaro }}>
                <Text style={{ fontWeight: '800', color: datos.caminoLibre === v ? '#fff' : C.azul }}>{v ? 'Libre (todo abierto)' : 'Con niveles que se abren'}</Text>
              </Pressable>
            ))}
          </View>
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>🎯 Meta semanal</Text>
          <Text style={[E.suave, { marginTop: 4 }]}>¿Cuántos días a la semana debe practicar {elEstudiante(datos.genero)}?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            {[3, 4, 5, 6, 7].map((n) => (
              <Pressable key={n} onPress={() => onCambiar({ metaSemanal: n })} style={{ paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, backgroundColor: datos.metaSemanal === n ? C.azul : C.azulClaro }}>
                <Text style={{ fontWeight: '800', color: datos.metaSemanal === n ? '#fff' : C.azul }}>{n} días</Text>
              </Pressable>
            ))}
          </View>
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>📅 Semanas de exámenes</Text>
          <Text style={[E.suave, { marginTop: 4 }]}>
            Escribe el primer día de cada semana de exámenes del colegio. {DIAS_PREVIOS} días antes, la app sube un nivel de dificultad y agrega más preguntas.
          </Text>
          {datos.fechasExamen.map((f) => (
            <View key={f} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 }}>
              <Text style={[E.texto, { flex: 1 }]}>• Desde el {mostrarFecha(f)}</Text>
              <Pressable onPress={() => onCambiar({ fechasExamen: datos.fechasExamen.filter((x) => x !== f) })} style={{ paddingVertical: 6, paddingHorizontal: 12, borderRadius: 10, backgroundColor: C.rojoClaro }}>
                <Text style={{ color: C.rojo, fontWeight: '800' }}>Quitar</Text>
              </Pressable>
            </View>
          ))}
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <TextInput
              value={fechaTexto}
              onChangeText={setFechaTexto}
              placeholder="día/mes/año  (25/02/2027)"
              keyboardType="numbers-and-punctuation"
              maxLength={10}
              style={{ flex: 1, backgroundColor: C.fondo, borderRadius: 12, borderWidth: 1, borderColor: C.borde, padding: 10, fontSize: 16, color: C.texto }}
            />
            <Boton texto="Agregar" tipo="suave" style={{ paddingVertical: 10 }} onPress={agregarFecha} />
          </View>
        </Tarjeta>

        <Tarjeta>
          <Text style={E.subtitulo}>Ajustes</Text>

          <Text style={[E.texto, { marginTop: 12, fontWeight: '700' }]}>Nombre</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
            <TextInput value={nombre} onChangeText={setNombre} maxLength={20} style={{ flex: 1, backgroundColor: C.fondo, borderRadius: 12, borderWidth: 1, borderColor: C.borde, padding: 10, fontSize: 16, color: C.texto }} />
            <Boton texto="Guardar" tipo="suave" style={{ paddingVertical: 10 }} onPress={() => nombre.trim() && onCambiar({ nombre: nombre.trim() })} />
          </View>

          <Text style={[E.texto, { marginTop: 14, fontWeight: '700' }]}>Se dirige a</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {([['nina', '👧 Una niña'], ['nino', '👦 Un niño'], [null, 'Sin especificar']] as const).map(([v, t]) => (
              <Pressable key={String(v)} onPress={() => onCambiar({ genero: v })} style={{ paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, backgroundColor: datos.genero === v ? C.azul : C.azulClaro }}>
                <Text style={{ fontWeight: '800', color: datos.genero === v ? '#fff' : C.azul }}>{t}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={[E.texto, { marginTop: 14, fontWeight: '700' }]}>Grado</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {GRADOS.map((g) => (
              <Pressable key={g} onPress={() => onCambiar({ grado: g })} style={{ paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, backgroundColor: datos.grado === g ? C.azul : C.azulClaro }}>
                <Text style={{ fontWeight: '800', color: datos.grado === g ? '#fff' : C.azul }}>{nombreGrado(g)}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={[E.texto, { marginTop: 14, fontWeight: '700' }]}>Cambiar clave (5 números)</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
            <TextInput
              value={nuevoPin}
              onChangeText={(t) => setNuevoPin(t.replace(/\D/g, '').slice(0, 5))}
              keyboardType="number-pad"
              secureTextEntry
              placeholder="•••••"
              style={{ flex: 1, backgroundColor: C.fondo, borderRadius: 12, borderWidth: 1, borderColor: C.borde, padding: 10, fontSize: 18, color: C.texto }}
            />
            <Boton texto="Cambiar" tipo="suave" style={{ paddingVertical: 10 }} onPress={guardarPin} />
          </View>

          <Text style={[E.texto, { marginTop: 18, fontWeight: '700' }]}>💾 Respaldo del progreso</Text>
          <Text style={[E.suave, { marginTop: 4 }]}>Guarda el progreso en un mensaje (WhatsApp, correo…) para restaurarlo si cambias de celular o reinstalas la app.</Text>
          <Boton texto="Crear y compartir respaldo" tipo="suave" style={{ marginTop: 10 }} onPress={compartirRespaldo} />
          <TextInput
            value={codigo}
            onChangeText={setCodigo}
            placeholder="Pega aquí el respaldo para restaurar"
            multiline
            style={{ marginTop: 10, minHeight: 60, backgroundColor: C.fondo, borderRadius: 12, borderWidth: 1, borderColor: C.borde, padding: 10, fontSize: 14, color: C.texto }}
          />
          <Boton texto="Restaurar respaldo" tipo="suave" style={{ marginTop: 8 }} deshabilitado={!codigo.trim()} onPress={restaurar} />

          <Boton texto="Borrar todo el progreso" tipo="peligro" style={{ marginTop: 18 }} onPress={confirmarBorrar} />
        </Tarjeta>
      </ScrollView>
    </Pantalla>
  );
}
