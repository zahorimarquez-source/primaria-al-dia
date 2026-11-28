# Primaria al Día

App Android para estudiantes de primaria (1.º a 6.º grado) de Costa Rica. Cada día propone una tarea
según el grado, tiene prácticas por tema (Matemática y Español), un buscador de temas y un panel
para padres protegido con clave.

## Qué incluye

- **5 materias**: Matemática, Español, Ciencias, Estudios Sociales (con Cívica) e Inglés, de 1.º a 6.º grado. 75 temas en total, con ejes basados en los programas del MEP.
- **Material de estudio** en cada tema: explicación corta, lo más importante y una actividad para **poner en práctica** fuera de la app.
- **Práctica por tema** con explicación de cada respuesta. Matemática genera ejercicios nuevos cada vez.
- **Tarea de hoy**: 7 preguntas (2 de matemática, 2 de español, 2 de una materia que rota y 1 de repaso del tema más flojo). Es la misma durante todo el día.
- **Lecturas**: 12 lecturas (2 por grado) con preguntas de comprensión.
- **Exámenes** por materia y examen general, con nota de 0 a 100. No se dice si acertó hasta el final y después se repasan los errores.
- **Buscador "¿Qué estás viendo?"**: busca temas por lo que el niño escribe. Si no hay, guarda la búsqueda para los padres.
- **Panel para padres** (rueda ⚙️ en el inicio): clave inicial `11111` (se puede cambiar). Muestra práctica, % de acierto por tema, exámenes, temas por reforzar, búsquedas y ajustes.
- Funciona **sin internet** y es **gratis**: no usa servidores ni IA. El progreso se guarda en el teléfono.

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

- `src/contenido/matematica.ts`, `espanol.ts`, `ciencias.ts`, `sociales.ts`, `ingles.ts`: temas y preguntas por grado. Aquí se agregan temas nuevos.
- `src/contenido/lecciones.ts`: material de estudio de cada tema (cada tema nuevo necesita su lección).
- `src/contenido/lecturas.ts`: lecturas con preguntas.
- `src/contenido/index.ts`: tarea del día, exámenes y buscador.
- `src/pantallas/`: pantallas de la app.
- `src/almacen.ts`: progreso guardado y estadísticas.

> Los temas siguen los ejes de los programas de estudio del MEP, pero las preguntas y lecciones son originales y conviene que un docente las revise.
