import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Datos, Sesion, cargar, datosVacios, guardar, temaMasDebil } from './src/almacen';
import { PREGUNTAS_POR_PRACTICA, generarPreguntas, tareaDelDia, type Materia, type Pregunta, type Tema } from './src/contenido';
import { fechaClave, rngAleatorio } from './src/util';
import { C } from './src/ui';
import Bienvenida from './src/pantallas/Bienvenida';
import Inicio from './src/pantallas/Inicio';
import MateriaPantalla from './src/pantallas/Materia';
import Practica, { type Respuesta } from './src/pantallas/Practica';
import Resultado from './src/pantallas/Resultado';
import Buscar from './src/pantallas/Buscar';
import Padres from './src/pantallas/Padres';

type Ruta =
  | { n: 'inicio' }
  | { n: 'materia'; materia: Materia }
  | { n: 'buscar' }
  | { n: 'padres' }
  | { n: 'practica'; clave: number; titulo: string; preguntas: Pregunta[]; tipo: 'practica' | 'tarea'; tema?: Tema }
  | { n: 'resultado'; titulo: string; aciertos: number; total: number; tipo: 'practica' | 'tarea'; tema?: Tema };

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
  const plan = useMemo(
    () => (datos?.grado ? tareaDelDia(datos.grado, hoy, temaMasDebil(datos, hoy)) : null),
    // La tarea solo debe cambiar con el día o el grado; el tema débil se calcula con datos de días anteriores.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [datos?.grado, hoy],
  );

  if (!datos) return <View style={{ flex: 1, backgroundColor: C.fondo }} />;

  const nuevaPractica = (t: Tema, reemplaza = false) => {
    const ruta: Ruta = {
      n: 'practica',
      clave: ++contador.current,
      titulo: t.nombre,
      preguntas: generarPreguntas(t, PREGUNTAS_POR_PRACTICA, rngAleatorio()),
      tipo: 'practica',
      tema: t,
    };
    reemplaza ? reemplazar(ruta) : ir(ruta);
  };

  const empezarTarea = () => {
    if (!plan) return;
    ir({ n: 'practica', clave: ++contador.current, titulo: plan.titulo, preguntas: plan.preguntas, tipo: 'tarea' });
  };

  const terminar = (r: Ruta & { n: 'practica' }, respuestas: Respuesta[]) => {
    const porTema = new Map<string, { a: number; t: number }>();
    for (const x of respuestas) {
      const v = porTema.get(x.temaId) ?? { a: 0, t: 0 };
      v.t += 1;
      if (x.acerto) v.a += 1;
      porTema.set(x.temaId, v);
    }
    const hora = Date.now();
    const nuevas: Sesion[] = [...porTema].map(([temaId, v]) => ({ fecha: hoy, hora, temaId, aciertos: v.a, total: v.t, tipo: r.tipo }));
    actualizar((d) => ({
      ...d,
      sesiones: [...d.sesiones, ...nuevas],
      tareasHechas: r.tipo === 'tarea' && !d.tareasHechas.includes(hoy) ? [...d.tareasHechas, hoy] : d.tareasHechas,
    }));
    reemplazar({
      n: 'resultado',
      titulo: r.titulo,
      aciertos: respuestas.filter((x) => x.acerto).length,
      total: respuestas.length,
      tipo: r.tipo,
      tema: r.tema,
    });
  };

  const ruta = pila[pila.length - 1];
  let pantalla: React.ReactNode;

  if (datos.grado === null || !datos.nombre) {
    pantalla = <Bienvenida onListo={(nombre, g) => actualizar((d) => ({ ...d, nombre, grado: g }))} />;
  } else if (ruta.n === 'inicio') {
    pantalla = (
      <Inicio
        datos={datos}
        tareaHecha={datos.tareasHechas.includes(hoy)}
        onTarea={empezarTarea}
        onMateria={(m) => ir({ n: 'materia', materia: m })}
        onBuscar={() => ir({ n: 'buscar' })}
        onPadres={() => ir({ n: 'padres' })}
      />
    );
  } else if (ruta.n === 'materia') {
    pantalla = <MateriaPantalla datos={datos} materia={ruta.materia} onAtras={volver} onTema={(t) => nuevaPractica(t)} />;
  } else if (ruta.n === 'buscar') {
    pantalla = (
      <Buscar
        grado={grado}
        onAtras={volver}
        onTema={(t) => nuevaPractica(t)}
        onRegistrar={(texto, encontrado) =>
          actualizar((d) => ({ ...d, busquedas: [...d.busquedas, { texto, fecha: hoy, encontrado }].slice(-100) }))
        }
      />
    );
  } else if (ruta.n === 'padres') {
    pantalla = (
      <Padres
        datos={datos}
        onAtras={volver}
        onCambiar={(parcial) => actualizar((d) => ({ ...d, ...parcial }))}
        onBorrar={() => {
          actualizar((d) => ({ ...d, sesiones: [], tareasHechas: [], busquedas: [] }));
          alInicio();
        }}
      />
    );
  } else if (ruta.n === 'practica') {
    pantalla = <Practica key={ruta.clave} titulo={ruta.titulo} preguntas={ruta.preguntas} onSalir={volver} onTerminar={(r) => terminar(ruta, r)} />;
  } else {
    const t = ruta.tema;
    pantalla = (
      <Resultado
        titulo={ruta.titulo}
        aciertos={ruta.aciertos}
        total={ruta.total}
        onRepetir={t ? () => nuevaPractica(t, true) : undefined}
        onInicio={alInicio}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {pantalla}
    </SafeAreaProvider>
  );
}
