import type { Materia, Tema } from './tipos';
import { armar, banco, item as i, type ItemBanco } from './ayudas';
import { colones, elegir, entero, fmt, mezclar, type Rng } from '../util';
import type { Leccion } from './lecciones';

/**
 * Temas de 3.º grado agregados al revisar los programas de estudio del MEP.
 * Matemática: los números salen del programa oficial; medidas, geometría y estadística se armaron
 * con lo que se enseña normalmente en 3.º (conviene que una maestra los revise).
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
  return { id: `${PREFIJO[materia]}3-${clave}`, grado: 3, materia, emoji, nombre, descripcion, palabras, crear };
}

const desdeBanco = (items: ItemBanco[], rng: Rng) => {
  const it = elegir(rng, items);
  return armar(rng, it.p, it.c, it.x, it.e);
};

/* ═══════════════════════════ MATEMÁTICA ═══════════════════════════ */

const POT = ['unidades', 'decenas', 'centenas', 'unidades de millar', 'decenas de millar'];

const numeros100mil = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const digs = mezclar(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5);
    const n = Number(digs.join(''));
    const p = entero(rng, 0, 4);
    const d = digs[4 - p];
    const v = d * 10 ** p;
    return armar(
      rng,
      `En el número ${fmt(n)}, ¿qué valor tiene la cifra ${d}?`,
      fmt(v),
      [d * 10 ** Math.min(p + 1, 4), d * 10 ** Math.max(p - 1, 0), d, d * 10 ** Math.min(p + 2, 4)].filter((x) => x !== v).map(fmt),
      `El ${d} está en las ${POT[p]}, entonces vale ${fmt(v)}.`,
    );
  }
  if (modo === 1) {
    const a = entero(rng, 10000, 99999);
    let b = rng() < 0.4 ? a + entero(rng, 1, 90) * 10 : entero(rng, 10000, 99999);
    if (b === a) b = a + 1;
    const s = a > b ? '>' : '<';
    return armar(rng, `¿Qué signo completa? ${fmt(a)} ___ ${fmt(b)}`, s, ['<', '>', '='], `Comparando cifra por cifra desde la izquierda: ${fmt(a)} ${s} ${fmt(b)}.`);
  }
  const dm = entero(rng, 1, 9);
  const um = entero(rng, 0, 9);
  const c = entero(rng, 0, 9);
  const d = entero(rng, 0, 9);
  const u = entero(rng, 0, 9);
  const n = dm * 10000 + um * 1000 + c * 100 + d * 10 + u;
  return armar(
    rng,
    `¿Qué número tiene ${dm} decenas de millar, ${um} unidades de millar, ${c} centenas, ${d} decenas y ${u} unidades?`,
    fmt(n),
    [n + 1000, n - 1000, n + 100, n - 10].map(fmt),
    `Se escribe cifra por cifra: ${fmt(n)}.`,
  );
};

const ordinales = (rng: Rng) =>
  desdeBanco(
    [
      i('¿Cómo se escribe con palabras 1.º?', 'Primero', ['Uno', 'Único', 'Primo'], 'Primero es el ordinal de 1.'),
      i('¿Cómo se escribe con palabras 3.º?', 'Tercero', ['Tres', 'Terció', 'Trecero'], 'Tercero es el ordinal de 3.'),
      i('¿Cómo se escribe con palabras 8.º?', 'Octavo', ['Ocho', 'Octeno', 'Octaval'], 'Octavo es el ordinal de 8.'),
      i('¿Cómo se escribe con palabras 10.º?', 'Décimo', ['Dieciocho', 'Diezavo', 'Decenio'], 'Décimo es el ordinal de 10.'),
      i('¿Cómo se escribe con palabras 11.º?', 'Undécimo', ['Once', 'Décimo', 'Undécima vez'], 'Undécimo es el ordinal de 11.'),
      i('¿Cómo se escribe con palabras 20.º?', 'Vigésimo', ['Veinte', 'Vigesimal', 'Viginto'], 'Vigésimo es el ordinal de 20.'),
      i('¿Cómo se escribe con palabras 30.º?', 'Trigésimo', ['Treinta', 'Tricésimo', 'Tercero'], 'Trigésimo es el ordinal de 30.'),
      i('¿Cómo se escribe con palabras 50.º?', 'Quincuagésimo', ['Cincuenta', 'Quinto', 'Cinquentavo'], 'Quincuagésimo es el ordinal de 50.'),
      i('¿Cómo se escribe con palabras 100.º?', 'Centésimo', ['Cien', 'Centavo', 'Centenario'], 'Centésimo es el ordinal de 100.'),
      i('¿Qué número es "vigésimo quinto"?', '25.º', ['20.º', '52.º', '5.º'], 'Vigésimo (20) + quinto (5) = 25.º.'),
      i('Si llegas en el lugar tercero de una carrera, ¿cuántas personas llegaron antes?', '2', ['3', '1', '4'], 'Antes del tercero llegaron el primero y el segundo.'),
      i('Una fila tiene 7 niños. ¿En qué posición está el último?', 'Séptimo', ['Sexto', 'Octavo', 'Siete'], 'El último de 7 es el séptimo.'),
    ],
    rng,
  );

const multiplicacion = (rng: Rng) => {
  const a = entero(rng, 100, 999);
  const b = rng() < 0.5 ? entero(rng, 2, 9) : entero(rng, 10, 99);
  const r = a * b;
  return armar(
    rng,
    `¿Cuánto es ${fmt(a)} × ${b}?`,
    fmt(r),
    [r + 10, r - 10, r + 100, r - 100].map(fmt),
    `Se multiplica en columna: ${fmt(a)} × ${b} = ${fmt(r)}.`,
  );
};

const reparto = (rng: Rng) => {
  const k = entero(rng, 2, 9);
  const q = entero(rng, 3, 25);
  const total = k * q;
  if (rng() < 0.5) {
    const cosas = elegir(rng, ['lápices', 'galletas', 'estampillas', 'bolitas']);
    return armar(
      rng,
      `Se reparten ${total} ${cosas} en partes iguales entre ${k} niños. ¿Cuántos recibe cada uno?`,
      String(q),
      [q + 1, q - 1, q * 2, total - k].map(String),
      `${total} ÷ ${k} = ${q}, porque ${k} × ${q} = ${total}.`,
    );
  }
  return armar(
    rng,
    `Hay ${total} manzanas y se guardan en bolsas de ${q}. ¿Cuántas bolsas se necesitan?`,
    String(k),
    [k + 1, k - 1, k * 2, total - q].map(String),
    `${total} ÷ ${q} = ${k}: agrupar es dividir.`,
  );
};

const problemas = (rng: Rng) => {
  const modo = entero(rng, 0, 3);
  if (modo === 0) {
    const a = entero(rng, 1200, 5000);
    const b = entero(rng, 1200, 4000);
    return armar(rng, `Ana tiene ${fmt(a)} figuritas y Luis tiene ${fmt(b)}. ¿Cuántas tienen en total?`, fmt(a + b), [a - b, a + b + 100, a + b - 100, a * 2].map((x) => fmt(Math.abs(x))), `Juntar es sumar: ${fmt(a)} + ${fmt(b)}.`);
  }
  if (modo === 1) {
    const a = entero(rng, 3000, 9000);
    const b = entero(rng, 500, 2500);
    return armar(rng, `En una feria había ${fmt(a)} personas y se fueron ${fmt(b)}. ¿Cuántas quedaron?`, fmt(a - b), [a + b, a - b + 100, a - b - 100, b].map(fmt), `Quitar es restar: ${fmt(a)} − ${fmt(b)}.`);
  }
  if (modo === 2) {
    const c = entero(rng, 12, 60);
    const k = entero(rng, 3, 9);
    return armar(rng, `Una caja trae ${c} lápices. ¿Cuántos lápices hay en ${k} cajas?`, fmt(c * k), [c + k, c * k + 10, c * k - 10, c * (k + 1)].map(fmt), `${k} grupos de ${c}: ${c} × ${k}.`);
  }
  const k = entero(rng, 3, 8);
  const q = entero(rng, 12, 50);
  return armar(rng, `${fmt(k * q)} colones se reparten en partes iguales entre ${k} hermanos. ¿Cuánto recibe cada uno?`, fmt(q), [q + 1, q - 1, q * 2, k * q - k].map(fmt), `${fmt(k * q)} ÷ ${k} = ${q}.`);
};

const medidas = (rng: Rng) => {
  const modo = entero(rng, 0, 2);
  if (modo === 0) {
    const T: [string, string, string, number][] = [
      ['metros', 'centímetros', '1 m = 100 cm', 100],
      ['kilogramos', 'gramos', '1 kg = 1 000 g', 1000],
      ['litros', 'mililitros', '1 L = 1 000 mL', 1000],
      ['horas', 'minutos', '1 hora = 60 minutos', 60],
      ['minutos', 'segundos', '1 minuto = 60 segundos', 60],
      ['kilómetros', 'metros', '1 km = 1 000 m', 1000],
    ];
    const [a, b, regla, f] = elegir(rng, T);
    const n = entero(rng, 2, 9);
    const r = n * f;
    return armar(rng, `¿Cuántos ${b} hay en ${n} ${a}?`, fmt(r), [r * 10, r + f, r - f, n + f].map(fmt), `${regla}; ${n} × ${fmt(f)} = ${fmt(r)}.`);
  }
  if (modo === 1) {
    const B = [1000, 2000, 5000, 10000];
    const M = [500, 100, 50];
    const b = elegir(rng, B);
    const nb = entero(rng, 1, 3);
    const m = elegir(rng, M);
    const nm = entero(rng, 2, 5);
    const total = b * nb + m * nm;
    return armar(
      rng,
      `Tienes ${nb} billete${nb > 1 ? 's' : ''} de ${colones(b)} y ${nm} monedas de ${colones(m)}. ¿Cuánto dinero tienes?`,
      colones(total),
      [total + m, total - m, total + b, b * nb].map(colones),
      `${nb} × ${fmt(b)} + ${nm} × ${fmt(m)} = ${fmt(total)}.`,
    );
  }
  return desdeBanco(
    [
      i('¿Qué unidad usarías para medir la longitud de tu pupitre?', 'Centímetros', ['Kilogramos', 'Litros', 'Segundos'], 'La longitud de objetos pequeños se mide en cm o m.'),
      i('¿Con qué instrumento se mide la masa de una fruta?', 'Balanza', ['Regla', 'Reloj', 'Termómetro'], 'La balanza mide la masa.'),
      i('¿Cuántos minutos tiene media hora?', '30', ['15', '60', '20'], 'Media hora son 30 minutos.'),
      i('¿Cuántos días tiene una semana?', '7', ['5', '6', '10'], 'La semana tiene 7 días.'),
      i('¿Qué unidad usarías para medir la capacidad de una jarra?', 'Litros', ['Metros', 'Gramos', 'Minutos'], 'La capacidad se mide en litros o mililitros.'),
      i('¿Cuántas horas tiene un día?', '24', ['12', '60', '30'], 'Un día completo tiene 24 horas.'),
      i('¿Qué distancia es mayor?', '1 km', ['1 m', '100 cm', '10 cm'], '1 km = 1 000 m.'),
    ],
    rng,
  );
};

const geometria = banco([
  i('¿Cuántos lados tiene un pentágono?', '5', ['4', '6', '8'], 'Penta- significa cinco.'),
  i('¿Cuántos lados tiene un hexágono?', '6', ['5', '7', '8'], 'Hexa- significa seis.'),
  i('Dos rectas que nunca se cruzan, aunque se prolonguen, son…', 'Paralelas', ['Secantes', 'Perpendiculares', 'Curvas'], 'Las paralelas conservan siempre la misma distancia.'),
  i('Dos rectas que se cruzan en un punto son…', 'Secantes', ['Paralelas', 'Iguales', 'Curvas'], 'Secantes se cortan en un punto.'),
  i('Dos rectas que forman un ángulo recto son…', 'Perpendiculares', ['Paralelas', 'Curvas', 'Iguales'], 'Perpendiculares forman un ángulo de 90°.'),
  i('¿Cuántas caras tiene un cubo?', '6', ['4', '8', '12'], 'El cubo tiene 6 caras cuadradas.'),
  i('¿Cuántos vértices tiene un cubo?', '8', ['6', '12', '4'], 'Un cubo tiene 8 vértices.'),
  i('¿Cuántas aristas tiene un cubo?', '12', ['6', '8', '4'], 'Las aristas son los bordes: 12.'),
  i('¿Qué cuerpo geométrico no tiene caras planas?', 'La esfera', ['El cubo', 'El cilindro', 'La pirámide'], 'La esfera es completamente curva.'),
  i('¿Qué cuerpo tiene dos bases circulares?', 'El cilindro', ['El cono', 'El cubo', 'La esfera'], 'Una lata es un cilindro.'),
]);

const estadistica = (rng: Rng) => {
  const cats = mezclar(rng, ['Manzana', 'Banano', 'Fresa', 'Piña', 'Mango', 'Sandía']).slice(0, 4);
  const vals = mezclar(rng, Array.from({ length: 18 }, (_, k) => k + 3)).slice(0, 4);
  const tabla = cats.map((c, k) => `${c}: ${vals[k]}`).join(', ');
  const mx = Math.max(...vals);
  const mn = Math.min(...vals);
  const tot = vals.reduce((a, b) => a + b, 0);
  const modo = entero(rng, 0, 2);
  if (modo === 0)
    return armar(rng, `Votos por fruta favorita → ${tabla}. ¿Cuál fruta tiene más votos?`, cats[vals.indexOf(mx)], cats.filter((_, k) => vals[k] !== mx), `El mayor número es ${mx}.`);
  if (modo === 1)
    return armar(rng, `Votos por fruta favorita → ${tabla}. ¿Cuántos votos hubo en total?`, String(tot), [tot + 1, tot - 1, mx, tot + 10].map(String), `Se suman todos: ${vals.join(' + ')} = ${tot}.`);
  return armar(rng, `Votos por fruta favorita → ${tabla}. ¿Cuántos votos más tiene la más votada que la menos votada?`, String(mx - mn), [mx, mn, mx + mn, mx - mn + 1].map(String), `${mx} − ${mn} = ${mx - mn}.`);
};

const sucesiones = (rng: Rng) => {
  const d = elegir(rng, [2, 3, 4, 5, 10, 20, 25, 100]);
  const sube = rng() < 0.75;
  const ini = sube ? entero(rng, 1, 40) : entero(rng, 8, 14) * d;
  const sec = Array.from({ length: 5 }, (_, k) => (sube ? ini + d * k : ini - d * k));
  const sig = sube ? ini + d * 5 : ini - d * 5;
  return armar(
    rng,
    `¿Qué número sigue? ${sec.map(fmt).join(', ')}, …`,
    fmt(sig),
    [sig + d, sig - d, sig + 1, sig + 2 * d].map(fmt),
    `La sucesión ${sube ? 'sube' : 'baja'} de ${d} en ${d}, así que sigue ${fmt(sig)}.`,
  );
};

/* ═══════════════════════════ ESPAÑOL ═══════════════════════════ */

const articulos = banco([
  i('¿Cuál es un artículo definido?', 'El', ['Un', 'Unos', 'Uno'], 'Los definidos son el, la, los y las.'),
  i('¿Cuál es un artículo indefinido?', 'Una', ['La', 'Los', 'Las'], 'Los indefinidos son un, una, unos y unas.'),
  i('Completa: ___ niña canta. (una persona conocida)', 'La', ['Unas', 'Los', 'Uno'], 'Se usa el definido porque se habla de alguien conocido.'),
  i('Completa: Vi ___ perro en el parque. (uno cualquiera)', 'un', ['el', 'la', 'las'], 'El indefinido presenta algo nuevo.'),
  i('¿Qué artículo va con "mesas"?', 'Las', ['El', 'Un', 'Los'], 'Mesas es femenino plural.'),
  i('¿Qué artículo va con "libros"?', 'Los', ['Las', 'La', 'Una'], 'Libros es masculino plural.'),
  i('Completa: ___ lápices están en la caja.', 'Los', ['Las', 'La', 'El'], 'Lápices es masculino plural.'),
  i('Los artículos deben concordar con el sustantivo en…', 'Género y número', ['Solo color', 'Solo tamaño', 'Nada'], 'Si el sustantivo es femenino plural, el artículo también.'),
]);

const pronombres = banco([
  i('¿Cuál es un pronombre personal?', 'Ella', ['Mesa', 'Correr', 'Rojo'], 'Los pronombres personales reemplazan a personas.'),
  i('Reemplaza "María y Ana" por un pronombre:', 'Ellas', ['Ella', 'Nosotros', 'Tú'], 'Son varias mujeres: ellas.'),
  i('"Yo" se refiere a…', 'La persona que habla', ['La persona que escucha', 'Otra persona', 'Un objeto'], 'Yo es la primera persona.'),
  i('"Tú" se refiere a…', 'La persona con quien hablas', ['La persona que habla', 'Un grupo lejano', 'Un animal'], 'Tú es la persona que escucha.'),
  i('¿Qué pronombre usamos para hablar de varios hombres?', 'Ellos', ['Ellas', 'Él', 'Yo'], 'Ellos es plural masculino.'),
  i('Completa: ___ vamos al parque. (yo y mi familia)', 'Nosotros', ['Ellos', 'Tú', 'Él'], 'Nosotros incluye a quien habla.'),
  i('¿Qué palabra es un pronombre determinativo?', 'Este', ['Casa', 'Saltar', 'Dulce'], 'Este señala algo cercano.'),
  i('Para no repetir "Pedro", puedes decir…', 'Él', ['Ella', 'Ellas', 'Nosotras'], 'Él reemplaza a un hombre.'),
]);

const silabas = banco([
  i('¿Cuántas sílabas tiene "mariposa"?', '4', ['3', '5', '2'], 'ma-ri-po-sa.'),
  i('¿Cuántas sílabas tiene "sol"?', '1', ['2', '3', '0'], 'Sol es monosílaba.'),
  i('¿Cómo se divide "ventana" en sílabas?', 'ven-ta-na', ['v-en-ta-na', 've-nta-na', 'ventan-a'], 'Tiene tres sílabas.'),
  i('¿Cuál es la sílaba tónica de "camino"?', 'mi', ['ca', 'no', 'ni'], 'ca-MI-no: se pronuncia con más fuerza.'),
  i('¿Cuál es la sílaba tónica de "papel"?', 'pel', ['pa', 'pe', 'el'], 'pa-PEL.'),
  i('¿Cómo se divide "escuela"?', 'es-cue-la', ['e-scue-la', 'esc-ue-la', 'escu-e-la'], 'Tiene tres sílabas.'),
  i('Una palabra de dos sílabas se llama…', 'Bisílaba', ['Monosílaba', 'Trisílaba', 'Polisílaba'], 'Bi- significa dos.'),
  i('¿Cuántas sílabas tiene "elefante"?', '4', ['3', '5', '2'], 'e-le-fan-te.'),
]);

const causaEfecto = banco([
  i('"Llovió mucho, por eso el río creció". ¿Cuál es la causa?', 'Llovió mucho', ['El río creció', 'Los peces', 'La casa'], 'La causa explica por qué ocurre algo.'),
  i('"Llovió mucho, por eso el río creció". ¿Cuál es el efecto?', 'El río creció', ['Llovió mucho', 'Salió el sol', 'Cayó un árbol'], 'El efecto es lo que sucede después.'),
  i('Una palabra que une causa y efecto es…', 'Porque', ['Casa', 'Rojo', 'Saltar'], 'Porque indica la causa.'),
  i('"No estudió, entonces sacó mala nota". El efecto es…', 'Sacó mala nota', ['No estudió', 'Fue a clases', 'Hizo la tarea'], 'La mala nota es la consecuencia.'),
  i('¿Qué conector indica consecuencia?', 'Por lo tanto', ['Aunque', 'Pero', 'Y'], 'Por lo tanto introduce un efecto.'),
  i('Una información implícita en un texto es la que…', 'No está dicha directamente', ['Está subrayada', 'Aparece en el título', 'Siempre se repite'], 'Hay que inferirla.'),
  i('Una inferencia es…', 'Una conclusión que sacas con pistas del texto', ['Copiar una frase', 'Un dibujo', 'Un signo'], 'Se deduce de lo leído.'),
  i('"Tenía sed y bebió agua". ¿Por qué bebió agua?', 'Porque tenía sed', ['Porque llovía', 'Porque era de noche', 'Porque estaba triste'], 'La sed es la causa.'),
]);

const tiposTexto3 = banco([
  i('Un texto que informa sobre un hecho real es…', 'Informativo', ['Poético', 'De ficción', 'Un cuento'], 'Los informativos dan datos.'),
  i('Un texto que cuenta una historia es…', 'Narrativo', ['Descriptivo', 'Expositivo', 'Informativo'], 'El narrativo cuenta hechos.'),
  i('Un texto que dice cómo es algo es…', 'Descriptivo', ['Narrativo', 'Un aviso', 'Un cuento'], 'Describe características.'),
  i('Un texto que explica un tema es…', 'Expositivo', ['Narrativo', 'Descriptivo', 'Un poema'], 'Expone ideas con datos.'),
  i('Para que un párrafo tenga coherencia, sus oraciones deben…', 'Hablar del mismo tema', ['Ser muy largas', 'Estar en mayúscula', 'Tener números'], 'Todas se relacionan con una misma idea.'),
  i('Un conector sirve para…', 'Unir ideas', ['Dibujar', 'Separar palabras', 'Borrar oraciones'], 'Y, pero, porque y entonces son conectores.'),
  i('Al revisar un texto debemos…', 'Corregir errores y reescribir', ['Dejarlo igual', 'Borrar todo', 'No leerlo'], 'Revisar mejora el escrito.'),
  i('La letra cursiva es…', 'Letra ligada', ['Letra de imprenta', 'Letra separada', 'Solo mayúscula'], 'En cursiva las letras se unen.'),
]);

const contexto = banco([
  i('"El banco de la plaza estaba lleno de gente sentada." ¿Qué significa "banco" aquí?', 'Un asiento', ['Una entidad de dinero', 'Una nube', 'Un río'], 'El contexto indica que es para sentarse.'),
  i('Una palabra que no conoces, ¿dónde puedes buscarla?', 'En el diccionario', ['En el mapa', 'En el calendario', 'En la factura'], 'El diccionario da el significado.'),
  i('"Tiene un corazón de oro" quiere decir que es…', 'Muy bondadoso', ['De metal', 'Muy rico', 'Enfermo'], 'Es lenguaje figurado.'),
  i('"Estoy muerto de cansancio" significa que estoy…', 'Muy cansado', ['Sin vida', 'Enfermo del corazón', 'Dormido'], 'Es una exageración.'),
  i('Un personaje es…', 'Quien participa en la historia', ['El lugar del cuento', 'El título', 'El final'], 'Los personajes hacen las acciones.'),
  i('El ambiente de un cuento es…', 'El lugar y el momento donde ocurre', ['El nombre del autor', 'La moraleja', 'El dibujo'], 'Dónde y cuándo pasa.'),
  i('El conflicto de una historia es…', 'El problema que enfrentan los personajes', ['El saludo', 'El título', 'La ilustración'], 'Sin conflicto no hay historia.'),
  i('Las costumbres que aparecen en un cuento muestran…', 'Cómo vive la gente', ['Cuánto pesa', 'Qué hora es', 'Cuántas páginas tiene'], 'Muestran tradiciones y vida diaria.'),
]);

const oral = banco([
  i('Al hablar en público conviene…', 'Hablar claro, con buen volumen', ['Hablar bajito siempre', 'Hablar muy rápido', 'Mirar el piso'], 'La claridad ayuda a que te entiendan.'),
  i('¿Qué es la entonación?', 'Subir y bajar la voz al hablar', ['Un tipo de letra', 'Un signo', 'Un conector'], 'Da expresión a lo que decimos.'),
  i('Una fórmula de cortesía es…', 'Por favor', ['Ya', 'Qué feo', 'No quiero'], 'Las fórmulas de cortesía muestran respeto.'),
  i('Cuando alguien habla, debemos…', 'Escuchar sin interrumpir', ['Hablar al mismo tiempo', 'Dar la espalda', 'Salir'], 'Respetar turnos es una norma.'),
  i('Las pausas al hablar sirven para…', 'Dar claridad al mensaje', ['Olvidar lo que decimos', 'Gritar', 'Cambiar de tema'], 'Separan ideas.'),
  i('Mirar a la persona que habla muestra…', 'Atención y respeto', ['Enojo', 'Pereza', 'Burla'], 'Es parte de la comunicación.'),
  i('Para pedir algo con cortesía decimos…', '¿Me puede ayudar, por favor?', ['¡Dame eso!', 'Quiero ya', 'No te escucho'], 'Una petición cortés incluye por favor.'),
  i('Los gestos al hablar…', 'Ayudan a expresar el mensaje', ['Reemplazan siempre las palabras', 'Son malos siempre', 'No importan'], 'Complementan lo que decimos.'),
]);

/* ═══════════════════════════ CIENCIAS ═══════════════════════════ */

const huesos = banco([
  i('¿Qué función tienen los huesos?', 'Sostener el cuerpo y proteger órganos', ['Digerir alimentos', 'Producir luz', 'Bombear sangre'], 'Forman el esqueleto.'),
  i('¿Qué hueso protege el cerebro?', 'El cráneo', ['El fémur', 'Las costillas', 'La columna'], 'El cráneo cubre el cerebro.'),
  i('¿Qué huesos protegen el corazón y los pulmones?', 'Las costillas', ['Las rodillas', 'Los codos', 'Los dedos'], 'Forman la caja torácica.'),
  i('¿Cuál es el hueso más largo del cuerpo?', 'El fémur', ['El húmero', 'El cráneo', 'La costilla'], 'El fémur está en el muslo.'),
  i('Los músculos permiten…', 'Mover el cuerpo', ['Ver colores', 'Oír sonidos', 'Respirar solo'], 'Se contraen y relajan para moverlo.'),
  i('¿Qué une los huesos en las articulaciones?', 'Ligamentos', ['Venas', 'Pulmones', 'Dientes'], 'Los ligamentos unen hueso con hueso.'),
  i('¿Qué alimento ayuda a fortalecer los huesos?', 'La leche', ['Los dulces', 'Las gaseosas', 'Las papas fritas'], 'Tiene calcio.'),
  i('Para cuidar músculos y huesos conviene…', 'Hacer ejercicio y tener buena postura', ['Pasar todo el día sentado', 'Cargar mochilas muy pesadas', 'No comer'], 'El movimiento los fortalece.'),
]);

const recursos = banco([
  i('Un recurso natural es…', 'Algo que la naturaleza nos da', ['Un juguete', 'Un televisor', 'Un carro'], 'El agua, el aire y el suelo lo son.'),
  i('¿Cuál es un recurso renovable?', 'El agua de los ríos', ['El petróleo', 'El carbón', 'Los minerales'], 'Se renueva de manera natural.'),
  i('Usar racionalmente los recursos significa…', 'Usarlos sin desperdiciar', ['Gastarlos todos hoy', 'No usarlos nunca', 'Venderlos'], 'Así alcanzan para todos.'),
  i('¿Cómo ahorramos agua en casa?', 'Cerrando la llave al cepillarnos', ['Dejando la llave abierta', 'Lavando el carro todos los días', 'Regando de más'], 'Cerrar la llave evita desperdicio.'),
  i('¿Cómo ahorramos energía eléctrica?', 'Apagando luces que no usamos', ['Dejando todo encendido', 'Usando más aparatos', 'Abriendo el refrigerador'], 'Apagar luces reduce el gasto.'),
  i('Reutilizar significa…', 'Volver a usar un objeto', ['Quemarlo', 'Tirarlo', 'Romperlo'], 'Alarga la vida útil.'),
  i('¿Qué hacemos con el papel usado?', 'Reciclarlo', ['Quemarlo', 'Tirarlo al río', 'Enterrarlo en el patio'], 'El papel se puede reciclar.'),
  i('Una población que crece necesita…', 'Usar mejor los recursos', ['Gastar más', 'Producir más basura', 'Cortar más árboles'], 'Hay más personas con las mismas necesidades.'),
]);

const maquinas = banco([
  i('¿Qué es una máquina?', 'Un aparato que facilita un trabajo', ['Un ser vivo', 'Una nube', 'Un tipo de alimento'], 'Ayuda a hacer tareas con menos esfuerzo.'),
  i('¿Qué fuente de energía usa una licuadora?', 'Electricidad', ['Viento', 'Aire', 'Agua fría'], 'Se conecta a un tomacorriente.'),
  i('¿Qué fuente de energía necesita un carro?', 'Combustible', ['Papel', 'Luz de luna', 'Agua'], 'Gasolina o diésel.'),
  i('¿Cuál es una máquina simple?', 'La palanca', ['El helado', 'La nube', 'El árbol'], 'La palanca ayuda a levantar cosas pesadas.'),
  i('Una tijera, un abrelatas y un subibaja funcionan como…', 'Palancas', ['Planos', 'Imanes', 'Pilas'], 'Mueven fuerzas con un punto de apoyo.'),
  i('Una rampa es un…', 'Plano inclinado', ['Imán', 'Circuito', 'Tornillo'], 'Facilita subir cosas.'),
  i('Para usar bien una máquina debemos…', 'Seguir las instrucciones de seguridad', ['Probar sin cuidado', 'Meter las manos', 'Dejarla encendida'], 'El manejo adecuado evita accidentes y ahorra energía.'),
  i('Una bicicleta funciona con la energía…', 'De nuestros músculos', ['Del petróleo', 'Eléctrica de la red', 'Del viento solamente'], 'Al pedalear usamos nuestra energía.'),
]);

const mediciones = banco([
  i('¿Qué es medir?', 'Comparar con una unidad conocida', ['Adivinar', 'Contar chistes', 'Dibujar'], 'Medir da un valor con su unidad.'),
  i('¿Con qué se mide la longitud?', 'Con una regla o cinta métrica', ['Con una balanza', 'Con un reloj', 'Con un termómetro'], 'Se mide en m o cm.'),
  i('¿Qué instrumento mide la masa?', 'La balanza', ['La regla', 'El termómetro', 'El pluviómetro'], 'Se mide en kg o g.'),
  i('¿Qué instrumento mide la temperatura?', 'El termómetro', ['La balanza', 'La regla', 'El reloj'], 'Se mide en °C.'),
  i('¿Qué unidad usa el Sistema Internacional para la masa?', 'El kilogramo', ['El litro', 'El metro', 'El segundo'], 'Su símbolo es kg.'),
  i('¿Y para el tiempo?', 'El segundo', ['El metro', 'El litro', 'El gramo'], 'Su símbolo es s.'),
  i('¿Y para la longitud?', 'El metro', ['El kilogramo', 'El litro', 'El segundo'], 'Su símbolo es m.'),
  i('Las mediciones ayudan a…', 'Usar bien los materiales', ['Desperdiciar', 'Confundirnos', 'Hacer ruido'], 'Medir bien evita gastar de más.'),
]);

const prediccion = banco([
  i('¿Qué instrumento mide cuánta lluvia cae?', 'Pluviómetro', ['Termómetro', 'Barómetro', 'Brújula'], 'El pluviómetro recoge la lluvia.'),
  i('¿Qué instrumento mide el viento?', 'Anemómetro', ['Pluviómetro', 'Termómetro', 'Reloj'], 'Mide la rapidez del viento.'),
  i('¿Qué instrumento mide la presión del aire?', 'Barómetro', ['Anemómetro', 'Termómetro', 'Regla'], 'La presión ayuda a predecir cambios del tiempo.'),
  i('Si hay nubes muy oscuras, es probable que…', 'Llueva pronto', ['Haga sequía', 'Haga más calor', 'Salga la luna'], 'Son nubes de lluvia.'),
  i('¿Por qué es útil saber el pronóstico del tiempo?', 'Para prevenir riesgos', ['Para dormir más', 'Para gastar más', 'Para olvidar la tarea'], 'Ayuda a prepararse ante lluvias fuertes.'),
  i('Si el pronóstico dice lluvias fuertes, conviene…', 'Estar atentos a las alertas', ['Salir a bañarse al río', 'Ir a los ríos crecidos', 'Ignorarlo'], 'Las alertas protegen a la comunidad.'),
  i('Los datos del tiempo de varios días sirven para…', 'Hacer predicciones sencillas', ['Contar cuentos', 'Cambiar el clima', 'Medir huesos'], 'Se buscan patrones.'),
  i('La institución que informa del tiempo en Costa Rica es…', 'El IMN', ['El MEP', 'La CCSS', 'El PANI'], 'El Instituto Meteorológico Nacional.'),
]);

/* ═══════════════════════════ ESTUDIOS SOCIALES ═══════════════════════════ */

const mapas = banco([
  i('¿Qué es un mapa?', 'Un dibujo de un lugar visto desde arriba', ['Una foto familiar', 'Un cuento', 'Un reloj'], 'Representa un territorio.'),
  i('¿Para qué sirve la escala de un mapa?', 'Para saber cuánto representa cada medida', ['Para pintar el mapa', 'Para saber la hora', 'Para ver el clima'], 'Relaciona el tamaño del mapa con la realidad.'),
  i('Los dibujos o signos de un mapa se llaman…', 'Simbología', ['Escala', 'Coordenadas', 'Latitud'], 'La leyenda explica cada símbolo.'),
  i('Los puntos cardinales son…', 'Norte, sur, este y oeste', ['Arriba, abajo, izquierda y derecha', 'Rojo, azul, verde y amarillo', 'Lunes, martes, miércoles y jueves'], 'Sirven para orientarnos.'),
  i('Las líneas imaginarias horizontales de la Tierra se llaman…', 'Paralelos', ['Meridianos', 'Ríos', 'Fronteras'], 'Los paralelos miden la latitud.'),
  i('Las líneas imaginarias verticales se llaman…', 'Meridianos', ['Paralelos', 'Cordilleras', 'Escalas'], 'Los meridianos miden la longitud.'),
  i('La latitud indica…', 'Qué tan al norte o al sur está un lugar', ['Qué tan alto está', 'Qué clima tiene', 'Cuántos habitantes tiene'], 'Se mide desde el ecuador.'),
  i('La longitud indica…', 'Qué tan al este u oeste está un lugar', ['Qué tan largo es un río', 'La altura del cerro', 'El tamaño del mapa'], 'Se mide desde el meridiano de Greenwich.'),
]);

const historiaProvincia = banco([
  i('¿Cuál fue la primera capital de Costa Rica?', 'Cartago', ['San José', 'Heredia', 'Alajuela'], 'Cartago fue la capital colonial.'),
  i('¿Qué se celebra el 25 de julio?', 'La Anexión del Partido de Nicoya', ['La Independencia', 'El Día del Árbol', 'La Campaña Nacional'], 'Guanacaste se anexó a Costa Rica en 1824.'),
  i('¿Qué provincia es conocida por la Virgen de los Ángeles?', 'Cartago', ['Limón', 'Puntarenas', 'Guanacaste'], 'La romería es el 2 de agosto.'),
  i('Una efeméride es…', 'Una fecha importante que se recuerda', ['Un tipo de mapa', 'Un ave', 'Una montaña'], 'Por ejemplo, el 15 de setiembre.'),
  i('¿Qué provincia celebra el carnaval en octubre?', 'Limón', ['Cartago', 'Heredia', 'San José'], 'El Carnaval de Limón es en octubre.'),
  i('Una tradición es…', 'Una costumbre que pasa de generación en generación', ['Un mapa', 'Un invento nuevo', 'Un juguete'], 'Se transmiten por años.'),
  i('Para conocer la historia de tu provincia puedes…', 'Preguntar a personas mayores y visitar museos', ['No preguntar a nadie', 'Ignorar los hechos', 'Mirar solo televisión'], 'Los testimonios y museos ayudan.'),
  i('Un hito histórico es…', 'Un hecho muy importante de la historia', ['Un tipo de clima', 'Un mapa', 'Un río'], 'Marca un momento clave.'),
]);

const cuencas = banco([
  i('Una cuenca hidrográfica es…', 'Un territorio donde las aguas van hacia un mismo río', ['Una montaña muy alta', 'Un tipo de playa', 'Un mapa'], 'Recoge el agua de lluvia hacia un cauce.'),
  i('¿Dónde nacen los ríos, generalmente?', 'En las partes altas', ['En el mar', 'En las playas', 'En el desierto'], 'Nacen en montañas.'),
  i('¿A dónde llegan los ríos al final?', 'Al mar o a un lago', ['A una montaña', 'A una ciudad', 'A una cueva'], 'Desembocan.'),
  i('¿Qué actividad se practica en las costas?', 'Turismo y pesca', ['Cultivo de café en altura', 'Minería de montaña', 'Esquí'], 'Las costas permiten esas actividades.'),
  i('¿Qué se cultiva bien en llanuras y valles?', 'Productos agrícolas', ['Nieve', 'Hielo', 'Corales'], 'El terreno plano y el suelo fértil lo permiten.'),
  i('El Río Grande de Tárcoles desemboca en…', 'El océano Pacífico', ['El mar Caribe', 'El lago Arenal', 'El golfo de México'], 'Desemboca en el golfo de Nicoya, en el Pacífico.'),
  i('¿Cuál es un tipo de relieve?', 'Montaña', ['Lluvia', 'Viento', 'Nube'], 'Montañas, valles, llanuras y costas.'),
  i('Cuidar las cuencas ayuda a…', 'Tener agua limpia', ['Aumentar la basura', 'Secar los ríos', 'Perder árboles'], 'Protege las fuentes de agua.'),
]);

const patrimonioTipos = banco([
  i('El patrimonio tangible incluye…', 'Edificios y objetos que se pueden tocar', ['Cuentos y canciones', 'El clima', 'Los sentimientos'], 'Por ejemplo, un museo o una iglesia.'),
  i('El patrimonio intangible incluye…', 'Tradiciones, música y leyendas', ['Edificios', 'Monumentos', 'Puentes'], 'No se pueden tocar, pero se viven.'),
  i('El patrimonio natural incluye…', 'Parques, bosques y volcanes', ['Casas', 'Carros', 'Juguetes'], 'Son lugares de la naturaleza protegidos.'),
  i('El Teatro Nacional es un ejemplo de patrimonio…', 'Tangible', ['Intangible', 'Natural', 'Climático'], 'Es un edificio.'),
  i('Una leyenda como "La Llorona" es patrimonio…', 'Intangible', ['Tangible', 'Natural', 'Geográfico'], 'Se transmite oralmente.'),
  i('Un parque nacional es patrimonio…', 'Natural', ['Intangible', 'Tangible', 'Digital'], 'Protege la naturaleza.'),
  i('¿Por qué debemos conservar el patrimonio?', 'Porque es parte de nuestra identidad', ['Porque es viejo', 'Porque no sirve', 'Para venderlo'], 'Nos conecta con nuestra historia.'),
  i('Una comida típica, como el gallo pinto, es patrimonio…', 'Intangible', ['Natural', 'Tangible', 'Geográfico'], 'Es una tradición cultural.'),
]);

const climaProvincia = banco([
  i('El estado del tiempo es…', 'Cómo está la atmósfera en un momento', ['El clima de todo el año', 'La altura de un cerro', 'Un mapa'], 'Cambia día a día.'),
  i('El clima es…', 'El comportamiento del tiempo durante muchos años', ['Lo que pasa hoy', 'La lluvia de un día', 'El viento de la tarde'], 'Se estudia a largo plazo.'),
  i('Un factor que cambia el clima de una zona es…', 'La altura sobre el nivel del mar', ['El color de las casas', 'El nombre del lugar', 'La cantidad de niños'], 'A mayor altura, más frío.'),
  i('Cerca del mar, el clima suele ser…', 'Más caliente y húmedo', ['Muy frío siempre', 'Con nieve', 'Siempre seco'], 'La cercanía al mar influye.'),
  i('El clima influye en…', 'Los cultivos y la ropa', ['Los números', 'Los nombres', 'Los colores del mapa'], 'Las personas se adaptan.'),
  i('Los vientos alisios traen a Costa Rica…', 'Humedad del Caribe', ['Nieve', 'Arena', 'Desierto'], 'Descargan lluvia en el Caribe.'),
  i('Una actividad que depende del clima es…', 'La agricultura', ['Contar', 'Dibujar un mapa', 'Escribir'], 'Los cultivos necesitan lluvia y sol.'),
  i('Para vestirnos bien, miramos…', 'El estado del tiempo', ['El calendario escolar', 'El mapa de carreteras', 'La lista de útiles'], 'Nos dice si hace frío o llueve.'),
]);

/* ═══════════════════════════ LISTA ═══════════════════════════ */

export const TEMAS_TERCERO: Tema[] = [
  tema('matematica', 'numeros-100mil', '🔢', 'Números hasta 100 000', 'Valor posicional y comparación', ['numeros', 'valor posicional', 'decena de millar', 'unidad de millar', 'comparar', 'mayor', 'menor'], numeros100mil),
  tema('matematica', 'ordinales', '🥇', 'Números ordinales', 'Primero, segundo… centésimo', ['ordinales', 'primero', 'segundo', 'tercero', 'decimo', 'vigesimo', 'centesimo', 'posicion'], ordinales),
  tema('matematica', 'multiplicacion', '✖️', 'Multiplicar en columna', 'Multiplicador de una o dos cifras', ['multiplicar', 'multiplicacion', 'columna', 'reagrupar', 'llevar'], multiplicacion),
  tema('matematica', 'reparto', '➗', 'Dividir: repartir y agrupar', 'La división en problemas', ['dividir', 'division', 'repartir', 'agrupar', 'reparto', 'cociente'], reparto),
  tema('matematica', 'problemas', '🧠', 'Problemas con las cuatro operaciones', 'Sumar, restar, multiplicar y dividir', ['problemas', 'suma', 'resta', 'multiplicacion', 'division', 'operaciones'], problemas),
  tema('matematica', 'medidas', '📏', 'Medidas y dinero', 'Longitud, masa, capacidad, tiempo y colones', ['medidas', 'metro', 'kilogramo', 'litro', 'tiempo', 'dinero', 'colones', 'billetes', 'monedas'], medidas),
  tema('matematica', 'geometria', '🔷', 'Figuras, rectas y cuerpos', 'Polígonos, rectas y cuerpos geométricos', ['geometria', 'poligono', 'pentagono', 'hexagono', 'paralelas', 'cubo', 'cilindro', 'esfera', 'figuras'], geometria),
  tema('matematica', 'estadistica', '📊', 'Tablas y gráficos', 'Leer datos y compararlos', ['estadistica', 'tabla', 'grafico', 'datos', 'votos', 'pictograma'], estadistica),
  tema('matematica', 'sucesiones', '🔁', 'Sucesiones', 'Patrones de números', ['sucesiones', 'patrones', 'secuencia', 'regularidad', 'siguiente numero'], sucesiones),

  tema('espanol', 'articulos', '🏷️', 'Artículos', 'El, la, un, una y su concordancia', ['articulos', 'el', 'la', 'los', 'las', 'un', 'una', 'concordancia', 'gramatica'], articulos),
  tema('espanol', 'pronombres', '👥', 'Pronombres', 'Yo, tú, él, ella y más', ['pronombres', 'yo', 'tu', 'el', 'ella', 'nosotros', 'ellos', 'gramatica'], pronombres),
  tema('espanol', 'silabas', '🔤', 'Sílabas y sílaba tónica', 'Dividir palabras y acentuar', ['silabas', 'silaba tonica', 'division silabica', 'palabras', 'ortografia'], silabas),
  tema('espanol', 'causa-efecto', '🔗', 'Causa, efecto e inferencias', 'Entender qué pasa y por qué', ['causa', 'efecto', 'consecuencia', 'inferencia', 'implicita', 'porque', 'comprension'], causaEfecto),
  tema('espanol', 'tipos-texto', '📚', 'Tipos de texto y párrafos', 'Informativo, narrativo, descriptivo, expositivo', ['tipos de texto', 'informativo', 'narrativo', 'descriptivo', 'expositivo', 'parrafo', 'conectores', 'cursiva'], tiposTexto3),
  tema('espanol', 'contexto', '🔎', 'Significado por contexto y literatura', 'Palabras, personajes y lenguaje figurado', ['diccionario', 'contexto', 'significado', 'lenguaje figurado', 'personajes', 'ambiente', 'conflicto', 'cuento'], contexto),
  tema('espanol', 'oral', '🗣️', 'Comunicación oral', 'Hablar y escuchar con respeto', ['oral', 'hablar', 'escuchar', 'entonacion', 'cortesia', 'exposicion', 'comunicacion'], oral),

  tema('ciencias', 'huesos', '🦴', 'Huesos y músculos', 'Cómo se mueve y se protege el cuerpo', ['huesos', 'musculos', 'esqueleto', 'craneo', 'fémur', 'articulaciones', 'cuerpo humano'], huesos),
  tema('ciencias', 'recursos', '💧', 'Uso racional de los recursos', 'Cuidar el agua, la energía y los materiales', ['recursos naturales', 'ahorrar agua', 'energia', 'renovable', 'reutilizar', 'reciclar', 'racional'], recursos),
  tema('ciencias', 'maquinas', '⚙️', 'Máquinas y energía', 'Máquinas de uso diario', ['maquinas', 'palanca', 'plano inclinado', 'electricidad', 'combustible', 'energia'], maquinas),
  tema('ciencias', 'mediciones', '📐', 'Instrumentos de medición', 'Regla, balanza y termómetro', ['mediciones', 'medir', 'regla', 'balanza', 'termometro', 'sistema internacional', 'unidades'], mediciones),
  tema('ciencias', 'prediccion', '🌧️', 'Predecir el tiempo', 'Datos meteorológicos y prevención', ['pronostico', 'lluvia', 'pluviometro', 'anemometro', 'barometro', 'meteorologia', 'riesgos', 'imn'], prediccion),

  tema('sociales', 'mapas', '🧭', 'Mapas, escala y coordenadas', 'Cómo leer un mapa', ['mapas', 'escala', 'simbologia', 'puntos cardinales', 'latitud', 'longitud', 'paralelos', 'meridianos', 'coordenadas'], mapas),
  tema('sociales', 'historia', '📜', 'Historia y tradiciones de mi provincia', 'Hitos, efemérides y costumbres', ['historia', 'tradiciones', 'efemerides', 'cartago', 'anexion', 'guanacaste', 'carnaval', 'costumbres'], historiaProvincia),
  tema('sociales', 'cuencas', '🏞️', 'Relieve y cuencas', 'Ríos, cuencas y actividades', ['cuencas', 'rio', 'relieve', 'montanas', 'valles', 'llanuras', 'costas', 'actividades economicas'], cuencas),
  tema('sociales', 'patrimonio-tipos', '🏛️', 'Tipos de patrimonio', 'Tangible, intangible y natural', ['patrimonio', 'tangible', 'intangible', 'natural', 'tradiciones', 'museo', 'cultura'], patrimonioTipos),
  tema('sociales', 'clima-provincia', '☀️', 'El clima de mi provincia', 'Clima, tiempo y factores', ['clima', 'estado del tiempo', 'altura', 'viento', 'factores climaticos', 'lluvia', 'actividades'], climaProvincia),
];

export const LECCIONES_TERCERO: Record<string, Leccion> = {
  'm3-numeros-100mil': L(
    'Los números menores que 100 000 tienen hasta cinco cifras: unidades, decenas, centenas, unidades de millar y decenas de millar.',
    ['En 34 562, el 3 vale 30 000 y el 4 vale 4 000.', 'Para comparar, empieza por la cifra de más a la izquierda.', 'Los signos son > (mayor), < (menor) e = (igual).'],
    'Escribe tu número de cinco cifras favorito y di cuánto vale cada cifra.',
  ),
  'm3-ordinales': L(
    'Los ordinales dicen el orden o la posición: primero, segundo, tercero… hasta centésimo.',
    ['10.º décimo, 20.º vigésimo, 30.º trigésimo, 100.º centésimo.', 'Vigésimo quinto es el 25.º.', 'Si eres el tercero en la fila, tienes dos personas delante.'],
    'Ordena a tu familia por estatura y di la posición de cada uno con ordinales.',
  ),
  'm3-multiplicacion': L(
    'Multiplicar en columna es multiplicar cifra por cifra, empezando por las unidades y llevando cuando pasa de 9.',
    ['Con un multiplicador de dos cifras, se hace una fila por cada cifra.', 'La segunda fila empieza corrida un lugar (se pone un 0).', 'Luego se suman las filas.'],
    'Multiplica 245 × 12 en columna y comprueba con una calculadora.',
  ),
  'm3-reparto': L(
    'Dividir es repartir en partes iguales o agrupar. Es la operación contraria a multiplicar.',
    ['Repartir 20 entre 4: cada uno recibe 5, porque 4 × 5 = 20.', 'Agrupar 20 en bolsas de 5 da 4 bolsas.', 'Comprueba multiplicando el resultado por el divisor.'],
    'Reparte 24 botones en partes iguales entre 3, 4 y 6 personas.',
  ),
  'm3-problemas': L(
    'Para resolver un problema: lee, piensa qué te preguntan, elige la operación y comprueba tu respuesta.',
    ['Juntar o agregar: suma. Quitar o comparar: resta.', 'Grupos iguales: multiplicación. Repartir o agrupar: división.', 'Revisa si la respuesta tiene sentido.'],
    'Inventa un problema con tres cajas de 12 lápices y resuélvelo.',
  ),
  'm3-medidas': L(
    'Medimos longitud (m, cm, km), masa (kg, g), capacidad (L, mL), tiempo (horas, minutos, segundos) y dinero (colones).',
    ['1 m = 100 cm; 1 km = 1 000 m; 1 kg = 1 000 g; 1 L = 1 000 mL.', '1 hora = 60 minutos; 1 minuto = 60 segundos.', 'Para sumar dinero, suma el valor de cada billete y moneda.'],
    'Cuenta el dinero de una alcancía (o monedas de juguete) y escribe el total.',
  ),
  'm3-geometria': L(
    'Las figuras planas tienen lados y vértices; los cuerpos geométricos ocupan espacio y tienen caras, aristas y vértices.',
    ['Pentágono: 5 lados. Hexágono: 6 lados.', 'Rectas paralelas no se cruzan; secantes se cruzan; perpendiculares forman 90°.', 'Cubo: 6 caras, 12 aristas y 8 vértices.'],
    'Busca en casa un objeto con forma de cubo, uno de cilindro y uno de esfera.',
  ),
  'm3-estadistica': L(
    'Las tablas y los gráficos resumen datos para compararlos fácilmente.',
    ['Busca el dato mayor y el menor.', 'Para el total, suma todos los datos.', 'Para comparar, resta el menor al mayor.'],
    'Haz una tabla con los colores favoritos de tu familia y responde cuál es el más votado.',
  ),
  'm3-sucesiones': L(
    'Una sucesión es una lista de números que sigue una regla, como sumar siempre lo mismo.',
    ['2, 4, 6, 8: sube de 2 en 2.', '50, 45, 40: baja de 5 en 5.', 'Para encontrar el siguiente, aplica la regla al último número.'],
    'Inventa una sucesión que suba de 3 en 3 y escribe los primeros 8 números.',
  ),

  'e3-articulos': L(
    'Los artículos acompañan al sustantivo. Los definidos son el, la, los, las; los indefinidos son un, una, unos, unas.',
    ['Definido: habla de algo conocido (el perro).', 'Indefinido: habla de algo nuevo (un perro).', 'Deben coincidir en género y número con el sustantivo.'],
    'Escribe tres oraciones: una con "el", una con "la" y una con "unos".',
  ),
  'e3-pronombres': L(
    'Los pronombres reemplazan al nombre para no repetirlo: yo, tú, él, ella, nosotros, ellos, ellas.',
    ['Yo: quien habla. Tú: con quien hablas.', 'Él/ella: de quien se habla. Ellos/ellas: varios.', 'Este, ese y aquel señalan algo cercano o lejano.'],
    'Escribe una oración sobre tu familia sin repetir ningún nombre, usando pronombres.',
  ),
  'e3-silabas': L(
    'Las palabras se dividen en sílabas, que son golpes de voz. La sílaba tónica es la que se pronuncia con más fuerza.',
    ['ma-ri-po-sa tiene 4 sílabas.', 'En ca-MI-no, la sílaba tónica es "mi".', 'Una sílaba: monosílaba. Dos: bisílaba. Tres: trisílaba.'],
    'Aplaude cada sílaba de tu nombre completo y cuéntalas.',
  ),
  'e3-causa-efecto': L(
    'La causa dice por qué pasa algo y el efecto dice qué pasa. Además, podemos inferir lo que el texto no dice con claridad.',
    ['Conectores: porque, por eso, por lo tanto.', 'Llovió (causa) → el río creció (efecto).', 'Inferir es sacar una conclusión con las pistas del texto.'],
    'Lee un cuento corto y encuentra una causa y su efecto.',
  ),
  'e3-tipos-texto': L(
    'Hay textos informativos, narrativos, descriptivos y expositivos. Los párrafos deben tener un tema y los conectores unen las ideas.',
    ['Coherencia: todas las oraciones hablan del mismo tema.', 'Conectores: y, pero, porque, entonces.', 'Revisar es corregir y reescribir.'],
    'Escribe un párrafo de tres oraciones sobre tu mascota o tu comida favorita.',
  ),
  'e3-contexto': L(
    'El contexto ayuda a entender qué significa una palabra. Si no la conoces, busca en el diccionario.',
    ['Un cuento tiene personajes, ambiente y conflicto.', 'El lenguaje figurado no se entiende al pie de la letra: "corazón de oro" = muy bueno.', 'Las costumbres que aparecen muestran cómo vive la gente.'],
    'Busca en el diccionario tres palabras nuevas de tu libro de lectura.',
  ),
  'e3-oral': L(
    'Hablar y escuchar bien nos ayuda a comunicarnos con respeto: voz clara, pausas, entonación y fórmulas de cortesía.',
    ['Escucha sin interrumpir y mira a quien habla.', 'Di por favor, gracias y con permiso.', 'Los gestos ayudan a expresar el mensaje.'],
    'Cuéntale a tu familia lo que aprendiste hoy, hablando claro y con pausas.',
  ),

  'c3-huesos': L(
    'Los huesos forman el esqueleto, sostienen el cuerpo y protegen órganos. Los músculos nos permiten movernos.',
    ['El cráneo protege el cerebro; las costillas protegen el corazón y los pulmones.', 'Los músculos se contraen y se relajan.', 'Ejercicio, buena postura y alimentos con calcio los cuidan.'],
    'Busca con tus manos tus costillas, tu cráneo y tu codo.',
  ),
  'c3-recursos': L(
    'Los recursos naturales (agua, aire, suelo) deben usarse sin desperdiciarlos para que alcancen para todos.',
    ['Cierra la llave cuando no la uses.', 'Apaga luces que no necesites.', 'Reduce, reutiliza y recicla.'],
    'Busca en casa tres formas de ahorrar agua o energía y ponlas en práctica.',
  ),
  'c3-maquinas': L(
    'Las máquinas facilitan el trabajo. Algunas usan electricidad o combustible; otras, nuestra energía.',
    ['Máquinas simples: palanca, plano inclinado, rueda.', 'Tijeras y subibajas son palancas.', 'Usar bien una máquina cuida la seguridad y la energía.'],
    'Identifica tres máquinas en tu casa y di qué energía necesita cada una.',
  ),
  'c3-mediciones': L(
    'Medir es comparar con una unidad. Usamos instrumentos y el Sistema Internacional de Unidades.',
    ['Regla: longitud (m). Balanza: masa (kg). Termómetro: temperatura (°C).', 'Reloj: tiempo (s).', 'Medir bien evita desperdiciar materiales.'],
    'Mide con una regla tu lápiz y con una balanza pesa algo de tu casa.',
  ),
  'c3-prediccion': L(
    'Con datos del tiempo (lluvia, viento, temperatura) podemos hacer predicciones sencillas y prevenir riesgos.',
    ['Pluviómetro: lluvia. Anemómetro: viento. Barómetro: presión.', 'El IMN informa el estado del tiempo en Costa Rica.', 'Las alertas ayudan a proteger a la comunidad.'],
    'Revisa el pronóstico del tiempo hoy y compáralo con lo que ocurre en la tarde.',
  ),

  's3-mapas': L(
    'Un mapa representa un lugar visto desde arriba. Tiene escala, simbología y puntos cardinales.',
    ['La escala relaciona el mapa con la realidad.', 'La simbología explica los dibujos del mapa.', 'Latitud (norte-sur) y longitud (este-oeste) dan la ubicación exacta.'],
    'Dibuja un mapa de tu casa o tu escuela con simbología y los puntos cardinales.',
  ),
  's3-historia': L(
    'Cada provincia tiene su historia, tradiciones y efemérides, que son fechas importantes que se recuerdan.',
    ['Cartago fue la primera capital.', 'El 25 de julio se recuerda la Anexión del Partido de Nicoya (Guanacaste).', 'Preguntar a personas mayores ayuda a conocer tradiciones.'],
    'Pregunta a un adulto de tu familia qué tradición de tu provincia le gusta más.',
  ),
  's3-cuencas': L(
    'El relieve incluye montañas, valles, llanuras y costas. Una cuenca es el territorio cuyas aguas llegan a un mismo río.',
    ['Los ríos nacen en lo alto y desembocan en el mar.', 'Valles y llanuras sirven para sembrar.', 'Cuidar las cuencas asegura agua limpia.'],
    'Averigua cuál es el río más cercano a tu comunidad y a dónde llega.',
  ),
  's3-patrimonio-tipos': L(
    'El patrimonio es lo que heredamos: tangible (lo que se toca), intangible (tradiciones) y natural.',
    ['Tangible: edificios, museos, monumentos.', 'Intangible: música, leyendas, comidas típicas.', 'Natural: parques, bosques y volcanes.'],
    'Escribe un ejemplo de cada tipo de patrimonio en tu comunidad.',
  ),
  's3-clima-provincia': L(
    'El estado del tiempo es cómo está el aire hoy; el clima es su comportamiento durante muchos años. Algunos factores lo cambian, como la altura y la cercanía al mar.',
    ['A mayor altura, más frío.', 'Cerca del mar es más caliente y húmedo.', 'El clima influye en los cultivos, la ropa y las actividades.'],
    'Compara el clima de tu comunidad con el de una playa y una montaña.',
  ),
};
