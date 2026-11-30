import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Image, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { alternarFijado } from './src/camino';
import { Datos, Sesion, cargar, datosVacios, guardar, registrarErrores, temaMasDebil } from './src/almacen';
import {
  NOMBRE_MATERIA,
  generarExamen,
  generarPreguntas,
  preguntasDeLectura,
  semillaExamen,
  tareaDelDia,
  temaPorId,
  temasDe,
  type Lectura,
  type Materia,
  type Pregunta,
  type Tema,
} from './src/contenido';
import { crearRng, fechaClave, rngAleatorio } from './src/util';
import { ajustes } from './src/dificultad';
import { C } from './src/ui';
import { AccesorioContext } from './src/Chispa';
import Bienvenida from './src/pantallas/Bienvenida';
import Inicio from './src/pantallas/Inicio';
import MateriaPantalla from './src/pantallas/Materia';
import TemaPantalla from './src/pantallas/TemaPantalla';
import Practica, { type Respuesta } from './src/pantallas/Practica';
import Resultado from './src/pantallas/Resultado';
import Buscar from './src/pantallas/Buscar';
import Padres from './src/pantallas/Padres';
import Examenes from './src/pantallas/Examenes';
import Logros from './src/pantallas/Logros';
import LeccionDelDia from './src/pantallas/LeccionDelDia';
import { LeerLectura, ListaLecturas } from './src/pantallas/Lecturas';

type Modo = 'practica' | 'tarea' | 'examen' | 'lectura' | 'errores';

type Ruta =
  | { n: 'inicio' }
  | { n: 'materia'; materia: Materia }
  | { n: 'tema'; tema: Tema }
  | { n: 'buscar' }
  | { n: 'padres' }
  | { n: 'lecturas' }
  | { n: 'lectura'; lectura: Lectura }
  | { n: 'examenes' }
  | { n: 'logros' }
  | { n: 'leccionTarea' }
  | { n: 'practica'; clave: number; titulo: string; preguntas: Pregunta[]; modo: Modo; tema?: Tema; materiaExamen?: Materia | 'todas' }
  | { n: 'resultado'; titulo: string; aciertos: number; total: number; modo: Modo; tema?: Tema; materiaExamen?: Materia | 'todas'; fallos: Respuesta[] };

export default function App() {
  const [datos, setDatos] = useState<Datos | null>(null);
  const [pila, setPila] = useState<Ruta[]>([{ n: 'inicio' }]);
  const contador = useRef(0);

  useEffect(() => {
    cargar().then(setDatos);
  }, []);

  const actualizar = useCallback((cambio: (d: Datos) => Datos) => {
    setDatos((actual) => {
      const nuevo = cambio(actual ?? datosVacios());
      guardar(nuevo);
      return nuevo;
    });
  }, []);

  const ir = useCallback((r: Ruta) => setPila((p) => [...p, r]), []);
  const reemplazar = useCallback((r: Ruta) => setPila((p) => [...p.slice(0, -1), r]), []);
  const volver = useCallback(() => setPila((p) => (p.length > 1 ? p.slice(0, -1) : p)), []);
  const alInicio = useCallback(() => setPila([{ n: 'inicio' }]), []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (pila.length > 1) {
        volver();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [pila.length, volver]);

  const hoy = fechaClave();
  const grado = datos?.grado ?? 1;
  const aj = useMemo(() => (datos ? ajustes(datos, hoy) : null), [datos, hoy]);
  const plan = useMemo(
    () => (datos?.grado && aj ? tareaDelDia(datos.grado, hoy, temaMasDebil(datos, hoy), aj.nivel, aj.nTarea) : null),
    // La tarea solo debe cambiar con el día, el grado o los ajustes; el tema débil y el nivel automático
    // se calculan con datos de días anteriores, así no cambian mientras el niño la hace.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [datos?.grado, hoy, aj?.nivel, aj?.nTarea],
  );

  if (!datos || !aj)
    return (
      <View style={{ flex: 1, backgroundColor: '#35b6a7', alignItems: 'center', justifyContent: 'center' }}>
        <Image source={require('./assets/splash.png')} style={{ width: 220, height: 220 }} resizeMode="contain" />
      </View>
    );

  const nueva = (r: Omit<Extract<Ruta, { n: 'practica' }>, 'n' | 'clave'>, reemplaza = false) => {
    const ruta: Ruta = { n: 'practica', clave: ++contador.current, ...r };
    reemplaza ? reemplazar(ruta) : ir(ruta);
  };

  const practicarTema = (t: Tema, reemplaza = false) =>
    nueva({ titulo: t.nombre, preguntas: generarPreguntas(t, aj.nPractica, rngAleatorio(), aj.nivel), modo: 'practica', tema: t }, reemplaza);

  const erroresDelGrado = datos.errores.filter((e) => temaPorId(e.temaId)?.grado === grado);
  const repasarErrores = () =>
    nueva({ titulo: 'Repasar mis errores', preguntas: erroresDelGrado.slice(-10).reverse(), modo: 'errores' });

  const empezarTarea = () => plan && nueva({ titulo: plan.titulo, preguntas: plan.preguntas, modo: 'tarea' }, true);

  const empezarExamen = (m: Materia | 'todas', reemplaza = false) =>
    nueva(
      {
        titulo: m === 'todas' ? 'Examen general' : `Examen de ${NOMBRE_MATERIA[m]}`,
        preguntas: generarExamen(grado, m, crearRng(semillaExamen(hoy, grado, m, datos.examenes.filter((e) => e.fecha === hoy && e.grado === grado && e.materia === m).length)), aj.nivel, aj.extraExamen),
        modo: 'examen',
        materiaExamen: m,
      },
      reemplaza,
    );

  const terminar = (r: Extract<Ruta, { n: 'practica' }>, respuestas: Respuesta[]) => {
    const porTema = new Map<string, { a: number; t: number }>();
    for (const x of respuestas) {
      const v = porTema.get(x.temaId) ?? { a: 0, t: 0 };
      v.t += 1;
      if (x.acerto) v.a += 1;
      porTema.set(x.temaId, v);
    }
    const hora = Date.now();
    const nuevas: Sesion[] = [...porTema].map(([temaId, v]) => ({ fecha: hoy, hora, temaId, aciertos: v.a, total: v.t, tipo: r.modo === 'errores' ? 'practica' : r.modo }));
    const aciertos = respuestas.filter((x) => x.acerto).length;
    actualizar((d) => ({
      ...d,
      sesiones: [...d.sesiones, ...nuevas],
      errores: registrarErrores(d.errores, respuestas),
      tareasHechas: r.modo === 'tarea' && !d.tareasHechas.includes(hoy) ? [...d.tareasHechas, hoy] : d.tareasHechas,
      examenes:
        r.modo === 'examen' && r.materiaExamen
          ? [...d.examenes, { fecha: hoy, hora, materia: r.materiaExamen, grado, aciertos, total: respuestas.length }]
          : d.examenes,
    }));
    reemplazar({
      n: 'resultado',
      titulo: r.titulo,
      aciertos,
      total: respuestas.length,
      modo: r.modo,
      tema: r.tema,
      materiaExamen: r.materiaExamen,
      fallos: r.modo === 'examen' ? respuestas.filter((x) => !x.acerto) : [],
    });
  };

  const ruta = pila[pila.length - 1];
  let pantalla: React.ReactNode;

  if (datos.grado === null || !datos.nombre) {
    pantalla = <Bienvenida onListo={(nombre, g, genero) => actualizar((d) => ({ ...d, nombre, grado: g, genero }))} />;
  } else if (ruta.n === 'inicio') {
    pantalla = (
      <Inicio
        datos={datos}
        tareaHecha={datos.tareasHechas.includes(hoy)}
        ajustes={aj}
        onTarea={() => ir({ n: 'leccionTarea' })}
        nErrores={erroresDelGrado.length}
        onErrores={repasarErrores}
        onMateria={(m) => ir({ n: 'materia', materia: m })}
        onBuscar={() => ir({ n: 'buscar' })}
        onTema={(t) => ir({ n: 'tema', tema: t })}
        onLecturas={() => ir({ n: 'lecturas' })}
        onExamenes={() => ir({ n: 'examenes' })}
        onLogros={() => ir({ n: 'logros' })}
        onVistas={(ids) => actualizar((d) => ({ ...d, insigniasVistas: [...new Set([...d.insigniasVistas, ...ids])] }))}
        onPadres={() => ir({ n: 'padres' })}
      />
    );
  } else if (ruta.n === 'materia') {
    pantalla = <MateriaPantalla datos={datos} materia={ruta.materia} onAtras={volver} onTema={(t) => ir({ n: 'tema', tema: t })} onBuscar={() => ir({ n: 'buscar' })} />;
  } else if (ruta.n === 'tema') {
    pantalla = <TemaPantalla datos={datos} tema={ruta.tema} onAtras={volver} onPracticar={() => practicarTema(ruta.tema)} onFijar={() => actualizar((d) => alternarFijado(d, ruta.tema, temasDe(ruta.tema.grado, ruta.tema.materia)))} />;
  } else if (ruta.n === 'buscar') {
    pantalla = (
      <Buscar
        grado={grado}
        onAtras={volver}
        onTema={(t) => ir({ n: 'tema', tema: t })}
        onRegistrar={(texto, encontrado) =>
          actualizar((d) => ({ ...d, busquedas: [...d.busquedas, { texto, fecha: hoy, encontrado }].slice(-100) }))
        }
      />
    );
  } else if (ruta.n === 'lecturas') {
    pantalla = <ListaLecturas datos={datos} fecha={hoy} onAtras={volver} onLectura={(l) => ir({ n: 'lectura', lectura: l })} />;
  } else if (ruta.n === 'lectura') {
    pantalla = (
      <LeerLectura
        lectura={ruta.lectura}
        onAtras={volver}
        onResponder={() => nueva({ titulo: ruta.lectura.titulo, preguntas: preguntasDeLectura(ruta.lectura, rngAleatorio()), modo: 'lectura' })}
      />
    );
  } else if (ruta.n === 'examenes') {
    pantalla = <Examenes datos={datos} fecha={hoy} ajustes={aj} onAtras={volver} onEmpezar={(m) => empezarExamen(m)} />;
  } else if (ruta.n === 'leccionTarea') {
    pantalla = plan ? <LeccionDelDia temas={plan.temas} nTarea={plan.preguntas.length} onAtras={volver} onEmpezar={empezarTarea} /> : null;
  } else if (ruta.n === 'logros') {
    pantalla = <Logros datos={datos} hoy={hoy} onAtras={volver} onVestir={(id) => actualizar((d) => ({ ...d, accesorio: id }))} />;
  } else if (ruta.n === 'padres') {
    pantalla = (
      <Padres
        datos={datos}
        onAtras={volver}
        onCambiar={(parcial) => actualizar((d) => ({ ...d, ...parcial }))}
        onBorrar={() => {
          actualizar((d) => ({ ...d, sesiones: [], tareasHechas: [], busquedas: [], examenes: [], insigniasVistas: [], errores: [] }));
          alInicio();
        }}
      />
    );
  } else if (ruta.n === 'practica') {
    pantalla = (
      <Practica key={ruta.clave} titulo={ruta.titulo} preguntas={ruta.preguntas} examen={ruta.modo === 'examen'} onSalir={volver} onTerminar={(r) => terminar(ruta, r)} />
    );
  } else {
    const r = ruta;
    pantalla = (
      <Resultado
        titulo={r.titulo}
        aciertos={r.aciertos}
        total={r.total}
        examen={r.modo === 'examen'}
        genero={datos.genero}
        fallos={r.fallos}
        onRepetir={r.modo === 'examen' && r.materiaExamen ? () => empezarExamen(r.materiaExamen as Materia | 'todas', true) : r.tema ? () => practicarTema(r.tema as Tema, true) : undefined}
        onInicio={alInicio}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AccesorioContext.Provider value={datos.accesorio}>{pantalla}</AccesorioContext.Provider>
    </SafeAreaProvider>
  );
}
