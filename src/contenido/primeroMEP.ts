import type { Materia, Tema } from './tipos';
import { armar, banco, item as i, type ItemBanco } from './ayudas';
import { elegir, entero, mezclar, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Temas de 1.º grado agregados al revisar los programas de estudio del MEP
 * (Matemática: conocimientos básicos y relaciones y álgebra; Español del I Nivel;
 * Ciencias y Estudios Sociales y Educación Cívica).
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
  return { id: `${PREFIJO[materia]}1-${clave}`, grado: 1, materia, emoji, nombre, descripcion, palabras, crear };
}

const desdeBanco = (items: ItemBanco[], rng: Rng) => {
  const it = elegir(rng, items);
  return armar(rng, it.p, it.c, it.x, it.e);
};

/* ═══════════════════════════ MATEMÁTICA ═══════════════════════════ */

const tamano = banco([
  i('¿Cuál es más grande?', 'El elefante', ['La hormiga', 'El ratón', 'La mariposa'], 'El elefante es el más grande.'),
  i('¿Cuál es más pequeño?', 'La hormiga', ['El caballo', 'La vaca', 'El elefante'], 'La hormiga es muy pequeña.'),
  i('Un lápiz largo y uno corto. ¿Cuál es más largo?', 'El lápiz largo', ['El lápiz corto', 'Los dos iguales', 'Ninguno'], 'Largo quiere decir de más longitud.'),
  i('Una torre de 5 bloques y otra de 3 bloques. ¿Cuál es más alta?', 'La de 5 bloques', ['La de 3 bloques', 'Son iguales', 'Ninguna'], 'Tiene más bloques.'),
  i('Dos cintas miden lo mismo. ¿Cómo son?', 'Igual de largas', ['Una más larga', 'Una más corta', 'No se sabe'], 'Miden lo mismo.'),
  i('¿Qué palabra significa lo contrario de "ancho"?', 'Angosto', ['Alto', 'Largo', 'Grueso'], 'Ancho y angosto son opuestos.'),
  i('Un libro grueso y uno delgado. ¿Cuál tiene más espesor?', 'El grueso', ['El delgado', 'Los dos igual', 'Ninguno'], 'Grueso es de más espesor.'),
  i('Ordena de menor a mayor tamaño:', 'Hormiga, gato, caballo', ['Caballo, gato, hormiga', 'Gato, caballo, hormiga', 'Caballo, hormiga, gato'], 'Del más pequeño al más grande.'),
]);

const ubicacion = banco([
  i('Una pelota está sobre la mesa. ¿Dónde está?', 'Arriba de la mesa', ['Debajo de la mesa', 'Dentro de la mesa', 'Lejos de la mesa'], 'Sobre es arriba.'),
  i('Un gato está debajo de la silla. ¿Dónde está?', 'Abajo de la silla', ['Arriba de la silla', 'Delante de ti', 'Dentro del cuarto de al lado'], 'Debajo es abajo.'),
  i('Un lápiz está dentro de la mochila. ¿Dónde está?', 'Adentro', ['Afuera', 'Arriba de la casa', 'Lejos'], 'Dentro es adentro.'),
  i('Una niña está afuera del salón. ¿Dónde está?', 'Fuera del salón', ['Dentro del salón', 'Debajo del salón', 'Arriba del salón'], 'Afuera es fuera.'),
  i('Tienes una mano izquierda y otra…', 'Derecha', ['Arriba', 'Atrás', 'Del medio'], 'Tenemos mano izquierda y mano derecha.'),
  i('Una silla está al lado de la mesa. ¿Cómo está?', 'Junto a la mesa', ['Debajo de la mesa', 'Lejos de la mesa', 'Dentro de la mesa'], 'Al lado es junto a.'),
  i('Un niño está entre dos amigos. ¿Dónde está?', 'En medio', ['Adelante', 'Atrás', 'Afuera'], 'Entre dos es en medio.'),
  i('En una fila, ¿quién está adelante?', 'El primero', ['El último', 'El del medio', 'El que se fue'], 'El que está al frente es el primero.'),
  i('En una fila, ¿quién está atrás?', 'El último', ['El primero', 'El segundo', 'Ninguno'], 'El último está al final.'),
]);

const cantidad = banco([
  i('Hay 5 manzanas y 2 peras. ¿Qué hay más?', 'Manzanas', ['Peras', 'Igual cantidad', 'Ninguna'], '5 es mayor que 2.'),
  i('Hay 3 gatos y 3 perros. ¿Qué hay?', 'Igual cantidad', ['Más gatos', 'Más perros', 'Ninguno'], 'Hay 3 de cada uno.'),
  i('Tienes una caja vacía. ¿Cuántos juguetes tiene?', 'Ninguno', ['Todos', 'Muchos', 'Alguno'], 'Vacía quiere decir sin nada.'),
  i('Hay 1 flor en el florero. ¿Cuántas flores hay?', 'Una', ['Ninguna', 'Muchas', 'Todas'], 'Una es 1.'),
  i('Si juntas muchas piedras y poquitas hojas, ¿qué hay poco?', 'Hojas', ['Piedras', 'Nada', 'Todo'], 'Hay pocas hojas.'),
  i('Dos grupos se unen uno a uno con líneas y sobra un objeto. ¿Qué grupo tiene más?', 'El que tiene un objeto que sobra', ['El que no sobra', 'Los dos igual', 'Ninguno'], 'Si sobra uno, tiene más.'),
  i('Tengo 4 galletas y tú 6. ¿Quién tiene menos?', 'Yo', ['Tú', 'Igual', 'Nadie'], '4 es menor que 6.'),
  i('Si todos los niños traen su lápiz, ¿cuántos no traen?', 'Ninguno', ['Alguno', 'Todos', 'Pocos'], 'Todos traen, ninguno falta.'),
]);

const contar100 = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const n = entero(rng, 1, 98);
    return armar(rng, `¿Qué número va después del ${n}?`, String(n + 1), [n - 1, n + 2, n + 10, n].map(String), `Después del ${n} sigue el ${n + 1}.`);
  }
  if (modo === 1) {
    const n = entero(rng, 2, 99);
    return armar(rng, `¿Qué número va antes del ${n}?`, String(n - 1), [n + 1, n - 2, n - 10, n].map(String), `Antes del ${n} está el ${n - 1}.`);
  }
  const n = entero(rng, 2, 98);
  return armar(rng, `¿Qué número va entre ${n - 1} y ${n + 1}?`, String(n), [n - 2, n + 2, n + 10, n - 10].map(String), `Entre ${n - 1} y ${n + 1} está el ${n}.`);
};

const igualdad = (rng: Rng) => {
  if (rng() < 0.5) {
    const a = entero(rng, 1, 9);
    const b = entero(rng, 1, 9);
    const c = entero(rng, 1, 9);
    const s = a + b;
    const d = s - c;
    if (d < 0 || d > 20) return igualdad(rng);
    return armar(rng, `¿Qué número completa? ${a} + ${b} = ${c} + __`, String(d), [d + 1, d - 1, d + 2, s].map(String).filter((x) => Number(x) >= 0), `${a} + ${b} = ${s}, y ${c} + ${d} también da ${s}.`);
  }
  return desdeBanco(
    [
      i('El signo "=" significa…', 'Es igual a', ['Es mayor que', 'Es menor que', 'Se resta'], 'Muestra que dos cantidades valen lo mismo.'),
      i('¿Cuál es cierta?', '5 = 5', ['5 = 6', '3 = 4', '2 = 9'], 'Los dos lados valen lo mismo.'),
      i('¿Cuál es cierta?', '2 + 3 = 5', ['2 + 3 = 6', '2 + 3 = 4', '2 + 3 = 7'], '2 + 3 da 5.'),
      i('¿Cuál NO es cierta?', '4 + 1 = 6', ['4 + 1 = 5', '3 + 2 = 5', '5 = 5'], '4 + 1 da 5, no 6.'),
    ],
    rng,
  );
};

const sucesiones = (rng: Rng) => {
  const d = elegir(rng, [1, 2, 5, 10]);
  const ini = entero(rng, 0, 20);
  const sec = Array.from({ length: 4 }, (_, k) => ini + d * k);
  const sig = ini + d * 4;
  return armar(rng, `¿Qué número sigue? ${sec.join(', ')}, …`, String(sig), [sig + d, sig - d, sig + 1, sig + 2].map(String), `Sube de ${d} en ${d}: sigue el ${sig}.`);
};

const problemas = (rng: Rng) => {
  if (rng() < 0.5) {
    const a = entero(rng, 2, 10);
    const b = entero(rng, 2, 10);
    const [cosa, cuant] = elegir(rng, [['manzanas', 'Cuántas'], ['carritos', 'Cuántos'], ['globos', 'Cuántos'], ['lápices', 'Cuántos']]);
    return armar(rng, `Tengo ${a} ${cosa} y me regalan ${b} más. ¿${cuant} tengo ahora?`, String(a + b), [a + b + 1, a + b - 1, a, b].map(String), `${a} + ${b} = ${a + b}.`);
  }
  const a = entero(rng, 6, 18);
  const b = entero(rng, 1, a - 1);
  const [cosa, cuant] = elegir(rng, [['galletas', 'Cuántas'], ['dulces', 'Cuántos'], ['estampillas', 'Cuántas'], ['bolitas', 'Cuántas']]);
  return armar(rng, `Tenía ${a} ${cosa} y regalé ${b}. ¿${cuant} me quedan?`, String(a - b), [a - b + 1, a - b - 1, a + b, b].map(String), `${a} − ${b} = ${a - b}.`);
};

/* ═══════════════════════════ ESPAÑOL ═══════════════════════════ */

const vocales = banco([
  i('¿Cuáles son las vocales?', 'a, e, i, o, u', ['b, c, d, f, g', 'm, n, p, q, r', 'x, y, z, w, v'], 'Son cinco.'),
  i('¿Con qué vocal empieza "avión"?', 'a', ['e', 'i', 'o'], 'Avión empieza con a.'),
  i('¿Con qué vocal empieza "iglesia"?', 'i', ['a', 'o', 'u'], 'Iglesia empieza con i.'),
  i('¿Con qué vocal empieza "uva"?', 'u', ['a', 'e', 'o'], 'Uva empieza con u.'),
  i('¿Qué vocal falta? p_la (para cavar)', 'a', ['e', 'i', 'u'], 'Es "pala".'),
  i('¿Qué vocal falta? p_lo (de la cabeza)', 'e', ['a', 'i', 'u'], 'Es "pelo".'),
  i('¿Qué vocal falta? l_na (en el cielo)', 'u', ['a', 'e', 'i'], 'Es "luna".'),
  i('¿Cuántas vocales tiene la palabra "casa"?', '2', ['3', '4', '1'], 'Tiene dos a.'),
  i('¿Qué palabra tiene todas las vocales?', 'murciélago', ['casa', 'sol', 'pan'], 'Tiene a, e, i, o y u.'),
]);

const rimas = banco([
  i('¿Qué palabra rima con "gato"?', 'pato', ['perro', 'casa', 'sol'], 'Gato y pato terminan igual.'),
  i('¿Qué palabra rima con "sol"?', 'farol', ['luna', 'casa', 'pez'], 'Terminan en -ol.'),
  i('¿Qué palabra rima con "casa"?', 'masa', ['mesa', 'sopa', 'pelo'], 'Terminan en -asa.'),
  i('¿Qué palabra rima con "pan"?', 'tan', ['pie', 'sal', 'luz'], 'Terminan en -an.'),
  i('¿Con qué sonido empieza "mesa"?', 'm', ['s', 'e', 'a'], 'La primera letra es m.'),
  i('¿Con qué sonido termina "sol"?', 'l', ['s', 'o', 'a'], 'La última letra es l.'),
  i('¿Qué palabra empieza igual que "mono"?', 'mesa', ['sapo', 'luna', 'pato'], 'Las dos empiezan con m.'),
  i('¿Qué palabra termina igual que "león"?', 'balón', ['luna', 'gato', 'casa'], 'Terminan en -ón.'),
]);

const alfabeto = banco([
  i('¿Qué letra va después de la "a" en el abecedario?', 'b', ['c', 'd', 'z'], 'El orden empieza a, b, c.'),
  i('¿Qué letra va antes de la "d"?', 'c', ['b', 'e', 'f'], 'Orden: b, c, d.'),
  i('¿Cuál palabra va primero en orden alfabético?', 'ardilla', ['mono', 'sapo', 'zorro'], 'Empieza con a.'),
  i('¿Cuál palabra va última en orden alfabético?', 'zorro', ['abeja', 'gato', 'oso'], 'Empieza con z.'),
  i('¿Cuál es la primera letra del abecedario?', 'a', ['b', 'z', 'm'], 'El abecedario empieza con a.'),
  i('¿Cuál es la última letra del abecedario?', 'z', ['a', 'y', 'x'], 'El abecedario termina con z.'),
  i('Ordena alfabéticamente:', 'cama, dado, foca', ['foca, dado, cama', 'dado, cama, foca', 'cama, foca, dado'], 'c, d, f.'),
  i('¿Dónde buscas el significado de una palabra?', 'En el diccionario', ['En el calendario', 'En el mapa', 'En el reloj'], 'Las palabras están en orden alfabético.'),
]);

const caQue = banco([
  i('Completa: __sa (donde vivimos)', 'ca', ['que', 'qui', 'ci'], 'Es "casa".'),
  i('Completa: __so (se hace con leche)', 'que', ['ca', 'qui', 'co'], 'Es "queso".'),
  i('Completa: __ballo (animal que relincha)', 'ca', ['que', 'qui', 'cu'], 'Es "caballo".'),
  i('Completa: __mino (por donde caminas)', 'ca', ['que', 'qui', 'ci'], 'Es "camino".'),
  i('Completa: __tarra (instrumento de música)', 'gui', ['ga', 'gue', 'go'], 'Es "guitarra".'),
  i('Completa: __to (animal que maúlla)', 'ga', ['gue', 'gui', 'qui'], 'Es "gato".'),
  i('Completa: __rra (lucha entre países)', 'gue', ['ga', 'gui', 'go'], 'Es "guerra".'),
  i('Completa: __na (donde duerme un bebé)', 'cu', ['qui', 'que', 'ca'], 'Es "cuna".'),
]);

const ortografia = banco([
  i('Para el vehículo, ¿cuál se escribe bien?', 'carro', ['caro', 'karro', 'carrro'], 'Entre vocales la rr suena fuerte.'),
  i('¿Cuál está bien escrita?', 'campo', ['canpo', 'canpó', 'campó'], 'Antes de p se escribe m.'),
  i('¿Cuál está bien escrita?', 'bombero', ['bonbero', 'bonvero', 'bomvero'], 'Antes de b se escribe m.'),
  i('Para el animal que ladra, ¿cuál se escribe bien?', 'perro', ['pero', 'perrro', 'peerro'], 'Para el animal se escribe rr.'),
  i('¿Cuál va con mayúscula?', 'María', ['mesa', 'perro', 'casa'], 'Los nombres propios llevan mayúscula.'),
  i('¿Cómo empieza una oración?', 'Con mayúscula', ['Con punto', 'Con coma', 'Con minúscula siempre'], 'La primera letra va en mayúscula.'),
  i('¿Cómo termina una oración?', 'Con punto', ['Con mayúscula', 'Con coma siempre', 'Sin nada'], 'El punto final cierra la oración.'),
  i('¿Cuál está bien escrita?', 'jugaba', ['jugava', 'jugabva', 'juguaba'], 'Los verbos en -aba se escriben con b.'),
]);

const oraciones = banco([
  i('¿Cuál es una oración?', 'El gato duerme.', ['gato duerme el', 'El gato', 'Duerme'], 'Una oración dice algo completo.'),
  i('Ordena: "casa Mi grande es".', 'Mi casa es grande.', ['Casa mi grande es.', 'Es mi casa grande la.', 'Grande es mi.'], 'El orden hace que tenga sentido.'),
  i('¿Qué oración está bien escrita?', 'Ana come pan.', ['ana come pan', 'Ana come pan', 'ana come pan.'], 'Mayúscula al inicio y punto al final.'),
  i('Une con una palabra de enlace: "Me gusta jugar ___ leer."', 'y', ['pero siempre', 'aunque no', 'del'], 'La y une dos acciones.'),
  i('¿Cuántas palabras tiene "El sol brilla"?', '3', ['2', '4', '1'], 'El / sol / brilla.'),
  i('¿Qué palabra completa? "La niña ___ en el parque."', 'juega', ['mesa', 'azul', 'tres'], 'Hace falta una acción.'),
  i('En "Yo leo un libro", ¿cuál palabra es la acción?', 'leo', ['libro', 'un', 'Yo'], 'Leo dice lo que hago.'),
  i('Un mensaje corto para avisar algo es…', 'Una nota', ['Un mapa', 'Un cuento largo', 'Una receta'], 'Sirve para comunicar algo breve.'),
]);

const consignas = banco([
  i('La maestra dice: "Abran el cuaderno". ¿Qué haces?', 'Abro el cuaderno', ['Lo cierro', 'Lo guardo', 'Me paro'], 'Sigues la instrucción.'),
  i('Un cartel que dice "SILENCIO" te pide…', 'No hacer ruido', ['Gritar', 'Cantar', 'Correr'], 'Los carteles dan mensajes.'),
  i('Un cartel con una flecha ➡️ y la palabra SALIDA indica…', 'Por dónde salir', ['Dónde dormir', 'Dónde comer', 'Dónde jugar'], 'Muestra el camino para salir.'),
  i('Para pedir algo con respeto decimos…', 'Por favor', ['Dame ya', 'No quiero', 'Tú'], 'Es una fórmula de cortesía.'),
  i('Cuando alguien te ayuda, dices…', 'Gracias', ['Nada', 'Adiós', 'No'], 'Agradecer es de buena educación.'),
  i('Para saludar por la mañana decimos…', 'Buenos días', ['Buenas noches', 'Hasta luego', 'Provecho'], 'Se dice en la mañana.'),
  i('Para escuchar bien, ¿qué haces?', 'Callo y pongo atención', ['Hablo con otro', 'Juego', 'Me levanto'], 'Escuchar es atender.'),
  i('Antes de hablar en clase, ¿qué haces?', 'Levanto la mano', ['Grito', 'Me paro y camino', 'Salgo'], 'Es una norma de convivencia.'),
]);

/* ═══════════════════════════ CIENCIAS ═══════════════════════════ */

const higiene = banco([
  i('¿Cuándo debes lavarte las manos?', 'Antes de comer y después de ir al baño', ['Solo cuando quieres', 'Nunca', 'Solo los domingos'], 'Evita que nos enfermemos.'),
  i('¿Cuántas veces al día conviene cepillarse los dientes?', 'Después de cada comida', ['Una vez al mes', 'Nunca', 'Solo de noche si quieres'], 'Evita las caries.'),
  i('¿Qué alimento es más saludable?', 'La fruta', ['Los dulces', 'Las papas fritas', 'La gaseosa'], 'La fruta tiene vitaminas.'),
  i('¿Qué debes tomar para estar sano?', 'Agua', ['Solo gaseosa', 'Café', 'Nada'], 'El agua es lo mejor.'),
  i('¿Qué ayuda a tu cuerpo a crecer fuerte?', 'Hacer ejercicio y dormir bien', ['Ver tele todo el día', 'No comer', 'No moverse'], 'Los hábitos sanos fortalecen.'),
  i('¿Cuántas horas necesita dormir un niño más o menos?', 'Muchas (entre 9 y 11)', ['Solo 2', 'Ninguna', 'Solo 4'], 'Dormir ayuda a crecer.'),
  i('Para cuidar tu cuerpo, el baño debe ser…', 'Todos los días', ['Una vez al año', 'Nunca', 'Solo en fiestas'], 'La higiene diaria evita enfermedades.'),
  i('¿Qué parte del cuerpo usamos para oler?', 'La nariz', ['Las orejas', 'Los ojos', 'Las manos'], 'La nariz huele.'),
]);

const materiales = banco([
  i('¿De qué material es una ventana?', 'Vidrio', ['Madera', 'Tela', 'Papel'], 'Deja pasar la luz.'),
  i('¿De qué material es una camisa?', 'Tela', ['Metal', 'Vidrio', 'Piedra'], 'Se hace con hilos.'),
  i('¿De qué material es una mesa de madera?', 'Madera', ['Plástico', 'Vidrio', 'Tela'], 'Viene de los árboles.'),
  i('¿Cuál es un objeto de metal?', 'Una cuchara de acero', ['Un cuaderno', 'Una camiseta', 'Un vaso de papel'], 'Los metales son duros y brillantes.'),
  i('¿Qué objeto es de plástico?', 'Una botella de refresco', ['Una piedra', 'Una hoja', 'Un tronco'], 'Muchas botellas son de plástico.'),
  i('¿Dónde debes tirar la basura?', 'En el basurero', ['En el piso', 'En el río', 'Debajo de la mesa'], 'Así mantenemos limpio.'),
  i('Si una hoja de papel se moja y se rompe, ¿qué le pasó?', 'Cambió', ['Nada', 'Se hizo piedra', 'Se hizo metal'], 'El agua cambia el papel.'),
  i('El hielo se derrite con el calor. ¿Qué pasa con el hielo?', 'Se convierte en agua', ['Se vuelve fuego', 'Se hace más duro', 'Desaparece sin nada'], 'Cambia de estado.'),
]);

const luzCalor = banco([
  i('¿Cuál es la fuente de luz y calor más grande?', 'El Sol', ['La Luna', 'Una vela', 'Una estrella lejana'], 'El Sol nos da luz y calor.'),
  i('¿Qué objeto da luz?', 'Una lámpara', ['Una piedra', 'Una silla', 'Un lápiz'], 'La lámpara ilumina.'),
  i('¿Qué objeto da calor?', 'Una estufa', ['Un hielo', 'Una nube', 'Un cuaderno'], 'La estufa calienta.'),
  i('¿Qué debes hacer si ves fuego?', 'Avisar a un adulto', ['Jugar con él', 'Tocarlo', 'Apagarlo solo con las manos'], 'El fuego es peligroso.'),
  i('Los fósforos y los encendedores…', 'Son solo para adultos', ['Son juguetes', 'Son para niños', 'Se regalan'], 'Pueden causar quemaduras o incendios.'),
  i('Una vela da…', 'Luz y calor', ['Solo frío', 'Solo ruido', 'Nada'], 'Pero hay que usarla con cuidado.'),
  i('¿Qué da luz de noche en la calle?', 'Los faroles', ['El mar', 'Las nubes', 'Las rocas'], 'Los faroles iluminan.'),
  i('Para calentarnos cuando hace frío usamos…', 'Un abrigo', ['Un helado', 'Un abanico', 'Una playa'], 'El abrigo nos protege del frío.'),
]);

const estaciones = banco([
  i('¿Cuáles son las dos épocas del año en Costa Rica?', 'Seca y lluviosa', ['Nieve y calor', 'Primavera y otoño', 'Día y noche'], 'Tenemos época seca y lluviosa.'),
  i('En la época lluviosa…', 'Llueve mucho', ['No llueve nada', 'Cae nieve', 'Hace frío siempre'], 'Hay muchas lluvias.'),
  i('En la época seca…', 'Llueve poco', ['Llueve todos los días', 'Hay nieve', 'Hay huracanes siempre'], 'Hay pocas lluvias.'),
  i('Si llueve mucho, ¿qué puede pasar?', 'Inundaciones', ['Nieve', 'Terremoto', 'Sequía'], 'El agua puede subir.'),
  i('Si llueve y hay relámpagos, es mejor…', 'Quedarse en un lugar seguro', ['Subir a un árbol', 'Salir a jugar', 'Nadar'], 'Los rayos son peligrosos.'),
  i('Un río crecido, ¿se puede cruzar?', 'No, es peligroso', ['Sí, para jugar', 'Sí, nadando', 'Sí, corriendo'], 'La corriente es fuerte.'),
  i('Para la lluvia usamos…', 'Paraguas e impermeable', ['Sandalias de playa solamente', 'Gorra de sol', 'Bufanda'], 'Nos protegen del agua.'),
  i('Si hace mucho sol, ¿qué debes usar?', 'Gorra y protector solar', ['Botas de lluvia', 'Abrigo grueso', 'Paraguas'], 'Nos protegen del sol.'),
]);

const ambiente = banco([
  i('¿Cuál es un ser vivo?', 'Una planta', ['Una piedra', 'El agua', 'El aire'], 'Las plantas nacen, crecen y mueren.'),
  i('¿Cuál NO es un ser vivo?', 'El sol', ['El perro', 'El árbol', 'La persona'], 'El sol no es un ser vivo.'),
  i('¿Qué necesitan las plantas para vivir?', 'Agua y luz', ['Dulces', 'Juguetes', 'Zapatos'], 'Agua, luz y aire.'),
  i('¿Qué necesitan los animales para vivir?', 'Alimento y agua', ['Televisión', 'Ropa', 'Libros'], 'Alimento, agua y aire.'),
  i('¿Qué hacemos para cuidar las plantas?', 'Regarlas', ['Arrancarlas', 'Pisarlas', 'Quemarlas'], 'Regarlas las ayuda a crecer.'),
  i('Para cuidar el ambiente debemos…', 'No tirar basura al suelo', ['Tirar basura al río', 'Cortar árboles sin pensar', 'Maltratar a los animales'], 'Cuidamos la vida de todos.'),
  i('El agua es…', 'Un componente no vivo importante', ['Un animal', 'Una planta', 'Un juguete'], 'Todos los seres vivos la necesitan.'),
  i('Un pez vive en…', 'El agua', ['El desierto', 'El árbol', 'La nube'], 'Los peces viven en el agua.'),
]);

/* ═══════════════════════════ ESTUDIOS SOCIALES ═══════════════════════════ */

const convivencia = banco([
  i('En el aula, ¿qué haces cuando alguien habla?', 'Escucho con atención', ['Hablo al mismo tiempo', 'Grito', 'Me voy'], 'Saber escuchar es un deber.'),
  i('Si algo no te gusta, ¿qué haces?', 'Lo digo con respeto', ['Pego', 'Insulto', 'Me burlo'], 'Comunicar con respeto ayuda a resolver.'),
  i('Un derecho que tienes en la escuela es…', 'Aprender y ser tratado con respeto', ['Pegar a otros', 'Romper cosas', 'Gritar siempre'], 'Todos merecen respeto.'),
  i('Un deber en la escuela es…', 'Cuidar los útiles y el aula', ['Rayar las paredes', 'Tirar basura', 'Romper libros'], 'Cuidar lo de todos es un deber.'),
  i('La convivencia es…', 'Vivir juntos en paz y con respeto', ['Pelear siempre', 'Estar solo', 'Ganar siempre'], 'Todos somos distintos y nos respetamos.'),
  i('Si tu compañero es diferente a ti, debes…', 'Respetarlo', ['Burlarte', 'Ignorarlo', 'Pegarle'], 'La diversidad merece respeto.'),
  i('Compartir los juguetes muestra…', 'Generosidad', ['Egoísmo', 'Enojo', 'Pereza'], 'Compartir es un valor.'),
  i('Esperar tu turno es…', 'Respetar a los demás', ['Perder el tiempo', 'Ser lento', 'No tener prisa nunca'], 'Respetar turnos es convivencia.'),
]);

const espacio = banco([
  i('Mi casa está cerca de la escuela. ¿Qué es "cerca"?', 'Un lugar a poca distancia', ['Un lugar muy lejos', 'Un lugar en otro país', 'Un lugar en el mar'], 'Cerca es poca distancia.'),
  i('¿En qué lugar estudias?', 'En la escuela', ['En el hospital', 'En el supermercado', 'En la iglesia'], 'La escuela es el lugar de estudio.'),
  i('¿Dónde compramos alimentos?', 'En el supermercado', ['En la escuela', 'En el banco', 'En la biblioteca'], 'Es un lugar de consumo.'),
  i('¿Dónde podemos jugar al aire libre?', 'En el parque', ['En el banco', 'En el hospital', 'En el taller'], 'El parque es un lugar de recreación.'),
  i('Un distrito es…', 'Una parte pequeña de un cantón', ['Un país', 'Un océano', 'Un continente'], 'Mi distrito es donde está mi escuela.'),
  i('Lejos es lo contrario de…', 'Cerca', ['Arriba', 'Grande', 'Largo'], 'Cerca y lejos son opuestos.'),
  i('Si caminas de tu casa a la escuela, tu recorrido es…', 'Una ruta', ['Una nube', 'Un número', 'Una canción'], 'La ruta es el camino que haces.'),
  i('En tu distrito hay lugares para estudiar, comprar y…', 'Recrearse', ['Dormir siempre', 'Volar', 'Nadar en el cielo'], 'Hay lugares para jugar y descansar.'),
]);

const calendario = banco([
  i('¿Cuántos días tiene la semana?', 'Siete', ['Cinco', 'Diez', 'Doce'], 'La semana tiene 7 días.'),
  i('¿Cuántos meses tiene el año?', 'Doce', ['Siete', 'Diez', 'Veinte'], 'El año tiene 12 meses.'),
  i('Cuando sale el sol es…', 'De día', ['De noche', 'Siempre noche', 'Nunca'], 'El sol alumbra durante el día.'),
  i('Cuando vemos la luna y las estrellas es…', 'De noche', ['De día', 'Mediodía', 'Mañana'], 'Es de noche.'),
  i('Diez años son una…', 'Década', ['Semana', 'Hora', 'Quincena'], 'Una década tiene 10 años.'),
  i('¿Qué día viene después del lunes?', 'Martes', ['Domingo', 'Miércoles', 'Sábado'], 'Lunes, martes, miércoles…'),
  i('Ayer es el día que…', 'Ya pasó', ['Todavía no llega', 'Es hoy', 'No existe'], 'Ayer ya pasó.'),
  i('Mañana es el día que…', 'Todavía no llega', ['Ya pasó', 'Es hoy', 'Fue ayer'], 'Mañana viene después de hoy.'),
]);

const escuelaDistrito = banco([
  i('Mi escuela forma parte de mi…', 'Distrito', ['País vecino', 'Océano', 'Cielo'], 'La escuela está en una comunidad y un distrito.'),
  i('Un emblema de la escuela puede ser…', 'El escudo o la bandera', ['Un zapato', 'Un lápiz', 'Una mochila'], 'Representa a la escuela.'),
  i('¿Quién cuida y guía en la escuela?', 'Los docentes', ['Los turistas', 'Los pasajeros', 'Los vecinos lejanos'], 'Los docentes y el personal educan.'),
  i('Una persona que dirige la escuela es…', 'El director o la directora', ['El conductor', 'El panadero', 'El payaso'], 'Dirige el centro educativo.'),
  i('Para conocer la historia de tu escuela puedes…', 'Preguntar a personas mayores', ['No preguntar', 'Adivinar', 'Ignorarla'], 'Ellos pueden contarla.'),
  i('Una escuela es importante porque…', 'Allí aprendemos y convivimos', ['Allí solo se duerme', 'No sirve', 'Es solo un edificio'], 'Es un espacio para crecer.'),
  i('Las actividades escolares ocurren a ciertas…', 'Horas', ['Estaciones', 'Colores', 'Nubes'], 'Hay horario de entrada y salida.'),
  i('El recreo es…', 'Un tiempo para jugar y descansar', ['Un examen', 'Una tarea', 'Una reunión'], 'Es parte de la jornada.'),
]);

const bullying = banco([
  i('El bullying o matonismo es…', 'Maltrato repetido a otra persona', ['Un juego', 'Una broma pasajera', 'Una clase'], 'Es dañar a alguien muchas veces.'),
  i('Si ves que molestan a un compañero, ¿qué haces?', 'Aviso a un adulto', ['Me río', 'Lo grabo', 'Lo ignoro'], 'Avisar ayuda a detenerlo.'),
  i('Si alguien te molesta y te hace sentir mal, ¿qué debes hacer?', 'Contarlo a un adulto de confianza', ['Quedarte callado', 'Pegarle', 'Molestar a otro'], 'Pedir ayuda es valiente.'),
  i('¿Cuál es un ejemplo de matonismo?', 'Burlarse todos los días de alguien', ['Compartir el lonche', 'Ayudar con la tarea', 'Saludar'], 'Burlarse repetidamente hace daño.'),
  i('Una escuela segura es aquella donde…', 'Todos nos tratamos con respeto', ['Se pelea', 'Se grita', 'Se roba'], 'Todos merecen estar seguros.'),
  i('Para prevenir el bullying debemos…', 'Respetar y ser amables', ['Burlarnos', 'Excluir a otros', 'Esconder lo que pasa'], 'La amabilidad lo previene.'),
  i('Si un compañero está solo, puedes…', 'Invitarlo a jugar', ['Reírte', 'Ignorarlo', 'Empujarlo'], 'Incluir a todos es convivencia.'),
  i('Los insultos y los golpes…', 'Nunca están bien', ['Son un juego', 'Son normales', 'Sirven para jugar'], 'Hacen daño y no se aceptan.'),
]);

/* ═══════════════════════════ LISTA ═══════════════════════════ */

export const TEMAS_PRIMERO: Tema[] = [
  tema('matematica', 'tamano', '📏', 'Grande, pequeño, largo y corto', 'Comparar tamaños', ['tamaño', 'grande', 'pequeño', 'largo', 'corto', 'alto', 'bajo', 'ancho', 'grueso', 'comparar'], tamano),
  tema('matematica', 'ubicacion', '📍', 'Dónde está', 'Arriba, abajo, derecha, izquierda', ['ubicacion', 'arriba', 'abajo', 'derecha', 'izquierda', 'dentro', 'fuera', 'adelante', 'atras', 'junto'], ubicacion),
  tema('matematica', 'cantidad', '🧺', 'Más, menos e igual cantidad', 'Mucho, poco, ninguno, todos', ['cantidad', 'mas', 'menos', 'igual', 'mucho', 'poco', 'ninguno', 'todos', 'correspondencia'], cantidad),
  tema('matematica', 'contar', '🔢', 'Contar hasta 100', 'Antes, después y entre', ['contar', 'antes', 'despues', 'entre', 'numeros hasta 100', 'orden'], contar100),
  tema('matematica', 'igualdad', '🟰', 'El signo igual', 'Expresiones iguales', ['igual', 'igualdad', 'signo igual', 'equivalente', 'suma'], igualdad),
  tema('matematica', 'sucesiones', '🔁', 'Patrones y sucesiones', 'Qué número sigue', ['sucesiones', 'patrones', 'siguiente', 'secuencia', 'regularidad'], sucesiones),
  tema('matematica', 'problemas', '🧠', 'Problemas de sumar y restar', 'Historias con números', ['problemas', 'sumar', 'restar', 'agregar', 'quitar', 'cuantos quedan', 'cuantos hay'], problemas),

  tema('espanol', 'vocales', '🅰️', 'Las vocales', 'a, e, i, o, u', ['vocales', 'a e i o u', 'abecedario', 'letras', 'palabras'], vocales),
  tema('espanol', 'rimas', '🎵', 'Rimas y sonidos', 'Sonido inicial y final', ['rimas', 'sonidos', 'fonemas', 'poesia', 'trabalenguas', 'canciones', 'inicial', 'final'], rimas),
  tema('espanol', 'alfabeto', '🔠', 'El abecedario', 'Orden alfabético y diccionario', ['alfabeto', 'abecedario', 'orden alfabetico', 'diccionario', 'letras'], alfabeto),
  tema('espanol', 'ca-que', '✏️', 'ca, que, qui, co, cu y ga, gue, gui', 'Letras y sonidos', ['ca que qui co cu', 'ga gue gui go gu', 'ortografia', 'silabas', 'sonidos'], caQue),
  tema('espanol', 'ortografia', '🔡', 'r/rr, mp/mb y mayúsculas', 'Normas básicas de ortografía', ['ortografia', 'rr', 'mb', 'mp', 'mayuscula', 'punto', 'palabras'], ortografia),
  tema('espanol', 'oraciones', '💬', 'Oraciones y mensajes', 'Ordenar y escribir oraciones', ['oraciones', 'ordenar', 'palabras', 'enunciado', 'nota', 'mensaje', 'escritura'], oraciones),
  tema('espanol', 'consignas', '📢', 'Consignas, carteles y cortesía', 'Escuchar y seguir instrucciones', ['consignas', 'instrucciones', 'carteles', 'rotulos', 'cortesia', 'escuchar', 'normas', 'por favor', 'gracias'], consignas),

  tema('ciencias', 'higiene', '🧼', 'Higiene y vida saludable', 'Manos, dientes, comida y descanso', ['higiene', 'lavar manos', 'dientes', 'alimentacion', 'ejercicio', 'dormir', 'salud', 'bano'], higiene),
  tema('ciencias', 'materiales', '🧱', 'Materiales y objetos', 'Madera, vidrio, tela, metal y plástico', ['materiales', 'madera', 'vidrio', 'tela', 'metal', 'plastico', 'objetos', 'basura', 'cambios'], materiales),
  tema('ciencias', 'luz-calor', '🔥', 'Luz, calor y fuego', 'Fuentes de luz y calor y cuidados', ['luz', 'calor', 'fuego', 'sol', 'vela', 'estufa', 'seguridad', 'quemaduras'], luzCalor),
  tema('ciencias', 'estaciones', '☔', 'Época seca y lluviosa', 'El tiempo y cómo cuidarnos', ['estaciones', 'epoca seca', 'epoca lluviosa', 'lluvia', 'inundacion', 'deslizamiento', 'tiempo', 'riesgos'], estaciones),
  tema('ciencias', 'ambiente', '🌿', 'Cuidar el ambiente', 'Seres vivos y su entorno', ['ambiente', 'plantas', 'animales', 'seres vivos', 'agua', 'cuidar', 'naturaleza'], ambiente),

  tema('sociales', 'convivencia', '🤝', 'Convivencia en el aula', 'Derechos y deberes', ['convivencia', 'derechos', 'deberes', 'respeto', 'escuchar', 'compartir', 'turno'], convivencia),
  tema('sociales', 'espacio', '🏘️', 'Lugares de mi distrito', 'Cerca, lejos y dónde estudiar, comprar y jugar', ['espacio', 'lugares', 'cerca', 'lejos', 'distrito', 'casa', 'parque', 'ubicacion'], espacio),
  tema('sociales', 'calendario', '📅', 'Días, meses y años', 'Día, noche, semana, mes y década', ['calendario', 'dias', 'semana', 'meses', 'ano', 'decada', 'dia', 'noche', 'ayer', 'manana'], calendario),
  tema('sociales', 'escuela-distrito', '🏫', 'Mi escuela y mi distrito', 'Emblemas, personas y actividades', ['escuela', 'distrito', 'emblemas', 'director', 'docentes', 'recreo', 'historia'], escuelaDistrito),
  tema('sociales', 'bullying', '🛡️', 'Escuela sin bullying', 'Respeto y cómo pedir ayuda', ['bullying', 'matonismo', 'respeto', 'seguridad', 'burlas', 'pedir ayuda', 'acoso'], bullying),
];

export const LECCIONES_PRIMERO: Record<string, Leccion> = {
  'm1-tamano': L(
    'Comparamos objetos según su tamaño: más grande, más pequeño, igual de grande; y según su longitud, anchura y espesor.',
    ['Largo y corto; ancho y angosto; grueso y delgado.', 'Podemos ordenar objetos de menor a mayor.', 'Tan grande como significa que miden lo mismo.'],
    'Ordena tres lápices de tu casa del más corto al más largo.',
  ),
  'm1-ubicacion': L(
    'Para decir dónde está algo usamos: arriba, abajo, adelante, atrás, dentro, fuera, derecha, izquierda, junto a y en medio.',
    ['La pelota sobre la mesa está arriba de la mesa.', 'El gato debajo de la silla está abajo.', 'Entre dos cosas se dice "en medio".'],
    'Di dónde están cinco objetos de tu cuarto usando estas palabras.',
  ),
  'm1-cantidad': L(
    'Comparamos cantidades con palabras como mucho, poco, más que, menos que, igual cantidad, ninguno y todos.',
    ['Uno a uno: si sobra un objeto, ese grupo tiene más.', 'Si no sobra nada, tienen igual cantidad.', 'Ninguno es cero; todos es el grupo completo.'],
    'Junta 5 tapitas y 3 botones y di qué grupo tiene más.',
  ),
  'm1-contar': L(
    'Contamos hasta 100. Cada número tiene uno antes y uno después.',
    ['Después del 9 viene el 10; después del 19, el 20.', 'Antes del 50 está el 49.', 'Entre 6 y 8 está el 7.'],
    'Cuenta de 1 en 1 hasta 30 y luego de 10 en 10 hasta 100.',
  ),
  'm1-igualdad': L(
    'El signo "=" significa "es igual a": los dos lados valen lo mismo.',
    ['2 + 3 = 5, porque los dos lados valen 5.', '4 + 1 = 3 + 2 también es cierto.', 'Si no valen lo mismo, la igualdad es falsa.'],
    'Escribe tres sumas distintas que den 8.',
  ),
  'm1-sucesiones': L(
    'Una sucesión es una lista de números que siguen una regla, como subir de 2 en 2.',
    ['2, 4, 6, 8: sube de 2 en 2.', '10, 20, 30: sube de 10 en 10.', 'Busca cuánto cambia de un número a otro.'],
    'Escribe una lista que suba de 5 en 5 desde el 5.',
  ),
  'm1-problemas': L(
    'Un problema es una historia con números. Si algo se junta, sumamos; si algo se quita, restamos.',
    ['Tengo 4 y me dan 3: 4 + 3 = 7.', 'Tenía 9 y regalé 2: 9 − 2 = 7.', 'Lee con calma y piensa si se junta o se quita.'],
    'Inventa un problema de sumar y uno de restar con tus juguetes.',
  ),

  'e1-vocales': L(
    'Las vocales son a, e, i, o, u. Cada palabra tiene al menos una.',
    ['Pala y pelo cambian de vocal y cambian de significado.', 'Murciélago tiene las cinco vocales.', 'Aplaude cada vez que oigas una vocal al decir tu nombre.'],
    'Busca cinco palabras que empiecen con cada vocal.',
  ),
  'e1-rimas': L(
    'Las palabras riman cuando terminan con el mismo sonido, como gato y pato.',
    ['Escucha el sonido del inicio: mesa empieza con m.', 'Escucha el sonido del final: sol termina con l.', 'Las rimas aparecen en poemas, canciones y trabalenguas.'],
    'Busca tres palabras que rimen con casa.',
  ),
  'e1-alfabeto': L(
    'El abecedario o alfabeto tiene letras en un orden. Las palabras en un diccionario siguen ese orden.',
    ['Empieza con a, b, c y termina con z.', 'Ardilla va antes que mono, y mono antes que zorro.', 'Para buscar una palabra, mira su primera letra.'],
    'Escribe los nombres de tu familia en orden alfabético.',
  ),
  'e1-ca-que': L(
    'Algunos sonidos se escriben distinto: ca, que, qui, co, cu y ga, gue, gui, go, gu.',
    ['casa, queso, quito, coco, cuna.', 'gato, guerra, guitarra, gota, gusano.', 'Con e e i la g y la q necesitan una u que no suena.'],
    'Escribe una palabra con cada grupo: ca, que, qui, co, cu.',
  ),
  'e1-ortografia': L(
    'Algunas normas básicas: rr entre vocales (perro), m antes de b y p (campo, bombero), mayúscula al inicio y en nombres propios, punto al final.',
    ['Pero y perro son palabras distintas.', 'Antes de p y b se escribe m.', 'Los verbos en -aba llevan b: jugaba.'],
    'Copia tu nombre y tu dirección con mayúsculas bien puestas.',
  ),
  'e1-oraciones': L(
    'Una oración es un grupo de palabras que dice algo completo. Empieza con mayúscula y termina con punto.',
    ['Las palabras deben estar en orden: "Mi casa es grande".', 'Podemos unir ideas con y: "Me gusta jugar y leer".', 'Una nota es un mensaje corto para avisar algo.'],
    'Escribe tres oraciones sobre tu mascota o tu juego favorito.',
  ),
  'e1-consignas': L(
    'Escuchar bien y seguir consignas nos ayuda a aprender. Los carteles y rótulos también dan mensajes.',
    ['Las fórmulas de cortesía son por favor, gracias, buenos días.', 'Levanta la mano para hablar en clase.', 'Un cartel de salida muestra por dónde salir.'],
    'Busca tres carteles en tu calle o escuela y lee qué dicen.',
  ),

  'c1-higiene': L(
    'La higiene, la buena alimentación, el ejercicio y el descanso mantienen sano nuestro cuerpo.',
    ['Lávate las manos antes de comer y después de ir al baño.', 'Cepíllate los dientes después de comer.', 'Come frutas, toma agua y duerme bien.'],
    'Cuéntale a tu familia tres hábitos que haces cada día para cuidarte.',
  ),
  'c1-materiales': L(
    'Los objetos están hechos de materiales: madera, vidrio, tela, metal, plástico y papel.',
    ['La ventana es de vidrio; la camisa, de tela.', 'Algunos materiales cambian con el agua o el calor.', 'La basura va en el basurero para mantener limpio.'],
    'Busca en casa un objeto de cada material y dime de qué está hecho.',
  ),
  'c1-luz-calor': L(
    'El Sol, una lámpara, una vela y una estufa nos dan luz o calor. El fuego puede ser peligroso.',
    ['Los fósforos y encendedores son solo para adultos.', 'Si ves fuego, avisa a un adulto.', 'Nunca juegues cerca de una estufa o una vela.'],
    'Nombra tres cosas que dan luz y tres que dan calor.',
  ),
  'c1-estaciones': L(
    'En Costa Rica hay época seca y época lluviosa. En la lluviosa llueve mucho y pueden ocurrir inundaciones o deslizamientos.',
    ['Usa paraguas o impermeable cuando llueva.', 'No cruces ríos crecidos.', 'Si hay rayos, quédate en un lugar seguro.'],
    'Mira hoy el cielo y di si hay sol, nubes o lluvia.',
  ),
  'c1-ambiente': L(
    'Los seres vivos (plantas, animales y personas) necesitan agua, aire y alimento. Los componentes no vivos, como el agua y las rocas, también son importantes.',
    ['Riega las plantas y cuida a los animales.', 'No tires basura al suelo ni al río.', 'Cuidar el ambiente protege la vida.'],
    'Siembra una semilla de frijol en un vaso con algodón y riégala.',
  ),

  's1-convivencia': L(
    'Convivir es vivir con otras personas con respeto. En la escuela tenemos derechos y deberes.',
    ['Escucha cuando otros hablan y espera tu turno.', 'Si algo no te gusta, dilo con respeto.', 'Cuida el aula y los útiles de todos.'],
    'Escribe una regla para que tu salón sea un lugar amable.',
  ),
  's1-espacio': L(
    'Los lugares de mi distrito están cerca o lejos de mi casa. Algunos sirven para estudiar, otros para comprar y otros para jugar.',
    ['La escuela es un lugar de estudio.', 'El supermercado es un lugar para comprar.', 'El parque es un lugar para jugar.'],
    'Dibuja el camino de tu casa a tu escuela.',
  ),
  's1-calendario': L(
    'El tiempo se mide en día y noche, semanas, meses, años y décadas.',
    ['Una semana tiene 7 días y un año tiene 12 meses.', 'Una década son 10 años.', 'Ayer ya pasó, hoy es ahora y mañana aún no llega.'],
    'Mira el calendario y señala qué día es hoy.',
  ),
  's1-escuela-distrito': L(
    'Mi escuela forma parte de mi distrito. Tiene emblemas, una historia y personas que la hacen funcionar.',
    ['Los docentes enseñan y el director dirige la escuela.', 'Los emblemas representan a la escuela, como su bandera o escudo.', 'En la escuela aprendemos y convivimos.'],
    'Pregunta a un adulto qué recuerda de la historia de tu escuela.',
  ),
  's1-bullying': L(
    'El bullying o matonismo es maltratar a alguien una y otra vez. Nadie debe sufrirlo y todos podemos ayudar a prevenirlo.',
    ['Si ves que molestan a alguien, avisa a un adulto.', 'Si te molestan, cuéntaselo a una persona de confianza.', 'Incluye a los demás y trátalos con amabilidad.'],
    'Piensa en una persona adulta de confianza a la que podrías pedir ayuda.',
  ),
};
