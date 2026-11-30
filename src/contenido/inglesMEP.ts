import type { Tema } from './tipos';
import { banco, item as i, type ItemBanco } from './ayudas';
import type { Leccion } from './lecciones';

/**
 * Temas de Inglés agregados al revisar el Scope and Sequence del MEP para I y II Ciclos
 * (escenarios: All about me, We are all different, A Tour Around my Community, Learning is Fun,
 * Home Sweet Home, Fabulous Flora and Fauna, May I help you?, Welcome to Costa Rica!,
 * Weather Wise, Natural Treasures, What a Disaster!, Go Green, Pura Vida in many ways,
 * Connecting Electronically, Costa Rican Heroes, Environmentally Speaking, Staying Safe in a Digital World).
 * Preguntas en inglés; explicaciones en español.
 */

const L = (resumen: string, puntos: string[], practica: string): Leccion => ({ resumen, puntos, practica });

const T = (grado: number, clave: string, emoji: string, nombre: string, descripcion: string, palabras: string[], items: ItemBanco[]): Tema => ({
  id: `i${grado}-${clave}`,
  grado,
  materia: 'ingles',
  emoji,
  nombre,
  descripcion,
  palabras: ['ingles', 'english', ...palabras],
  crear: banco(items),
});

/* ─────────────── 1.º ─────────────── */

const familia1: ItemBanco[] = [
  i('Your mother’s mother is your…', 'grandmother', ['sister', 'aunt', 'cousin'], 'Grandmother es abuela.'),
  i('Your father’s brother is your…', 'uncle', ['cousin', 'grandfather', 'brother'], 'Uncle es tío.'),
  i('"Sister" means…', 'hermana', ['hermano', 'prima', 'tía'], 'Sister es hermana.'),
  i('"Brother" means…', 'hermano', ['hermana', 'primo', 'tío'], 'Brother es hermano.'),
  i('Complete: "This is my ___. She is my mom’s sister."', 'aunt', ['uncle', 'brother', 'father'], 'Aunt es tía.'),
  i('Which word means "papá"?', 'dad', ['mom', 'baby', 'aunt'], 'Dad es papá y mom es mamá.'),
  i('Complete: "I have two ___ (hermanos)."', 'brothers', ['brother', 'brother’s', 'a brother'], 'Con dos usamos el plural: brothers.'),
  i('"Family" means…', 'familia', ['amigos', 'escuela', 'casa'], 'Family es familia.'),
  i('Complete: "My grandpa ___ tall." (He is tall)', 'is', ['am', 'are', 'be'], 'Con he/she usamos is.'),
  i('Your uncle’s son is your…', 'cousin', ['brother', 'grandfather', 'teacher'], 'Cousin es primo o prima.'),
];

const aspecto1: ItemBanco[] = [
  i('"Happy" means…', 'feliz', ['triste', 'cansado', 'enojado'], 'Happy es feliz.'),
  i('"Sad" means…', 'triste', ['feliz', 'asustado', 'contento'], 'Sad es triste.'),
  i('Complete: "I ___ tired."', 'am', ['is', 'are', 'be'], 'Con I usamos am.'),
  i('"Tall" is the opposite of…', 'short', ['big', 'long', 'old'], 'Tall (alto) y short (bajo) son opuestos.'),
  i('"Curly hair" means…', 'pelo rizado', ['pelo largo', 'pelo corto', 'pelo liso'], 'Curly es rizado.'),
  i('"Brown eyes" means…', 'ojos café', ['ojos azules', 'ojos verdes', 'ojos negros'], 'Brown es café.'),
  i('Complete: "She ___ long hair."', 'has', ['have', 'is', 'are'], 'Con she usamos has.'),
  i('What do you say when you are hungry?', 'I’m hungry.', ['I’m cold.', 'I’m sleepy.', 'I’m angry.'], 'Hungry es hambriento.'),
  i('"Angry" means…', 'enojado', ['feliz', 'dormido', 'cansado'], 'Angry es enojado.'),
  i('Complete: "My friend ___ nice."', 'is', ['are', 'am', 'have'], 'Con my friend (he/she) usamos is.'),
];

const clase1: ItemBanco[] = [
  i('You write with a…', 'pencil', ['book', 'desk', 'door'], 'Pencil es lápiz.'),
  i('You read a…', 'book', ['eraser', 'ruler', 'chair'], 'Book es libro.'),
  i('"Ruler" means…', 'regla', ['borrador', 'lápiz', 'tijeras'], 'Ruler es regla.'),
  i('"Eraser" means…', 'borrador', ['regla', 'mochila', 'cuaderno'], 'Eraser es borrador.'),
  i('What do you use to cut paper?', 'scissors', ['glue', 'crayons', 'a notebook'], 'Scissors son tijeras.'),
  i('"Notebook" means…', 'cuaderno', ['libro', 'pizarra', 'escritorio'], 'Notebook es cuaderno.'),
  i('The teacher says "Stand up". You…', 'get up on your feet', ['sit down', 'close your eyes', 'sing'], 'Stand up es ponerse de pie.'),
  i('The teacher says "Sit down". You…', 'sit', ['run', 'jump', 'clap'], 'Sit down es sentarse.'),
  i('Where do students play at school?', 'in the playground', ['in the kitchen', 'in the bank', 'in the hospital'], 'Playground es patio de recreo.'),
  i('"Open your book" means…', 'abre tu libro', ['cierra tu libro', 'lee en voz alta', 'guarda tu libro'], 'Open es abrir.'),
];

/* ─────────────── 2.º ─────────────── */

const escuela2: ItemBanco[] = [
  i('Where do you eat lunch at school?', 'in the cafeteria', ['in the library', 'in the bathroom', 'in the gym'], 'Cafeteria es comedor.'),
  i('Who is in charge of the school?', 'the principal', ['the student', 'the driver', 'the cook'], 'Principal es director o directora.'),
  i('"Library" means…', 'biblioteca', ['librería', 'laboratorio', 'oficina'], 'Library es biblioteca, no librería.'),
  i('Complete: "I ___ playing soccer at school."', 'like', ['likes', 'liking', 'am like'], 'Con I usamos like.'),
  i('Complete: "He ___ reading stories."', 'likes', ['like', 'liking', 'are like'], 'Con he usamos likes.'),
  i('"Good afternoon, class!" means…', 'buenas tardes, clase', ['buenos días, clase', 'adiós, clase', 'gracias, clase'], 'Afternoon es tarde.'),
  i('"What do you do at school?" Answer:', 'I read and write.', ['I am nine.', 'It is red.', 'My mom is tall.'], 'Responde con actividades.'),
  i('Complete: "Please ___ your hand."', 'raise', ['eat', 'drink', 'wear'], 'Raise your hand es levanta la mano.'),
  i('"Listen" means…', 'escuchar', ['hablar', 'escribir', 'mirar'], 'Listen es escuchar.'),
  i('"My favorite subject is math." Math means…', 'matemática', ['música', 'arte', 'ciencias'], 'Math es matemática.'),
];

const habitos2: ItemBanco[] = [
  i('A healthy habit is to…', 'wash your hands', ['eat only candy', 'stay up all night', 'skip breakfast'], 'Wash your hands es lavarse las manos.'),
  i('"Brush your teeth" means…', 'cepíllate los dientes', ['lávate las manos', 'báñate', 'péinate'], 'Teeth es dientes.'),
  i('Complete: "I drink ___ every day."', 'water', ['paper', 'shoes', 'chairs'], 'Water es agua.'),
  i('"Sleep" means…', 'dormir', ['correr', 'comer', 'leer'], 'Sleep es dormir.'),
  i('Which food is healthy?', 'an apple', ['candy', 'soda', 'chips'], 'Apple es manzana.'),
  i('Complete: "We ___ our room on Saturdays." (limpiar)', 'clean', ['cook', 'paint', 'break'], 'Clean es limpiar.'),
  i('"Sweep the floor" means…', 'barre el piso', ['lava el piso', 'pinta el piso', 'cubre el piso'], 'Sweep es barrer.'),
  i('You do the dishes in the…', 'kitchen', ['garden', 'garage', 'playground'], 'Dishes son los platos.'),
  i('Complete: "I ___ my bed every morning." (hacer la cama)', 'make', ['cook', 'wash', 'sweep'], 'Make the bed es hacer la cama.'),
];

const naturaleza2: ItemBanco[] = [
  i('Which one is a living thing?', 'a tree', ['a rock', 'a chair', 'a toy'], 'Tree es árbol: un ser vivo.'),
  i('Which one is a non-living thing?', 'a stone', ['a bird', 'a flower', 'a monkey'], 'Stone es piedra: no vive.'),
  i('Plants need…', 'water and sunlight', ['candy and TV', 'toys', 'shoes'], 'Water y sunlight son necesarios.'),
  i('A monkey lives in the…', 'forest', ['ocean', 'desert', 'kitchen'], 'Forest es bosque.'),
  i('A fish lives in the…', 'water', ['tree', 'nest', 'cave'], 'Water es agua.'),
  i('Birds make a…', 'nest', ['house of bricks', 'cave', 'car'], 'Nest es nido.'),
  i('"Flower" means…', 'flor', ['fruta', 'hoja', 'raíz'], 'Flower es flor.'),
  i('"Leaf" means…', 'hoja', ['flor', 'raíz', 'tallo'], 'Leaf es hoja.'),
  i('To protect nature, we should…', 'not throw trash on the ground', ['cut all the trees', 'hurt animals', 'waste water'], 'Trash es basura.'),
  i('"Pet" means…', 'mascota', ['planta', 'granja', 'juguete'], 'Pet es mascota.'),
];

/* ─────────────── 3.º ─────────────── */

const tareas3: ItemBanco[] = [
  i('"Chores" means…', 'quehaceres', ['juegos', 'deportes', 'tareas de matemática'], 'Chores son los quehaceres de la casa.'),
  i('Complete: "I ___ the dishes after dinner."', 'wash', ['paint', 'break', 'jump'], 'Wash the dishes es lavar los platos.'),
  i('"Can you help me?" means…', '¿puedes ayudarme?', ['¿puedes verme?', '¿quieres comer?', '¿dónde estás?'], 'Help es ayudar.'),
  i('Answer: "Can you help me?"', 'Sure! I can help you.', ['Yes, it is red.', 'I have a cat.', 'See you later.'], 'Sure es claro, por supuesto.'),
  i('Where is the broom? "It’s ___ the closet."', 'in', ['to', 'of', 'by'], 'In the closet es en el armario.'),
  i('"Take out the trash" means…', 'saca la basura', ['compra basura', 'lava la basura', 'cuenta la basura'], 'Trash es basura.'),
  i('Complete: "She ___ the table every night." (poner la mesa)', 'sets', ['sit', 'set', 'setting'], 'Con she: sets.'),
  i('Complete: "My dad ___ the car on Sundays." (lavar)', 'washes', ['wash', 'washing', 'washed'], 'Con he agregamos -es: washes.'),
  i('"Feed the dog" means…', 'dale de comer al perro', ['baña al perro', 'pasea al perro', 'juega con el perro'], 'Feed es dar de comer.'),
];

const compras3: ItemBanco[] = [
  i('"How much does it cost?" means…', '¿cuánto cuesta?', ['¿cuántos años tienes?', '¿dónde está?', '¿qué hora es?'], 'Cost es costar.'),
  i('"May I help you?" is said by…', 'a store clerk', ['a mailbox', 'a bus', 'a street'], 'Clerk es dependiente.'),
  i('Complete: "It ___ five dollars."', 'costs', ['cost', 'costing', 'cost it'], 'Con it usamos costs.'),
  i('You buy shoes at a…', 'shoe store', ['bakery', 'pharmacy', 'bank'], 'Shoe store es zapatería.'),
  i('"Cheap" means…', 'barato', ['caro', 'bonito', 'grande'], 'Cheap es barato.'),
  i('"Expensive" means…', 'caro', ['barato', 'viejo', 'pequeño'], 'Expensive es caro.'),
  i('You buy vegetables at the…', 'market', ['library', 'hospital', 'school'], 'Market es mercado.'),
  i('"I need a pair of shoes" means…', 'necesito un par de zapatos', ['quiero un par de calcetines', 'tengo un par de zapatos', 'vendo zapatos'], 'Pair es par.'),
  i('Complete: "I would like ___ kilo of tomatoes."', 'one', ['much', 'a lot', 'many'], 'One kilo es un kilo.'),
];

const costaRica3: ItemBanco[] = [
  i('Costa Rica is a…', 'country', ['city', 'street', 'school'], 'Country es país.'),
  i('How do you get to the beach? By…', 'bus or car', ['book', 'pencil', 'lamp'], 'Bus es autobús; car es carro.'),
  i('"Volcano" means…', 'volcán', ['playa', 'río', 'bosque'], 'Volcano es volcán.'),
  i('"Beach" means…', 'playa', ['río', 'volcán', 'montaña'], 'Beach es playa.'),
  i('"Mountain" means…', 'montaña', ['playa', 'río', 'isla'], 'Mountain es montaña.'),
  i('Complete: "How will I get there?" — "You can go ___ plane."', 'by', ['in', 'at', 'with'], 'By plane es en avión.'),
  i('A national park is a place where…', 'nature is protected', ['only cars can go', 'people build malls', 'there is no water'], 'Park es parque.'),
  i('"Where can I go?" means…', '¿adónde puedo ir?', ['¿qué puedo comer?', '¿cuánto cuesta?', '¿cómo te llamas?'], 'Where es dónde.'),
  i('Complete: "Costa Rica is ___ Nicaragua and Panama."', 'between', ['under', 'behind', 'inside'], 'Between es entre.'),
];

/* ─────────────── 4.º ─────────────── */

const emociones4: ItemBanco[] = [
  i('"Excited" means…', 'emocionado', ['aburrido', 'cansado', 'enfermo'], 'Excited es emocionado.'),
  i('"Bored" means…', 'aburrido', ['emocionado', 'valiente', 'contento'], 'Bored es aburrido.'),
  i('Complete: "When it rains, I feel ___."', 'sleepy', ['sunny', 'rainbow', 'umbrella'], 'Sleepy es con sueño.'),
  i('Complete: "Yesterday I ___ happy because it was sunny."', 'was', ['am', 'were', 'is'], 'Yesterday indica pasado: was.'),
  i('Complete: "We ___ at the beach last summer."', 'were', ['was', 'is', 'are'], 'Con we usamos were.'),
  i('"I am planning a vacation" means…', 'estoy planeando unas vacaciones', ['estoy cocinando', 'estoy durmiendo', 'estoy limpiando'], 'Vacation es vacaciones.'),
  i('"Scared" means…', 'asustado', ['enojado', 'feliz', 'hambriento'], 'Scared es asustado.'),
  i('Which is a rain activity indoors?', 'playing a board game', ['swimming in the sea', 'flying a kite', 'playing on the beach'], 'Board game es juego de mesa.'),
  i('Complete: "I like summer ___ it is hot."', 'because', ['but', 'or', 'so'], 'Because es porque.'),
];

const emergencias4: ItemBanco[] = [
  i('In Costa Rica, the emergency number is…', '911', ['100', '123', '555'], 'Es el 9-1-1.'),
  i('"Earthquake" means…', 'terremoto', ['tormenta', 'incendio', 'inundación'], 'Earthquake es terremoto o sismo.'),
  i('"Flood" means…', 'inundación', ['terremoto', 'incendio', 'huracán'], 'Flood es inundación.'),
  i('"Fire" means…', 'fuego', ['agua', 'tierra', 'aire'], 'Fire es fuego.'),
  i('During an earthquake, you should…', 'stay calm and go to a safe place', ['run into the street at once', 'hide under a window', 'shout'], 'Safe place es lugar seguro.'),
  i('"I have a headache" means…', 'me duele la cabeza', ['me duele el estómago', 'me duele la mano', 'me duele el pie'], 'Headache es dolor de cabeza.'),
  i('"I have a stomachache" means…', 'me duele el estómago', ['me duele la cabeza', 'me duele el pie', 'me duele la garganta'], 'Stomach es estómago.'),
  i('A doctor works at a…', 'hospital', ['bakery', 'school bus', 'zoo'], 'Hospital es hospital.'),
  i('"Call 911" means…', 'llama al 911', ['escribe al 911', 'olvida el 911', 'compra el 911'], 'Call es llamar.'),
  i('Complete: "I ___ feeling well." (no me siento bien)', 'am not', ['not am', 'do not', 'is not'], 'I am not feeling well.'),
];

const granja4: ItemBanco[] = [
  i('A cow gives us…', 'milk', ['eggs', 'honey', 'wool'], 'Milk es leche.'),
  i('A hen gives us…', 'eggs', ['milk', 'wool', 'meat only'], 'Eggs son huevos.'),
  i('"Farmer" means…', 'agricultor', ['panadero', 'doctor', 'maestro'], 'Farmer es agricultor.'),
  i('You buy fruits and vegetables at the…', 'farmers’ market', ['police station', 'airport', 'museum'], 'Market es mercado.'),
  i('Complete: "I need some ___ for the salad." (tomates)', 'tomatoes', ['tomato', 'tomatos', 'a tomatoes'], 'Plural irregular: tomatoes.'),
  i('"Corn" means…', 'maíz', ['arroz', 'frijoles', 'papa'], 'Corn es maíz.'),
  i('"Rice and beans" in Spanish is…', 'arroz y frijoles', ['pan y queso', 'sopa y carne', 'huevo y papa'], 'Rice es arroz; beans son frijoles.'),
  i('"First, cut the vegetables." The word "first" means…', 'primero', ['luego', 'al final', 'nunca'], 'First es primero.'),
  i('Complete: "We go to the park. ___ is next to the farm." (it)', 'It', ['They', 'He', 'We'], 'Para una cosa singular usamos it.'),
  i('Where do cows live?', 'on a farm', ['in a hospital', 'in the ocean', 'in a bank'], 'Farm es finca o granja.'),
];

const futuro4: ItemBanco[] = [
  i('Complete: "Tomorrow I am ___ to visit my aunt."', 'going', ['go', 'went', 'goes'], 'Going to expresa planes futuros.'),
  i('Complete: "She is going to ___ a cake."', 'bake', ['bakes', 'baked', 'baking'], 'Después de going to va el verbo sin cambio.'),
  i('"Next weekend" means…', 'el próximo fin de semana', ['el fin de semana pasado', 'ayer', 'ahora'], 'Next es próximo.'),
  i('Complete: "They are going to ___ soccer tomorrow."', 'play', ['plays', 'played', 'playing'], 'Going to + verbo base.'),
  i('"What are you going to do?" asks about…', 'a plan', ['a name', 'a color', 'a price'], 'Pregunta por planes.'),
  i('Complete: "We ___ going to travel next month."', 'are', ['is', 'am', 'be'], 'Con we usamos are.'),
  i('Complete: "I ___ going to study tonight."', 'am', ['is', 'are', 'be'], 'Con I usamos am.'),
  i('Which word shows future?', 'tomorrow', ['yesterday', 'last week', 'ago'], 'Tomorrow es mañana.'),
  i('"I’m not going to go" means…', 'no voy a ir', ['no fui', 'no iré nunca', 'no voy ahora'], 'Not niega el plan.'),
];

/* ─────────────── 5.º ─────────────── */

const dispositivos5: ItemBanco[] = [
  i('"Laptop" means…', 'computadora portátil', ['teléfono', 'televisor', 'impresora'], 'Laptop es portátil.'),
  i('"Tablet" is used to…', 'read, play and study', ['cook', 'swim', 'sweep'], 'Es un dispositivo electrónico.'),
  i('Complete: "Press the ___ button to turn on the computer."', 'power', ['spoon', 'tree', 'shoe'], 'Power es encendido.'),
  i('"Charger" means…', 'cargador', ['cable de red', 'audífonos', 'pantalla'], 'Charger es cargador.'),
  i('"Screen" means…', 'pantalla', ['teclado', 'ratón', 'cargador'], 'Screen es pantalla.'),
  i('"Keyboard" means…', 'teclado', ['pantalla', 'ratón', 'impresora'], 'Keyboard es teclado.'),
  i('To care for a device, you should…', 'keep it clean and dry', ['drop it', 'leave it in the rain', 'throw it'], 'Dry es seco.'),
  i('Complete: "I am ___ a video on my phone." (viendo)', 'watching', ['watch', 'watches', 'watched'], 'Present continuous: be + verbo + ing.'),
  i('"Headphones" are used to…', 'listen to sounds privately', ['write', 'draw', 'measure'], 'Headphones son audífonos.'),
  i('Which is better for typing a long essay?', 'a computer with a keyboard', ['a toy', 'a flashlight', 'a microwave'], 'Keyboard es teclado.'),
];

const comida5: ItemBanco[] = [
  i('Which food is healthy?', 'vegetables', ['candy', 'cookies', 'soda'], 'Vegetables son vegetales.'),
  i('Complete: "I would like ___ water."', 'some', ['a', 'many', 'an'], 'Water no se cuenta: usamos some.'),
  i('Complete: "How ___ apples do you have?"', 'many', ['much', 'any', 'a'], 'Apples se cuentan: many.'),
  i('Complete: "How ___ milk do you drink?"', 'much', ['many', 'any', 'a'], 'Milk no se cuenta: much.'),
  i('"Ingredient" means…', 'ingrediente', ['instrucción', 'cuchillo', 'receta'], 'Ingredient es ingrediente.'),
  i('"Chop the onion" means…', 'pica la cebolla', ['pela la cebolla', 'compra la cebolla', 'lava la cebolla'], 'Chop es picar.'),
  i('"Boil" means…', 'hervir', ['freír', 'congelar', 'cortar'], 'Boil es hervir.'),
  i('Costa Rica’s typical breakfast is…', 'gallo pinto', ['pizza', 'sushi', 'tacos'], 'Rice and beans.'),
  i('"Fresh fruit" means…', 'fruta fresca', ['fruta seca', 'fruta cara', 'fruta vieja'], 'Fresh es fresco.'),
  i('Complete: "There ___ any juice."', 'isn’t', ['aren’t', 'am not', 'don’t'], 'Con una sustancia no contable: there isn’t any.'),
];

const accion5: ItemBanco[] = [
  i('Complete: "She is ___ a book now."', 'reading', ['read', 'reads', 'readed'], 'Present continuous: reading.'),
  i('Complete: "They ___ playing soccer."', 'are', ['is', 'am', 'be'], 'Con they usamos are.'),
  i('Complete: "I ___ not sleeping."', 'am', ['is', 'are', 'do'], 'I am not sleeping.'),
  i('Complete: "What ___ you doing?"', 'are', ['is', 'am', 'do'], 'Con you usamos are.'),
  i('"Right now" means…', 'ahora mismo', ['ayer', 'mañana', 'nunca'], 'Right now es en este momento.'),
  i('Complete: "He is ___ to the park." (caminando)', 'walking', ['walk', 'walks', 'walked'], 'Walking es caminando.'),
  i('"Do you have plans for the weekend?" means…', '¿tienes planes para el fin de semana?', ['¿tienes tarea?', '¿tienes hambre?', '¿tienes un perro?'], 'Plans son planes.'),
  i('"There is a parade in town" means…', 'hay un desfile en el pueblo', ['hay un río en el pueblo', 'hay un hotel en el pueblo', 'hay una tormenta'], 'Parade es desfile.'),
  i('Complete: "We ___ eating lunch."', 'are', ['is', 'am', 'does'], 'Con we usamos are.'),
];

const parque5: ItemBanco[] = [
  i('"Wildlife" means…', 'vida silvestre', ['vida diaria', 'vida escolar', 'vida nocturna'], 'Wildlife es la fauna silvestre.'),
  i('"Trail" means…', 'sendero', ['carretera', 'río', 'edificio'], 'Trail es sendero.'),
  i('In a national park you should…', 'stay on the trail', ['feed the animals', 'pick all the flowers', 'leave trash'], 'Trail es sendero.'),
  i('"Do not litter" means…', 'no botes basura', ['no corras', 'no grites', 'no comas'], 'Litter es tirar basura.'),
  i('Complete: "We saw a ___ in the tree." (perezoso)', 'sloth', ['shark', 'whale', 'camel'], 'Sloth es perezoso.'),
  i('"Harmful" means…', 'dañino', ['útil', 'gracioso', 'rápido'], 'Harm es dañar.'),
  i('Which action harms nature?', 'cutting trees without control', ['planting trees', 'recycling', 'saving water'], 'Cutting es cortar.'),
  i('Which action protects the planet?', 'using less plastic', ['burning garbage', 'wasting energy', 'polluting rivers'], 'Plastic es plástico.'),
  i('"Healthy lifestyle" means…', 'estilo de vida saludable', ['estilo de ropa', 'estilo de música', 'estilo de casa'], 'Healthy es saludable.'),
  i('"Protect" means…', 'proteger', ['destruir', 'comprar', 'vender'], 'Protect es proteger.'),
];

/* ─────────────── 6.º ─────────────── */

const fiesta6: ItemBanco[] = [
  i('"Invitation" means…', 'invitación', ['invento', 'inversión', 'instrucción'], 'Invitation es invitación.'),
  i('An invitation usually says the…', 'date, time and place', ['price of bread', 'color of the sky', 'name of a river'], 'Date, time y place son los datos clave.'),
  i('Complete: "Will you come to my party?" — "Yes, I ___."', 'will', ['do', 'am', 'did'], 'Respuesta corta: Yes, I will.'),
  i('Complete: "I ___ bring a cake."', 'will', ['am', 'did', 'does'], 'Will + verbo expresa decisión o promesa.'),
  i('"RSVP" at the end of an invitation asks you to…', 'confirm if you will come', ['bring a gift', 'wear a costume', 'bring food'], 'RSVP es confirmar asistencia.'),
  i('Complete: "In the future, I ___ be a scientist."', 'will', ['did', 'am', 'was'], 'Will + be para el futuro.'),
  i('"Gadget" means…', 'aparato o dispositivo', ['regalo', 'receta', 'juego de mesa'], 'Gadget es un aparato.'),
  i('"Schedule" means…', 'horario', ['mochila', 'camino', 'idioma'], 'Schedule es horario.'),
  i('"Let’s plan a party!" means…', '¡planeemos una fiesta!', ['¡cancelemos la fiesta!', '¡fui a la fiesta!', '¡no hay fiesta!'], 'Let’s es vamos a.'),
];

const selva6: ItemBanco[] = [
  i('"Rainforest" means…', 'bosque lluvioso', ['desierto', 'playa', 'montaña de nieve'], 'Rainforest es bosque tropical lluvioso.'),
  i('Litter is bad because it…', 'pollutes and harms animals', ['feeds the plants', 'cleans rivers', 'makes paper'], 'Pollute es contaminar.'),
  i('Complete: "We should ___ trash in the bin."', 'put', ['eat', 'paint', 'wear'], 'Bin es basurero.'),
  i('"Deforestation" means…', 'tala de bosques', ['siembra de árboles', 'reciclaje', 'lluvia'], 'Forest es bosque.'),
  i('"Endangered" means…', 'en peligro de extinción', ['muy grande', 'muy rápido', 'muy bonito'], 'Danger es peligro.'),
  i('Complete: "The rainforest is a ___." (tesoro)', 'treasure', ['trash', 'toy', 'train'], 'Treasure es tesoro.'),
  i('"Reduce, reuse, recycle" means…', 'reducir, reutilizar, reciclar', ['romper, regalar, rodar', 'reír, rodar, regar', 'recoger, rifar, repetir'], 'Son las 3 R.'),
  i('Which is a way to rescue the rainforest?', 'plant native trees', ['cut more trees', 'start fires', 'dump waste'], 'Plant es sembrar.'),
  i('Complete: "If we cut all the trees, animals ___ lose their homes."', 'will', ['did', 'are', 'was'], 'If + presente, will + verbo.'),
];

const famosos6: ItemBanco[] = [
  i('Complete: "Franklin Chang-Díaz ___ an astronaut."', 'is', ['are', 'were', 'be'], 'Es un hecho actual: is.'),
  i('"Famous" means…', 'famoso', ['fantasma', 'fácil', 'feliz'], 'Famous es famoso.'),
  i('Complete: "Juan Santamaría ___ born in Alajuela."', 'was', ['were', 'is', 'am'], 'Nació en el pasado: was born.'),
  i('"Brave" means…', 'valiente', ['cansado', 'hambriento', 'tímido'], 'Brave es valiente.'),
  i('"He helped many people" is…', 'in the past', ['in the future', 'right now', 'never'], 'Helped es pasado.'),
  i('"Who is your hero?" asks about…', 'a person you admire', ['a place', 'a food', 'a number'], 'Hero es héroe.'),
  i('Complete: "My hero is the best ___ she is kind."', 'because', ['but', 'if', 'or'], 'Because es porque.'),
  i('"Tell me a story" means…', 'cuéntame una historia', ['escribe una carta', 'dibuja una casa', 'dime la hora'], 'Story es historia.'),
  i('A story usually has a…', 'beginning, middle and end', ['price and size', 'color and weight', 'north and south'], 'Beginning, middle y end.'),
  i('"Act it out" means…', 'actúalo', ['olvídalo', 'córtalo', 'cómpralo'], 'Act es actuar.'),
];

/* ═══════════════ LISTA ═══════════════ */

export const TEMAS_INGLES_MEP: Tema[] = [
  T(1, 'familia', '👨‍👩‍👧', 'My family', 'Miembros de la familia', ['family', 'familia', 'mother', 'father', 'sister', 'brother', 'grandmother', 'uncle', 'aunt', 'cousin'], familia1),
  T(1, 'aspecto', '😀', 'How I look and feel', 'Emociones y aspecto físico', ['feelings', 'emociones', 'happy', 'sad', 'tall', 'hair', 'eyes', 'look'], aspecto1),
  T(1, 'clase', '✏️', 'My classroom', 'Útiles y órdenes de clase', ['classroom', 'school', 'pencil', 'book', 'ruler', 'scissors', 'stand up', 'sit down'], clase1),
  T(2, 'escuela', '🏫', 'Learning is fun!', 'Escuela, comedor y lo que me gusta', ['school', 'cafeteria', 'library', 'principal', 'like', 'subjects', 'classroom language'], escuela2),
  T(2, 'habitos', '🧼', 'Healthy habits and chores', 'Hábitos saludables y quehaceres', ['healthy habits', 'habitos', 'wash', 'clean', 'sweep', 'dishes', 'brush teeth', 'water'], habitos2),
  T(2, 'naturaleza', '🌿', 'Nature and living things', 'Seres vivos, plantas y hábitats', ['nature', 'naturaleza', 'living things', 'plants', 'flower', 'leaf', 'habitat', 'pets'], naturaleza2),
  T(3, 'tareas', '🧹', 'Family chores', 'Quehaceres y pedir ayuda', ['chores', 'help', 'broom', 'trash', 'dishes', 'feed', 'family'], tareas3),
  T(3, 'compras', '🛍️', 'May I help you?', 'Comprar y preguntar precios', ['shopping', 'compras', 'how much', 'cost', 'cheap', 'expensive', 'market', 'store'], compras3),
  T(3, 'costa-rica', '🇨🇷', 'Welcome to Costa Rica!', 'Lugares y transporte', ['costa rica', 'places', 'beach', 'volcano', 'mountain', 'transport', 'by bus', 'between'], costaRica3),
  T(4, 'emociones', '🌦️', 'Feelings and plans for any weather', 'Emociones, vacaciones y porque', ['feelings', 'weather', 'excited', 'bored', 'vacation', 'was', 'were', 'because'], emociones4),
  T(4, 'emergencias', '🚑', 'Emergencies and health', '911, sismos y dolores', ['emergency', '911', 'earthquake', 'flood', 'doctor', 'headache', 'stomachache', 'hospital'], emergencias4),
  T(4, 'granja', '🐄', 'At the farm and the market', 'Granja, mercado y comida', ['farm', 'granja', 'market', 'cow', 'hen', 'corn', 'vegetables', 'tomatoes', 'first'], granja4),
  T(4, 'futuro', '📅', 'Going to: my plans', 'Hablar de planes futuros', ['going to', 'future', 'futuro', 'plans', 'tomorrow', 'next weekend', 'planes'], futuro4),
  T(5, 'dispositivos', '💻', 'Electronic devices', 'Usar y cuidar dispositivos', ['devices', 'laptop', 'tablet', 'screen', 'keyboard', 'charger', 'headphones', 'electronics'], dispositivos5),
  T(5, 'comida', '🥗', 'Healthy food and cooking', 'Ingredientes, much/many y recetas', ['food', 'cooking', 'ingredients', 'much', 'many', 'some', 'any', 'recipe', 'gallo pinto'], comida5),
  T(5, 'accion', '🏃', 'What are you doing? Present continuous', 'Acciones en este momento', ['present continuous', 'now', 'ing', 'weekend', 'plans', 'town', 'parade'], accion5),
  T(5, 'parque', '🌳', 'A trip to a national park', 'Parques y cuidado de la naturaleza', ['national park', 'wildlife', 'trail', 'sloth', 'harm', 'protect', 'healthy lifestyle'], parque5),
  T(6, 'fiesta', '🎉', 'Let’s plan a party!', 'Invitaciones y will', ['party', 'invitation', 'will', 'future', 'schedule', 'gadget', 'rsvp'], fiesta6),
  T(6, 'selva', '🌴', 'Saving the rainforest', 'Basura y bosque lluvioso', ['rainforest', 'litter', 'deforestation', 'endangered', 'recycle', 'trash', 'if', 'will'], selva6),
  T(6, 'famosos', '🌟', 'Heroes and famous people', 'Describir personas y contar historias', ['heroes', 'famous', 'brave', 'was', 'is', 'story', 'because', 'beginning middle end'], famosos6),
];

export const LECCIONES_INGLES_MEP: Record<string, Leccion> = {
  'i1-familia': L('Aprende los nombres de la familia en inglés: mother, father, sister, brother, grandmother, grandfather, aunt, uncle, cousin.', ['mom = mamá; dad = papá.', 'Con he/she usamos is: My grandpa is tall.', 'Para plural agregamos -s: two brothers.'], 'Presenta a tu familia en inglés: This is my mom.'),
  'i1-aspecto': L('Para decir cómo te sientes usa I am + emoción. Para describir a alguien usa has + característica.', ['I am happy / sad / tired / hungry.', 'She has long hair. He has brown eyes.', 'Tall (alto) es lo contrario de short (bajo).'], 'Describe a un amigo: He has short hair and brown eyes.'),
  'i1-clase': L('Nombra los útiles del salón y entiende las órdenes de la maestra.', ['pencil, book, ruler, eraser, notebook, scissors.', 'Stand up = ponte de pie; sit down = siéntate.', 'Open your book = abre tu libro.'], 'Señala diez objetos de tu aula y di su nombre en inglés.'),
  'i2-escuela': L('Habla de tu escuela: lugares, personas y lo que te gusta. I like… (yo) / He likes… (él).', ['cafeteria = comedor; library = biblioteca; principal = director.', 'Con he/she el verbo lleva -s: likes.', 'Raise your hand = levanta la mano.'], 'Di tres cosas que te gustan de la escuela en inglés.'),
  'i2-habitos': L('Los hábitos saludables y los quehaceres se dicen con verbos de acción.', ['wash your hands, brush your teeth, drink water, sleep.', 'sweep = barrer; clean = limpiar; make the bed = hacer la cama.', 'Los alimentos sanos: apple, vegetables, water.'], 'Haz una lista de tus hábitos saludables en inglés.'),
  'i2-naturaleza': L('Los seres vivos nacen, crecen y mueren; los no vivos no. Las plantas necesitan agua y luz.', ['Living: tree, bird, monkey. Non-living: stone, chair.', 'A fish lives in the water; a bird makes a nest.', 'Cuidar la naturaleza: no tirar basura.'], 'Clasifica diez objetos de tu casa en living y non-living.'),
  'i3-tareas': L('En casa todos ayudamos con quehaceres (chores). Se pide ayuda con Can you help me?', ['wash the dishes, take out the trash, feed the dog.', 'Con he/she: washes, sets.', 'Where is the broom? It’s in the closet.'], 'Escribe tus tres quehaceres favoritos y cuándo los haces.'),
  'i3-compras': L('Para comprar: May I help you? How much does it cost? It costs five dollars.', ['cheap = barato; expensive = caro.', 'A pair of shoes = un par de zapatos.', 'Con it usamos costs.'], 'Juega a la tienda con un amigo y pregunta precios en inglés.'),
  'i3-costa-rica': L('Habla de lugares de Costa Rica y cómo llegar: beach, volcano, mountain; by bus, by car, by plane.', ['Costa Rica is between Nicaragua and Panama.', 'How will I get there? By bus.', 'Un national park protege la naturaleza.'], 'Cuenta a un amigo a qué lugar de Costa Rica irías y cómo llegarías.'),
  'i4-emociones': L('El pasado de to be es was (I, he, she, it) y were (you, we, they). Because da una razón.', ['I was happy yesterday. We were at the beach.', 'excited, bored, scared, sleepy.', 'I like summer because it is hot.'], 'Cuenta cómo te sentiste ayer y por qué.'),
  'i4-emergencias': L('En una emergencia se llama al 911. Para explicar dolores usa I have a… (headache, stomachache).', ['earthquake = terremoto; flood = inundación; fire = fuego.', 'Mantén la calma y ve a un lugar seguro.', 'I am not feeling well = no me siento bien.'], 'Escribe un plan de emergencia de tu casa con palabras en inglés.'),
  'i4-granja': L('En la granja: cow (leche), hen (huevos), corn (maíz). En el mercado compramos frutas y vegetales.', ['tomatoes se escribe con -es en plural.', 'First (primero), then (luego), finally (al final).', 'Rice and beans = arroz y frijoles.'], 'Escribe la receta de un plato típico con first y then.'),
  'i4-futuro': L('Para hablar de planes usa be + going to + verbo: I am going to study.', ['I am / you are / he is / we are + going to.', 'tomorrow, next weekend, next month.', 'Después de going to, el verbo no cambia.'], 'Escribe tres planes que tengas para el fin de semana.'),
  'i5-dispositivos': L('Aprende el vocabulario de aparatos electrónicos y cómo cuidarlos.', ['laptop, tablet, screen, keyboard, charger, headphones.', 'Mantenlos limpios y secos.', 'I am watching a video: presente continuo.'], 'Nombra en inglés los dispositivos de tu casa.'),
  'i5-comida': L('Usa much con cosas incontables (water, milk) y many con contables (apples). Some/any para cantidades.', ['How many apples? How much milk?', 'I would like some water.', 'chop = picar; boil = hervir; fresh = fresco.'], 'Escribe los ingredientes de tu comida favorita en inglés.'),
  'i5-accion': L('El presente continuo habla de lo que pasa ahora: am/is/are + verbo con -ing.', ['She is reading. They are playing.', 'What are you doing?', 'Right now = ahora mismo.'], 'Mira a tu alrededor y di lo que hace cada persona.'),
  'i5-parque': L('En un parque nacional cuidamos la naturaleza: seguimos el sendero y no tiramos basura.', ['wildlife = vida silvestre; trail = sendero.', 'Acciones que dañan: cutting trees, polluting.', 'Acciones que protegen: planting trees, recycling.'], 'Haz un cartel en inglés para cuidar un parque.'),
  'i6-fiesta': L('Para planear una fiesta escribe una invitación con fecha, hora y lugar. Usa will para promesas y planes.', ['Will you come? Yes, I will.', 'I will bring a cake.', 'RSVP = confirmar asistencia.'], 'Escribe una invitación en inglés para tu cumpleaños.'),
  'i6-selva': L('La basura daña a los animales y contamina; el bosque lluvioso es un tesoro. If + presente, will + verbo.', ['Reduce, reuse, recycle.', 'If we cut trees, animals will lose their homes.', 'endangered = en peligro de extinción.'], 'Escribe tres formas de ayudar al bosque lluvioso.'),
  'i6-famosos': L('Para hablar de héroes y personas famosas usa is (hoy) y was (en el pasado). Para contar una historia: beginning, middle, end.', ['Chang-Díaz is an astronaut.', 'Juan Santamaría was brave.', 'Tell me a story = cuéntame una historia.'], 'Cuenta en inglés la historia de un héroe en tres frases.'),
};
