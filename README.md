# Primaria al Día

App Android para estudiantes de primaria (1.º a 6.º grado) de Costa Rica. Cada día propone una tarea
según el grado, tiene prácticas por tema (Matemática y Español), un buscador de temas y un panel
para padres protegido con clave.

## Qué incluye

- **Tarea de hoy**: 6 preguntas (3 de matemática, 2 de español y 1 de repaso del tema más flojo). Es la misma durante todo el día.
- **Prácticas por tema**: 39 temas en total. Matemática genera ejercicios nuevos cada vez; Español usa un banco de preguntas.
- **Buscador "¿Qué estás viendo?"**: busca en los temas guardados. Si no hay, guarda la búsqueda para que los padres la vean.
- **Panel para padres** (rueda ⚙️ en el inicio): clave inicial `11111` (se puede cambiar). Muestra práctica, % de acierto por tema, temas por reforzar, búsquedas y ajustes.
- Funciona **sin internet**. El progreso se guarda en el teléfono.

## Cómo obtener el APK (GitHub Actions)

1. Sube todo este proyecto al repositorio (incluida la carpeta oculta `.github`).
2. En GitHub: pestaña **Actions → Compilar APK → Run workflow**.
3. Al terminar (unos 10 a 15 minutos), abre la ejecución y descarga **primaria-al-dia-apk** (abajo, en *Artifacts*). Dentro está `app-release.apk`.
4. Pasa el APK al teléfono e instálalo (hay que permitir "instalar apps de fuentes desconocidas").

## Desarrollo

```bash
npm install
npm run typecheck   # revisa los tipos
npm test            # prueba todos los temas (opciones válidas, cuentas correctas, buscador)
npx expo start      # abre la app con Expo Go
```

## Dónde está cada cosa

- `src/contenido/matematica.ts` y `espanol.ts`: temas y preguntas por grado. Aquí se agregan temas nuevos.
- `src/contenido/index.ts`: tarea del día y buscador.
- `src/pantallas/`: pantallas de la app.
- `src/almacen.ts`: progreso guardado y estadísticas.

> Los temas están basados en los programas de estudio del MEP, pero conviene que un docente los revise.
