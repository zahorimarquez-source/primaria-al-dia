# Chispa 🐶 — Primaria al Día

App Android para estudiantes de primaria (1.º a 6.º grado) de Costa Rica. Cada día propone una tarea
según el grado, tiene prácticas por tema (Matemática y Español), un buscador de temas y un panel
para padres protegido con clave.

## Qué incluye

- **6 materias**: Matemática, Español, Ciencias, Estudios Sociales (con Cívica), Inglés y Vida Cotidiana, de 1.º a 6.º grado. 192 temas en total, con ejes basados en los programas del MEP (1.º, 2.º, 3.º y 4.º grado revisados contra los programas oficiales).
- **Material de estudio** en cada tema: explicación corta, lo más importante y una actividad para **poner en práctica** fuera de la app.
- **Práctica por tema** con explicación de cada respuesta. Matemática genera ejercicios nuevos cada vez.
- **Tarea de hoy**: 7 preguntas (2 de matemática, 2 de español, 2 de una materia que rota (Ciencias, Sociales, Inglés o Vida Cotidiana) y 1 de repaso del tema más flojo). Es la misma durante todo el día.
- **Contenido del día**: cada materia destaca un *Tema del día*, las lecturas destacan la *Lectura del día* y cada día hay un examen nuevo.
- **Lecturas**: 18 lecturas (3 por grado) con preguntas de comprensión.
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

## Llave de firma (para poder actualizar sin desinstalar)

Android solo deja instalar una versión nueva encima de la anterior si las dos están firmadas con la misma llave y la nueva tiene un número de versión mayor. El flujo de compilación ya sube el número solo; falta guardar la llave como secretos del repositorio:

1. En GitHub: **Settings → Secrets and variables → Actions → New repository secret**.
2. Crea `ANDROID_KEYSTORE_BASE64` (el contenido del archivo `.p12` en base64) y `ANDROID_KEYSTORE_PASSWORD` (la contraseña).
3. El alias de la llave es `primaria`.

**La llave nunca debe subirse al repositorio** (`.gitignore` ya bloquea `.p12` y `.jks`). Guarda una copia en un lugar seguro: si se pierde, hay que desinstalar la app para poder instalar una con otra llave.

## Niveles y época de exámenes

- Tres niveles de dificultad por grado (1 fácil, 2 medio, 3 difícil): cambian cuántas opciones hay (3, 4 o hasta 5) y qué tan grandes son los números. Se eligen en automático según los aciertos recientes o los fija el padre en ⚙️.
- En ⚙️ el padre anota el primer día de cada semana de exámenes. Desde 14 días antes la app sube un nivel y agrega preguntas a la práctica (12), la tarea (12) y los exámenes (+4).

## Más preguntas y logros

- `src/contenido/extras/`: preguntas adicionales por tema (Español, Ciencias, Sociales, Inglés y Vida Cotidiana: 602 en total) que se suman al banco original.
- Insignias, racha y meta semanal con Chispa (`src/logros.ts`, pantalla "Mis logros"); el padre elige la meta (3 a 7 días) en ⚙️.
