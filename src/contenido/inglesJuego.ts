import type { Palabra, PreguntaBase, Tema } from './tipos';
import { armar } from './ayudas';
import { elegir, entero, mezclar, obtenerNivel, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Inglés "estilo juego": vocabulario con pronunciación, preguntas de escuchar,
 * de armar oraciones y de traducir. Todo funciona sin internet (la voz es la del teléfono).
 */

const W = (en: string, es: string, emoji?: string): Palabra => ({ en, es, emoji });
const S = (en: string, es: string): { en: string; es: string } => ({ en, es });
type Frase = { en: string; es: string };

/** Marca invisible para que dos preguntas de escuchar no tengan exactamente el mismo texto. */
const marca = (k: number): string => '​'.repeat(k + 1);

/* ───────────── Generadores ───────────── */

function crearVocab(lista: Palabra[]): (rng: Rng) => PreguntaBase {
  const conEmoji = lista.filter((w) => w.emoji);
  return (rng) => {
    const modo = entero(rng, 0, 4);
    const w = elegir(rng, lista);
    const k = lista.indexOf(w);
    const otras = lista.filter((x) => x !== w);
    if (modo === 0) {
      return armar(rng, `¿Qué significa «${w.en}»?`, w.es, otras.map((x) => x.es), `«${w.en}» significa ${w.es}.`);
    }
    if (modo === 1) {
      return armar(rng, `¿Cómo se dice «${w.es}» en inglés?`, w.en, otras.map((x) => x.en), `«${w.es}» se dice ${w.en}.`);
    }
    if (modo === 2 && conEmoji.length >= 4) {
      const c = elegir(rng, conEmoji);
      return armar(rng, `${c.emoji}  ¿Cómo se dice esto en inglés?`, c.en, conEmoji.filter((x) => x !== c).map((x) => x.en), `${c.emoji} se dice ${c.en} (${c.es}).`);
    }
    if (modo === 3) {
      const q = armar(rng, `🎧 Escucha y elige qué significa.${marca(k)}`, w.es, otras.map((x) => x.es), `Oíste «${w.en}», que significa ${w.es}.`);
      return { ...q, habla: { texto: w.en, idioma: 'en', oculto: true } };
    }
    const q = armar(rng, `🎧 Escucha y elige la palabra.${marca(k)}`, w.en, otras.map((x) => x.en), `La palabra era «${w.en}» (${w.es}).`);
    return { ...q, habla: { texto: w.en, idioma: 'en', oculto: true } };
  };
}

const EXTRA_FICHAS = ['the', 'a', 'is', 'are', 'not', 'very', 'on', 'in', 'my', 'and', 'to', 'it'];

function ordenada(rng: Rng, f: Frase, enunciado: string, habla?: PreguntaBase['habla']): PreguntaBase {
  const nivel = obtenerNivel();
  const tokens = f.en.split(' ');
  const falsas = new Set<string>();
  for (let t = 0; t < 60 && falsas.size < nivel; t++) {
    const m = mezclar(rng, tokens).join(' ');
    if (m !== f.en) falsas.add(m);
  }
  const opciones = mezclar(rng, [f.en, ...falsas]);
  const bajas = new Set(tokens.map((x) => x.toLowerCase().replace(/[.,?!]/g, '')));
  const extras = mezclar(rng, EXTRA_FICHAS.filter((x) => !bajas.has(x))).slice(0, nivel >= 2 ? nivel - 1 : 0);
  return {
    enunciado,
    opciones,
    correcta: opciones.indexOf(f.en),
    explicacion: `Se dice: «${f.en}» (${f.es}).`,
    tipo: 'ordenar',
    fichas: mezclar(rng, [...tokens, ...extras]),
    habla,
  };
}

function crearFrases(lista: Frase[], soloEscuchar = false): (rng: Rng) => PreguntaBase {
  return (rng) => {
    const modo = soloEscuchar ? elegir(rng, [3, 4]) : entero(rng, 0, 4);
    const f = elegir(rng, lista);
    const k = lista.indexOf(f);
    const otras = lista.filter((x) => x !== f);
    if (modo === 0) return ordenada(rng, f, `Ordena la oración: «${f.es}»`);
    if (modo === 1) return armar(rng, `¿Qué significa «${f.en}»?`, f.es, otras.map((x) => x.es), `«${f.en}» significa «${f.es}».`);
    if (modo === 2) return armar(rng, `¿Cómo se dice en inglés: «${f.es}»?`, f.en, otras.map((x) => x.en), `Se dice: «${f.en}».`);
    if (modo === 3) return ordenada(rng, f, `🎧 Escucha y arma la oración.${marca(k)}`, { texto: f.en, idioma: 'en', oculto: true });
    const q = armar(rng, `🎧 Escucha y elige qué significa.${marca(k)}`, f.es, otras.map((x) => x.es), `Oíste «${f.en}»: «${f.es}».`);
    return { ...q, habla: { texto: f.en, idioma: 'en', oculto: true } };
  };
}

/* ───────────── Vocabulario por grado ───────────── */

const COLORES = [W('red', 'rojo', '🔴'), W('blue', 'azul', '🔵'), W('yellow', 'amarillo', '🟡'), W('green', 'verde', '🟢'), W('orange', 'anaranjado', '🟠'), W('purple', 'morado', '🟣'), W('black', 'negro', '⚫'), W('white', 'blanco', '⚪'), W('brown', 'café', '🟤'), W('pink', 'rosado', '🌸'), W('gray', 'gris')];

const NUMEROS = [W('one', 'uno', '1️⃣'), W('two', 'dos', '2️⃣'), W('three', 'tres', '3️⃣'), W('four', 'cuatro', '4️⃣'), W('five', 'cinco', '5️⃣'), W('six', 'seis', '6️⃣'), W('seven', 'siete', '7️⃣'), W('eight', 'ocho', '8️⃣'), W('nine', 'nueve', '9️⃣'), W('ten', 'diez', '🔟'), W('eleven', 'once'), W('twelve', 'doce'), W('thirteen', 'trece'), W('fourteen', 'catorce'), W('fifteen', 'quince'), W('sixteen', 'dieciséis'), W('seventeen', 'diecisiete'), W('eighteen', 'dieciocho'), W('nineteen', 'diecinueve'), W('twenty', 'veinte')];

const ANIMALES = [W('dog', 'perro', '🐶'), W('cat', 'gato', '🐱'), W('bird', 'pájaro', '🐦'), W('fish', 'pez', '🐟'), W('cow', 'vaca', '🐮'), W('horse', 'caballo', '🐴'), W('pig', 'cerdo', '🐷'), W('duck', 'pato', '🦆'), W('rabbit', 'conejo', '🐰'), W('monkey', 'mono', '🐵'), W('frog', 'rana', '🐸'), W('turtle', 'tortuga', '🐢'), W('lion', 'león', '🦁'), W('elephant', 'elefante', '🐘')];

const CUERPO = [W('head', 'cabeza'), W('eyes', 'ojos', '👀'), W('nose', 'nariz', '👃'), W('mouth', 'boca', '👄'), W('ears', 'orejas', '👂'), W('hand', 'mano', '✋'), W('foot', 'pie', '🦶'), W('arm', 'brazo', '💪'), W('leg', 'pierna', '🦵'), W('hair', 'pelo'), W('teeth', 'dientes', '🦷'), W('face', 'cara')];

const FRUTAS = [W('apple', 'manzana', '🍎'), W('banana', 'banano', '🍌'), W('orange', 'naranja', '🍊'), W('grapes', 'uvas', '🍇'), W('strawberry', 'fresa', '🍓'), W('watermelon', 'sandía', '🍉'), W('pineapple', 'piña', '🍍'), W('lemon', 'limón', '🍋'), W('mango', 'mango', '🥭'), W('peach', 'durazno', '🍑'), W('pear', 'pera', '🍐'), W('coconut', 'coco', '🥥'), W('cherries', 'cerezas', '🍒')];

const COMIDA = [W('bread', 'pan', '🍞'), W('milk', 'leche', '🥛'), W('cheese', 'queso', '🧀'), W('egg', 'huevo', '🥚'), W('rice', 'arroz', '🍚'), W('chicken', 'pollo', '🍗'), W('soup', 'sopa', '🍲'), W('pizza', 'pizza', '🍕'), W('cake', 'pastel', '🍰'), W('juice', 'jugo', '🧃'), W('water', 'agua', '💧'), W('salad', 'ensalada', '🥗'), W('meat', 'carne', '🥩'), W('cookie', 'galleta', '🍪'), W('ice cream', 'helado', '🍦')];

const ROPA = [W('shirt', 'camisa', '👕'), W('pants', 'pantalón', '👖'), W('dress', 'vestido', '👗'), W('shoes', 'zapatos', '👟'), W('socks', 'calcetines', '🧦'), W('cap', 'gorra', '🧢'), W('jacket', 'chaqueta', '🧥'), W('skirt', 'falda'), W('shorts', 'pantalones cortos', '🩳'), W('boots', 'botas', '🥾'), W('scarf', 'bufanda', '🧣'), W('gloves', 'guantes', '🧤'), W('glasses', 'lentes', '👓'), W('uniform', 'uniforme')];

const CASA = [W('bed', 'cama', '🛏️'), W('table', 'mesa'), W('chair', 'silla', '🪑'), W('sofa', 'sillón', '🛋️'), W('lamp', 'lámpara'), W('door', 'puerta', '🚪'), W('window', 'ventana', '🪟'), W('floor', 'piso'), W('roof', 'techo'), W('TV', 'televisor', '📺'), W('shower', 'ducha', '🚿'), W('mirror', 'espejo'), W('garden', 'jardín'), W('kitchen', 'cocina')];

const DIAS = [W('Monday', 'lunes'), W('Tuesday', 'martes'), W('Wednesday', 'miércoles'), W('Thursday', 'jueves'), W('Friday', 'viernes'), W('Saturday', 'sábado'), W('Sunday', 'domingo'), W('January', 'enero'), W('February', 'febrero'), W('March', 'marzo'), W('April', 'abril'), W('May', 'mayo'), W('June', 'junio'), W('July', 'julio'), W('August', 'agosto'), W('September', 'setiembre'), W('October', 'octubre'), W('November', 'noviembre'), W('December', 'diciembre')];

const TRANSPORTE = [W('car', 'carro', '🚗'), W('bus', 'autobús', '🚌'), W('bike', 'bicicleta', '🚲'), W('train', 'tren', '🚆'), W('plane', 'avión', '✈️'), W('boat', 'bote', '⛵'), W('truck', 'camión', '🚚'), W('motorcycle', 'moto', '🏍️'), W('taxi', 'taxi', '🚕'), W('helicopter', 'helicóptero', '🚁'), W('ambulance', 'ambulancia', '🚑'), W('ship', 'barco', '🚢')];

const PROFESIONES = [W('teacher', 'maestro'), W('doctor', 'médico', '🩺'), W('nurse', 'enfermero', '💉'), W('farmer', 'agricultor', '🧑‍🌾'), W('cook', 'cocinero', '🧑‍🍳'), W('police officer', 'policía', '👮'), W('firefighter', 'bombero', '🧑‍🚒'), W('driver', 'conductor', '🚖'), W('pilot', 'piloto', '🧑‍✈️'), W('singer', 'cantante', '🎤'), W('artist', 'artista', '🎨'), W('mechanic', 'mecánico', '🔧'), W('dentist', 'dentista', '🦷'), W('baker', 'panadero', '🥖'), W('scientist', 'científico', '🔬')];

const CIUDAD = [W('school', 'escuela', '🏫'), W('hospital', 'hospital', '🏥'), W('bank', 'banco', '🏦'), W('park', 'parque', '🌳'), W('library', 'biblioteca', '📚'), W('supermarket', 'supermercado', '🛒'), W('church', 'iglesia', '⛪'), W('bakery', 'panadería', '🥖'), W('pharmacy', 'farmacia', '💊'), W('post office', 'correo'), W('restaurant', 'restaurante', '🍽️'), W('police station', 'estación de policía'), W('museum', 'museo', '🏛️'), W('stadium', 'estadio', '🏟️'), W('street', 'calle'), W('bridge', 'puente', '🌉')];

const DEPORTES = [W('soccer', 'fútbol', '⚽'), W('basketball', 'baloncesto', '🏀'), W('swimming', 'natación', '🏊'), W('running', 'correr', '🏃'), W('dancing', 'bailar', '💃'), W('drawing', 'dibujar', '✏️'), W('reading', 'leer', '📖'), W('singing', 'cantar', '🎤'), W('video games', 'videojuegos', '🎮'), W('volleyball', 'voleibol', '🏐'), W('baseball', 'béisbol', '⚾'), W('tennis', 'tenis', '🎾'), W('painting', 'pintar', '🎨'), W('cycling', 'ciclismo', '🚴')];

const NATURALEZA = [W('tree', 'árbol', '🌳'), W('flower', 'flor', '🌸'), W('river', 'río', '🏞️'), W('mountain', 'montaña', '⛰️'), W('beach', 'playa', '🏖️'), W('sun', 'sol', '☀️'), W('moon', 'luna', '🌙'), W('star', 'estrella', '⭐'), W('cloud', 'nube', '☁️'), W('rain', 'lluvia', '🌧️'), W('forest', 'bosque', '🌲'), W('volcano', 'volcán', '🌋'), W('sea', 'mar', '🌊'), W('sky', 'cielo'), W('grass', 'zacate'), W('rock', 'roca')];

const ADJETIVOS = [W('big', 'grande'), W('small', 'pequeño'), W('hot', 'caliente'), W('cold', 'frío'), W('fast', 'rápido'), W('slow', 'lento'), W('new', 'nuevo'), W('old', 'viejo'), W('easy', 'fácil'), W('difficult', 'difícil'), W('clean', 'limpio'), W('dirty', 'sucio'), W('strong', 'fuerte'), W('weak', 'débil'), W('heavy', 'pesado'), W('light', 'liviano'), W('full', 'lleno'), W('empty', 'vacío')];

const VERBOS = [W('run', 'correr'), W('jump', 'saltar'), W('walk', 'caminar'), W('swim', 'nadar'), W('eat', 'comer'), W('drink', 'beber'), W('sleep', 'dormir'), W('read', 'leer'), W('write', 'escribir'), W('open', 'abrir'), W('close', 'cerrar'), W('listen', 'escuchar'), W('speak', 'hablar'), W('buy', 'comprar'), W('sell', 'vender'), W('wash', 'lavar'), W('cook', 'cocinar'), W('climb', 'trepar'), W('throw', 'lanzar'), W('catch', 'atrapar')];

const SALUD = [W('fever', 'fiebre', '🤒'), W('cough', 'tos'), W('flu', 'gripe'), W('headache', 'dolor de cabeza'), W('stomachache', 'dolor de estómago'), W('toothache', 'dolor de muela'), W('medicine', 'medicina', '💊'), W('bandage', 'venda', '🩹'), W('thermometer', 'termómetro', '🌡️'), W('sneeze', 'estornudar', '🤧'), W('allergy', 'alergia'), W('healthy', 'saludable')];

const GRANJA = [W('farm', 'finca'), W('hen', 'gallina', '🐔'), W('sheep', 'oveja', '🐑'), W('goat', 'cabra', '🐐'), W('tractor', 'tractor', '🚜'), W('field', 'campo'), W('barn', 'establo'), W('corn', 'maíz', '🌽'), W('carrot', 'zanahoria', '🥕'), W('potato', 'papa', '🥔'), W('tomato', 'tomate', '🍅'), W('onion', 'cebolla', '🧅'), W('lettuce', 'lechuga', '🥬'), W('market', 'mercado'), W('basket', 'canasta', '🧺')];

const RUTINA = [W('wake up', 'despertarse', '⏰'), W('get up', 'levantarse'), W('take a shower', 'bañarse', '🚿'), W('brush my teeth', 'cepillarme los dientes', '🪥'), W('get dressed', 'vestirme'), W('have breakfast', 'desayunar', '🥞'), W('go to school', 'ir a la escuela', '🏫'), W('do homework', 'hacer la tarea', '📝'), W('have lunch', 'almorzar'), W('watch TV', 'ver televisión', '📺'), W('have dinner', 'cenar', '🍽️'), W('go to bed', 'acostarme', '🛏️'), W('play outside', 'jugar afuera'), W('help at home', 'ayudar en casa')];

const TECNOLOGIA = [W('computer', 'computadora', '💻'), W('phone', 'teléfono', '📱'), W('tablet', 'tableta'), W('keyboard', 'teclado', '⌨️'), W('mouse', 'ratón', '🖱️'), W('screen', 'pantalla', '🖥️'), W('internet', 'internet', '🌐'), W('website', 'sitio web'), W('password', 'contraseña', '🔑'), W('email', 'correo electrónico', '📧'), W('camera', 'cámara', '📷'), W('headphones', 'audífonos', '🎧'), W('battery', 'batería', '🔋'), W('charger', 'cargador', '🔌'), W('video', 'video', '🎬')];

const AMBIENTE = [W('recycle', 'reciclar', '♻️'), W('pollution', 'contaminación'), W('trash', 'basura', '🗑️'), W('plastic', 'plástico'), W('energy', 'energía', '⚡'), W('planet', 'planeta', '🌍'), W('save', 'ahorrar'), W('protect', 'proteger'), W('endangered', 'en peligro de extinción'), W('solar panel', 'panel solar'), W('wind', 'viento', '💨'), W('climate', 'clima'), W('river', 'río'), W('clean up', 'limpiar')];

const VIAJES = [W('airport', 'aeropuerto'), W('ticket', 'boleto', '🎫'), W('passport', 'pasaporte'), W('suitcase', 'maleta', '🧳'), W('hotel', 'hotel', '🏨'), W('map', 'mapa', '🗺️'), W('tourist', 'turista'), W('trip', 'viaje'), W('guide', 'guía'), W('road', 'camino'), W('flight', 'vuelo', '✈️'), W('destination', 'destino'), W('adventure', 'aventura'), W('souvenir', 'recuerdo'), W('backpack', 'mochila', '🎒')];

const PERSONALIDAD = [W('kind', 'amable'), W('brave', 'valiente'), W('funny', 'gracioso'), W('shy', 'tímido'), W('smart', 'inteligente'), W('lazy', 'perezoso'), W('friendly', 'amistoso'), W('honest', 'honesto'), W('polite', 'educado'), W('generous', 'generoso'), W('hard-working', 'trabajador'), W('creative', 'creativo'), W('patient', 'paciente'), W('careful', 'cuidadoso')];

const MATERIAS = [W('math', 'matemática', '🧮'), W('science', 'ciencias', '🔬'), W('social studies', 'estudios sociales', '🌎'), W('Spanish', 'español'), W('English', 'inglés'), W('art', 'arte', '🎨'), W('music', 'música', '🎵'), W('physical education', 'educación física', '🏃'), W('history', 'historia'), W('geography', 'geografía'), W('technology', 'tecnología', '💻')];

const CONECTORES = [W('and', 'y'), W('but', 'pero'), W('because', 'porque'), W('so', 'así que'), W('or', 'o'), W('then', 'luego'), W('first', 'primero'), W('finally', 'finalmente'), W('also', 'también'), W('however', 'sin embargo'), W('if', 'si'), W('when', 'cuando'), W('while', 'mientras'), W('although', 'aunque')];

const TIEMPO = [W('always', 'siempre'), W('usually', 'normalmente'), W('often', 'a menudo'), W('sometimes', 'a veces'), W('never', 'nunca'), W('today', 'hoy'), W('yesterday', 'ayer'), W('tomorrow', 'mañana'), W('now', 'ahora'), W('later', 'más tarde'), W('soon', 'pronto'), W('early', 'temprano'), W('late', 'tarde'), W('every day', 'todos los días')];

const HISTORIA = [W('hero', 'héroe'), W('soldier', 'soldado'), W('war', 'guerra'), W('freedom', 'libertad'), W('country', 'país'), W('flag', 'bandera', '🚩'), W('history', 'historia'), W('president', 'presidente'), W('peace', 'paz', '🕊️'), W('army', 'ejército'), W('citizen', 'ciudadano'), W('law', 'ley'), W('rights', 'derechos'), W('independence', 'independencia')];

/* Verbos irregulares (6.º): base → pasado */
const IRREGULARES: { base: string; pasado: string; es: string }[] = [
  { base: 'go', pasado: 'went', es: 'ir' },
  { base: 'eat', pasado: 'ate', es: 'comer' },
  { base: 'see', pasado: 'saw', es: 'ver' },
  { base: 'have', pasado: 'had', es: 'tener' },
  { base: 'make', pasado: 'made', es: 'hacer' },
  { base: 'take', pasado: 'took', es: 'tomar' },
  { base: 'give', pasado: 'gave', es: 'dar' },
  { base: 'come', pasado: 'came', es: 'venir' },
  { base: 'write', pasado: 'wrote', es: 'escribir' },
  { base: 'buy', pasado: 'bought', es: 'comprar' },
  { base: 'run', pasado: 'ran', es: 'correr' },
  { base: 'drink', pasado: 'drank', es: 'beber' },
  { base: 'sleep', pasado: 'slept', es: 'dormir' },
  { base: 'know', pasado: 'knew', es: 'saber' },
  { base: 'find', pasado: 'found', es: 'encontrar' },
  { base: 'fight', pasado: 'fought', es: 'luchar' },
];

function crearIrregulares(rng: Rng): PreguntaBase {
  const modo = entero(rng, 0, 2);
  const v = elegir(rng, IRREGULARES);
  const k = IRREGULARES.indexOf(v);
  const otros = IRREGULARES.filter((x) => x !== v);
  if (modo === 0) {
    return armar(rng, `¿Cuál es el pasado de «${v.base}» (${v.es})?`, v.pasado, otros.map((x) => x.pasado).concat([`${v.base}ed`]), `${v.base} es irregular: ${v.base} → ${v.pasado}.`);
  }
  if (modo === 1) {
    return armar(rng, `¿Cuál es la forma base de «${v.pasado}»?`, v.base, otros.map((x) => x.base), `${v.pasado} es el pasado de ${v.base} (${v.es}).`);
  }
  const q = armar(rng, `🎧 Escucha el pasado y elige el verbo base.${marca(k)}`, v.base, otros.map((x) => x.base), `Oíste «${v.pasado}», pasado de ${v.base}.`);
  return { ...q, habla: { texto: v.pasado, idioma: 'en', oculto: true } };
}

/* ───────────── Frases por grado ───────────── */

const FRASES: Record<number, Frase[]> = {
  1: [
    S('I am happy.', 'Yo estoy feliz.'), S('I have a dog.', 'Tengo un perro.'), S('This is my mother.', 'Esta es mi mamá.'), S('My name is Ana.', 'Me llamo Ana.'), S('I like apples.', 'Me gustan las manzanas.'), S('The cat is black.', 'El gato es negro.'), S('I can run.', 'Puedo correr.'), S('She is my sister.', 'Ella es mi hermana.'), S('He has a red ball.', 'Él tiene una pelota roja.'), S('We are friends.', 'Somos amigos.'), S('I see a bird.', 'Veo un pájaro.'), S('How are you?', '¿Cómo estás?'), S('I am seven years old.', 'Tengo siete años.'), S('The book is on the table.', 'El libro está sobre la mesa.'), S('Open the door, please.', 'Abre la puerta, por favor.'), S('Thank you very much.', 'Muchas gracias.'), S('I love my family.', 'Quiero a mi familia.'), S('Good morning, teacher.', 'Buenos días, maestra.'),
  ],
  2: [
    S('I wake up at seven.', 'Me despierto a las siete.'), S('She eats rice and beans.', 'Ella come arroz y frijoles.'), S('There is a cat under the chair.', 'Hay un gato debajo de la silla.'), S('My house has two bedrooms.', 'Mi casa tiene dos cuartos.'), S('We play in the park.', 'Jugamos en el parque.'), S('I do not like soup.', 'No me gusta la sopa.'), S('Can you open the window?', '¿Puedes abrir la ventana?'), S('He wears a blue shirt.', 'Él usa una camisa azul.'), S('They are at school.', 'Ellos están en la escuela.'), S('I drink water every day.', 'Bebo agua todos los días.'), S('My birthday is in May.', 'Mi cumpleaños es en mayo.'), S('It is Monday today.', 'Hoy es lunes.'), S('I go to school by bus.', 'Voy a la escuela en autobús.'), S('Where is my backpack?', '¿Dónde está mi mochila?'), S('She has a pink dress.', 'Ella tiene un vestido rosado.'), S('We eat lunch at noon.', 'Almorzamos al mediodía.'),
  ],
  3: [
    S('My father is a doctor.', 'Mi papá es médico.'), S('She works at a hospital.', 'Ella trabaja en un hospital.'), S('I go to the library on Fridays.', 'Voy a la biblioteca los viernes.'), S('How much does this cost?', '¿Cuánto cuesta esto?'), S('Turn left at the bank.', 'Gire a la izquierda en el banco.'), S('The supermarket is next to the park.', 'El supermercado está al lado del parque.'), S('I am helping my mom.', 'Estoy ayudando a mi mamá.'), S('He plays soccer after school.', 'Él juega fútbol después de la escuela.'), S('Do you like to swim?', '¿Te gusta nadar?'), S('My brother does not like vegetables.', 'A mi hermano no le gustan las verduras.'), S('We clean the house on Saturdays.', 'Limpiamos la casa los sábados.'), S('The bakery opens at six.', 'La panadería abre a las seis.'), S('Where can I buy shoes?', '¿Dónde puedo comprar zapatos?'), S('Costa Rica is a beautiful country.', 'Costa Rica es un país hermoso.'), S('There are many animals in the forest.', 'Hay muchos animales en el bosque.'), S('I want to be a teacher.', 'Quiero ser maestra.'),
  ],
  4: [
    S('Yesterday I played with my friends.', 'Ayer jugué con mis amigos.'), S('It was rainy last Sunday.', 'El domingo pasado estuvo lluvioso.'), S('We went to the beach in July.', 'Fuimos a la playa en julio.'), S('I am going to visit my aunt tomorrow.', 'Voy a visitar a mi tía mañana.'), S('She ate a mango for lunch.', 'Ella comió un mango en el almuerzo.'), S('What is the weather like today?', '¿Cómo está el clima hoy?'), S('I have a headache.', 'Me duele la cabeza.'), S('Call 911 in an emergency.', 'Llama al 911 en una emergencia.'), S('The cow is bigger than the sheep.', 'La vaca es más grande que la oveja.'), S('Did you watch TV last night?', '¿Viste televisión anoche?'), S('We did not go to school yesterday.', 'No fuimos a la escuela ayer.'), S('The farmer has many chickens.', 'El agricultor tiene muchas gallinas.'), S('It is very cold in the mountains.', 'Hace mucho frío en las montañas.'), S('I am excited about the trip.', 'Estoy emocionado por el viaje.'), S('They are going to travel next month.', 'Ellos van a viajar el próximo mes.'),
  ],
  5: [
    S('I am reading a book now.', 'Ahora estoy leyendo un libro.'), S('We should recycle plastic.', 'Deberíamos reciclar plástico.'), S('My sister is taller than me.', 'Mi hermana es más alta que yo.'), S('He always brushes his teeth after dinner.', 'Él siempre se cepilla los dientes después de la cena.'), S('What are you doing right now?', '¿Qué estás haciendo ahora mismo?'), S('Please turn off the lights.', 'Por favor apaga las luces.'), S('I usually do my homework at four.', 'Normalmente hago mi tarea a las cuatro.'), S('She is the smartest student in class.', 'Ella es la estudiante más inteligente de la clase.'), S('Do not throw trash on the ground.', 'No tires basura al suelo.'), S('Our trip to the national park was great.', 'Nuestro viaje al parque nacional fue genial.'), S('I need a charger for my phone.', 'Necesito un cargador para mi teléfono.'), S('If it rains, we will stay home.', 'Si llueve, nos quedaremos en casa.'), S('How many eggs do you need?', '¿Cuántos huevos necesitas?'), S('I would like some water, please.', 'Quisiera un poco de agua, por favor.'),
  ],
  6: [
    S('Juan Santamaría was a brave hero.', 'Juan Santamaría fue un héroe valiente.'), S('I will send you an invitation.', 'Te enviaré una invitación.'), S('Never share your password with strangers.', 'Nunca compartas tu contraseña con extraños.'), S('We have to protect the rainforest.', 'Tenemos que proteger el bosque lluvioso.'), S('She wrote a letter to her grandmother.', 'Ella escribió una carta a su abuela.'), S('When I grow up, I will be a scientist.', 'Cuando sea grande, seré científico.'), S('He did not know the answer.', 'Él no sabía la respuesta.'), S('First, mix the eggs and the flour.', 'Primero, mezcla los huevos y la harina.'), S('I bought a gift because it was her birthday.', 'Compré un regalo porque era su cumpleaños.'), S('Litter is bad for animals and rivers.', 'La basura es mala para los animales y los ríos.'), S('My favorite subject is science.', 'Mi materia favorita es ciencias.'), S('They fought for their country.', 'Ellos lucharon por su país.'), S('Costa Rica abolished its army in 1948.', 'Costa Rica abolió su ejército en 1948.'), S('Although it was raining, we went out.', 'Aunque estaba lloviendo, salimos.'), S('What will you do tomorrow?', '¿Qué harás mañana?'),
  ],
};

/* ───────────── Armado de temas ───────────── */

const TEMAS_VOCAB: { grado: number; clave: string; emoji: string; nombre: string; palabras: string[]; lista: Palabra[] }[] = [
  { grado: 1, clave: 'v-colores', emoji: '🎨', nombre: 'Colors', palabras: ['colors', 'colores', 'red', 'blue'], lista: COLORES },
  { grado: 1, clave: 'v-numeros', emoji: '🔢', nombre: 'Numbers 1 to 20', palabras: ['numbers', 'numeros', 'one', 'two'], lista: NUMEROS },
  { grado: 1, clave: 'v-animales', emoji: '🐾', nombre: 'Animals', palabras: ['animals', 'animales', 'dog', 'cat'], lista: ANIMALES },
  { grado: 1, clave: 'v-cuerpo', emoji: '🧍', nombre: 'My body', palabras: ['body', 'cuerpo', 'head', 'hand'], lista: CUERPO },
  { grado: 1, clave: 'v-frutas', emoji: '🍎', nombre: 'Fruits', palabras: ['fruits', 'frutas', 'apple', 'banana'], lista: FRUTAS },
  { grado: 2, clave: 'v-comida', emoji: '🍕', nombre: 'Food and drinks', palabras: ['food', 'comida', 'bread', 'milk'], lista: COMIDA },
  { grado: 2, clave: 'v-ropa', emoji: '👕', nombre: 'Clothes', palabras: ['clothes', 'ropa', 'shirt', 'shoes'], lista: ROPA },
  { grado: 2, clave: 'v-casa', emoji: '🛋️', nombre: 'Things at home', palabras: ['house', 'casa', 'furniture', 'bed', 'table'], lista: CASA },
  { grado: 2, clave: 'v-dias', emoji: '📅', nombre: 'Days and months', palabras: ['days', 'dias', 'months', 'meses', 'monday', 'january'], lista: DIAS },
  { grado: 2, clave: 'v-transporte', emoji: '🚌', nombre: 'Transportation', palabras: ['transport', 'transporte', 'car', 'bus', 'plane'], lista: TRANSPORTE },
  { grado: 3, clave: 'v-profesiones', emoji: '👩‍⚕️', nombre: 'Jobs', palabras: ['jobs', 'profesiones', 'teacher', 'doctor', 'nurse'], lista: PROFESIONES },
  { grado: 3, clave: 'v-ciudad', emoji: '🏙️', nombre: 'Places in town', palabras: ['town', 'ciudad', 'places', 'bank', 'park'], lista: CIUDAD },
  { grado: 3, clave: 'v-deportes', emoji: '⚽', nombre: 'Sports and hobbies', palabras: ['sports', 'deportes', 'hobbies', 'soccer', 'tennis'], lista: DEPORTES },
  { grado: 3, clave: 'v-naturaleza', emoji: '🌄', nombre: 'Nature words', palabras: ['nature', 'naturaleza', 'tree', 'river', 'mountain'], lista: NATURALEZA },
  { grado: 4, clave: 'v-adjetivos', emoji: '↔️', nombre: 'Opposites and adjectives', palabras: ['adjectives', 'adjetivos', 'opposites', 'opuestos', 'big', 'small'], lista: ADJETIVOS },
  { grado: 4, clave: 'v-verbos', emoji: '🏃', nombre: 'Action verbs', palabras: ['verbs', 'verbos', 'run', 'jump', 'eat'], lista: VERBOS },
  { grado: 4, clave: 'v-salud', emoji: '🩺', nombre: 'Health words', palabras: ['health', 'salud', 'fever', 'cough', 'medicine'], lista: SALUD },
  { grado: 4, clave: 'v-granja', emoji: '🚜', nombre: 'Farm and market', palabras: ['farm', 'granja', 'market', 'mercado', 'corn', 'tomato'], lista: GRANJA },
  { grado: 5, clave: 'v-rutina', emoji: '⏰', nombre: 'My daily routine', palabras: ['routine', 'rutina', 'wake up', 'breakfast', 'homework'], lista: RUTINA },
  { grado: 5, clave: 'v-tecnologia', emoji: '📱', nombre: 'Technology words', palabras: ['technology', 'tecnologia', 'computer', 'phone', 'internet'], lista: TECNOLOGIA },
  { grado: 5, clave: 'v-ambiente', emoji: '🌍', nombre: 'Environment words', palabras: ['environment', 'ambiente', 'recycle', 'planet', 'energy'], lista: AMBIENTE },
  { grado: 5, clave: 'v-viajes', emoji: '🧳', nombre: 'Travel words', palabras: ['travel', 'viajes', 'airport', 'ticket', 'passport'], lista: VIAJES },
  { grado: 5, clave: 'v-personalidad', emoji: '😊', nombre: 'Describing people', palabras: ['personality', 'personalidad', 'kind', 'brave', 'funny'], lista: PERSONALIDAD },
  { grado: 6, clave: 'v-materias', emoji: '🏫', nombre: 'School subjects', palabras: ['subjects', 'materias', 'math', 'science', 'history'], lista: MATERIAS },
  { grado: 6, clave: 'v-conectores', emoji: '🔗', nombre: 'Linking words', palabras: ['connectors', 'conectores', 'because', 'but', 'however'], lista: CONECTORES },
  { grado: 6, clave: 'v-tiempo', emoji: '🕒', nombre: 'Frequency and time words', palabras: ['frequency', 'frecuencia', 'always', 'never', 'yesterday'], lista: TIEMPO },
  { grado: 6, clave: 'v-historia', emoji: '🏛️', nombre: 'History and citizens', palabras: ['history', 'historia', 'hero', 'freedom', 'flag'], lista: HISTORIA },
];

const NOMBRE_GRADO: Record<number, string> = { 1: 'primer', 2: 'segundo', 3: 'tercer', 4: 'cuarto', 5: 'quinto', 6: 'sexto' };

const temasVocab: Tema[] = TEMAS_VOCAB.map((t) => ({
  id: `i${t.grado}-${t.clave}`,
  grado: t.grado,
  materia: 'ingles',
  emoji: t.emoji,
  nombre: `Words: ${t.nombre}`,
  descripcion: `${t.lista.length} palabras con pronunciación`,
  palabras: ['ingles', 'english', 'vocabulario', 'vocabulary', 'words', ...t.palabras],
  crear: crearVocab(t.lista),
  vocab: t.lista,
}));

const temasFrases: Tema[] = [1, 2, 3, 4, 5, 6].flatMap((g) => [
  {
    id: `i${g}-frases`,
    grado: g,
    materia: 'ingles' as const,
    emoji: '🧩',
    nombre: 'Build the sentence',
    descripcion: 'Arma oraciones en inglés y tradúcelas',
    palabras: ['ingles', 'english', 'frases', 'oraciones', 'sentences', 'ordenar', 'build', 'traducir'],
    crear: crearFrases(FRASES[g]),
  },
  {
    id: `i${g}-escucha`,
    grado: g,
    materia: 'ingles' as const,
    emoji: '🎧',
    nombre: 'Listen and learn',
    descripcion: 'Escucha el inglés y responde',
    palabras: ['ingles', 'english', 'escuchar', 'listening', 'listen', 'audio', 'pronunciacion'],
    crear: (rng: Rng) => {
      // Mezcla palabras y frases del grado, siempre con audio.
      const palabrasGrado = TEMAS_VOCAB.filter((t) => t.grado === g);
      if (rng() < 0.5) return crearFrases(FRASES[g], true)(rng);
      const lista = elegir(rng, palabrasGrado).lista;
      const w = elegir(rng, lista);
      const otras = lista.filter((x) => x !== w);
      const k = lista.indexOf(w) + 50;
      const q = armar(rng, `🎧 Escucha y elige qué significa.${marca(k)}${marca(g)}`, w.es, otras.map((x) => x.es), `Oíste «${w.en}», que significa ${w.es}.`);
      return { ...q, habla: { texto: w.en, idioma: 'en' as const, oculto: true } };
    },
  },
]);

const temaIrregulares: Tema = {
  id: 'i6-v-irregulares',
  grado: 6,
  materia: 'ingles',
  emoji: '⏪',
  nombre: 'Irregular past verbs',
  descripcion: 'go → went, eat → ate…',
  palabras: ['ingles', 'english', 'irregular', 'past', 'pasado', 'verbos', 'went', 'ate'],
  crear: crearIrregulares,
  vocab: IRREGULARES.map((v) => W(`${v.base} → ${v.pasado}`, v.es)),
};

export const TEMAS_INGLES_JUEGO: Tema[] = [...temasVocab, temaIrregulares, ...temasFrases];

/* ───────────── Lecciones ───────────── */

export const LECCIONES_INGLES_JUEGO: Record<string, Leccion> = {};

for (const t of temasVocab) {
  const l = t.vocab!;
  LECCIONES_INGLES_JUEGO[t.id] = {
    resumen: `Aprende ${l.length} palabras nuevas en inglés. Toca cada palabra en la lista de abajo para oír cómo se pronuncia y repítela en voz alta.`,
    puntos: l.slice(0, 5).map((w) => `${w.en} = ${w.es}`).concat(['Repite cada palabra en voz alta: así recuerdas mejor.']),
    practica: `Elige cinco palabras de esta lista y búscalas o señálalas en tu casa. Dilas en inglés en voz alta.`,
  };
}

LECCIONES_INGLES_JUEGO['i6-v-irregulares'] = {
  resumen: 'Algunos verbos no forman el pasado con -ed. Son los verbos irregulares: hay que aprenderlos uno por uno.',
  puntos: ['go → went (ir)', 'eat → ate (comer)', 'see → saw (ver)', 'have → had (tener)', 'make → made (hacer)'],
  practica: 'Escribe tres oraciones sobre lo que hiciste ayer usando verbos irregulares.',
};

for (const g of [1, 2, 3, 4, 5, 6]) {
  LECCIONES_INGLES_JUEGO[`i${g}-frases`] = {
    resumen: `Practica armar oraciones de ${NOMBRE_GRADO[g]} grado: toca las palabras en orden para formar la oración en inglés.`,
    puntos: FRASES[g].slice(0, 3).map((f) => `${f.en} = ${f.es}`).concat(['Lee cada oración en voz alta cuando la armes.']),
    practica: 'Escribe tres oraciones tuyas en inglés parecidas a las del tema y léelas en voz alta.',
  };
  LECCIONES_INGLES_JUEGO[`i${g}-escucha`] = {
    resumen: 'Para aprender un idioma hay que escucharlo mucho. Escucha cada audio con atención y elige la respuesta. Puedes pulsar 🐢 para oírlo despacio.',
    puntos: ['Pulsa 🔊 para repetir el audio.', 'Pulsa 🐢 para oírlo más lento.', 'No pasa nada si fallas: ¡así se aprende!'],
    practica: 'Escucha una canción o un video corto en inglés con un adulto y escribe tres palabras que reconozcas.',
  };
}
