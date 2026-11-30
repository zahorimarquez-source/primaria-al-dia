import { LECCIONES_CUARTO } from './cuartoMEP';
import { LECCIONES_TERCERO } from './terceroMEP';
import { LECCIONES_PRIMERO } from './primeroMEP';
import { LECCIONES_SEGUNDO } from './segundoMEP';
import { LECCIONES_QUINTO } from './quintoMEP';
import { LECCIONES_SEXTO } from './sextoMEP';
import { LECCIONES_INGLES_MEP } from './inglesMEP';
import { LECCIONES_INGLES_JUEGO } from './inglesJuego';
export interface Leccion {
  resumen: string;
  puntos: string[];
  /** Una actividad real para aplicar lo aprendido fuera de la app. */
  practica: string;
}

const L = (resumen: string, puntos: string[], practica: string): Leccion => ({ resumen, puntos, practica });

export const LECCIONES: Record<string, Leccion> = {
  ...LECCIONES_CUARTO,
  ...LECCIONES_TERCERO,
  ...LECCIONES_PRIMERO,
  ...LECCIONES_SEGUNDO,
  ...LECCIONES_QUINTO,
  ...LECCIONES_SEXTO,
  ...LECCIONES_INGLES_MEP,
  ...LECCIONES_INGLES_JUEGO,
  /* ───────────── Matemática ───────────── */
  'm1-comparar': L(
    'Para saber cuál número es mayor, mira primero las decenas (la cifra de la izquierda). Si son iguales, compara las unidades.',
    ['47 y 74: 7 decenas es más que 4 decenas, así que 74 es mayor.', 'Mayor se escribe >, menor se escribe <.', 'La boca del signo se abre hacia el número mayor.'],
    'Toma dos montones de lentejas o botones, cuéntalos y di cuál es mayor.',
  ),
  'm1-sumas-restas': L(
    'Sumar es juntar y restar es quitar. Puedes ayudarte con los dedos, dibujos o contando hacia adelante o hacia atrás.',
    ['7 + 6: de 7 sigue contando 6 números más: 13.', 'La resta es lo contrario de la suma: si 7 + 6 = 13, entonces 13 − 6 = 7.', 'Sumar al revés da lo mismo: 3 + 5 = 5 + 3.'],
    'Cuenta las frutas de la casa: ¿cuántas hay en total? Si te comes dos, ¿cuántas quedan?',
  ),
  'm1-decenas': L(
    'Los números de dos cifras se forman con decenas y unidades. Una decena es un grupo de 10.',
    ['47 = 4 decenas y 7 unidades (40 + 7).', 'La cifra de la izquierda dice cuántas decenas hay.', 'Diez unidades forman una decena.'],
    'Agrupa 23 botones de 10 en 10. ¿Cuántos grupos de 10 salen y cuántos sobran?',
  ),
  'm1-figuras': L(
    'Las figuras planas tienen lados: el triángulo tiene 3, el cuadrado 4 y el círculo es redondo. Los cuerpos geométricos ocupan espacio.',
    ['Triángulo: 3 lados. Cuadrado y rectángulo: 4 lados.', 'Esfera: como una pelota. Cubo: como un dado.', 'Cilindro: como una lata. Cono: como un sombrero de fiesta.'],
    'Busca en tu casa 3 objetos con forma de esfera, de cubo y de cilindro.',
  ),
  'm2-sumas-restas': L(
    'Para sumar o restar números grandes, acomoda unidades bajo unidades, decenas bajo decenas y centenas bajo centenas.',
    ['Empieza por las unidades (derecha) y avanza a la izquierda.', 'Si las unidades pasan de 9, lleva 1 a las decenas.', 'Para comprobar una suma, resta; para comprobar una resta, suma.'],
    'Con el dinero de juguete suma el precio de dos cosas de la tienda y calcula el vuelto.',
  ),
  'm2-valor-posicional': L(
    'Cada cifra vale distinto según el lugar donde está: unidades, decenas o centenas.',
    ['En 538: el 5 vale 500, el 3 vale 30 y el 8 vale 8.', '538 = 500 + 30 + 8.', 'Una centena son 10 decenas, y una decena son 10 unidades.'],
    'Escribe en una hoja el número de tu casa o teléfono y di cuánto vale cada cifra.',
  ),
  'm2-tablas': L(
    'Multiplicar es sumar el mismo número varias veces. 3 × 4 significa 3 + 3 + 3 + 3.',
    ['Tabla del 2: son los dobles (2, 4, 6, 8…).', 'Tabla del 5: siempre termina en 0 o en 5.', 'Tabla del 10: agrega un cero al número.'],
    'Cuenta pares de zapatos de la casa: si hay 5 pares, ¿cuántos zapatos son en total?',
  ),
  'm2-doble-mitad': L(
    'El doble es sumar un número a sí mismo. La mitad es repartir en dos partes iguales.',
    ['El doble de 14 es 14 + 14 = 28.', 'La mitad de 18 es 9, porque 9 + 9 = 18.', 'Doble y mitad son operaciones contrarias.'],
    'Parte una galleta o un pan por la mitad y compara los dos pedazos.',
  ),
  'm3-tablas': L(
    'Las tablas de multiplicar te ayudan a calcular rápido. Memoriza las que más se te dificulten con trucos y práctica diaria.',
    ['Multiplicar es lo mismo en cualquier orden: 6 × 7 = 7 × 6.', 'Tabla del 9: la suma de las cifras del resultado siempre da 9 (9 × 3 = 27 → 2 + 7).', 'Si no recuerdas 6 × 7, usa 6 × 6 = 36 y suma 6 más = 42.'],
    'Cada día di en voz alta una tabla mientras caminas o te lavas los dientes.',
  ),
  'm3-division': L(
    'Dividir es repartir en partes iguales. Es la operación contraria de multiplicar.',
    ['42 ÷ 6 = 7 porque 6 × 7 = 42.', 'El número que se reparte se llama dividendo; el que reparte, divisor; el resultado, cociente.', 'Para dividir, piensa en la tabla de multiplicar.'],
    'Reparte 24 fichas entre 4 personas por igual. ¿Cuántas recibe cada una?',
  ),
  'm3-fracciones': L(
    'Una fracción representa partes iguales de un entero. El número de abajo (denominador) dice en cuántas partes se dividió; el de arriba (numerador), cuántas tomas.',
    ['3/4 significa 3 partes de un entero dividido en 4 partes iguales.', 'Mitad = 1/2, cuarto = 1/4, tercio = 1/3.', 'Las partes deben ser iguales para que sea una fracción.'],
    'Corta una fruta en 4 partes iguales y come 1. ¿Qué fracción comiste? ¿Qué fracción queda?',
  ),
  'm3-suma-4-cifras': L(
    'Se suman igual que los números pequeños, pero con más columnas: unidades, decenas, centenas y unidades de millar.',
    ['Escribe un número debajo del otro, alineando las columnas.', 'Suma de derecha a izquierda y lleva cuando una columna pase de 9.', 'Comprueba el resultado haciendo una estimación (redondea los números).'],
    'Suma los precios de tres productos del supermercado en colones.',
  ),
  'm4-multiplicacion': L(
    'Para multiplicar un número grande por una cifra, multiplica cada cifra empezando por las unidades y lleva cuando pase de 9.',
    ['236 × 4: 6 × 4 = 24 (escribe 4, lleva 2); 3 × 4 = 12 + 2 = 14 (escribe 4, lleva 1); 2 × 4 = 8 + 1 = 9. Resultado: 944.', 'Estima antes: 236 es casi 200, y 200 × 4 = 800.', 'Revisa que tu respuesta sea cercana a la estimación.'],
    'Si una caja trae 24 galletas, ¿cuántas hay en 6 cajas? Resuélvelo y compruébalo contando.',
  ),
  'm4-division-residuo': L(
    'A veces al repartir sobra algo: el residuo. El residuo siempre es menor que el divisor.',
    ['47 ÷ 5 = 9 y sobran 2, porque 5 × 9 = 45 y 47 − 45 = 2.', 'Comprobación: divisor × cociente + residuo = dividendo.', 'Si el residuo es 0, la división es exacta.'],
    'Reparte 20 confites entre 6 personas. ¿Cuántos recibe cada una y cuántos sobran?',
  ),
  'm4-fracciones-equivalentes': L(
    'Dos fracciones son equivalentes si representan la misma cantidad aunque se escriban distinto.',
    ['Multiplica arriba y abajo por el mismo número: 1/2 = 2/4 = 3/6.', 'También puedes dividir arriba y abajo entre el mismo número (simplificar).', 'Un truco para comprobar: multiplica en cruz; si los resultados son iguales, son equivalentes.'],
    'Dobla una hoja en 2 y sombrea 1 parte; dóblala otra vez y comprueba que 1/2 = 2/4.',
  ),
  'm4-perimetro': L(
    'El perímetro es la medida del contorno de una figura: la suma de todos sus lados.',
    ['Rectángulo: perímetro = 2 × (largo + ancho).', 'Cuadrado: perímetro = 4 × lado.', 'El perímetro se mide en cm, m, km…'],
    'Mide con una cinta los lados de la mesa del comedor y calcula su perímetro.',
  ),
  'm4-redondeo': L(
    'Redondear es acercar un número a la decena, centena o millar más cercano para estimar rápido.',
    ['Mira la cifra de la derecha: si es 5 o más, sube; si es menos de 5, se queda.', '347 a la decena: 350. A la centena: 300.', 'El redondeo sirve para estimar cuentas de compras.'],
    'En el supermercado redondea los precios a la centena más cercana y estima cuánto pagarás.',
  ),
  'm5-decimales': L(
    'Los decimales son partes de un entero escritas después de la coma. Para sumar o restar, alinea las comas.',
    ['3,50 + 2,25: coloca coma bajo coma y suma → 5,75.', 'Puedes agregar ceros a la derecha: 3,5 = 3,50.', 'Las décimas son 1/10; las centésimas son 1/100.'],
    'Suma con una calculadora o a mano el precio de tres cosas con céntimos y verifica.',
  ),
  'm5-fracciones-suma': L(
    'Para sumar fracciones con el mismo denominador, suma los numeradores. Si los denominadores son distintos, primero busca un denominador común.',
    ['2/8 + 3/8 = 5/8 (el denominador se queda igual).', '1/2 + 1/4: 1/2 = 2/4, entonces 2/4 + 1/4 = 3/4.', 'Al final, simplifica el resultado si puedes.'],
    'Con una receta, suma 1/2 taza + 1/4 de taza de harina y comprueba con las tazas medidoras.',
  ),
  'm5-area': L(
    'El área es la cantidad de superficie que cubre una figura. Se mide en unidades cuadradas (cm², m²).',
    ['Rectángulo: área = largo × ancho.', 'Triángulo: área = (base × altura) ÷ 2.', 'Perímetro es el contorno; área es lo de adentro.'],
    'Mide el largo y el ancho de tu cuarto y calcula su área en m².',
  ),
  'm5-porcentaje': L(
    'El porcentaje (%) expresa partes de 100. 50% es la mitad, 25% es un cuarto, 10% es la décima parte.',
    ['El 10% de 80: divide entre 10 → 8.', 'El 50% es la mitad; el 25% es la mitad de la mitad.', 'Porcentaje de un número = número × porcentaje ÷ 100.'],
    'Si una rifa tiene 40 boletos y tienes 10, ¿qué porcentaje tienes?',
  ),
  'm6-fracciones-mult': L(
    'Para multiplicar fracciones, multiplica numeradores entre sí y denominadores entre sí. Luego simplifica.',
    ['2/3 × 3/4 = 6/12 = 1/2.', 'Puedes simplificar antes de multiplicar (en cruz).', 'Multiplicar por una fracción menor que 1 da un resultado más pequeño.'],
    'Con una receta, calcula 1/2 de 3/4 de taza de azúcar.',
  ),
  'm6-descuento': L(
    'Un descuento es una rebaja del precio. Calcula el porcentaje del precio y réstalo.',
    ['Descuento = precio × porcentaje ÷ 100.', 'Precio final = precio − descuento.', '25% de descuento significa que pagas el 75%.'],
    'En una tienda, calcula el precio final de un producto con 20% de descuento.',
  ),
  'm6-mcm-mcd': L(
    'El m.c.m. es el menor múltiplo común de dos números. El m.c.d. es el mayor divisor común.',
    ['Múltiplos de 4: 4, 8, 12… de 6: 6, 12… → m.c.m.(4, 6) = 12.', 'Divisores de 12: 1, 2, 3, 4, 6, 12; de 18: 1, 2, 3, 6, 9, 18 → m.c.d. = 6.', 'El m.c.m. sirve para sumar fracciones; el m.c.d. para simplificarlas.'],
    'Dos buses salen cada 4 y cada 6 minutos. ¿Cada cuánto salen juntos?',
  ),
  'm6-regla-tres': L(
    'La regla de tres sirve cuando dos cantidades cambian en proporción. Primero busca el valor de una unidad.',
    ['Si 3 cuadernos cuestan ₡2400, 1 cuesta ₡800.', 'Entonces 5 cuestan 5 × ₡800 = ₡4000.', 'Si compras más, pagas más: es proporcional.'],
    'Si una docena de huevos cuesta ₡2400, ¿cuánto cuestan 5 huevos?',
  ),
  'm6-volumen': L(
    'El volumen es el espacio que ocupa un cuerpo. Se mide en unidades cúbicas (cm³, m³).',
    ['Prisma o caja: volumen = largo × ancho × alto.', 'Cubo: volumen = lado × lado × lado.', 'Un litro equivale a 1000 cm³.'],
    'Mide una caja de cereal y calcula cuántos cm³ de espacio tiene.',
  ),
  'm6-decimales-mult': L(
    'Para multiplicar un decimal por un número entero, multiplica como si no hubiera coma y luego pon la coma con la misma cantidad de decimales.',
    ['2,5 × 4: 25 × 4 = 100; como había 1 decimal → 10,0 = 10.', 'Estima: 2,5 es casi 3, y 3 × 4 = 12.', 'El resultado debe parecerse a tu estimación.'],
    'Si cada vaso lleva 0,25 litros de jugo, calcula cuántos litros necesitas para 6 vasos y comprueba con una jarra medidora.',
  ),

  /* ───────────── Español ───────────── */
  'e1-silabas': L(
    'Las palabras se forman con letras. Las vocales son a, e, i, o, u. Una sílaba es un golpe de voz.',
    ['Se separan al aplaudir: me-sa (2 sílabas), pe-lo-ta (3).', 'Toda sílaba tiene al menos una vocal.', 'Las demás letras son consonantes.'],
    'Aplaude las sílabas de los nombres de tu familia.',
  ),
  'e1-mayusculas': L(
    'Las oraciones empiezan con mayúscula y terminan con punto. Los nombres propios también llevan mayúscula.',
    ['María, Costa Rica y San José llevan mayúscula inicial.', 'Una oración dice algo completo: El perro corre.', 'Al final de la oración va un punto.'],
    'Escribe una oración sobre tu mascota. ¿Empieza con mayúscula y termina con punto?',
  ),
  'e2-plurales': L(
    'El singular nombra uno; el plural, varios. Casi siempre se agrega -s; si termina en consonante, -es.',
    ['casa → casas; flor → flores.', 'Si termina en z, cambia a c: lápiz → lápices.', 'El verbo también cambia: el niño juega, los niños juegan.'],
    'Busca 5 objetos de tu cuarto y escribe su plural.',
  ),
  'e2-antonimos': L(
    'Los antónimos son palabras con significado contrario. Los sinónimos son palabras con significado parecido.',
    ['grande ≠ pequeño; alto ≠ bajo; día ≠ noche.', 'feliz y contento son sinónimos.', 'Usar antónimos te ayuda a describir mejor.'],
    'Juega con un familiar: uno dice una palabra y el otro responde con su contrario.',
  ),
  'e3-clases': L(
    'Los sustantivos nombran personas, animales, cosas o lugares. Los adjetivos dicen cómo son. Los verbos expresan acciones.',
    ['Sustantivo: niña, perro, escuela.', 'Adjetivo: alto, bonita, rápido.', 'Verbo: correr, comer, saltar.'],
    'Escribe una oración con un sustantivo, un adjetivo y un verbo. Subráyalos de colores.',
  ),
  'e3-puntuacion': L(
    'Los signos de puntuación organizan lo que escribimos: punto, coma y signos de interrogación y exclamación.',
    ['El punto cierra una oración.', 'La coma separa listas: manzanas, peras y uvas.', 'Las preguntas van entre ¿ ? y la emoción entre ¡ !.'],
    'Escribe una pregunta y una exclamación sobre tu día.',
  ),
  'e4-tildes': L(
    'Según dónde cae la sílaba más fuerte, las palabras son agudas (última), graves (penúltima) o esdrújulas (antepenúltima).',
    ['Agudas llevan tilde si terminan en n, s o vocal: canción, café.', 'Graves llevan tilde si NO terminan en n, s o vocal: lápiz, árbol.', 'Esdrújulas siempre llevan tilde: teléfono, música.'],
    'Clasifica 6 palabras de tu libro de lectura en agudas, graves y esdrújulas.',
  ),
  'e4-verbos': L(
    'El tiempo verbal dice cuándo ocurre la acción: presente (ahora), pasado (ya ocurrió) y futuro (ocurrirá).',
    ['Presente: yo estudio. Pasado: yo estudié. Futuro: yo estudiaré.', 'Mañana, hoy y ayer ayudan a identificar el tiempo.', 'Cada persona (yo, tú, él) cambia la terminación.'],
    'Cuenta qué hiciste ayer, qué haces hoy y qué harás mañana usando el verbo correcto.',
  ),
  'e5-sujeto': L(
    'Toda oración tiene dos partes: el sujeto (quién hace la acción) y el predicado (lo que hace o se dice del sujeto).',
    ['Los niños | juegan en el parque.', 'Pregunta clave: ¿quién realiza la acción? Esa es la respuesta del sujeto.', 'El predicado siempre incluye el verbo.'],
    'Escribe 3 oraciones y sepáralas con una línea entre sujeto y predicado.',
  ),
  'e5-b-v': L(
    'La b y la v suenan igual, por eso hay reglas para escribirlas.',
    ['Los verbos terminados en -bir llevan b (escribir), excepto vivir, servir y hervir.', 'Los verbos en -ar usan -aba en pasado: cantaba.', 'Después de m siempre va b: también, cambio.'],
    'Escribe un dictado de 5 palabras con b y 5 con v y revisa con un diccionario.',
  ),
  'e6-homofonos': L(
    'Las palabras homófonas suenan igual pero se escriben distinto y significan cosas diferentes.',
    ['Hay (verbo haber), ahí (lugar), ay (dolor o sorpresa).', 'Valla (cerca), vaya (del verbo ir), baya (fruto).', 'Hasta (límite), asta (palo de bandera).'],
    'Inventa una oración con cada palabra: hay, ahí y ay.',
  ),
  'e6-lectura': L(
    'Para comprender un texto, lee con atención, busca la idea principal y responde con la información del texto.',
    ['La idea principal resume de qué trata todo el texto.', 'Las ideas secundarias dan detalles.', 'Vuelve a leer cuando no recuerdes una respuesta.'],
    'Lee un cuento corto y cuéntaselo a alguien en tres oraciones.',
  ),

  /* ───────────── Ciencias ───────────── */
  'c1-vivos': L(
    'Los seres vivos nacen, crecen, se alimentan, se reproducen y mueren. Los seres no vivos, como las rocas, no hacen eso.',
    ['Necesitan aire, agua y alimento.', 'Plantas, animales y personas son seres vivos.', 'Cuidamos el ambiente cuando no tiramos basura y ahorramos agua.'],
    'Sal al patio y haz una lista de 5 seres vivos y 5 no vivos que encuentres.',
  ),
  'c1-cuerpo': L(
    'Cuidar el cuerpo es lavarse las manos, bañarse, comer frutas y verduras, hacer ejercicio y dormir bien.',
    ['Lava tus manos con agua y jabón antes de comer y después de ir al baño.', 'Cepilla los dientes después de las comidas.', 'Los sentidos son: vista, oído, olfato, gusto y tacto.'],
    'Crea un cartel con tus hábitos saludables y pégalo en tu cuarto.',
  ),
  'c2-estados': L(
    'La materia puede estar en tres estados: sólido (forma fija), líquido (toma la forma del recipiente) y gaseoso (se expande).',
    ['Con calor, el hielo se derrite (de sólido a líquido).', 'Al hervir, el agua se vuelve vapor (gas).', 'Al enfriarse mucho, el agua se congela.'],
    'Pon un cubo de hielo al sol y observa cuánto tarda en derretirse.',
  ),
  'c2-sistema-solar': L(
    'La Tierra gira sobre sí misma (rotación: día y noche) y alrededor del Sol (traslación: un año). La Luna gira alrededor de la Tierra.',
    ['El Sol es una estrella; da luz y calor.', 'La Luna no tiene luz propia: refleja la del Sol.', 'El Sistema Solar tiene 8 planetas.'],
    'Con una linterna y una pelota representa cómo el Sol ilumina la Tierra y se hace de día y de noche.',
  ),
  'c3-digestivo': L(
    'Los huesos sostienen el cuerpo y los músculos permiten moverlo. El sistema digestivo transforma los alimentos en nutrientes.',
    ['Camino de los alimentos: boca → esófago → estómago → intestino delgado → intestino grueso.', 'El cráneo protege el cerebro; las costillas protegen el corazón y los pulmones.', 'Masticar bien ayuda a digerir.'],
    'Mastica un pedazo de pan por 30 segundos y nota cómo cambia su sabor y textura.',
  ),
  'c3-clima': L(
    'El estado del tiempo es cómo está hoy la atmósfera. El clima es el comportamiento del tiempo durante muchos años. Se miden con instrumentos.',
    ['Termómetro: temperatura (°C). Pluviómetro: lluvia. Anemómetro: viento.', 'En Costa Rica hay estación seca y estación lluviosa.', 'Medir bien ayuda a prevenir riesgos.'],
    'Anota durante una semana el clima de cada día: soleado, nublado o lluvioso.',
  ),
  'c4-cuerpo': L(
    'El sistema respiratorio capta oxígeno y el circulatorio lo reparte por la sangre gracias al corazón.',
    ['Aire: nariz → tráquea → pulmones.', 'El corazón bombea la sangre por arterias y venas.', 'Los glóbulos rojos llevan oxígeno.'],
    'Siente tu pulso en la muñeca antes y después de saltar 20 veces. ¿Qué cambió?',
  ),
  'c4-energia': L(
    'La energía es la capacidad de producir cambios. Puede ser cinética (movimiento) o potencial (almacenada).',
    ['Fuentes renovables: sol, viento, agua. No renovables: petróleo y carbón.', 'Una bola arriba de una rampa tiene energía potencial; al rodar, cinética.', 'Ahorrar energía cuida el ambiente.'],
    'Recorre tu casa y apaga luces y aparatos que no uses.',
  ),
  'c5-ecosistemas': L(
    'Un ecosistema es el conjunto de seres vivos y su ambiente. Todos se relacionan por cadenas alimenticias.',
    ['Productores (plantas), consumidores (animales) y descomponedores (hongos).', 'Herbívoros comen plantas; carnívoros comen animales; omnívoros comen de todo.', 'Costa Rica tiene mucha biodiversidad que debemos proteger.'],
    'Dibuja una cadena alimenticia con 4 seres vivos de tu comunidad.',
  ),
  'c5-sismos': L(
    'Costa Rica está en una zona donde chocan placas tectónicas, por eso tiene sismos y volcanes.',
    ['Magma es roca derretida bajo la tierra; lava es el magma que sale.', 'Durante un temblor: mantén la calma y protégete en un lugar seguro.', 'Hay que tener un plan familiar de emergencia.'],
    'Con tu familia identifica el lugar más seguro de tu casa para un temblor y practiquen.',
  ),
  'c6-nervioso': L(
    'El sistema nervioso (cerebro, médula y nervios) controla el cuerpo y recibe información de los sentidos.',
    ['El cerebro está protegido por el cráneo; la médula por la columna.', 'Las drogas dañan el sistema nervioso y la salud.', 'Decir "no" y pedir ayuda a un adulto de confianza es una decisión valiente.'],
    'Practica con un familiar cómo responder con firmeza si alguien te ofrece algo que te hace daño.',
  ),
  'c6-universo': L(
    'El Universo está formado por galaxias, estrellas y planetas. Nuestro Sistema Solar está en la galaxia Vía Láctea.',
    ['Mercurio es el planeta más cercano al Sol; Júpiter, el más grande.', 'La Tierra tiene agua líquida, atmósfera y la distancia justa al Sol.', 'La exploración espacial usa telescopios y sondas.'],
    'Una noche clara, mira el cielo e identifica la Luna y algún planeta brillante.',
  ),

  /* ───────────── Estudios Sociales y Cívica ───────────── */
  's1-escuela': L(
    'En la escuela convivimos con respeto. Tenemos derechos y deberes, y normas que nos ayudan a llevarnos bien.',
    ['El bullying es maltrato repetido: nunca es un juego.', 'Si lo ves o lo vives, avisa a un adulto.', 'Respetar a las demás personas es un deber.'],
    'Escribe tres normas que ayudan a que tu aula sea un espacio seguro.',
  ),
  's1-tiempo': L(
    'El tiempo se organiza en días, semanas, meses y años. Nos ayuda a saber qué pasó antes, qué pasa ahora y qué pasará después.',
    ['Una semana tiene 7 días; un año tiene 12 meses.', 'Ayer es pasado; hoy es presente; mañana es futuro.', 'Una década son 10 años.'],
    'Haz un calendario de tu mes y marca tu cumpleaños.',
  ),
  's2-canton': L(
    'El cantón es una división de la provincia. Puede tener zonas rurales (campo) y urbanas (ciudad). La municipalidad lo administra.',
    ['Espacio rural: fincas, cultivos, menos personas.', 'Espacio urbano: edificios, comercios y más tránsito.', 'Las tradiciones pasan de generación en generación.'],
    'Pregunta a tus abuelos qué tradición de tu comunidad les gusta más.',
  ),
  's2-orientacion': L(
    'Los puntos cardinales (norte, sur, este y oeste) nos ayudan a ubicarnos. La seguridad vial nos cuida en la calle.',
    ['El Sol sale por el este y se oculta por el oeste.', 'Cruza siempre por el paso peatonal y mira a ambos lados.', 'Un croquis es un dibujo sencillo de un lugar.'],
    'Dibuja un croquis del camino de tu casa a la escuela marcando el norte.',
  ),
  's3-provincias': L(
    'Costa Rica se divide en 7 provincias: San José, Alajuela, Cartago, Heredia, Guanacaste, Puntarenas y Limón.',
    ['La capital del país es San José.', 'Limón tiene costa en el Caribe; Guanacaste y Puntarenas en el Pacífico.', 'Los mapas usan símbolos, escala y puntos cardinales.'],
    'En un mapa de Costa Rica, ubica tu provincia y las que la rodean.',
  ),
  's3-patrimonio': L(
    'El patrimonio es lo que heredamos: puede ser tangible (edificios), intangible (tradiciones) o natural (parques y volcanes).',
    ['Relieve: montañas, valles, llanuras y costas.', 'Una cuenca es el territorio que drena un río.', 'El clima es lo que ocurre durante muchos años.'],
    'Visita o investiga un lugar patrimonial de tu provincia y cuéntaselo a tu familia.',
  ),
  's4-ubicacion': L(
    'Costa Rica está en América Central, en el hemisferio norte y occidental, entre el Pacífico y el mar Caribe.',
    ['Limita con Nicaragua al norte y Panamá al sur.', 'Es un puente biológico entre Norte y Sur América.', 'El cerro Chirripó es el más alto (3820 m).'],
    'Ubica Costa Rica en un globo terráqueo y traza con el dedo sus dos costas.',
  ),
  's4-derechos': L(
    'Varias instituciones protegen los derechos de las personas: PANI, MEP, EBAIS (CCSS), Defensoría de los Habitantes e IMAS.',
    ['PANI cuida a niños y adolescentes.', 'El EBAIS atiende la salud básica de la comunidad.', 'En emergencias llama al 911.'],
    'Aprende de memoria el 911 y practica con un familiar cómo pedir ayuda por teléfono.',
  ),
  's5-pueblos': L(
    'Costa Rica es una sociedad intercultural: pueblos originarios, afrodescendientes, asiáticos, europeos y otros han aportado su cultura.',
    ['Pueblos originarios: bribri, cabécar, boruca, maleku, ngäbe, huetar, chorotega y teribe.', 'Aportaron cultivos como maíz y cacao y tradiciones como los Diablitos de Boruca.', 'La interculturalidad es convivir con respeto.'],
    'Investiga una comida o fiesta de otro pueblo o cultura de Costa Rica y compártela.',
  ),
  's5-independencia': L(
    'El 15 de setiembre de 1821 se proclamó la independencia de Centroamérica de España. Luego Costa Rica construyó su Estado y sus símbolos.',
    ['Pacto de Concordia (1821): primer documento de organización política.', 'Anexión del Partido de Nicoya: 25 de julio de 1824.', 'Bandera: azul, blanco y rojo. Escudo: siete estrellas por las siete provincias.'],
    'Dibuja la bandera de Costa Rica con los colores correctos y explica qué significa el escudo.',
  ),
  's6-campana': L(
    'Entre 1856 y 1857, Costa Rica defendió su soberanía contra los filibusteros de William Walker en la Campaña Nacional.',
    ['Presidente: Juan Rafael Mora Porras.', 'Batallas: Santa Rosa, Rivas y Sardinal.', 'Juan Santamaría, héroe nacional: 11 de abril de 1856.'],
    'Visita un museo o busca fotos de Santa Rosa o de la estatua de Juan Santamaría.',
  ),
  's6-democracia': L(
    'En la década de 1940 se aprobaron reformas sociales. En 1948 se abolió el ejército y en 1949 se aprobó la Constitución.',
    ['1940: UCR. 1941: CCSS. 1943: Garantías Sociales y Código de Trabajo.', '1 de diciembre de 1948: abolición del ejército.', '1949: nueva Constitución; las mujeres obtienen derecho al voto.'],
    'Pregunta a un adulto mayor cómo cambió la vida con la CCSS o la educación gratuita.',
  ),

  /* ───────────── Inglés ───────────── */
  'i1-hello': L(
    'Para saludar en inglés: Hello, Hi, Good morning. Para despedirte: Goodbye, Bye. Para presentarte: I am… / My name is…',
    ['How are you? → I’m fine, thank you.', 'Thank you = gracias; please = por favor.', 'Con "I" usamos "am": I am Ana.'],
    'Saluda en inglés a tu familia en la mañana y despídete al salir.',
  ),
  'i1-numeros': L(
    'Aprende los números del 1 al 20 y los colores básicos en inglés.',
    ['1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten.', '11 eleven, 12 twelve, 13 thirteen… 20 twenty.', 'Colores: red, blue, yellow, green, black, white.'],
    'Cuenta en inglés los objetos de tu mochila y di de qué color es cada uno.',
  ),
  'i2-casa': L(
    'Nombra los lugares de la casa y la escuela en inglés. Usa there is (uno) y there are (varios).',
    ['bedroom (dormitorio), kitchen (cocina), bathroom (baño).', 'There is a book. There are three books.', 'pencil, desk, chair, teacher, classroom.'],
    'Camina por tu casa y di en inglés el nombre de cada cuarto y 2 objetos que haya en él.',
  ),
  'i2-animales': L(
    'Aprende los animales en inglés: dog, cat, cow, fish, bird, horse, sloth…',
    ['Los bebés: puppy (cachorro), kitten (gatito).', 'Cada animal tiene su sonido: la vaca hace moo.', 'Habitats: farm, forest, ocean.'],
    'Dibuja 5 animales y escribe su nombre en inglés.',
  ),
  'i3-presente': L(
    'El presente simple se usa para rutinas y hechos. Con he, she, it el verbo lleva -s o -es.',
    ['I brush my teeth. She brushes her teeth.', 'Adverbios: always, usually, sometimes, never.', 'Pregunta: Does she like pizza? Respuesta: Yes, she does.'],
    'Escribe cinco oraciones sobre tu rutina diaria en inglés.',
  ),
  'i3-lugares': L(
    'Para pedir y dar direcciones usamos: go straight, turn left, turn right, next to, between.',
    ['pharmacy (farmacia), bakery (panadería), library (biblioteca).', 'Turn left = gira a la izquierda; turn right = gira a la derecha.', 'Excuse me, where is the bank?'],
    'Dibuja un mapa de tu barrio y explícale a alguien cómo llegar a la escuela en inglés.',
  ),
  'i4-clima': L(
    'Para hablar del clima: sunny, rainy, windy, cloudy, hot, cold. Cada clima pide ropa distinta.',
    ['It’s raining → take an umbrella.', 'It’s hot → wear shorts.', 'Seasons: spring, summer, autumn, winter.'],
    'Cada mañana di en inglés cómo está el clima y qué ropa usarás.',
  ),
  'i4-pasado': L(
    'El pasado simple cuenta lo que ocurrió. Los verbos regulares terminan en -ed; los irregulares cambian.',
    ['play → played; walk → walked.', 'go → went; eat → ate; see → saw.', 'Pregunta: Did you…? Respuesta: Yes, I did.'],
    'Cuenta en inglés tres cosas que hiciste ayer.',
  ),
  'i5-ambiente': L(
    'Hablamos de cómo cuidar el planeta con should (debería): recycle, save water, turn off the lights.',
    ['We should recycle paper and plastic.', 'Litter = basura en lugares incorrectos.', 'If it rains, I will stay home.'],
    'Escribe 3 consejos para el ambiente en inglés y compártelos en la escuela.',
  ),
  'i5-comparar': L(
    'Comparamos con -er (comparativo) o more + adjetivo. Para el máximo usamos -est o most.',
    ['tall → taller → the tallest.', 'good → better → the best (irregular).', 'interesting → more interesting → the most interesting.'],
    'Compara tres objetos de tu casa en inglés: bigger, smaller, taller.',
  ),
  'i6-heroes': L(
    'Contamos historias en pasado usando was/were y verbos en pasado. Ordenamos con first, then, finally.',
    ['Juan Santamaría was a hero.', 'They fought for their country.', 'Usa first, then, finally para ordenar los hechos.'],
    'Cuenta en inglés la historia de un héroe o heroína de tu comunidad.',
  ),
  'i6-digital': L(
    'Para usar internet con seguridad: contraseñas largas y secretas, no hablar con extraños y avisar a un adulto si algo te incomoda.',
    ['Never share your password.', 'Online = conectado a internet. Device = dispositivo.', 'If something is wrong, tell an adult.'],
    'Con tu familia crea reglas para usar los dispositivos y escríbelas en inglés.',
  ),

  /* ───────────── Vida Cotidiana ───────────── */
  'v1-hogar': L(
    'En una familia todos colaboran. Ayudar en casa te enseña a ser responsable y mantiene el hogar ordenado.',
    ['Guarda tus juguetes y tu ropa después de usarlos.', 'Puedes ayudar poniendo la mesa o regando las plantas.', 'Lávate las manos antes de comer y bota la basura en su lugar.'],
    'Elige una tarea de la casa que harás todos los días esta semana y marca cada día que la cumplas.',
  ),
  'v1-seguridad': L(
    'Algunos objetos y situaciones de la casa son peligrosos. Debemos saber qué hacer y pedir ayuda a un adulto.',
    ['No juegues con enchufes, fósforos ni medicinas.', 'Si hay fuego o humo, sal y avisa a un adulto. En emergencias llama al 911.', 'No abras la puerta a personas desconocidas.'],
    'Con tu familia aprende de memoria el 911 y recorre la casa para encontrar posibles peligros.',
  ),
  'v2-dinero': L(
    'El dinero de Costa Rica es el colón (₡). Hay monedas y billetes. Ahorrar es guardar una parte para después.',
    ['Billetes: ₡1000, ₡2000, ₡5000, ₡10 000, ₡20 000 y ₡50 000.', 'Cinco monedas de ₡100 forman ₡500.', 'Guarda tus ahorros en una alcancía o con un adulto.'],
    'Haz una alcancía y anota cuánto ahorras cada semana.',
  ),
  'v2-alimentos': L(
    'Los alimentos se agrupan: frutas, verduras, cereales, lácteos y carnes o proteínas. Cada grupo aporta algo distinto al cuerpo.',
    ['Frutas y verduras: vitaminas. Cereales: energía.', 'Lácteos: calcio para huesos y dientes.', 'El agua es la mejor bebida.'],
    'Arma un plato con al menos tres grupos de alimentos y dime cuáles usaste.',
  ),
  'v3-reciclaje': L(
    'Las tres R son reducir, reutilizar y reciclar. Nos ayudan a producir menos basura.',
    ['Reducir: usar menos, como llevar bolsa de tela.', 'Reutilizar: darle otro uso, como un frasco para lápices.', 'Reciclar: separar plástico, papel, vidrio y metal para que se conviertan en cosas nuevas.'],
    'Separa los residuos de tu casa durante una semana y cuenta cuántas cosas pudiste reutilizar.',
  ),
  'v3-cocina': L(
    'Para preparar alimentos de forma segura hay que mantener la higiene y cuidar los peligros de la cocina.',
    ['Lávate las manos y lava frutas y verduras.', 'Separa la carne cruda de los alimentos cocidos y guarda los que se dañan en la refrigeradora.', 'La estufa y los cuchillos solo los usa un adulto o un niño con supervisión.'],
    'Prepara con un adulto una ensalada sencilla siguiendo los pasos de higiene.',
  ),
  'v4-consumo': L(
    'Un consumidor responsable compra lo necesario, compara precios y revisa los productos.',
    ['Revisa la fecha de vencimiento y la etiqueta nutricional.', 'Pide la factura: es el comprobante de tu compra.', 'Evita las compras por impulso y haz una lista antes de comprar.'],
    'En el supermercado compara el precio de dos productos y elige el que rinde más.',
  ),
  'v4-auxilios': L(
    'Los primeros auxilios son la ayuda inmediata ante una lesión, mientras llega un adulto o un médico.',
    ['Cortada: lava con agua y jabón y cubre con gasa limpia.', 'Quemadura leve: agua fría sobre la zona.', 'En emergencias graves o desmayos llama al 911.'],
    'Con un adulto revisa el botiquín de tu casa y anota qué le falta.',
  ),
  'v5-presupuesto': L(
    'Un presupuesto es un plan de cuánto dinero entra (ingresos) y cuánto se gasta. Así podemos ahorrar.',
    ['Ingresos − gastos = lo que se puede ahorrar.', 'Las necesidades van primero; los deseos después.', 'Ahorrar da seguridad para metas e imprevistos.'],
    'Haz tu presupuesto de una semana con tu mesada o dinero que recibas.',
  ),
  'v5-nutricion': L(
    'Una alimentación balanceada incluye todos los grupos de alimentos en cantidades adecuadas.',
    ['Mitad del plato: frutas y verduras.', 'Proteínas (huevo, frijoles, pollo) y cereales completan el plato.', 'Reduce el azúcar, la sal y las frituras.'],
    'Planea tu merienda de la semana usando solo opciones saludables.',
  ),
  'v6-emprender': L(
    'Emprender es convertir una idea en un proyecto o negocio. Hay que calcular costos, precio y ganancia.',
    ['Ganancia = ingresos − costos.', 'Planea qué vendes, a quién y a qué precio.', 'Un buen emprendimiento cuida a las personas y al ambiente.'],
    'Inventa un pequeño negocio (por ejemplo, limonada) y calcula su ganancia.',
  ),
  'v6-riesgo': L(
    'Prevenir riesgos es prepararse antes de una emergencia (sismo, inundación, tormenta) para proteger a la familia.',
    ['Ten un plan familiar y un punto de encuentro.', 'Prepara una mochila con agua, linterna y botiquín.', 'En emergencias llama al 911 y sigue las indicaciones de las autoridades.'],
    'Con tu familia practiquen un simulacro de sismo en casa.',
  ),
};

export const leccionDe = (id: string): Leccion | undefined => LECCIONES[id];
