import type { Materia, Tema } from './tipos';
import { armar, banco, item as i, type ItemBanco } from './ayudas';
import { elegir, entero, fmt, mezclar, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Temas de 2.º grado agregados al revisar los programas de estudio del MEP
 * (Matemática, Ciencias y Estudios Sociales y Educación Cívica; Español según el I Nivel).
 */

const PREFIJO: Record<string, string> = { matematica: 'm', espanol: 'e', ciencias: 'c', sociales: 's' };

const L = (resumen: string, puntos: string[], practica: string): Leccion => ({ resumen, puntos, practica });

function tema(
  materia: Materia,
  clave: string,
  emoji: string,
  nombre: string,
  descripcion: string,
  palabras: string[],
  crear: Tema['crear'],
): Tema {
  return { id: `${PREFIJO[materia]}2-${clave}`, grado: 2, materia, emoji, nombre, descripcion, palabras, crear };
}

const desdeBanco = (items: ItemBanco[], rng: Rng) => {
  const it = elegir(rng, items);
  return armar(rng, it.p, it.c, it.x, it.e);
};

/* ═══════════════════════════ MATEMÁTICA ═══════════════════════════ */

const ordinales = banco([
  i('¿Cómo se escribe con palabras 1.º?', 'Primero', ['Uno', 'Primo', 'Único'], 'Primero es el ordinal de 1.'),
  i('¿Cómo se escribe con palabras 4.º?', 'Cuarto', ['Cuatro', 'Cuarenta', 'Cuadro'], 'Cuarto es el ordinal de 4.'),
  i('¿Cómo se escribe con palabras 7.º?', 'Séptimo', ['Siete', 'Sieto', 'Sexto'], 'Séptimo es el ordinal de 7.'),
  i('¿Cómo se escribe con palabras 9.º?', 'Noveno', ['Nueve', 'Nuevo', 'Octavo'], 'Noveno es el ordinal de 9.'),
  i('¿Cómo se escribe con palabras 10.º?', 'Décimo', ['Diez', 'Dieciséis', 'Decena'], 'Décimo es el ordinal de 10.'),
  i('¿Cómo se escribe con palabras 20.º?', 'Vigésimo', ['Veinte', 'Vigente', 'Treinta'], 'Vigésimo es el ordinal de 20.'),
  i('Si llegas quinto en una carrera, ¿cuántos llegaron antes?', '4', ['5', '3', '6'], 'Antes del quinto llegaron cuatro.'),
  i('En una fila de 8 niños, ¿en qué lugar está el último?', 'Octavo', ['Séptimo', 'Noveno', 'Ocho'], 'El último de 8 es el octavo.'),
  i('¿Qué número es "decimosegundo"?', '12.º', ['2.º', '21.º', '10.º'], 'Décimo (10) + segundo (2) = 12.º.'),
  i('¿Qué lugar va después del tercero?', 'El cuarto', ['El segundo', 'El quinto', 'El primero'], '1.º, 2.º, 3.º, 4.º…'),
]);

const antecesor = (rng: Rng) => {
  const modo = entero(rng, 0, 3);
  if (modo === 0) {
    const n = entero(rng, 101, 998);
    return armar(rng, `¿Cuál es el antecesor de ${n}?`, String(n - 1), [n + 1, n - 2, n + 10, n].map(String), `El antecesor es el número que va antes: ${n - 1}.`);
  }
  if (modo === 1) {
    const n = entero(rng, 100, 998);
    return armar(rng, `¿Cuál es el sucesor de ${n}?`, String(n + 1), [n - 1, n + 2, n + 10, n].map(String), `El sucesor es el número que va después: ${n + 1}.`);
  }
  const paso = modo === 2 ? 10 : 100;
  const ini = modo === 2 ? entero(rng, 10, 400) : entero(rng, 1, 5) * 100;
  const sec = Array.from({ length: 4 }, (_, k) => ini + paso * k);
  const sig = ini + paso * 4;
  return armar(rng, `¿Qué número sigue? ${sec.join(', ')}, …`, String(sig), [sig + paso, sig - paso, sig + 1, sig + paso * 2].map(String), `Sube de ${paso} en ${paso}: sigue ${sig}.`);
};

const comparar1000 = (rng: Rng) => {
  const a = entero(rng, 100, 999);
  let b = rng() < 0.4 ? a + entero(rng, -9, 9) : entero(rng, 100, 999);
  if (b < 100 || b > 999) b = entero(rng, 100, 999);
  const s = a === b ? '=' : a > b ? '>' : '<';
  return armar(rng, `¿Qué signo completa? ${a} ___ ${b}`, s, ['<', '>', '='], `${a} ${s} ${b}.`);
};

const propiedades = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const a = entero(rng, 3, 40);
    const b = entero(rng, 3, 40);
    return armar(rng, `¿Qué número completa? ${a} + ${b} = ${b} + __`, String(a), [b, a + b, a + 1, a - 1].map(String), 'Cambiar el orden de los sumandos no cambia el resultado (propiedad conmutativa).');
  }
  if (modo === 1) {
    const a = entero(rng, 1, 9) * 10;
    const b = entero(rng, 1, 9) * 10;
    return armar(rng, `Cálculo mental: ${a} + ${b} = ?`, String(a + b), [a + b + 10, a + b - 10, a + b + 1, a * b].map(String), `${a / 10} decenas + ${b / 10} decenas = ${(a + b) / 10} decenas = ${a + b}.`);
  }
  return desdeBanco(
    [
      i('La propiedad conmutativa dice que…', 'Cambiar el orden de los sumandos no cambia el resultado', ['La suma siempre da cero', 'Se debe restar', 'Hay que multiplicar'], '3 + 5 = 5 + 3.'),
      i('¿Cuál muestra la propiedad asociativa?', '(2 + 3) + 4 = 2 + (3 + 4)', ['2 + 3 = 3 + 2', '2 − 3 = 3 − 2', '2 + 3 = 4'], 'Agrupar los sumandos de otra forma no cambia el resultado.'),
      i('Estimar es…', 'Calcular un valor aproximado', ['Contar uno por uno exacto', 'Adivinar sin pensar', 'Restar'], 'Una estimación se acerca al resultado.'),
      i('Un resultado de 9 + 8 = 70 no tiene sentido porque…', 'Es mucho mayor que lo esperado', ['Es un número par', 'Es redondo', 'Es pequeño'], 'Evaluar si el resultado es razonable ayuda a detectar errores.'),
    ],
    rng,
  );
};

const multiplicacion = (rng: Rng) => {
  const modo = entero(rng, 0, 1);
  if (modo === 0) {
    const k = entero(rng, 2, 5);
    const n = entero(rng, 2, 6);
    return armar(rng, `Hay ${k} bolsas con ${n} manzanas cada una. ¿Cuántas manzanas hay?`, String(k * n), [k + n, k * n + n, k * n - n, k * n + 1].map(String), `${k} grupos de ${n}: ${k} × ${n} = ${k * n}.`);
  }
  const k = entero(rng, 2, 5);
  const n = entero(rng, 2, 6);
  const suma = Array(k).fill(n).join(' + ');
  return armar(rng, `${suma} = ?`, String(k * n), [k * n + n, k * n - n, k + n, k * n + 1].map(String), `Sumar ${k} veces ${n} es ${k} × ${n} = ${k * n}.`);
};

const geometria = banco([
  i('Una línea que va de lado a lado, como el horizonte, es…', 'Horizontal', ['Vertical', 'Oblicua', 'Curva'], 'Horizontal es acostada.'),
  i('Una línea de arriba hacia abajo, como un poste, es…', 'Vertical', ['Horizontal', 'Oblicua', 'Curva'], 'Vertical es parada.'),
  i('Una línea inclinada, como una rampa, es…', 'Oblicua', ['Horizontal', 'Vertical', 'Recta total'], 'Oblicua está inclinada.'),
  i('¿Cuántos lados tiene un triángulo?', '3', ['2', '4', '5'], 'Tri- significa tres.'),
  i('¿Cuántos lados tiene un cuadrado?', '4', ['3', '5', '6'], 'Tiene cuatro lados iguales.'),
  i('¿En qué se diferencia un rectángulo de un cuadrado?', 'El cuadrado tiene sus 4 lados iguales', ['El rectángulo tiene 3 lados', 'El cuadrado no tiene vértices', 'No hay diferencia'], 'En el rectángulo, los lados opuestos son iguales.'),
  i('¿Cuántos vértices tiene un rectángulo?', '4', ['2', '3', '6'], 'Tiene 4 esquinas.'),
  i('Una caja tiene forma de…', 'Prisma (caja)', ['Esfera', 'Cono', 'Cilindro'], 'Las cajas tienen caras planas.'),
  i('Una pelota de fútbol tiene forma de…', 'Esfera', ['Cubo', 'Pirámide', 'Caja'], 'La esfera es redonda por todos lados.'),
  i('¿Con qué instrumento se trazan líneas rectas?', 'Con una regla', ['Con una balanza', 'Con un reloj', 'Con un termómetro'], 'La regla traza líneas rectas.'),
]);

const medidas = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const n = entero(rng, 2, 9);
    return armar(rng, `¿Cuántos centímetros hay en ${n} metros?`, String(n * 100), [n * 10, n * 1000, n + 100, n * 100 + 10].map(String), `1 m = 100 cm; ${n} × 100 = ${n * 100}.`);
  }
  if (modo === 1) {
    const n = entero(rng, 2, 9);
    return armar(rng, `¿Cuántos gramos hay en ${n} kilogramos?`, fmt(n * 1000), [n * 100, n * 10000, n + 1000, n * 1000 + 100].map(fmt), `1 kg = 1 000 g; ${n} × 1 000 = ${fmt(n * 1000)}.`);
  }
  return desdeBanco(
    [
      i('Son las 3 en punto. ¿Dónde apunta la aguja larga (minutero)?', 'Al 12', ['Al 3', 'Al 6', 'Al 9'], 'En punto, el minutero marca el 12.'),
      i('Son las 3 y media. ¿Dónde apunta el minutero?', 'Al 6', ['Al 12', 'Al 3', 'Al 9'], 'Media hora son 30 minutos y el minutero apunta al 6.'),
      i('¿Cuántos minutos tiene un cuarto de hora?', '15', ['30', '45', '60'], 'Un cuarto de 60 es 15.'),
      i('¿Cuántos minutos tiene media hora?', '30', ['15', '45', '60'], 'Media hora son 30 minutos.'),
      i('¿Qué unidad usas para medir cuánto cabe en una botella de agua grande?', 'Litro', ['Metro', 'Kilogramo', 'Hora'], 'La capacidad se mide en litros.'),
      i('¿Cuál pesa más?', '1 kilogramo', ['1 gramo', '100 gramos', '500 gramos'], '1 kg = 1 000 g.'),
      i('¿Qué moneda de Costa Rica vale más?', '₡500', ['₡100', '₡50', '₡10'], 'La moneda de ₡500 es la de mayor valor.'),
      i('¿Cuántos días tiene una semana?', '7', ['5', '10', '12'], 'La semana tiene 7 días.'),
    ],
    rng,
  );
};

const estadistica = (rng: Rng) => {
  if (rng() < 0.6) {
    const colores = mezclar(rng, ['azul', 'rojo', 'verde', 'amarillo', 'morado']).slice(0, 3);
    const lista = mezclar(rng, [colores[0], colores[0], colores[0], colores[1], colores[1], colores[2], colores[0]]);
    return armar(rng, `Colores favoritos de un grupo: ${lista.join(', ')}. ¿Cuál es la moda (el que más se repite)?`, colores[0], [colores[1], colores[2]], `${colores[0]} aparece más veces.`);
  }
  return desdeBanco(
    [
      i('Un dato cualitativo es…', 'Una cualidad, como el color favorito', ['Un número de edad', 'Un peso', 'Una altura'], 'Describe una cualidad.'),
      i('Un dato cuantitativo es…', 'Un número, como tu edad', ['Un color', 'Un sabor', 'Un nombre'], 'Se expresa con números.'),
      i('Si lanzas una moneda, ¿es seguro que caiga cara?', 'No, es aleatorio', ['Sí, siempre', 'Sí, a veces', 'Nunca cae'], 'No se sabe qué saldrá.'),
      i('Que mañana salga el sol es…', 'Muy probable', ['Imposible', 'Aleatorio sin sentido', 'Nunca'], 'Casi siempre sale.'),
      i('Que un perro hable como persona es…', 'Imposible', ['Seguro', 'Muy probable', 'Probable'], 'No puede suceder.'),
      i('Un cuadro de frecuencia sirve para…', 'Contar cuántas veces aparece cada dato', ['Dibujar mapas', 'Medir líneas', 'Sumar horas'], 'Organiza los datos.'),
      i('Para recoger datos podemos…', 'Observar o preguntar', ['Adivinar', 'Dormir', 'Cerrar los ojos'], 'Son dos formas de recolección.'),
      i('Que el agua caliente se enfríe si la dejas es…', 'Seguro', ['Imposible', 'Poco probable', 'Aleatorio'], 'Siempre sucede con el tiempo.'),
    ],
    rng,
  );
};

/* ═══════════════════════════ ESPAÑOL ═══════════════════════════ */

const sustantivos = banco([
  i('¿Cuál es un sustantivo común?', 'perro', ['Pedro', 'rápido', 'correr'], 'Los comunes nombran cualquier cosa.'),
  i('¿Cuál es un sustantivo propio?', 'Costa Rica', ['país', 'ciudad', 'río'], 'Los propios nombran algo único y se escriben con mayúscula.'),
  i('¿Cuál palabra va con mayúscula?', 'María', ['mesa', 'lápiz', 'gato'], 'Es un nombre de persona.'),
  i('Un sustantivo sirve para nombrar…', 'Personas, animales y cosas', ['Acciones', 'Colores solamente', 'Sonidos'], 'Nombra seres y objetos.'),
  i('¿Cuál es un sustantivo?', 'ventana', ['saltar', 'bonito', 'rápidamente'], 'Ventana nombra un objeto.'),
  i('"San José" es un sustantivo…', 'Propio', ['Común', 'Verbal', 'Adjetivo'], 'Nombra un lugar único.'),
  i('¿Cuál es un sustantivo común?', 'escuela', ['Liberia', 'Ana', 'Cartago'], 'Escuela es general.'),
  i('Los nombres de las personas se escriben…', 'Con mayúscula inicial', ['Siempre en minúscula', 'Con puntos', 'Con comillas'], 'Es una norma de ortografía.'),
]);

const adjetivos = banco([
  i('Un adjetivo dice…', 'Cómo es algo o alguien', ['Qué hace alguien', 'Dónde está', 'Cuándo ocurre'], 'Describe cualidades.'),
  i('En "El perro grande", ¿cuál es el adjetivo?', 'grande', ['perro', 'El', 'es'], 'Grande dice cómo es el perro.'),
  i('¿Cuál es un adjetivo?', 'dulce', ['mesa', 'correr', 'ayer'], 'Dulce describe.'),
  i('Completa: La flor es ___ (un color)', 'roja', ['rojo', 'rojos', 'rojas'], 'Flor es femenino singular.'),
  i('Completa: Los zapatos son ___', 'nuevos', ['nuevo', 'nueva', 'nuevas'], 'Zapatos es masculino plural.'),
  i('¿Cuál es lo contrario de "alto"?', 'bajo', ['largo', 'grande', 'feo'], 'Alto y bajo son opuestos.'),
  i('¿Qué adjetivo describe una manzana?', 'jugosa', ['saltar', 'mañana', 'cuaderno'], 'Jugosa dice cómo es.'),
  i('El adjetivo debe concordar con el sustantivo en…', 'Género y número', ['Color y tamaño', 'Hora y fecha', 'Sonido y ritmo'], 'Niña lista, niños listos.'),
]);

const verbos = banco([
  i('Un verbo expresa…', 'Una acción', ['Un color', 'Un nombre', 'Un lugar'], 'Correr, saltar y leer son verbos.'),
  i('¿Cuál es un verbo?', 'saltar', ['casa', 'rojo', 'luna'], 'Saltar es una acción.'),
  i('En "El niño come pan", ¿cuál es el verbo?', 'come', ['niño', 'pan', 'El'], 'Come es la acción.'),
  i('"Ayer jugué" habla del…', 'Pasado', ['Presente', 'Futuro', 'Ningún tiempo'], 'Ayer ya pasó.'),
  i('"Hoy juego" habla del…', 'Presente', ['Pasado', 'Futuro', 'Ningún tiempo'], 'Hoy es ahora.'),
  i('"Mañana jugaré" habla del…', 'Futuro', ['Pasado', 'Presente', 'Ningún tiempo'], 'Mañana todavía no llega.'),
  i('¿Qué verbo hacemos con la boca?', 'comer', ['correr', 'saltar', 'nadar'], 'Comer usa la boca.'),
  i('Completa: Los niños ___ en el patio. (jugar)', 'juegan', ['juega', 'jugar', 'jugamos'], 'Niños es plural.'),
]);

const genero = banco([
  i('¿Cuál es el femenino de "niño"?', 'niña', ['niñe', 'niños', 'niñito'], 'Cambia la o por a.'),
  i('¿Cuál es el masculino de "gata"?', 'gato', ['gatos', 'gatito', 'gat'], 'Cambia la a por o.'),
  i('¿Cuál es el femenino de "profesor"?', 'profesora', ['profesoro', 'profesores', 'profesorita'], 'Se agrega a.'),
  i('¿Qué artículo va con "mesa"?', 'la', ['el', 'los', 'un'], 'Mesa es femenino.'),
  i('¿Qué artículo va con "libro"?', 'el', ['la', 'las', 'una'], 'Libro es masculino.'),
  i('¿Qué frase concuerda bien (casa)?', 'La casa blanca', ['El casa blanca', 'La casa blanco', 'Los casa blanca'], 'Todo concuerda.'),
  i('¿Qué frase concuerda bien (perros)?', 'Los perros pequeños', ['Los perro pequeños', 'El perros pequeño', 'Las perros pequeños'], 'Todo está en masculino plural.'),
  i('¿Cuál es el masculino de "reina"?', 'rey', ['reino', 'reyna', 'reyes'], 'Reina → rey.'),
]);

const puntuacion = banco([
  i('Al empezar una oración se escribe…', 'Mayúscula', ['Minúscula', 'Coma', 'Nada'], 'La primera letra va en mayúscula.'),
  i('Al terminar una oración que afirma se escribe…', 'Punto', ['Coma', 'Dos puntos', 'Nada'], 'Cierra la oración.'),
  i('¿Cuál es una pregunta bien escrita?', '¿Cómo te llamas?', ['Cómo te llamas?', '¿Cómo te llamas.', 'Cómo te llamas.'], 'Lleva signos de apertura y cierre.'),
  i('¿Cuál expresa alegría o sorpresa?', '¡Qué bonito!', ['Qué bonito.', 'Qué bonito,', 'Que bonito'], 'Se escribe con ¡ !.'),
  i('La coma se usa para…', 'Separar elementos en una lista', ['Terminar un párrafo', 'Hacer preguntas', 'Empezar oraciones'], 'Pan, leche y huevos.'),
  i('¿Cuál lista está bien escrita?', 'Compré manzanas, peras y uvas.', ['Compré manzanas peras y uvas.', 'Compré, manzanas peras uvas.', 'Compré manzanas, peras, y uvas,'], 'Las comas separan los elementos.'),
  i('¿Qué signo usamos en "___Qué día es hoy___"?', '¿ ?', ['¡ !', '" "', '( )'], 'Es una pregunta.'),
  i('Los nombres de países se escriben con…', 'Mayúscula inicial', ['Minúscula', 'Subrayado', 'Punto'], 'Son nombres propios.'),
]);

const textos = banco([
  i('Un cuento tiene…', 'Personajes y una historia', ['Solo números', 'Solo dibujos', 'Solo precios'], 'Narra hechos.'),
  i('Un cuento se divide en…', 'Inicio, desarrollo y final', ['Título y precio', 'Saludo y despedida', 'Ingredientes y pasos'], 'Tiene tres partes.'),
  i('Una receta tiene…', 'Ingredientes y pasos', ['Personajes', 'Rimas', 'Saludos'], 'Dice qué usar y cómo hacerlo.'),
  i('Una carta empieza con…', 'Un saludo', ['Una receta', 'La firma', 'Un número'], 'Hola, querida abuela…'),
  i('Una carta termina con…', 'Una despedida y la firma', ['Un saludo', 'Un título', 'Una moraleja'], 'Con cariño, Ana.'),
  i('Un texto que dice cómo es un animal es…', 'Una descripción', ['Una receta', 'Una carta', 'Un aviso'], 'Describe características.'),
  i('Un aviso sirve para…', 'Informar algo brevemente', ['Contar un cuento largo', 'Hacer una receta', 'Dibujar'], 'Es un mensaje corto.'),
  i('Para planear lo que vas a escribir, primero…', 'Piensas qué quieres decir', ['Escribes sin pensar', 'Copias', 'Borras'], 'Planear ayuda a escribir mejor.'),
]);

const ortografia = banco([
  i('Para quien apaga incendios, ¿cuál se escribe bien?', 'bombero', ['bonbero', 'bomvero', 'bonvero'], 'Antes de b va m.'),
  i('Para el lugar con cultivos, ¿cuál se escribe bien?', 'campo', ['canpo', 'camppo', 'canpó'], 'Antes de p va m.'),
  i('Para la flor que sigue al sol, ¿cuál se escribe bien?', 'girasol', ['jirasol', 'jirazol', 'girazol'], 'Se escribe con g antes de i.'),
  i('Para el animal de cuello largo, ¿cuál se escribe bien?', 'jirafa', ['girafa', 'jerafa', 'jirrafa'], 'Jirafa se escribe con j.'),
  i('Para el instrumento de seis cuerdas, ¿cuál se escribe bien?', 'guitarra', ['gitarra', 'guitara', 'guittara'], 'Con gui suena como gi fuerte.'),
  i('Para el animal que ladra, ¿cuál se escribe bien?', 'perro', ['pero', 'perrro', 'peero'], 'Para el animal se usa rr.'),
  i('Para el lugar donde estudias, ¿cuál se escribe bien?', 'escuela', ['escuella', 'ezcuela', 'eskuela'], 'Se escribe con c.'),
  i('Para lo que abre una puerta, ¿cuál se escribe bien?', 'llave', ['yave', 'llabe', 'yabe'], 'Se escribe con ll y v.'),
]);

const sinonimosDicc = banco([
  i('Un sinónimo de "grande" es…', 'enorme', ['pequeño', 'delgado', 'lento'], 'Significa casi lo mismo.'),
  i('Un sinónimo de "bonito" es…', 'hermoso', ['feo', 'triste', 'sucio'], 'Se parecen.'),
  i('Un sinónimo de "contento" es…', 'feliz', ['enojado', 'cansado', 'dormido'], 'Significan lo mismo.'),
  i('Las palabras que significan casi lo mismo se llaman…', 'Sinónimos', ['Antónimos', 'Verbos', 'Rimas'], 'Sinónimos.'),
  i('¿Cuál va primero en orden alfabético?', 'árbol', ['gato', 'mesa', 'zapato'], 'Empieza con a.'),
  i('¿Cuál va último en orden alfabético?', 'zapato', ['árbol', 'gato', 'mesa'], 'Empieza con z.'),
  i('¿Dónde buscas el significado de una palabra?', 'En el diccionario', ['En el mapa', 'En el calendario', 'En el reloj'], 'Las palabras están ordenadas alfabéticamente.'),
  i('Un sinónimo de "rápido" es…', 'veloz', ['lento', 'pesado', 'débil'], 'Significan lo mismo.'),
]);

/* ═══════════════════════════ CIENCIAS ═══════════════════════════ */

const desarrollo = banco([
  i('¿Cuáles son etapas de la vida de una persona?', 'Bebé, niñez, adolescencia y adultez', ['Sol, luna y estrellas', 'Verano e invierno', 'Día y noche'], 'Las personas cambian al crecer.'),
  i('La etapa en que somos muy pequeños y dependemos de los demás es la…', 'Infancia (bebé)', ['Adultez', 'Vejez', 'Adolescencia'], 'Los bebés necesitan cuidado.'),
  i('Los adultos mayores necesitan…', 'Respeto y cuidado', ['Que los ignoremos', 'Que los molestemos', 'Que se vayan'], 'Merecen buen trato.'),
  i('Las buenas relaciones en la familia ayudan a…', 'Estar sanos y felices', ['Enfermarnos', 'Pelear', 'Aislarnos'], 'Una familia unida cuida la salud.'),
  i('Para convivir con personas de otras edades debemos…', 'Respetarlas y escucharlas', ['Burlarnos', 'Gritarles', 'Ignorarlas'], 'El respeto fortalece las relaciones.'),
  i('Una persona crece y cambia…', 'Durante toda su vida', ['Solo un día', 'Nunca', 'Solo en verano'], 'El cuerpo cambia con los años.'),
  i('Los abuelos pueden enseñarnos…', 'Historias y tradiciones', ['Nada', 'Solo a pelear', 'A no estudiar'], 'Tienen mucha experiencia.'),
  i('Compartir en familia ayuda a…', 'Sentirnos queridos', ['Estar solos', 'Pelear más', 'Enojarnos'], 'Nos da seguridad.'),
]);

const piel = banco([
  i('La piel sirve para…', 'Proteger el cuerpo', ['Respirar por ella solamente', 'Caminar', 'Pensar'], 'Es la capa que cubre y protege.'),
  i('¿Qué sentido está en toda la piel?', 'El tacto', ['La vista', 'El olfato', 'El gusto'], 'Con la piel sentimos frío, calor y texturas.'),
  i('¿Qué cuidado necesita la piel?', 'Bañarnos y usar protector solar', ['No bañarnos', 'Rascarnos fuerte', 'Dormir al sol'], 'Mantenerla limpia y protegida.'),
  i('Las personas tienen la piel…', 'De distintos colores', ['Todas igual', 'Siempre azul', 'Siempre verde'], 'Hay diversidad.'),
  i('La diversidad de la piel debemos…', 'Respetarla', ['Burlarnos', 'Esconderla', 'Cambiarla'], 'Todas las personas merecen respeto.'),
  i('Si te cortas la piel, debes…', 'Lavarte y avisar a un adulto', ['Echar tierra', 'Rascarte', 'Ignorarlo'], 'Hay que limpiar bien la herida.'),
  i('¿Qué protege la piel del sol?', 'El protector solar', ['La sal', 'El jabón', 'El agua fría'], 'Evita quemaduras.'),
  i('Cuando hace calor, la piel ayuda a enfriarnos con…', 'El sudor', ['La lluvia', 'El viento', 'La tos'], 'Sudar baja la temperatura.'),
]);

const plantasAnimales = banco([
  i('Las etapas de una planta son…', 'Semilla, brote, planta y flor o fruto', ['Huevo, larva y mariposa', 'Bebé y adulto', 'Día y noche'], 'Una planta germina, crece y da frutos.'),
  i('¿Qué necesita una semilla para germinar?', 'Agua, aire y calor', ['Dulces', 'Juguetes', 'Zapatos'], 'Son condiciones básicas.'),
  i('Una mariposa pasa por…', 'Huevo, oruga, crisálida y mariposa', ['Semilla y flor', 'Cría y adulto solamente', 'Hoja y tallo'], 'Su cambio se llama metamorfosis.'),
  i('Una rana pasa por…', 'Huevo, renacuajo y rana', ['Semilla y flor', 'Oruga y mariposa', 'Cachorro y adulto'], 'Los renacuajos viven en el agua.'),
  i('Un perro nace como…', 'Cachorro', ['Renacuajo', 'Oruga', 'Semilla'], 'Cachorro es la cría del perro.'),
  i('Los animales que nacen de huevos se llaman…', 'Ovíparos', ['Vivíparos', 'Plantas', 'Insectos solamente'], 'Ovíparo: de huevo.'),
  i('La cría de la gallina es…', 'El pollito', ['El renacuajo', 'El cachorro', 'La oruga'], 'Nace de un huevo.'),
  i('Para que una planta crezca bien necesita…', 'Luz solar y agua', ['Ruido', 'Sombra total', 'Hielo'], 'Hace fotosíntesis.'),
]);

const contagio = banco([
  i('El zancudo puede transmitir…', 'Dengue', ['Gripe', 'Caries', 'Quemaduras'], 'Se previene eliminando criaderos.'),
  i('¿Dónde se crían los zancudos?', 'En agua estancada', ['En el fuego', 'En el hielo', 'En el desierto'], 'Hay que vaciar recipientes.'),
  i('Para evitar zancudos, debemos…', 'Vaciar recipientes con agua', ['Dejar agua en cubetas', 'Tirar llantas al patio', 'Acumular botellas'], 'Así no hay criaderos.'),
  i('Para prevenir enfermedades de animales, debemos…', 'Lavarnos las manos después de tocarlos', ['Besar a los animales de la calle', 'Comer con las manos sucias', 'Tocar a todos los animales'], 'La higiene previene contagios.'),
  i('Las ratas y las moscas pueden…', 'Contaminar los alimentos', ['Limpiar la casa', 'Dar luz', 'Curar enfermedades'], 'Llevan microbios.'),
  i('Para evitar plagas, la basura debe…', 'Estar tapada y bien guardada', ['Estar en el patio abierta', 'Tirarse a la calle', 'Dejarse en el piso'], 'Evita atraer animales.'),
  i('Si un animal desconocido te muerde, debes…', 'Avisar a un adulto y lavar la herida', ['Esconderlo', 'No hacer nada', 'Seguir jugando'], 'Hay que recibir atención.'),
  i('Los animales domésticos deben ir al veterinario para…', 'Vacunarse y estar sanos', ['Jugar solamente', 'Aprender a hablar', 'Dormir'], 'Las vacunas previenen enfermedades.'),
]);

const agua = banco([
  i('El agua líquida que se calienta mucho se convierte en…', 'Vapor', ['Hielo', 'Tierra', 'Roca'], 'Se evapora.'),
  i('El agua líquida que se enfría mucho se convierte en…', 'Hielo', ['Vapor', 'Aire', 'Fuego'], 'Se solidifica.'),
  i('El hielo, al calentarse, se…', 'Derrite', ['Evapora de golpe', 'Congela más', 'Rompe'], 'Se funde y vuelve agua.'),
  i('¿Qué cambia el estado del agua en la naturaleza?', 'El calor del Sol', ['La luna', 'El viento frío solamente', 'La sombra'], 'El Sol calienta y evapora el agua.'),
  i('Las nubes se forman porque…', 'El vapor de agua sube y se junta', ['La tierra se seca', 'El viento las pinta', 'El hielo cae'], 'Vapor que se enfría.'),
  i('Los estados del agua son…', 'Sólido, líquido y gaseoso', ['Verde, azul y rojo', 'Día, noche y tarde', 'Frío, tibio y nada'], 'Hielo, agua y vapor.'),
  i('La ropa mojada se seca más rápido…', 'Al sol', ['En la sombra fría', 'En el refrigerador', 'Bajo la lluvia'], 'El calor evapora el agua.'),
  i('Cuando el vapor toca una superficie fría, se vuelve…', 'Gotitas de agua', ['Hielo seco', 'Humo', 'Fuego'], 'Se condensa.'),
]);

const maquinas = banco([
  i('Una máquina sirve para…', 'Facilitar el trabajo', ['Dificultar el trabajo', 'Dormir', 'Jugar solamente'], 'Hace más fácil una tarea.'),
  i('¿Cuál es una máquina simple?', 'La palanca', ['El helado', 'La nube', 'El árbol'], 'Ayuda a levantar peso.'),
  i('Un subibaja es un ejemplo de…', 'Palanca', ['Rampa', 'Rueda', 'Tornillo'], 'Tiene un punto de apoyo.'),
  i('Una rampa es un…', 'Plano inclinado', ['Imán', 'Circuito', 'Reloj'], 'Ayuda a subir cosas.'),
  i('La rueda sirve para…', 'Mover cosas con menos esfuerzo', ['Hacer sombra', 'Dar luz', 'Hacer ruido'], 'Facilita el movimiento.'),
  i('Un carro de supermercado tiene…', 'Ruedas', ['Alas', 'Hojas', 'Raíces'], 'Con ruedas se mueve fácil.'),
  i('Una tijera funciona como…', 'Palanca', ['Rampa', 'Pelota', 'Resorte'], 'Une dos palancas.'),
  i('Usar máquinas con cuidado sirve para…', 'Evitar accidentes', ['Romperlas', 'Gastar más', 'Hacer ruido'], 'La seguridad es importante.'),
]);

const climaPrev = banco([
  i('El pronóstico del tiempo dice…', 'Cómo estará el clima próximamente', ['Qué comimos ayer', 'Cuántos años tengo', 'Dónde está mi casa'], 'Ayuda a prepararnos.'),
  i('Si el pronóstico dice lluvia, llevamos…', 'Paraguas o impermeable', ['Gorra de playa', 'Bufanda', 'Sandalias solamente'], 'Nos protege del agua.'),
  i('Ante una inundación, debemos…', 'Seguir las indicaciones de las autoridades', ['Ir a ver el río', 'Jugar en el agua', 'Esconderse solos'], 'Se protege a la comunidad.'),
  i('Si hay temblor, debemos…', 'Protegernos debajo de una mesa fuerte o junto a una columna', ['Correr sin mirar', 'Subir al techo', 'Asomarnos a la ventana'], 'Mantener la calma ayuda.'),
  i('Para ayudar a personas afectadas por un evento natural podemos…', 'Donar alimentos o ropa', ['Burlarnos', 'Ignorarlas', 'Pedirles dinero'], 'La solidaridad ayuda.'),
  i('El Sol es…', 'Una estrella que da luz y calor', ['Un planeta', 'Un satélite', 'Una nube'], 'Es el centro del Sistema Solar.'),
  i('La Luna es…', 'El satélite de la Tierra', ['Una estrella', 'Un planeta', 'Un cometa'], 'Gira alrededor de la Tierra.'),
  i('La Tierra es un…', 'Planeta', ['Satélite', 'Estrella', 'Cometa'], 'Gira alrededor del Sol.'),
]);

/* ═══════════════════════════ ESTUDIOS SOCIALES ═══════════════════════════ */

const comunidad = banco([
  i('Una comunidad es…', 'Un grupo de personas que vive en un mismo lugar', ['Un tipo de clima', 'Un animal', 'Un mapa'], 'Los vecinos forman una comunidad.'),
  i('Una tradición es…', 'Una costumbre que se transmite en el tiempo', ['Una norma nueva', 'Un juguete', 'Una receta de hoy'], 'Pasa de generación en generación.'),
  i('Una tradición costarricense es…', 'El desfile de faroles', ['El carnaval de Brasil', 'La nieve en diciembre', 'El Halloween solamente'], 'Se celebra el 14 de setiembre.'),
  i('Mi cantón está dentro de mi…', 'Provincia', ['Distrito', 'Casa', 'Escuela'], 'Las provincias se dividen en cantones.'),
  i('Conocer las tradiciones de mi cantón ayuda a…', 'Valorar mi identidad', ['Olvidar mi historia', 'Aislarme', 'Cambiar de lugar'], 'Fortalece el sentido de pertenencia.'),
  i('Una comida típica de Costa Rica es…', 'El gallo pinto', ['La pizza', 'El sushi', 'La paella'], 'Es arroz con frijoles.'),
  i('Un baile típico de Costa Rica es…', 'El punto guanacasteco', ['El tango', 'El flamenco', 'El vals vienés'], 'Es el baile nacional.'),
  i('Para conocer las costumbres de mi cantón, puedo…', 'Preguntar a personas mayores', ['No preguntar', 'Adivinar', 'Ignorar'], 'Ellos conocen la historia local.'),
]);

const ruralUrbano = banco([
  i('Un espacio rural es…', 'Un lugar del campo, con fincas', ['Una zona con muchos edificios', 'Una ciudad grande', 'Un puerto internacional'], 'En el campo hay cultivos y animales.'),
  i('Un espacio urbano es…', 'Una ciudad o zona con muchas casas y edificios', ['Una finca de café', 'Un bosque', 'Un río'], 'En la ciudad hay comercios y calles.'),
  i('En el campo es común ver…', 'Cultivos y animales de granja', ['Edificios altos', 'Muchos semáforos', 'Centros comerciales'], 'La agricultura es típica.'),
  i('En la ciudad es común ver…', 'Calles, semáforos y tiendas', ['Fincas', 'Cultivos', 'Cascadas'], 'La ciudad tiene servicios.'),
  i('Una finca de café está en un espacio…', 'Rural', ['Urbano', 'Marino', 'Polar'], 'Es una zona de cultivo.'),
  i('Un supermercado está en un espacio…', 'Urbano', ['Rural', 'Selvático', 'De montaña'], 'Se ubica en zonas pobladas.'),
  i('Las personas del campo y de la ciudad…', 'Dependen unas de otras', ['No se necesitan', 'Son enemigas', 'No se conocen'], 'El campo produce alimentos y la ciudad los distribuye.'),
  i('Un ejemplo de servicio en la ciudad es…', 'Transporte público', ['Cultivar frijoles', 'Pescar en el río', 'Ordeñar vacas'], 'Facilita desplazarse.'),
]);

const participacion = banco([
  i('Un espacio recreativo es…', 'Un parque o una cancha', ['Una fábrica', 'Un banco', 'Un hospital'], 'Sirve para jugar y descansar.'),
  i('Un espacio cultural es…', 'Un museo o un teatro', ['Una gasolinera', 'Una carretera', 'Un taller'], 'Promueve arte y cultura.'),
  i('Un espacio deportivo es…', 'Un gimnasio o una cancha', ['Una iglesia', 'Una biblioteca', 'Un banco'], 'Se practican deportes.'),
  i('Un espacio religioso es…', 'Una iglesia', ['Un parque', 'Un museo', 'Una escuela'], 'Allí se realizan celebraciones religiosas.'),
  i('Un espacio ambiental es…', 'Un parque nacional', ['Un taller', 'Un banco', 'Un cine'], 'Protege la naturaleza.'),
  i('Participar en actividades de la comunidad ayuda a…', 'Convivir y aprender', ['Aislarnos', 'Pelear', 'Perder tiempo'], 'Fortalece la comunidad.'),
  i('Una biblioteca pública permite…', 'Leer y estudiar', ['Comprar zapatos', 'Plantar café', 'Pescar'], 'Es un espacio cultural.'),
  i('Los festivales comunales sirven para…', 'Compartir tradiciones', ['Ignorar la historia', 'Evitar a los vecinos', 'Cerrar escuelas'], 'Unen a la comunidad.'),
]);

const croquis = banco([
  i('Un croquis es…', 'Un dibujo sencillo de un lugar', ['Una foto familiar', 'Un cuento', 'Una receta'], 'Muestra dónde está cada cosa.'),
  i('Los puntos cardinales son…', 'Norte, sur, este y oeste', ['Arriba, abajo, izquierda y derecha', 'Rojo, azul, verde y amarillo', 'Lunes, martes, jueves y viernes'], 'Sirven para orientarse.'),
  i('El Sol sale por el…', 'Este', ['Oeste', 'Norte', 'Sur'], 'Sale por el este.'),
  i('El Sol se oculta por el…', 'Oeste', ['Este', 'Sur', 'Norte'], 'Se oculta por el oeste.'),
  i('Los dibujos o signos de un mapa se llaman…', 'Símbolos', ['Números', 'Rimas', 'Tablas'], 'La simbología representa lugares.'),
  i('En un croquis, un cuadrito con una cruz suele representar…', 'Un hospital o una clínica', ['Una escuela', 'Un parque', 'Una iglesia'], 'La cruz suele indicar salud.'),
  i('Para hacer un croquis de tu escuela debes…', 'Dibujar los lugares y poner símbolos', ['Escribir un cuento', 'Medir el cielo', 'Pintar de un solo color'], 'Se representan los lugares.'),
  i('Para orientarse, puedes usar…', 'Una brújula', ['Una balanza', 'Un termómetro', 'Un reloj de arena'], 'La brújula señala el norte.'),
]);

const seguridad = banco([
  i('Un semáforo en rojo significa…', 'Alto, no cruzar', ['Pasar rápido', 'Correr', 'Pasar si no hay carros'], 'Rojo es detenerse.'),
  i('El semáforo en verde para los carros significa…', 'Pueden avanzar', ['Detenerse', 'Retroceder', 'Parquearse'], 'Verde es seguir.'),
  i('Para cruzar la calle, debemos usar…', 'El paso peatonal o cebra', ['Cualquier lugar', 'Entre carros parqueados', 'Corriendo'], 'Es el lugar más seguro.'),
  i('Antes de cruzar, debemos…', 'Mirar a ambos lados', ['Cerrar los ojos', 'Correr', 'Mirar al suelo'], 'Es una norma de seguridad vial.'),
  i('Dentro de un carro, los niños deben usar…', 'El cinturón de seguridad', ['Nada', 'Gorra', 'Audífonos'], 'El cinturón protege.'),
  i('Si un desconocido te ofrece algo, debes…', 'Decir no y avisar a un adulto', ['Aceptarlo', 'Irte con él', 'Darle tus datos'], 'Tu seguridad es primero.'),
  i('Si te pierdes en la calle, debes…', 'Pedir ayuda a un policía o a un adulto de confianza', ['Irte con cualquiera', 'Esconderte', 'Correr sin rumbo'], 'Busca a una persona segura.'),
  i('Al ir en bicicleta, debes usar…', 'Casco', ['Gorra', 'Sombrero', 'Nada'], 'El casco protege la cabeza.'),
]);

const relieveCanton = banco([
  i('El relieve es…', 'Las formas de la superficie de la Tierra', ['El clima de un lugar', 'Las leyes', 'Los cultivos'], 'Incluye montañas, valles y llanuras.'),
  i('Una montaña es…', 'Una elevación grande del terreno', ['Una zona plana', 'Un hueco', 'Un río'], 'Es alta.'),
  i('Una llanura es…', 'Un terreno plano', ['Una montaña muy alta', 'Un volcán', 'Un mar'], 'Es una zona plana y extensa.'),
  i('Un valle es…', 'Un terreno bajo entre montañas', ['Una montaña', 'Un volcán', 'Una isla'], 'Es una depresión entre montañas.'),
  i('Un volcán es…', 'Una montaña por donde puede salir lava', ['Un valle seco', 'Un lago', 'Una isla'], 'Tiene un cráter.'),
  i('Un río es…', 'Una corriente natural de agua', ['Una montaña', 'Un camino', 'Un bosque'], 'Corre hacia el mar o un lago.'),
  i('Una playa es…', 'Una orilla de arena junto al mar', ['Un valle', 'Un volcán', 'Una colina'], 'Está en la costa.'),
  i('Describir el paisaje es…', 'Contar cómo se ve un lugar', ['Medirlo con regla', 'Pintarlo de un solo color', 'No mirarlo'], 'Se mencionan montañas, ríos y árboles.'),
]);

const escuelaParticipa = banco([
  i('Un gobierno estudiantil sirve para…', 'Que los estudiantes participen y opinen', ['Prohibir las clases', 'Cerrar la escuela', 'Cambiar horarios'], 'Representa a los estudiantes.'),
  i('Una banda estudiantil es un grupo que…', 'Toca instrumentos y participa en desfiles', ['Cocina', 'Repara carros', 'Pinta casas'], 'Es una actividad cultural.'),
  i('Un festival de la escuela puede incluir…', 'Bailes, canciones y teatro', ['Solo exámenes', 'Reuniones de adultos', 'Nada'], 'Son actividades culturales.'),
  i('Participar en un concurso de la escuela ayuda a…', 'Aprender y convivir', ['Pelear', 'Aislarse', 'Perder clase'], 'Fortalece habilidades.'),
  i('Una actividad deportiva escolar es…', 'Un campeonato de fútbol', ['Un examen', 'Una receta', 'Un cuento'], 'Promueve el deporte.'),
  i('En un campeonato, lo más importante es…', 'Jugar limpio y respetar', ['Ganar a toda costa', 'Hacer trampa', 'Insultar'], 'El respeto es un valor.'),
  i('Una elección en la escuela se hace…', 'Votando', ['Peleando', 'Gritando', 'Adivinando'], 'El voto es democrático.'),
  i('Mi escuela forma parte de mi…', 'Cantón', ['Mar', 'Planeta lejano', 'Río'], 'La escuela está en un cantón y un distrito.'),
]);

/* ═══════════════════════════ LISTA ═══════════════════════════ */

export const TEMAS_SEGUNDO: Tema[] = [
  tema('matematica', 'ordinales', '🥇', 'Números ordinales', 'Primero hasta vigésimo', ['ordinales', 'primero', 'segundo', 'tercero', 'decimo', 'vigesimo', 'posicion'], ordinales),
  tema('matematica', 'antecesor', '⏮️', 'Antecesor, sucesor y sucesiones', 'De 10 en 10 y de 100 en 100', ['antecesor', 'sucesor', 'sucesiones', 'de 10 en 10', 'de 100 en 100', 'antes', 'despues'], antecesor),
  tema('matematica', 'comparar', '⚖️', 'Comparar números hasta 999', 'Mayor, menor e igual', ['comparar', 'mayor', 'menor', 'igual', 'recta numerica', 'numeros'], comparar1000),
  tema('matematica', 'propiedades', '🧮', 'Propiedades y cálculo mental', 'Conmutativa, asociativa y estimar', ['propiedades', 'conmutativa', 'asociativa', 'calculo mental', 'estimar', 'suma'], propiedades),
  tema('matematica', 'multiplicacion', '✖️', 'Multiplicar con grupos', 'Sumas repetidas y grupos iguales', ['multiplicar', 'multiplicacion', 'grupos', 'suma repetida', 'veces'], multiplicacion),
  tema('matematica', 'geometria', '🔷', 'Líneas, figuras y cuerpos', 'Triángulos, cuadriláteros, cajas y esferas', ['geometria', 'lineas', 'horizontal', 'vertical', 'oblicua', 'triangulo', 'cuadrado', 'rectangulo', 'esfera', 'caja'], geometria),
  tema('matematica', 'medidas', '📏', 'Medidas y reloj', 'Longitud, peso, capacidad y tiempo', ['medidas', 'metro', 'centimetro', 'kilogramo', 'gramo', 'litro', 'reloj', 'horas', 'minutos'], medidas),
  tema('matematica', 'estadistica', '📊', 'Datos y probabilidad', 'Moda y qué tan probable es algo', ['estadistica', 'datos', 'moda', 'probabilidad', 'seguro', 'imposible', 'probable', 'cuadro de frecuencia'], estadistica),

  tema('espanol', 'sustantivos', '🏷️', 'Sustantivos comunes y propios', 'Nombrar personas, animales y cosas', ['sustantivos', 'comun', 'propio', 'mayuscula', 'nombres', 'gramatica'], sustantivos),
  tema('espanol', 'adjetivos', '🎨', 'Adjetivos', 'Cómo es algo o alguien', ['adjetivos', 'cualidades', 'describir', 'concordancia', 'gramatica'], adjetivos),
  tema('espanol', 'verbos', '🏃', 'Verbos: pasado, presente y futuro', 'Acciones y tiempo', ['verbos', 'acciones', 'pasado', 'presente', 'futuro', 'conjugar', 'gramatica'], verbos),
  tema('espanol', 'genero', '👫', 'Femenino y masculino', 'Concordancia con artículos y adjetivos', ['genero', 'femenino', 'masculino', 'articulos', 'concordancia', 'la', 'el'], genero),
  tema('espanol', 'puntuacion', '❓', 'Mayúsculas, punto, coma y signos', 'Escribir con orden', ['puntuacion', 'punto', 'coma', 'interrogacion', 'exclamacion', 'mayuscula', 'signos'], puntuacion),
  tema('espanol', 'textos', '📖', 'Cuentos, recetas, cartas y avisos', 'Tipos de textos sencillos', ['cuento', 'receta', 'carta', 'aviso', 'descripcion', 'textos', 'escribir'], textos),
  tema('espanol', 'ortografia', '🔡', 'Ortografía: mb, mp, g/j, ll', 'Normas para escribir bien', ['ortografia', 'mb', 'mp', 'ge', 'gi', 'je', 'ji', 'll', 'rr'], ortografia),
  tema('espanol', 'sinonimos', '🔄', 'Sinónimos y orden alfabético', 'Palabras parecidas y diccionario', ['sinonimos', 'diccionario', 'orden alfabetico', 'abecedario', 'vocabulario'], sinonimosDicc),

  tema('ciencias', 'desarrollo', '🧒', 'Etapas de la vida y buenas relaciones', 'Cómo crecemos y convivimos', ['etapas', 'crecer', 'bebe', 'ninez', 'adolescencia', 'adultos', 'abuelos', 'familia', 'relaciones'], desarrollo),
  tema('ciencias', 'piel', '🖐️', 'La piel', 'Funciones, cuidado y diversidad', ['piel', 'tacto', 'proteger', 'sol', 'diversidad', 'cuidado', 'sudor'], piel),
  tema('ciencias', 'plantas-animales', '🌱', 'Cómo crecen plantas y animales', 'Etapas de desarrollo', ['plantas', 'animales', 'semilla', 'germinar', 'mariposa', 'rana', 'cachorro', 'ovíparos', 'ciclo de vida'], plantasAnimales),
  tema('ciencias', 'contagio', '🦟', 'Animales y enfermedades', 'Cómo prevenir contagios', ['zancudo', 'dengue', 'plagas', 'prevencion', 'enfermedades', 'animales', 'higiene', 'vacunas'], contagio),
  tema('ciencias', 'agua', '💧', 'El agua cambia de estado', 'Sólido, líquido y gaseoso', ['agua', 'evaporar', 'hielo', 'vapor', 'nubes', 'estados', 'condensar'], agua),
  tema('ciencias', 'maquinas', '⚙️', 'Máquinas simples', 'Palanca, rampa y rueda', ['maquinas', 'palanca', 'rampa', 'rueda', 'plano inclinado', 'tijera', 'subibaja'], maquinas),
  tema('ciencias', 'clima-prev', '🌦️', 'Clima, prevención y astros', 'Pronóstico, emergencias, Sol y Luna', ['clima', 'pronostico', 'lluvia', 'inundacion', 'temblor', 'sol', 'luna', 'tierra', 'ayuda'], climaPrev),

  tema('sociales', 'comunidad', '🏘️', 'La comunidad de mi cantón', 'Costumbres y tradiciones', ['comunidad', 'canton', 'tradiciones', 'costumbres', 'faroles', 'gallo pinto', 'punto guanacasteco'], comunidad),
  tema('sociales', 'rural-urbano', '🌾', 'Campo y ciudad', 'Espacios rurales y urbanos', ['rural', 'urbano', 'campo', 'ciudad', 'fincas', 'comercios', 'servicios'], ruralUrbano),
  tema('sociales', 'participacion', '🎭', 'Espacios de participación', 'Recreativos, culturales y religiosos', ['participacion', 'recreativo', 'cultural', 'deportivo', 'religioso', 'ambiental', 'parque', 'museo', 'iglesia'], participacion),
  tema('sociales', 'croquis', '🗺️', 'Croquis y símbolos', 'Dibujar y leer un croquis', ['croquis', 'simbolos', 'simbologia', 'mapa', 'norte', 'sur', 'este', 'oeste', 'brujula'], croquis),
  tema('sociales', 'seguridad', '🚦', 'Seguridad personal y vial', 'Cruzar y cuidarnos', ['seguridad', 'semaforo', 'cebra', 'cruzar', 'cinturon', 'bicicleta', 'casco', 'desconocidos'], seguridad),
  tema('sociales', 'relieve', '⛰️', 'Relieve de mi cantón', 'Montañas, valles, llanuras y ríos', ['relieve', 'montana', 'llanura', 'valle', 'volcan', 'rio', 'playa', 'paisaje'], relieveCanton),
  tema('sociales', 'escuela-participa', '🏫', 'Participar en mi escuela', 'Gobierno estudiantil, festivales y deportes', ['gobierno estudiantil', 'banda', 'festival', 'concurso', 'deportes', 'votar', 'escuela', 'participar'], escuelaParticipa),
];

export const LECCIONES_SEGUNDO: Record<string, Leccion> = {
  'm2-ordinales': L('Los ordinales indican el lugar en un orden: primero, segundo, tercero… hasta vigésimo.', ['10.º décimo, 12.º decimosegundo, 20.º vigésimo.', 'Si eres el quinto, hay cuatro personas antes.', 'El último de una fila de 8 es el octavo.'], 'Ordena cinco juguetes y di la posición de cada uno.'),
  'm2-antecesor': L('El antecesor de un número es el que va antes y el sucesor es el que va después. Las sucesiones suben o bajan siguiendo una regla.', ['Antecesor de 500: 499. Sucesor de 500: 501.', 'De 10 en 10: 120, 130, 140.', 'De 100 en 100: 200, 300, 400.'], 'Cuenta de 10 en 10 desde 50 hasta 200.'),
  'm2-comparar': L('Comparamos números de tres cifras empezando por las centenas, luego decenas y unidades. Usamos <, > o =.', ['Primero mira las centenas.', '345 < 351 porque tiene menos decenas.', 'Si todas las cifras son iguales, los números son iguales.'], 'Escribe tres números de tres cifras y ordénalos de menor a mayor.'),
  'm2-propiedades': L('Al sumar podemos cambiar el orden o agrupar de otra manera sin cambiar el resultado. También podemos estimar y revisar si un resultado tiene sentido.', ['Conmutativa: 3 + 5 = 5 + 3.', 'Asociativa: (2 + 3) + 4 = 2 + (3 + 4).', 'Cálculo mental: 40 + 30 = 70 (4 decenas + 3 decenas).'], 'Suma mentalmente 20 + 50, 30 + 40 y 60 + 10.'),
  'm2-multiplicacion': L('Multiplicar es sumar el mismo número varias veces o contar grupos iguales.', ['3 + 3 + 3 + 3 = 4 × 3 = 12.', '4 bolsas con 5 manzanas: 4 × 5 = 20.', 'Las tablas ayudan a calcular más rápido.'], 'Arma 3 grupos de 4 tapitas y cuenta cuántas hay en total.'),
  'm2-geometria': L('Hay líneas horizontales, verticales y oblicuas. Las figuras tienen lados y vértices; los cuerpos ocupan espacio.', ['Triángulo: 3 lados. Cuadrado: 4 lados iguales. Rectángulo: 4 lados con opuestos iguales.', 'Una caja es un prisma; una pelota, una esfera.', 'Una regla ayuda a trazar líneas rectas.'], 'Busca en casa un objeto con forma de caja y otro con forma de esfera.'),
  'm2-medidas': L('Medimos longitud (m y cm), peso (kg y g), capacidad (litros) y tiempo (horas y minutos).', ['1 m = 100 cm; 1 kg = 1 000 g.', 'Media hora son 30 minutos; un cuarto de hora, 15.', 'En punto, el minutero marca el 12.'], 'Mide con una regla tu cuaderno en centímetros.'),
  'm2-estadistica': L('Recogemos datos observando o preguntando y los organizamos en cuadros. La moda es el dato que más se repite.', ['Datos cualitativos: colores, sabores. Cuantitativos: edades, números.', 'Seguro, probable e imposible indican qué tan fácil es que algo suceda.', 'Lanzar una moneda es aleatorio.'], 'Pregunta a 8 personas su color favorito y busca la moda.'),

  'e2-sustantivos': L('Los sustantivos nombran personas, animales y cosas. Los propios nombran algo único y llevan mayúscula; los comunes nombran en general.', ['Común: perro, ciudad, río.', 'Propio: Pedro, San José, Costa Rica.', 'Los nombres propios siempre llevan mayúscula.'], 'Escribe cinco sustantivos comunes y cinco propios de tu comunidad.'),
  'e2-adjetivos': L('Los adjetivos dicen cómo es algo. Deben concordar con el sustantivo en género y número.', ['La flor roja; los zapatos nuevos.', 'Alto y bajo son opuestos.', 'Un adjetivo puede decir color, tamaño o sabor.'], 'Describe tu mascota o tu comida favorita con tres adjetivos.'),
  'e2-verbos': L('Los verbos expresan acciones. Pueden estar en pasado, presente o futuro.', ['Ayer jugué (pasado).', 'Hoy juego (presente).', 'Mañana jugaré (futuro).'], 'Cuenta algo que hiciste ayer, algo que haces hoy y algo que harás mañana.'),
  'e2-genero': L('Las palabras tienen género (masculino o femenino) y concuerdan con el artículo y el adjetivo.', ['niño → niña; profesor → profesora.', 'El libro, la mesa.', 'La casa blanca; los perros pequeños.'], 'Cambia al femenino: gato, hermano, vecino.'),
  'e2-puntuacion': L('Usamos mayúscula al inicio, punto al final, coma para separar y signos para preguntar o exclamar.', ['¿Cómo te llamas?', '¡Qué bonito!', 'Compré manzanas, peras y uvas.'], 'Escribe una pregunta, una exclamación y una lista con comas.'),
  'e2-textos': L('Hay cuentos, recetas, cartas, avisos y descripciones. Cada uno tiene su forma.', ['Cuento: inicio, desarrollo y final.', 'Receta: ingredientes y pasos.', 'Carta: saludo, mensaje, despedida y firma.'], 'Escribe una carta corta a alguien que quieras.'),
  'e2-ortografia': L('Algunas normas: m antes de b y p; ge y gi con g; je y ji con j; ll y rr.', ['bombero, campo.', 'girasol, jirafa.', 'llave, perro.'], 'Escribe cinco palabras con mb o mp.'),
  'e2-sinonimos': L('Los sinónimos son palabras con significado parecido. En el diccionario las palabras están en orden alfabético.', ['Grande – enorme; bonito – hermoso.', 'Árbol va antes que mesa.', 'Busca la primera letra para encontrar una palabra.'], 'Busca tres palabras en un diccionario y cuenta qué letra va primero.'),

  'c2-desarrollo': L('Las personas pasan por etapas: bebé, niñez, adolescencia, adultez y vejez. Las buenas relaciones nos ayudan a estar sanos.', ['Respeta y escucha a personas de todas las edades.', 'Los abuelos comparten historias.', 'La familia unida cuida la salud.'], 'Pregunta a un adulto cómo era cuando tenía tu edad.'),
  'c2-piel': L('La piel protege el cuerpo y nos permite sentir. Debemos cuidarla y respetar la diversidad de colores.', ['Báñate y usa protector solar.', 'Si te cortas, lava la herida y avisa a un adulto.', 'Todas las personas merecen respeto.'], 'Toca tres objetos y describe cómo los sientes.'),
  'c2-plantas-animales': L('Las plantas y los animales cambian a lo largo de su vida.', ['Planta: semilla, brote, planta, flor o fruto.', 'Mariposa: huevo, oruga, crisálida, mariposa.', 'Rana: huevo, renacuajo, rana.'], 'Siembra una semilla y anota cómo cambia en una semana.'),
  'c2-contagio': L('Algunos animales pueden transmitir enfermedades. Podemos prevenirlas con higiene y orden.', ['Vacía recipientes con agua para evitar zancudos.', 'Lávate las manos después de tocar animales.', 'Guarda la basura bien tapada.'], 'Revisa tu casa y busca lugares donde se acumule agua.'),
  'c2-agua': L('El agua puede ser sólido (hielo), líquido o gas (vapor). El calor del Sol cambia su estado.', ['Calor: el agua se evapora.', 'Frío: el agua se vuelve hielo.', 'Al enfriarse, el vapor forma nubes y gotas.'], 'Pon un hielo al sol y observa qué pasa.'),
  'c2-maquinas': L('Las máquinas simples facilitan el trabajo: palanca, rampa y rueda.', ['Subibaja y tijera son palancas.', 'La rampa es un plano inclinado.', 'La rueda facilita mover cosas.'], 'Busca en casa tres máquinas simples.'),
  'c2-clima-prev': L('El pronóstico ayuda a prepararnos. El Sol es una estrella; la Tierra es un planeta y la Luna, su satélite.', ['Con lluvia, lleva paraguas.', 'En emergencias, sigue las indicaciones de las autoridades.', 'Ayudar a quienes sufren un evento natural es solidaridad.'], 'Mira el pronóstico de hoy y di cómo debes vestirte.'),

  's2-comunidad': L('Mi comunidad está en un cantón. Tiene costumbres y tradiciones que nos identifican.', ['Una tradición pasa de generación en generación.', 'El gallo pinto y el desfile de faroles son tradiciones.', 'Preguntar a personas mayores ayuda a conocerlas.'], 'Cuéntale a tu familia una tradición de tu cantón.'),
  's2-rural-urbano': L('Hay espacios rurales (campo) y urbanos (ciudad), con características distintas que se complementan.', ['Campo: fincas, cultivos y animales.', 'Ciudad: calles, edificios y tiendas.', 'El campo produce alimentos y la ciudad los distribuye.'], 'Escribe dos cosas que hay en el campo y dos de la ciudad.'),
  's2-participacion': L('En mi cantón hay espacios recreativos, culturales, deportivos, religiosos y ambientales donde participamos.', ['Parque: recreativo. Museo: cultural.', 'Cancha: deportivo. Iglesia: religioso.', 'Participar fortalece la comunidad.'], 'Nombra un espacio de cada tipo en tu comunidad.'),
  's2-croquis': L('Un croquis es un dibujo sencillo de un lugar con símbolos. Los puntos cardinales ayudan a orientarnos.', ['El Sol sale por el este y se oculta por el oeste.', 'La brújula señala el norte.', 'Los símbolos representan lugares.'], 'Dibuja un croquis de tu escuela o tu cuadra.'),
  's2-seguridad': L('Cuidarnos en la calle es importante: semáforo, paso peatonal, cinturón y casco.', ['Rojo: alto. Verde: avanzar.', 'Mira a ambos lados antes de cruzar.', 'Si un desconocido te ofrece algo, di que no y avisa a un adulto.'], 'Practica con un adulto cómo cruzar una calle de forma segura.'),
  's2-relieve': L('El relieve son las formas de la tierra: montañas, valles, llanuras, volcanes, ríos y playas.', ['Montaña: elevación. Llanura: terreno plano.', 'Valle: terreno bajo entre montañas.', 'Describir un paisaje es contar cómo se ve.'], 'Dibuja el paisaje que ves desde tu ventana.'),
  's2-escuela-participa': L('En la escuela participamos en actividades culturales, deportivas y académicas, y elegimos representantes.', ['El gobierno estudiantil representa a los estudiantes.', 'En los campeonatos jugamos limpio.', 'La escuela es parte de mi cantón.'], 'Piensa en una actividad escolar en la que te gustaría participar.'),
};
