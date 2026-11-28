import type { Tema } from './tipos';
import { banco, item } from './ayudas';

const T = (grado: number, clave: string, emoji: string, nombre: string, descripcion: string, palabras: string[], crear: Tema['crear']): Tema => ({
  id: `v${grado}-${clave}`,
  grado,
  materia: 'vida',
  emoji,
  nombre,
  descripcion,
  palabras,
  crear,
});

const hogar1 = banco([
  item('Después de jugar, ¿qué debes hacer con tus juguetes?', 'Guardarlos en su lugar', ['Dejarlos en el piso', 'Esconderlos debajo de la cama sin orden', 'Regalarlos todos'], 'Ordenar ayuda a que la casa esté limpia y segura.'),
  item('¿Cómo puedes ayudar en casa?', 'Poniendo la mesa y recogiendo mis cosas', ['Rayando las paredes', 'Dejando todo sucio', 'Gritando'], 'Todos en la familia colaboramos.'),
  item('¿Dónde va la ropa sucia?', 'En el cesto de la ropa sucia', ['Debajo de la cama', 'En la mesa', 'En el patio'], 'Así la ropa se mantiene ordenada y lista para lavar.'),
  item('Antes de comer debes…', 'lavarte las manos', ['correr por la casa', 'jugar con tierra', 'ver televisión'], 'Lavarse las manos evita enfermedades.'),
  item('¿Qué haces con la basura de tu dulce?', 'La botas en el basurero', ['La tiras al piso', 'La guardas en el bolsillo siempre', 'La escondes'], 'La basura va en el basurero.'),
  item('Cuando tu mamá o papá te piden ayuda con un mandado de la casa, ¿cómo respondes?', 'Con respeto y colaboración', ['Ignorando', 'Con gritos', 'Escondiéndote'], 'Colaborar muestra responsabilidad y cariño.'),
]);

const seguridad1 = banco([
  item('¿Con qué NO debes jugar en casa?', 'Con enchufes y fósforos', ['Con crayones', 'Con cubos de madera', 'Con rompecabezas'], 'Los enchufes y el fuego son peligrosos.'),
  item('Si encuentras unas pastillas en la casa, ¿qué haces?', 'No las toco y aviso a un adulto', ['Me las tomo', 'Se las doy a un amigo', 'Las guardo en mi mochila'], 'Las medicinas solo las da un adulto.'),
  item('Si hay humo o fuego en casa, debes…', 'salir y avisar a un adulto o llamar al 911', ['esconderte', 'apagarlo tú solo', 'seguir jugando'], 'La seguridad primero: salir y pedir ayuda.'),
  item('¿A qué número se llama en una emergencia en Costa Rica?', '911', ['123', '555', '800'], 'El 911 atiende emergencias.'),
  item('Si alguien desconocido toca el timbre y estás solo, ¿qué haces?', 'No abro y aviso a un adulto', ['Abro la puerta', 'Salgo a jugar', 'Le doy mi dirección'], 'Nunca abras a desconocidos.'),
  item('¿Quién debe usar la estufa y el cuchillo en la cocina?', 'Una persona adulta', ['Los niños pequeños', 'Las mascotas', 'Cualquiera'], 'Son objetos que pueden lastimar.'),
]);

const dinero2 = banco([
  item('¿Cuál es la moneda de Costa Rica?', 'El colón', ['El dólar', 'El peso', 'El euro'], 'El colón se escribe con el símbolo ₡.'),
  item('¿Cuántas monedas de ₡100 se necesitan para formar ₡500?', '5', ['4', '6', '10'], '100 + 100 + 100 + 100 + 100 = 500.'),
  item('¿Qué significa ahorrar?', 'Guardar dinero para usarlo después', ['Gastar todo hoy', 'Perder el dinero', 'Regalarlo siempre'], 'Ahorrar nos ayuda a lograr metas.'),
  item('Tienes ₡1000 y compras algo de ₡600. ¿Cuánto te queda?', '₡400', ['₡600', '₡1600', '₡100'], '1000 − 600 = 400.'),
  item('¿Cuál de estas es un billete de Costa Rica?', '₡1000', ['₡1', '₡3', '₡7'], 'Hay billetes de ₡1000, ₡2000, ₡5000, ₡10 000, ₡20 000 y ₡50 000.'),
  item('¿Dónde es más seguro guardar tus ahorros?', 'En una alcancía o con un adulto', ['En la calle', 'En el bus', 'En el parque'], 'Así no se pierden.'),
]);

const alimentos2 = banco([
  item('La manzana pertenece al grupo de…', 'las frutas', ['las carnes', 'los lácteos', 'los cereales'], 'Las frutas dan vitaminas.'),
  item('El arroz pertenece al grupo de…', 'los cereales', ['las frutas', 'los lácteos', 'las verduras'], 'Los cereales dan energía.'),
  item('La leche y el queso son…', 'lácteos', ['frutas', 'carnes', 'verduras'], 'Los lácteos tienen calcio.'),
  item('¿Cuál alimento es más saludable?', 'Una zanahoria', ['Un confite', 'Una gaseosa', 'Una bolsa de papas fritas'], 'Las verduras cuidan el cuerpo.'),
  item('¿Cuál de estos es una verdad sobre las frutas y verduras?', 'Debemos comerlas todos los días', ['No sirven', 'Solo son para adultos', 'Hacen daño'], 'Tienen vitaminas y fibra.'),
  item('¿Qué bebida es mejor para la salud?', 'El agua', ['La gaseosa', 'El energizante', 'El té con mucha azúcar'], 'El agua hidrata sin azúcar.'),
]);

const reciclaje3 = banco([
  item('Las tres R del ambiente son…', 'reducir, reutilizar y reciclar', ['romper, rasgar y regalar', 'rápido, rojo y rico', 'recordar, repetir y regresar'], 'Cuidan los recursos y reducen la basura.'),
  item('Usar un frasco de vidrio como lapicero es…', 'reutilizar', ['reducir', 'desperdiciar', 'contaminar'], 'Reutilizar es darle un nuevo uso a las cosas.'),
  item('Llevar una bolsa de tela al supermercado ayuda a…', 'reducir el uso de plástico', ['gastar más', 'dañar el ambiente', 'romper la bolsa'], 'Es una forma de reducir.'),
  item('Una botella plástica limpia puede…', 'reciclarse', ['tirarse al río', 'quemarse', 'enterrarse en el patio'], 'El plástico se separa para reciclar.'),
  item('Las cáscaras de frutas son residuos…', 'orgánicos, que pueden convertirse en abono', ['de vidrio', 'de metal', 'peligrosos'], 'Con ellas se hace compost.'),
  item('¿Cuál acción cuida más el ambiente?', 'Apagar las luces que no uso', ['Dejar el agua corriendo', 'Botar basura en la calle', 'Quemar plásticos'], 'Ahorrar energía ayuda al planeta.'),
]);

const cocina3 = banco([
  item('Antes de cocinar debes…', 'lavarte las manos', ['jugar con la mascota', 'tocar la basura', 'comer dulces'], 'Evita que los alimentos se contaminen.'),
  item('Las frutas y verduras se deben…', 'lavar antes de comerlas', ['comer con tierra', 'guardar sucias', 'dejar al sol'], 'Así eliminamos tierra y microbios.'),
  item('La carne cruda debe mantenerse…', 'separada de los alimentos cocidos', ['junto a la ensalada', 'sobre la mesa todo el día', 'sin refrigerar'], 'Evita que pasen microbios.'),
  item('Los alimentos que se dañan fácil, como la leche, se guardan…', 'en la refrigeradora', ['al sol', 'en el piso', 'junto a la estufa'], 'El frío los conserva.'),
  item('Al cocinar con sartenes, el mango debe quedar…', 'hacia adentro, lejos del borde', ['hacia afuera', 'sobre el fuego', 'al alcance de los niños'], 'Así no se vuelca.'),
  item('¿Quién puede encender la estufa?', 'Una persona adulta o un niño con supervisión', ['Un bebé', 'Un niño solo', 'Cualquier persona sin cuidado'], 'La estufa puede causar quemaduras.'),
]);

const consumo4 = banco([
  item('La fecha de vencimiento indica…', 'hasta cuándo se puede consumir el producto', ['cuánto cuesta', 'dónde se fabricó', 'de qué color es'], 'No debemos consumir productos vencidos.'),
  item('La etiqueta nutricional sirve para…', 'conocer lo que contiene el alimento', ['decorar el envase', 'saber el peso del carro', 'jugar'], 'Nos informa sobre azúcar, grasa y sal.'),
  item('Una persona consumidora responsable…', 'compara precios y compra lo necesario', ['compra todo lo que ve', 'no revisa nada', 'se deja llevar por la publicidad'], 'Piensa antes de comprar.'),
  item('La factura es…', 'el comprobante de una compra', ['un juguete', 'un tipo de moneda', 'un envase'], 'Sirve si hay que reclamar o cambiar un producto.'),
  item('Una compra por impulso es la que se hace…', 'sin pensar, solo porque nos llamó la atención', ['con una lista', 'comparando precios', 'con presupuesto'], 'Hay que evitarla.'),
  item('¿Qué debes revisar antes de comprar un alimento empacado?', 'La fecha de vencimiento y que el empaque esté sano', ['Solo el color del empaque', 'Solo la marca', 'Nada'], 'Así evitamos enfermarnos.'),
]);

const auxilios4 = banco([
  item('Si te haces una cortada pequeña, lo primero es…', 'lavarla con agua y jabón', ['echarle tierra', 'soplar y dejarla', 'taparla sin lavar'], 'Limpiar evita infecciones.'),
  item('Ante una quemadura leve, debes…', 'poner la zona bajo agua fría', ['ponerle mantequilla', 'reventar las ampollas', 'frotar fuerte'], 'El agua fría reduce el daño.'),
  item('Si una persona se desmaya y no responde, debes…', 'llamar al 911', ['dejarla sola', 'darle comida', 'sacudirla fuerte'], 'Es una emergencia.'),
  item('Si te sangra la nariz, lo mejor es…', 'inclinar la cabeza un poco hacia adelante y apretar la nariz', ['echar la cabeza hacia atrás', 'acostarte boca arriba sin más', 'meter algodón profundo'], 'Así la sangre no baja por la garganta.'),
  item('Para detener un sangrado se debe…', 'presionar con una gasa o tela limpia', ['aplicar hielo directo sin presión', 'dejarlo sangrar', 'echar polvo'], 'La presión ayuda a que pare.'),
  item('Un botiquín de primeros auxilios debe tener…', 'gasas, curitas y alcohol o antiséptico', ['juguetes', 'dulces', 'aparatos eléctricos'], 'Es para atender lesiones pequeñas.'),
]);

const presupuesto5 = banco([
  item('Un presupuesto sirve para…', 'planear cuánto dinero entra y cuánto se gasta', ['gastar sin pensar', 'perder dinero', 'regalar dinero'], 'Ayuda a organizar el dinero.'),
  item('Comprar los útiles escolares es una…', 'necesidad', ['un lujo', 'un deseo', 'una pérdida'], 'Es indispensable para estudiar.'),
  item('Un videojuego nuevo es más bien un…', 'deseo', ['necesidad básica', 'servicio público', 'gasto obligatorio'], 'Podemos vivir sin él.'),
  item('Recibes ₡10 000 y gastas ₡6500. ¿Cuánto te queda?', '₡3500', ['₡4500', '₡16 500', '₡3000'], '10 000 − 6500 = 3500.'),
  item('Ahorrar sirve para…', 'cumplir metas y enfrentar imprevistos', ['no tener dinero nunca', 'gastar más rápido', 'regalarlo todo'], 'El ahorro da seguridad.'),
  item('Si tus ingresos son ₡20 000 y gastas ₡15 000, ¿cuánto puedes ahorrar?', '₡5000', ['₡35 000', '₡3000', '₡10 000'], '20 000 − 15 000 = 5000.'),
]);

const nutricion5 = banco([
  item('En un plato saludable, la mitad debe ser de…', 'frutas y verduras', ['dulces', 'frituras', 'gaseosas'], 'Aportan vitaminas y fibra.'),
  item('¿Cuál es una fuente de proteína?', 'Los frijoles y el huevo', ['La gaseosa', 'El confite', 'El helado de crema'], 'Las proteínas ayudan a crecer.'),
  item('Los cereales y granos nos dan principalmente…', 'energía', ['calcio', 'agua', 'sal'], 'Como el arroz, el pan y la avena.'),
  item('El exceso de azúcar puede causar…', 'caries y problemas de salud', ['más altura', 'más vitaminas', 'huesos más fuertes'], 'Hay que consumirla con moderación.'),
  item('¿Cuál alimento tiene mucho calcio?', 'La leche', ['La gaseosa', 'El caramelo', 'La papa frita'], 'El calcio fortalece huesos y dientes.'),
  item('Una merienda saludable para la escuela es…', 'una fruta y agua', ['una bolsa de papas y gaseosa', 'solo dulces', 'solo frituras'], 'Da energía y nutre.'),
]);

const emprender6 = banco([
  item('Emprender es…', 'iniciar un proyecto o negocio con una idea', ['dejar todo para después', 'esperar sin hacer nada', 'gastar sin pensar'], 'Un emprendimiento nace de una idea.'),
  item('La ganancia se calcula así:', 'ingresos menos costos', ['costos más ingresos', 'solo los ingresos', 'solo los costos'], 'Ganancia = ingresos − costos.'),
  item('Vendes 20 galletas a ₡500 cada una y gastaste ₡4000 en ingredientes. ¿Cuál fue tu ganancia?', '₡6000', ['₡10 000', '₡4000', '₡14 000'], 'Ingresos: 20 × 500 = 10 000. Ganancia: 10 000 − 4000 = 6000.'),
  item('Antes de empezar un negocio conviene…', 'planear costos, precios y clientes', ['no pensar en nada', 'gastar todo el dinero', 'copiar sin revisar'], 'La planeación evita pérdidas.'),
  item('Un emprendimiento responsable también cuida…', 'el ambiente y a las personas', ['solo la ganancia', 'nada más', 'solo la publicidad'], 'La responsabilidad social es parte del éxito.'),
  item('Si el costo de un producto es ₡800 y lo vendes en ₡1200, la ganancia por unidad es…', '₡400', ['₡2000', '₡1200', '₡800'], '1200 − 800 = 400.'),
]);

const riesgo6 = banco([
  item('Un plan familiar de emergencia sirve para…', 'saber qué hacer y a dónde ir en una emergencia', ['decorar la casa', 'jugar', 'comprar comida'], 'Prepararse salva vidas.'),
  item('Durante un sismo debes…', 'mantener la calma y protegerte en un lugar seguro', ['correr gritando', 'usar el ascensor', 'asomarte por la ventana'], 'Aléjate de ventanas y objetos que puedan caer.'),
  item('Una mochila de emergencia debe tener…', 'agua, linterna y botiquín', ['solo juguetes', 'solo dulces', 'solo ropa de moda'], 'Son cosas esenciales para las primeras horas.'),
  item('Ante un río crecido, lo correcto es…', 'no cruzarlo y alejarte', ['cruzarlo rápido', 'nadar en él', 'tomar fotos desde el borde'], 'Las corrientes son peligrosas.'),
  item('En una tormenta eléctrica NO debes…', 'refugiarte bajo un árbol solo', ['entrar a un lugar cerrado', 'alejarte del agua', 'desconectar aparatos'], 'Los árboles atraen los rayos.'),
  item('¿A qué número llamas en una emergencia en Costa Rica?', '911', ['100', '888', '555'], 'El 911 coordina ayuda de emergencia.'),
]);

export const TEMAS_VIDA: Tema[] = [
  T(1, 'hogar', '🧹', 'Ayudo en casa', 'Orden, aseo y colaboración', ['hogar', 'casa', 'ayudar', 'orden', 'aseo', 'tareas del hogar', 'vida cotidiana'], hogar1),
  T(1, 'seguridad', '🛡️', 'Seguridad en casa', 'Peligros y qué hacer en emergencias', ['seguridad', 'peligros', 'casa', 'emergencia', '911', 'fuego', 'medicinas', 'vida cotidiana'], seguridad1),
  T(2, 'dinero', '🪙', 'Monedas, billetes y ahorro', 'El colón y cómo ahorrar', ['dinero', 'colones', 'monedas', 'billetes', 'ahorro', 'ahorrar', 'vida cotidiana'], dinero2),
  T(2, 'alimentos', '🍎', 'Grupos de alimentos', 'Frutas, verduras, cereales y lácteos', ['alimentos', 'comida', 'frutas', 'verduras', 'lacteos', 'cereales', 'vida cotidiana'], alimentos2),
  T(3, 'reciclaje', '♻️', 'Reducir, reutilizar y reciclar', 'Las tres R del ambiente', ['reciclaje', 'reciclar', 'reutilizar', 'reducir', 'tres r', 'basura', 'ambiente', 'vida cotidiana'], reciclaje3),
  T(3, 'cocina', '🍳', 'Higiene en la cocina', 'Preparar alimentos de forma segura', ['cocina', 'cocinar', 'higiene', 'alimentos', 'refrigeradora', 'vida cotidiana'], cocina3),
  T(4, 'consumo', '🛒', 'Consumidor responsable', 'Etiquetas, precios y compras inteligentes', ['consumo', 'consumidor', 'compras', 'etiqueta', 'vencimiento', 'factura', 'vida cotidiana'], consumo4),
  T(4, 'auxilios', '🩹', 'Primeros auxilios', 'Cómo actuar ante pequeñas lesiones', ['primeros auxilios', 'heridas', 'quemaduras', 'botiquin', 'emergencia', 'vida cotidiana'], auxilios4),
  T(5, 'presupuesto', '📒', 'Mi presupuesto', 'Ingresos, gastos y ahorro', ['presupuesto', 'dinero', 'gastos', 'ingresos', 'ahorro', 'necesidades', 'deseos', 'vida cotidiana'], presupuesto5),
  T(5, 'nutricion', '🥗', 'Alimentación balanceada', 'El plato saludable', ['nutricion', 'alimentacion', 'plato saludable', 'proteinas', 'azucar', 'merienda', 'vida cotidiana'], nutricion5),
  T(6, 'emprender', '💡', 'Emprendimiento', 'Ideas, costos y ganancias', ['emprendimiento', 'emprender', 'negocio', 'ganancia', 'costos', 'ingresos', 'vida cotidiana'], emprender6),
  T(6, 'riesgo', '🚨', 'Prevención de riesgos', 'Planes y mochila de emergencia', ['riesgo', 'prevencion', 'emergencia', 'sismo', 'inundacion', 'plan familiar', 'mochila de emergencia', 'vida cotidiana'], riesgo6),
];
