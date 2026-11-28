import type { Tema } from './tipos';
import { banco, item } from './ayudas';

const T = (grado: number, clave: string, emoji: string, nombre: string, descripcion: string, palabras: string[], crear: Tema['crear']): Tema => ({
  id: `i${grado}-${clave}`,
  grado,
  materia: 'ingles',
  emoji,
  nombre,
  descripcion,
  palabras,
  crear,
});

// Preguntas en inglés, explicaciones en español para que el niño entienda.

const hello1 = banco([
  item('How do you say "Hola" in English?', 'Hello', ['Goodbye', 'Thanks', 'Please'], 'Hello significa hola.'),
  item('Complete: "Hi! I ___ Ana."', 'am', ['is', 'are', 'be'], 'Con "I" usamos "am": I am.'),
  item('What do you say when you leave?', 'Goodbye', ['Hello', 'Good morning', 'Please'], 'Goodbye significa adiós.'),
  item('"Good morning" is used…', 'in the morning', ['at night', 'in the afternoon only', 'never'], 'Good morning es buenos días.'),
  item('Someone asks: "How are you?" A good answer is…', 'I’m fine, thank you.', ['My name is Pedro.', 'It’s blue.', 'I have two dogs.'], 'How are you? significa ¿cómo estás?'),
  item('"Thank you" means…', 'Gracias', ['Por favor', 'Hola', 'Adiós'], 'Thank you es gracias.'),
]);

const numeros1 = banco([
  item('Which word is the number 7?', 'seven', ['six', 'eleven', 'three'], '7 se dice seven.'),
  item('Which word is the number 15?', 'fifteen', ['fifty', 'five', 'fourteen'], '15 se dice fifteen.'),
  item('What color is a banana?', 'yellow', ['blue', 'red', 'black'], 'Yellow significa amarillo.'),
  item('What color is the sky on a sunny day?', 'blue', ['green', 'pink', 'brown'], 'Blue significa azul.'),
  item('How do you say "rojo" in English?', 'red', ['green', 'white', 'orange'], 'Red significa rojo.'),
  item('Which word is the number 12?', 'twelve', ['twenty', 'two', 'ten'], '12 se dice twelve.'),
]);

const casa2 = banco([
  item('Where do you sleep?', 'In the bedroom', ['In the kitchen', 'In the bathroom', 'In the garden'], 'Bedroom es dormitorio.'),
  item('Where do you cook?', 'In the kitchen', ['In the bedroom', 'In the classroom', 'In the garage'], 'Kitchen es cocina.'),
  item('Complete: "There ___ a book on the desk."', 'is', ['are', 'am', 'be'], 'Con una sola cosa usamos there is.'),
  item('Complete: "There ___ three chairs."', 'are', ['is', 'am', 'be'], 'Con varias cosas usamos there are.'),
  item('What do you use to write?', 'A pencil', ['A spoon', 'A shoe', 'A chair'], 'Pencil significa lápiz.'),
  item('Who teaches students at school?', 'A teacher', ['A doctor', 'A driver', 'A farmer'], 'Teacher significa maestro o maestra.'),
]);

const animales2 = banco([
  item('What is "perro" in English?', 'dog', ['cat', 'bird', 'fish'], 'Dog significa perro.'),
  item('What is "gato" in English?', 'cat', ['dog', 'cow', 'horse'], 'Cat significa gato.'),
  item('Which animal says "moo"?', 'a cow', ['a cat', 'a duck', 'a dog'], 'La vaca (cow) hace moo.'),
  item('Which animal lives in water?', 'a fish', ['a monkey', 'a horse', 'a rabbit'], 'Fish significa pez.'),
  item('A baby dog is called a…', 'puppy', ['kitten', 'chick', 'calf'], 'Puppy es cachorro de perro.'),
  item('What is "perezoso" in English?', 'sloth', ['sheep', 'snake', 'spider'], 'Sloth significa perezoso.'),
]);

const presente3 = banco([
  item('Complete: "She ___ to school every day."', 'goes', ['go', 'going', 'went'], 'Con she/he/it el verbo lleva -s o -es: goes.'),
  item('Complete: "I ___ my teeth every morning."', 'brush', ['brushes', 'brushing', 'brushed'], 'Con I usamos el verbo sin -s: brush.'),
  item('Complete: "He ___ breakfast at seven."', 'eats', ['eat', 'eating', 'ate'], 'Con he agregamos -s: eats.'),
  item('Complete: "They ___ soccer on Saturdays."', 'play', ['plays', 'playing', 'played'], 'Con they usamos el verbo sin -s.'),
  item('"Always" means…', 'siempre', ['nunca', 'a veces', 'ayer'], 'Always es un adverbio de frecuencia: siempre.'),
  item('"Does she like pizza?" Short answer:', 'Yes, she does.', ['Yes, she do.', 'Yes, she is.', 'Yes, she likes.'], 'Respondemos con does.'),
]);

const lugares3 = banco([
  item('"Turn left" means…', 'gira a la izquierda', ['gira a la derecha', 'sigue derecho', 'detente'], 'Left es izquierda.'),
  item('Where do you buy medicine?', 'At the pharmacy', ['At the bakery', 'At the library', 'At the school'], 'Pharmacy es farmacia.'),
  item('Where do you buy bread?', 'At the bakery', ['At the pharmacy', 'At the bank', 'At the park'], 'Bakery es panadería.'),
  item('"Go straight" means…', 'sigue derecho', ['gira a la derecha', 'regresa', 'detente'], 'Straight es derecho, recto.'),
  item('Where do you borrow books?', 'At the library', ['At the market', 'At the gym', 'At the bank'], 'Library es biblioteca.'),
  item('"Next to" means…', 'al lado de', ['lejos de', 'encima de', 'debajo de'], 'Next to es al lado de.'),
]);

const clima4 = banco([
  item('It’s raining. Take your…', 'umbrella', ['sunglasses', 'shorts', 'sandals'], 'Umbrella es paraguas.'),
  item('It’s very hot. You can wear…', 'shorts', ['a coat', 'boots', 'a scarf'], 'Shorts son pantalones cortos.'),
  item('What is the weather like? It’s sunny.', 'Hace sol', ['Está lloviendo', 'Está nevando', 'Hay viento'], 'Sunny significa soleado.'),
  item('Which season is the coldest?', 'winter', ['summer', 'spring', 'rainy'], 'Winter es invierno.'),
  item('"Windy" means…', 'ventoso', ['lluvioso', 'nublado', 'soleado'], 'Wind es viento.'),
  item('"Autumn" means…', 'otoño', ['primavera', 'verano', 'invierno'], 'Autumn es otoño.'),
]);

const pasado4 = banco([
  item('Complete: "Yesterday I ___ soccer."', 'played', ['play', 'plays', 'playing'], 'Los verbos regulares en pasado terminan en -ed.'),
  item('What is the past of "go"?', 'went', ['goed', 'gone', 'goes'], 'Go es irregular: went.'),
  item('What is the past of "eat"?', 'ate', ['eated', 'eaten', 'eats'], 'Eat es irregular: ate.'),
  item('Complete: "She ___ to the park last Sunday."', 'went', ['go', 'goes', 'going'], 'Last Sunday indica pasado: went.'),
  item('What is the past of "see"?', 'saw', ['seed', 'seen', 'sees'], 'See es irregular: saw.'),
  item('"Did you finish your homework?" Short answer:', 'Yes, I did.', ['Yes, I do.', 'Yes, I finished do.', 'Yes, I am.'], 'Respondemos con did.'),
]);

const ambiente5 = banco([
  item('"Recycle" means…', 'reciclar', ['romper', 'tirar', 'quemar'], 'Recycle es reciclar.'),
  item('Complete: "We should ___ the lights when we leave."', 'turn off', ['turn up', 'turn on', 'turn around'], 'Turn off es apagar.'),
  item('Which action is good for the planet?', 'Planting trees', ['Littering', 'Wasting water', 'Burning plastic'], 'Planting trees es sembrar árboles.'),
  item('Complete: "You should ___ water."', 'save', ['waste', 'break', 'hide'], 'Save water es ahorrar agua.'),
  item('"Litter" means…', 'basura en lugares incorrectos', ['agua limpia', 'flores', 'un animal'], 'Litter es basura tirada en la calle o en la naturaleza.'),
  item('Complete: "If it rains, I ___ stay home."', 'will', ['am', 'did', 'was'], 'En el primer condicional: If + presente, will + verbo.'),
]);

const comparar5 = banco([
  item('What is the comparative of "big"?', 'bigger', ['more big', 'biggest', 'bigly'], 'Big → bigger (se duplica la g).'),
  item('Complete: "My brother is ___ than me."', 'taller', ['tallest', 'more tall', 'tall'], 'Tall → taller.'),
  item('Complete: "She is the ___ girl in the class."', 'tallest', ['taller', 'more tall', 'tall'], 'Con "the" usamos el superlativo: tallest.'),
  item('What is the comparative of "good"?', 'better', ['gooder', 'more good', 'best'], 'Good → better → best (es irregular).'),
  item('Complete: "Chirripó is ___ than Irazú."', 'higher', ['highest', 'more high', 'high'], 'High → higher.'),
  item('Complete: "This book is ___ than that one."', 'more interesting', ['interestinger', 'most interesting', 'interesting'], 'Con adjetivos largos usamos more.'),
]);

const heroes6 = banco([
  item('Complete: "Juan Santamaría ___ a Costa Rican hero."', 'was', ['is', 'were', 'be'], 'Era un héroe en el pasado: was.'),
  item('"Hero" means…', 'héroe', ['hermano', 'hotel', 'hoja'], 'Hero significa héroe.'),
  item('What is the past of "fight"?', 'fought', ['fighted', 'fights', 'fighting'], 'Fight es irregular: fought.'),
  item('Complete: "They ___ for their country."', 'fought', ['fight', 'fights', 'fighting'], 'Es una historia del pasado: fought.'),
  item('Complete: "A superhero ___ people."', 'helps', ['help', 'helping', 'helped'], 'Con he/she/it el verbo lleva -s: helps.'),
  item('To tell a story in order, we say…', 'First, then, finally', ['Blue, red, green', 'One, two, goodbye', 'Dog, cat, bird'], 'First (primero), then (luego), finally (al final).'),
]);

const digital6 = banco([
  item('A safe password should be…', 'long and secret', ['your name only', '1234', 'shared with friends'], 'Una contraseña segura es larga y no se comparte.'),
  item('Complete: "Never share your ___ with strangers."', 'password', ['pencil', 'lunch', 'homework'], 'Password es contraseña.'),
  item('"Device" means…', 'dispositivo', ['dado', 'dedo', 'diario'], 'Un celular o una tablet es un device.'),
  item('"Online" means…', 'conectado a internet', ['apagado', 'en la escuela', 'sin batería'], 'Online es en línea.'),
  item('If someone is unkind to you online, you should…', 'tell an adult', ['answer angrily', 'share your password', 'keep it secret'], 'Tell an adult: avisa a una persona adulta.'),
  item('"Send an invitation" means…', 'enviar una invitación', ['recibir un regalo', 'cantar una canción', 'cocinar un pastel'], 'Invitation es invitación.'),
]);

export const TEMAS_INGLES: Tema[] = [
  T(1, 'hello', '👋', 'Hello! Greetings', 'Saludos y presentaciones', ['ingles', 'english', 'hello', 'saludos', 'greetings', 'hola', 'presentarse'], hello1),
  T(1, 'numeros', '🔢', 'Numbers and colors', 'Números del 1 al 20 y colores', ['ingles', 'english', 'numbers', 'numeros', 'colors', 'colores'], numeros1),
  T(2, 'casa', '🏠', 'My house and my school', 'Cuartos, objetos y there is/are', ['ingles', 'english', 'house', 'casa', 'school', 'there is', 'there are', 'classroom'], casa2),
  T(2, 'animales', '🐶', 'Animals', 'Animales y mascotas', ['ingles', 'english', 'animals', 'animales', 'pets', 'mascotas', 'dog', 'cat'], animales2),
  T(3, 'presente', '🕒', 'Simple present: my routine', 'Rutinas y tareas diarias', ['ingles', 'english', 'present simple', 'simple present', 'routine', 'rutina', 'verbos', 'verbs'], presente3),
  T(3, 'lugares', '📍', 'Places and directions', 'Lugares y cómo llegar', ['ingles', 'english', 'places', 'lugares', 'directions', 'direcciones', 'turn left', 'turn right'], lugares3),
  T(4, 'clima', '🌤️', 'Weather and clothes', 'El clima y la ropa', ['ingles', 'english', 'weather', 'clima', 'clothes', 'ropa', 'seasons', 'estaciones'], clima4),
  T(4, 'pasado', '⏪', 'Simple past', 'Contar lo que pasó', ['ingles', 'english', 'past', 'pasado', 'simple past', 'irregular verbs', 'verbos irregulares'], pasado4),
  T(5, 'ambiente', '♻️', 'Go green!', 'Cuidar el ambiente en inglés', ['ingles', 'english', 'environment', 'ambiente', 'recycle', 'reciclar', 'should'], ambiente5),
  T(5, 'comparar', '📏', 'Comparatives and superlatives', 'Comparar: bigger, the biggest', ['ingles', 'english', 'comparatives', 'superlatives', 'comparar', 'bigger', 'taller'], comparar5),
  T(6, 'heroes', '🦸', 'Heroes and stories', 'Contar historias en pasado', ['ingles', 'english', 'heroes', 'heroes', 'story', 'historia', 'past', 'pasado'], heroes6),
  T(6, 'digital', '💻', 'Staying safe online', 'Seguridad en el mundo digital', ['ingles', 'english', 'digital', 'online', 'internet', 'password', 'seguridad', 'tecnologia'], digital6),
];
