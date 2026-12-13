const t = (intro, desarrollo, conceptos, ejemplos) => ({ intro, desarrollo, conceptos, ejemplos });
const ej = (titulo, enunciado, pasos, resultado, comentario) => ({ titulo, enunciado, pasos, resultado, comentario });

export const s4 = {
  'bd/tabla': t(
    'Una tabla guarda un tipo de hecho. Cada fila es un ejemplar y la llave primaria identifica esa fila sin ambigüedad. alumno(id, nombre) no admite dos filas con el mismo id: si el nombre se repite, son personas distintas solo porque el id cambia.',
    [
      'La fila es una tupla: un valor por columna, en el orden del esquema. Un hueco no es «cero» si la columna puede ser desconocida; eso se verá con NULL más adelante. Aquí el id y el nombre están presentes.',
      'La primaria no se recicla en silencio. Borrar al alumno 1 y crear otro con el id 1 confunde el historial. Por eso el id suele ser estable y no un nombre.',
    ],
    [
      ['Fila', 'Un ejemplar del hecho. En alumno, una persona.'],
      ['Llave primaria', 'La columna o el conjunto que no se repite y no queda vacío. Identifica la fila.'],
    ],
    [ej('Dos personas llamadas Ana', 'El esquema es alumno(id, nombre).', ['Fila (1, Ana) y fila (2, Ana) son válidas.', 'Otra fila (1, Pedro) no: el id 1 ya existe.', 'Para corregir el nombre se actualiza la fila 1, no se inserta otro 1.'], 'El id distingue; el nombre no', 'Buscar por nombre puede devolver dos filas. Buscar por id devuelve una.')],
  ),
  'bd/foranea': t(
    'Una llave foránea es un valor que tiene que existir como primaria en otra tabla. Inscripción(id_alumno) no puede guardar 9 si alumno solo tiene 1 y 2. La base rechaza la fila: eso es integridad referencial.',
    [
      'La relación se lee «esta inscripción apunta a ese alumno». Sin la foránea, puedes guardar un id huérfano y el JOIN simplemente no lo encuentra, o peor, lo interpreta mal.',
      'Al borrar el alumno hay que decidir: impedir el borrado si tiene inscripciones, borrar las inscripciones en cascada, o poner la foránea en nulo si se permite. No dejes la decisión implícita.',
      'El error de llave foránea es una buena noticia: el dato incoherente no entró. No lo apagues para «poder insertar».',
    ],
    [
      ['Integridad referencial', 'Toda foránea apunta a una fila que sí existe.'],
      ['Huérfano', 'Un hijo cuyo padre ya no está. La restricción existe para que no nazca.'],
    ],
    [ej('Insertar inscripción del alumno 1', 'alumno tiene 1 y 2. La materia ISC101 existe.', ['id_alumno 1 está en alumno: la fila entra.', 'id_alumno 9 no está: la base rechaza.', 'El mensaje es de foránea, no de sintaxis. El SQL puede estar bien escrito y aun así fallar.'], '1 entra, 9 no', 'Corregir es usar un id real o insertar antes al alumno. No es quitar la restricción.')],
  ),
  'bd/select': t(
    'SELECT elige columnas, WHERE filtra filas y ORDER BY las ordena. El filtro ocurre sobre las filas de la tabla, no sobre el texto que tú querrías ver. Sin WHERE obtienes todas las filas que la tabla tiene.',
    [
      'SELECT nombre FROM alumno no trae el id, pero la fila sigue existiendo entera en la base. Solo pediste una columna.',
      'WHERE ciudad = \'Puebla\' deja fuera al resto. El texto tiene que coincidir con lo guardado: «puebla» y «Puebla» pueden ser distintos según la collation.',
      'ORDER BY nombre ASC ordena la salida, no la tabla en disco. Sin ORDER BY el orden no está prometido.',
    ],
    [
      ['Filtro', 'WHERE se queda con filas. No crea datos nuevos.'],
      ['Orden de la salida', 'ORDER BY es parte de la consulta. La tabla no queda reordenada para la siguiente persona.'],
    ],
    [ej('Alumnos que no son de Puebla', 'La tabla tiene ciudad.', ['SELECT nombre FROM alumno WHERE ciudad <> \'Puebla\'.', 'Quien tiene ciudad NULL no entra en <> : NULL no es igual ni distinto de forma ordinaria.', 'Si quieres incluirlos, la condición se escribe aparte con IS NULL.'], 'Los nombres fuera de Puebla, con la regla de NULL dicha', 'Probar en el editor SQL de la materia con la base de práctica, no con una tabla imaginaria.')],
  ),
  'bd/join': t(
    'JOIN pega filas de dos tablas cuando la condición ON empata. Nombre y calificación de ISC101 salen de unir alumno con inscripción por el id, y filtrar la materia. Sin ON obtienes el producto: cada alumno con cada inscripción.',
    [
      'ON alumno.id = inscripcion.id_alumno es el empate. No es lo mismo que WHERE, aunque a veces se escriba ahí: ON dice cómo se corresponden.',
      'INNER JOIN tira las filas que no empatan. Un alumno sin inscripción en ISC101 no aparece. Si lo quieres ver igual, es un LEFT JOIN y la calificación llega como NULL.',
      'Una fila de salida por cada empate. Si el alumno tiene dos inscripciones que pasan el filtro, ves dos filas, no una «con las dos calificaciones» salvo que agregues.',
    ],
    [
      ['ON', 'La condición que dice qué fila de A corresponde a qué fila de B.'],
      ['INNER JOIN', 'Solo los emparejamientos que sí existen.'],
    ],
    [ej('Alumno sin inscripción', 'Quieres la lista completa y, si hay calificación de ISC101, mostrarla.', ['LEFT JOIN desde alumno hacia la inscripción de ISC101.', 'Quien no tiene fila de esa materia aparece con calificación NULL.', 'INNER JOIN lo habría escondido.'], 'La ausencia se ve como NULL', 'NULL aquí significa «no hay inscripción», no «sacó cero».')],
  ),
  'bd/normal': t(
    'Normalizar es guardar cada hecho en un solo lugar. El teléfono del alumno vive en alumno, no copiado en cada inscripción. Si lo copias, un cambio deja copias viejas y ya no sabes cuál es la buena.',
    [
      'El síntoma es repetir un dato que no depende de la llave de esa tabla. El teléfono depende del alumno, no de la materia en la que se inscribió.',
      'Se saca a su tabla o a la columna del alumno. La inscripción se queda con las llaves y con lo que es propio de la inscripción: la calificación.',
      'La consulta vuelve a juntar con JOIN lo que separaste. Separar no es perder el informe: es poder armarlo sin contradicciones.',
    ],
    [
      ['Hecho único', 'Una afirmación del mundo, guardada una vez.'],
      ['Anomalía de actualización', 'Cambias una copia y las otras quedan mintiendo.'],
    ],
    [ej('El teléfono cambia', 'Estaba copiado en tres inscripciones.', ['Actualizas una fila y olvidas las otras dos.', 'Un SELECT devuelve dos teléfonos para la misma persona.', 'Con el teléfono solo en alumno, un UPDATE arregla las tres consultas.'], 'Un solo lugar para el teléfono', 'El JOIN lo muestra junto a cada inscripción sin copiarlo.')],
  ),
  'bd/agregado': t(
    'COUNT cuenta filas de un grupo y GROUP BY arma los grupos. «Cuántos alumnos por ciudad» es un grupo por ciudad, no una fila por alumno. WHERE filtra antes de agrupar; HAVING filtra grupos ya hechos.',
    [
      'COUNT(*) cuenta filas del grupo. COUNT(columna) no cuenta los NULL de esa columna. Si la ciudad es NULL, decide si ese grupo te interesa.',
      'SELECT ciudad, COUNT(*) FROM alumno GROUP BY ciudad. Cada ciudad distinta, una fila de salida.',
      'HAVING COUNT(*) > 2 deja solo las ciudades con más de dos alumnos. Poner eso en WHERE es un error: WHERE no conoce el agregado.',
    ],
    [
      ['GROUP BY', 'Parte las filas en montones con la misma clave. Los agregados se calculan por montón.'],
      ['HAVING', 'El filtro de los montones, después de agregar.'],
    ],
    [ej('Ciudades con más de un alumno', 'La base de práctica tiene varias filas.', ['Agrupa por ciudad y cuenta.', 'HAVING COUNT(*) > 1 quita las ciudades solas.', 'La salida no es la lista de nombres: es ciudad y cuenta. Si quieres los nombres, es otra consulta.'], 'Una fila por ciudad que cumple', 'Mezclar el nombre del alumno en el SELECT sin agregarlo ni agruparlo es inválido: el nombre no es único en el grupo.')],
  ),
  'digital/bits': t(
    'En binario cada posición es una potencia de 2, de derecha a izquierda empezando en 2⁰. 1101 es 8+4+0+1 = 13. El hexadecimal agrupa de cuatro en cuatro bits: 1101 es D, porque 13 es D.',
    [
      'Los pesos de 1101: 1·8 + 1·4 + 0·2 + 1·1. Un cero en medio no se salta: ocupa su columna.',
      'Para pasar a hex, parte en grupos de 4 desde la derecha. 1101 ya es un grupo: D. 101101 es 0010 1101, o sea 2D.',
      'Sumar en binario lleva acarreo como en decimal, pero el tope de la columna es 1. 1+1 = 0 y acarreo 1.',
    ],
    [
      ['Peso', 'La potencia de 2 de la columna. La de la extrema derecha vale 1.'],
      ['Nibble', 'Cuatro bits. Un dígito hexadecimal.'],
    ],
    [ej('101101 a decimal y a hex', 'Grupos desde la derecha.', ['Decimal: 32+0+8+4+0+1 = 45.', 'Hex: 0010 1101 = 2 y D.', '2D en hex es 2·16+13 = 45. Cierra.'], '45 y 2D', 'Si agrupas desde la izquierda, el nibble queda corrido y el hex no coincide con el decimal.')],
  ),
  'digital/boole': t(
    'AND entrega 1 solo si las dos entradas son 1. OR entrega 1 si al menos una es 1. NOT invierte. XOR entrega 1 si las entradas difieren. Con A=1 y B=0: AND es 0, OR es 1, NOT A es 0, XOR es 1.',
    [
      'AND es la intersección. Una sola entrada en 0 tira la salida. Por eso se usa para «las dos condiciones».',
      'OR es la unión. Basta una. No confundas el OR inclusivo con «una o la otra pero no ambas»: eso es XOR.',
      'NOT no tiene una segunda entrada. Negar A=1 da 0. Negar el resultado de una compuerta es distinto de negar una sola entrada: el orden importa.',
    ],
    [
      ['AND', '1 únicamente cuando todas las entradas son 1.'],
      ['XOR', '1 cuando el número de unos es impar, en dos entradas: cuando son distintas.'],
    ],
    [ej('A=1, B=1', 'Las cuatro operaciones.', ['AND = 1.', 'OR = 1.', 'XOR = 0, porque no difieren. NOT A = 0.'], '1, 1, 0 y 0', 'En el tema, con B=0, XOR era 1. El caso en que ambas son 1 es el que delata al XOR frente al OR.')],
  ),
  'digital/sumador': t(
    'Un sumador medio suma dos bits y no recibe acarreo de entrada. La suma es el XOR de las entradas y el acarreo de salida es el AND. A=1 y B=1 dan suma 0 y acarreo 1, que es el 2 en binario escrito como 10. Sin separar esas dos salidas no estás sumando: estás encendiendo un solo foco.',
    [
      'La tabla tiene cuatro filas. 0+0 = 00, 0+1 = 01, 1+0 = 01, 1+1 = 10. Suma es el bit bajo, acarreo el alto.',
      'Medio porque le falta el acarreo de entrada. Para sumar números de varios bits, el siguiente bit usa un sumador completo, que sí recibe ese 1.',
      'No juntes suma y acarreo en un solo foco. Son dos salidas. El número de dos bits se arma con acarreo a la izquierda y suma a la derecha.',
    ],
    [
      ['Sumador medio', 'Dos entradas, dos salidas: suma y acarreo. Sin acarreo de entrada.'],
      ['Acarreo', 'El bit que se le debe a la columna de la izquierda. En 1+1 vale 1 y la suma local vale 0.'],
    ],
    [ej('A=1, B=0', 'No hay dos unos.', ['XOR = 1, esa es la suma.', 'AND = 0, no hay acarreo.', 'El resultado de dos bits es 01, o sea 1 en decimal.'], 'Suma 1, acarreo 0', 'En la herramienta prende las entradas y lee los dos focos por separado.')],
  ),
  'digital/mapa': t(
    'Simplificar una expresión booleana quita términos que no cambian el resultado. A OR (A AND B) es A, porque si A es 1 la salida ya es 1, y si A es 0 el AND también es 0. No se adivina: se demuestra con álgebra o con las cuatro filas de la tabla.',
    [
      'A + (A·B) = A·(1 + B) no es el camino más corto aquí. El camino de absorción: A + A·B = A. Puedes verificar las cuatro combinaciones.',
      'A=0, B=0: 0. A=0, B=1: 0. A=1, B=0: 1. A=1, B=1: 1. Coincide con la columna de A sola.',
      'Si la tabla no coincide, no simplificaste: cambiaste la función. El mapa de Karnaugh agrupa unos vecinos; aquí con dos variables basta la tabla.',
    ],
    [
      ['Absorción', 'A + A·B = A, y A·(A+B) = A. Un término se traga al que es más específico.'],
      ['Equivalencia', 'Dos expresiones son la misma función si su tabla de verdad es idéntica.'],
    ],
    [ej('A AND (A OR B)', 'La otra absorción.', ['A=0: el AND da 0, salga lo que salga del OR.', 'A=1: A OR B es 1, y el AND da 1.', 'La tabla es la de A.'], 'Se simplifica a A', 'No taches términos porque «se ven repetidos» si no puedes mostrar la tabla.')],
  ),
  'digital/latch': t(
    'Un circuito combinacional no recuerda: la salida depende solo de las entradas de ahora. Un secuencial guarda un bit. Si el bit debe seguir en 1 aunque la entrada vuelva a 0, hace falta memoria: un latch o un flip-flop.',
    [
      'En el combinacional, quitas la entrada y la salida se va. Una lámpara conectada a un botón sin enclavamiento se apaga al soltar.',
      'El secuencial tiene estado. El reloj, si lo hay, dice en qué instante se permite copiar la entrada al estado. Sin reloj, un latch puede ser transparente mientras la habilitación está activa.',
      '«Que se quede en 1» es un requisito de memoria, no de una compuerta más grande. La salida se realimenta.',
    ],
    [
      ['Combinacional', 'Sin memoria. Misma entrada, misma salida.'],
      ['Estado', 'El bit guardado. Cambia solo cuando el circuito de control lo permite.'],
    ],
    [ej('Soltar el botón', 'La salida estaba en 1 y la entrada vuelve a 0.', ['Si el circuito es solo un AND o un buffer, la salida cae a 0.', 'Si hay un latch habilitado que ya capturó el 1, la salida sigue en 1 al deshabilitar.', 'Eso es secuencial.'], 'La salida no sigue a la entrada', 'Dibujar otra compuerta sin realimentación no agrega memoria.')],
  ),
  'digital/contador': t(
    'Un contador de dos bits recorre 00, 01, 10, 11 y al siguiente pulso vuelve a 00. El módulo es 4 porque hay cuatro estados, no porque el número 4 aparezca escrito. El paso de 11 a 00 es el acarreo que ya no cabe en el ancho: no existe un tercer bit donde guardarlo.',
    [
      'Cada pulso suma 1 en binario. 11 + 1 = 100, pero solo guardas dos bits: queda 00 y el 1 se pierde o se usa como acarreo hacia otro contador.',
      'El módulo es 2 elevado al número de bits, si cuenta todos los estados. Dos bits: módulo 4. No es módulo 3 salvo que saltes un estado a propósito.',
      'Si el contador arranca en 11, el siguiente estado visible es 00. No se «traba» en 11.',
    ],
    [
      ['Módulo', 'Cuántos estados distintos recorre antes de repetir.'],
      ['Desbordamiento', 'El acarreo que ya no cabe. En dos bits, al pasar de 11.'],
    ],
    [ej('Tres bits en 111', 'Módulo 8.', ['111 + 1 = 1000.', 'Se guardan los tres bajos: 000.', 'El siguiente pulso da 001.'], '000', 'El patrón es el mismo que el de dos bits en 11, con un bit más de ancho.')],
  ),
  'edo/orden': t(
    'En una ecuación diferencial la incógnita es una función, y en la ecuación aparece su derivada. El orden es el de la derivada más alta. y′ = 0.4 y es de primer orden. Una solución es una función que, al sustituirla, vuelve la ecuación una identidad.',
    [
      'No despejas un número: despejas y(x), o compruebas una candidata. y = e^(0.4 x) tiene derivada 0.4 e^(0.4 x), que es 0.4 y. Sí es solución.',
      'Hay una familia. y = C e^(0.4 x) también cumple, para cualquier C constante. El orden uno, en este caso, deja una constante libre.',
      'Comprobar es derivar y sustituir. Si no recuperas la ecuación, no era solución, aunque «se parezca».',
    ],
    [
      ['Orden', 'El orden de la derivada más alta que aparece.'],
      ['Solución', 'Una función que satisface la ecuación en un intervalo, no un valor suelto de x.'],
    ],
    [ej('¿y = 3 e^(0.4 x) también?', 'La misma ecuación y′ = 0.4 y.', ['y′ = 3 · 0.4 e^(0.4 x) = 0.4 · (3 e^(0.4 x)) = 0.4 y.', 'Cumple.', 'C = 3 es otra miembro de la familia. Falta una condición para fijar C.'], 'Sí es solución', 'e^(0.4 x) del tema es el caso C = 1. No es la única.')],
  ),
  'edo/inicial': t(
    'La condición inicial elige una función de la familia. y′ = 0.4 y tiene soluciones C e^(0.4 x). y(0) = 2 obliga C e^0 = 2, así C = 2. La solución del problema de valor inicial es y = 2 e^(0.4 x).',
    [
      'Sin el dato inicial tienes una familia. Con el dato, una curva. El dato es un punto por donde la gráfica tiene que pasar, no un valor de la derivada, salvo que el enunciado diga eso.',
      'Sustituye x = 0 en la familia y despeja C. e^0 es 1: no lo conviertas en 0.',
      'Comprueba las dos cosas: que la función cumple la ecuación y que cumple y(0) = 2. Fallar una de las dos invalida la respuesta.',
    ],
    [
      ['Familia', 'Todas las soluciones de la ecuación, con constantes libres.'],
      ['Problema de valor inicial', 'La ecuación más el valor de la función en un punto.'],
    ],
    [ej('y(0) = 0 en la misma ecuación', 'y′ = 0.4 y.', ['C · 1 = 0, así C = 0.', 'y = 0.', 'La derivada de 0 es 0, y 0.4 · 0 = 0. Cumple, y es la solución nula.'], 'y = 0', 'Una condición inicial en cero puede dar la función cero. No es «no hay solución».')],
  ),
  'edo/separable': t(
    'Una ecuación es separable cuando puedes dejar todo lo que depende de y con dy y todo lo que depende de x con dx, e integrar cada lado. dy/dx = 2x se escribe dy = 2x dx. Integras: y = x² + C. La condición y(0) = 1 fija C = 1.',
    [
      'No integres respecto de x dejando y colgada. Cada lado tiene su variable. Si y está multiplicando a la derivada, pásala dividiendo antes de integrar.',
      'La constante puede quedar de un solo lado. Sumar C en los dos es redundante: se funden en una.',
      'Aplica la condición al final, sobre la familia, no antes de integrar. y(0) = 1: 1 = 0 + C.',
    ],
    [
      ['Separar', 'Escribir g(y) dy = f(x) dx. Si no se puede, el método no aplica y lo dices.'],
      ['Constante de integración', 'Una sola basta. La condición inicial la convierte en número.'],
    ],
    [ej('dy/dx = 3x², y(0) = 4', 'Se separa dy = 3x² dx.', ['y = x³ + C.', '4 = 0 + C, C = 4.', 'y = x³ + 4. En x = 1, y = 5.'], 'y = x³ + 4', 'Deriva: 3x², que es la ecuación. Y y(0) = 4. Las dos comprobaciones.')],
  ),
  'edo/euler': t(
    'Euler avanza con la pendiente de ahora: y nuevo = y + h · y′. En y′ = y, y(0) = 1 y h = 0.5, la pendiente inicial es 1, así el siguiente valor es 1 + 0.5 · 1 = 1.5. La solución exacta e^(0.5) es cerca de 1.65: la diferencia es el error del método, no un fallo de la fórmula.',
    [
      'Un paso usa la derivada en el punto que ya conoces, no en el punto de llegada. Por eso es una aproximación.',
      'El error baja si h baja, y el trabajo sube. Con h = 0.25 harías dos pasos para llegar a 0.5 y te acercarías más a e^(0.5).',
      'Sirve cuando no tienes la solución cerrada. Aquí la exacta se conoce justo para ver el error. En la herramienta comparas las dos curvas.',
    ],
    [
      ['Paso de Euler', 'y_{n+1} = y_n + h f(x_n, y_n). La pendiente se queda congelada durante h.'],
      ['Error de un paso', 'La diferencia contra la solución exacta, cuando existe, o contra un paso más fino.'],
    ],
    [ej('Segundo paso, h = 0.5', 'Ya estás en x = 0.5, y ≈ 1.5. y′ = y sigue valiendo.', ['Pendiente en ese punto: 1.5.', 'Avanzas h = 0.5: incremento 0.75.', 'y(1) ≈ 1.5 + 0.75 = 2.25. La exacta e^1 ≈ 2.718.'], '≈ 2.25 en x = 1', 'El error creció. Partir h lo reduce; un solo paso grande no «se arregla» al final.')],
  ),
  'edo/crecimiento': t(
    'Si la tasa de cambio es proporcional al propio valor, y′ = k y. La solución es y = y0 e^(k t). k positivo crece; k negativo decae. k = −0.2 y y0 = 10 describen un decaimiento: en t = 0 vale 10 y después baja hacia 0 sin volverse negativo.',
    [
      'El signo de k es el relato. No basta el valor absoluto. −0.2 no es «crecimiento lento»: es decrecimiento.',
      'y(t) = 10 e^(−0.2 t). En t = 0, e^0 = 1, y = 10, que es la condición. En t = 5, e^(−1) ≈ 0.37, así y ≈ 3.7.',
      'No cruzas el cero en tiempo finito con esta ecuación. Si el modelo físico llega a cero y se detiene, esta fórmula ya no aplica después.',
    ],
    [
      ['k', 'La constante de proporcionalidad. Su signo decide crecer o decaer.'],
      ['y0', 'El valor en t = 0. Es C en la familia, ya fijada.'],
    ],
    [ej('k = 0.2 y y0 = 10', 'El mismo valor absoluto, otro signo.', ['y = 10 e^(0.2 t).', 'En t = 0 sigue siendo 10.', 'En t = 5, e^1 ≈ 2.7, así y ≈ 27. Crece, no decae.'], 'Crece', 'El tema con k negativo decae. El signo se lee antes de calcular el número.')],
  ),
  'edo/enfriamiento': t(
    'La ley de enfriamiento de Newton dice que la temperatura se acerca a la del ambiente con una rapidez proporcional a la diferencia: T′ = −c (T − Ta), con c > 0. Un paso discreto usa esa derivada: T nueva = T + h T′.',
    [
      'T = 80, Ta = 20, c = 0.1. La diferencia es 60. T′ = −0.1 · 60 = −6 grados por unidad de tiempo.',
      'Con h = 1, el cambio es −6. T nueva = 80 − 6 = 74. Se acercó a 20 y no la rebasó en este paso.',
      'Si h es enorme, el paso puede pasar de largo el ambiente: es el mismo riesgo de Euler. h = 1 con c = 0.1 es moderado porque el cambio es una fracción de la diferencia.',
    ],
    [
      ['Ta', 'Temperatura ambiente. El equilibrio, no la temperatura inicial.'],
      ['Paso discreto', 'Una aproximación de Euler al modelo continuo. No es la solución exacta T(t) = Ta + (T0 − Ta) e^(−c t), aunque se le parece si h es chico.'],
    ],
    [ej('Otro paso desde 74', 'Mismos Ta = 20, c = 0.1, h = 1.', ['Diferencia: 74 − 20 = 54.', 'T′ = −5.4.', 'T = 74 − 5.4 = 68.6. Sigue bajando hacia 20.'], '68.6', 'La exacta en t = 2 sería 20 + 60 e^(−0.2) ≈ 69.1. El discreto va cerca, un poco más frío.')],
  ),
  'software/historia': t(
    'Una historia de usuario dice quién, qué quiere y para qué. «Como estudiante quiero marcar un tema como dominado para ver mi avance.» Si no puedes escribir una prueba, la historia está vaga. «Que se sienta rápido» no se prueba; «la lista abre en menos de un segundo con 50 temas» sí.',
    [
      'El «quiero» es la acción. El «para» es el motivo, y evita construir el botón sin saber qué decisión habilita.',
      'El fuera de alcance se escribe en la misma tarjeta o al lado. Si no, el último día aparece como si siempre hubiera estado.',
      'La prueba es el criterio de aceptación: al marcar, el porcentaje sube y sobrevive a recargar. Eso se puede enseñar en una demo.',
    ],
    [
      ['Historia', 'Quién, qué quiere y para qué, en una frase.'],
      ['Criterio de aceptación', 'La prueba que dice que la historia está hecha.'],
    ],
    [ej('Historia del buscador', 'Como estudiante quiero buscar un tema por su título para no recorrer los ocho semestres.', ['Prueba: al escribir «bisección», aparece el tema de análisis numérico.', 'Fuera de alcance: corregir ortografía y buscar sinónimos.', 'Si no aparece el título exacto que sí está en el temario, la historia no está hecha.'], 'Una historia con una prueba observable', '«Que el buscador sea intuitivo» se reescribe hasta que tenga un caso.')],
  ),
  'software/alcance': t(
    'El alcance es la lista de lo que esta entrega sí incluye. Lo que no está en la lista no se construye «ya que estaba». Si a mitad del trabajo piden exportar el avance a PDF, eso entra a la lista con su prueba o se anota como pendiente. No se cuela solo en el código.',
    [
      'Escrito significa que otra persona puede señalar la línea. Una conversación de pasillo no amplía el alcance.',
      'Un cambio actualiza la lista y la prueba. Cambiar solo el código deja el documento mintiendo y la prueba vieja en rojo o, peor, en verde porque no cubre lo nuevo.',
      'Si no puedes nombrar el cambio en una frase, son dos cambios. Pártelos. Uno entra ahora y el otro queda pendiente.',
    ],
    [
      ['Alcance', 'Lo incluido en esta entrega, por escrito.'],
      ['Pendiente', 'Lo reconocido que no entra ahora. Sigue visible para que no se olvide ni se cuele.'],
    ],
    [ej('Piden el PDF el jueves', 'La entrega del viernes ya tiene tres historias cerradas.', ['Opción A: se anota «exportar PDF» como pendiente y el viernes se entrega lo pactado.', 'Opción B: se agrega la historia, se quita otra de igual tamaño y se escribe la prueba del PDF.', 'Las dos son decisiones. Abrir el editor y «meterlo rápido» no lo es.'], 'Decisión visible', 'El pendiente por escrito evita la pelea del viernes sobre qué se había prometido.')],
  ),
  'software/modulo': t(
    'Un módulo tiene una responsabilidad que puedes decir en una frase. Una función que calcula el promedio y además escribe el archivo hace dos trabajos: el número y el disco. Si el formato del archivo cambia, no deberías tener que tocar la fórmula.',
    [
      'Separas: una función devuelve el número y otra recibe el número y lo escribe. La primera se prueba sin disco.',
      'La dependencia queda en una dirección. El cálculo no importa si el archivo es txt o no. Quien escribe el archivo sí importa el número, y lo recibe como argumento.',
      'El nombre del módulo dice la responsabilidad. «utils» no dice nada. «promedio» y «guardarInforme» sí.',
    ],
    [
      ['Responsabilidad', 'El motivo por el que el módulo cambiaría. Uno solo.'],
      ['Acoplamiento', 'Cuánto tiene que saber un módulo del interior del otro. Conviene poco.'],
    ],
    [ej('Validar y guardar', 'Una función revisa el correo y lo inserta en la base.', ['Validar devuelve sí o no, o el motivo, sin tocar la base.', 'Guardar recibe un correo ya válido y lo inserta.', 'La prueba de «falta el @» no necesita una base encendida.'], 'Dos responsabilidades', 'Si mañana el almacenamiento cambia, la regla del @ se queda.')],
  ),
  'software/prueba-sw': t(
    'Una prueba automática ejecuta un caso y compara con el resultado esperado. sumaHasta(0) debe dar 0: es el borde, el vacío, no el caso feliz. Si la prueba no corre sola, no es automática.',
    [
      'El caso feliz muestra el camino principal: sumaHasta(3) = 6 si sumas 1+2+3. Un caso no basta.',
      'El borde es donde la gente escribe el off-by-one: n = 0, n = 1, lista vacía.',
      'La regresión es la prueba que se queda para siempre. Cuando alguien «arregla» otra cosa y rompe el 0, la prueba lo dice antes de la entrega.',
    ],
    [
      ['Caso', 'Entrada concreta y resultado esperado, escritos.'],
      ['Borde', 'El extremo: cero, vacío, uno, el máximo que prometiste.'],
    ],
    [ej('sumaHasta(1) y sumaHasta(3)', 'Definición: suma de 1 hasta n, y 0 si n < 1.', ['sumaHasta(1) = 1.', 'sumaHasta(3) = 6.', 'sumaHasta(0) = 0 y sumaHasta(−2) = 0. Los cuatro pueden vivir en la misma prueba.'], '1, 6 y 0', 'Si solo pruebas el 3, el caso n = 0 puede devolver null y no te enteras.')],
  ),
  'software/commit': t(
    'Un commit es un cambio que se puede leer y deshacer. Si el diff mezcla el CSS del botón y el ciclo del cálculo, el historial no se puede separar. Un mensaje dice qué y por qué, en una frase, no «cambios» ni «fix».',
    [
      'Un cambio, un commit. El estilo va en un commit; la fórmula, en otro. Así git revert toca solo lo que sobró.',
      'El mensaje nombra el comportamiento: «Rechaza el correo vacío». No lista archivos: el diff ya los lista.',
      'Miras el diff antes de commit. Si aparecen dos temas, sacas uno del stage. El historial se arregla ahora, no en el informe.',
    ],
    [
      ['Diff', 'La diferencia. Es la verdad del commit; el mensaje es el título.'],
      ['Historial separable', 'Cada commit se entiende y se revierte sin deshacer trabajo ajeno.'],
    ],
    [ej('CSS y la suma en el mismo diff', 'El botón cambió de color y sumaHasta corrigió el caso 0.', ['Son dos frases, así que son dos commits.', 'Primero el de la suma, con su prueba. Luego el del color.', 'Revertir el color no revive el bug del cero.'], 'Historial separable', '«Ya que estaba el editor abierto» es la forma en que el historial se vuelve ilegible.')],
  ),
  'software/readme-sw': t(
    'El README es la puerta del repositorio. Dice qué problema resuelve, el comando para correrlo y qué no es. Un proyecto de clase que no avisa que es un prototipo se confunde con un sistema de inscripciones real.',
    [
      'La primera frase es el problema, no el eslogan. «Calcula el promedio de una lista».',
      'El comando incluye la herramienta y, si importa, la versión: node promedio.js. Qué se debería ver: el número del ejemplo.',
      'El límite: no guarda datos de personas, no es el sistema de la escuela. Quien clone no debería tener que preguntarte por chat cómo se corre.',
    ],
    [
      ['README', 'Problema, comando y límite. Lo mínimo para que otra persona lo ejecute.'],
      ['Prototipo', 'Una versión para aprender o probar. Se dice, para que nadie la trate como el sistema final.'],
    ],
    [ej('README de promedio.js', 'El script imprime 8 con la lista de ejemplo.', ['Qué es: promedio aritmético de una lista.', 'Cómo corre: node promedio.js, y se ve 8.', 'Qué no es: no lee una base de alumnos ni guarda el resultado.'], 'Alguien más puede correrlo', 'Un README que solo dice el nombre del repo no ejecuta el proyecto.')],
  ),
  'discreta/prop': t(
    'Los conectivos arman proposiciones. Y exige las dos verdaderas. O, el inclusivo, exige al menos una. No invierte. La implicación P → Q es falsa solo cuando P es verdadera y Q falsa. Con P verdadera y Q falsa, la conjunción es falsa y la implicación también.',
    [
      'Traduces la frase antes de calcular. «P y Q» no es «P o Q». El español «o» a veces es exclusivo; en la tabla de este curso el OR es inclusivo salvo que digas XOR.',
      'P → Q se lee «si P, entonces Q». No afirma que P sea cierta. Solo prohíbe el caso P cierta y Q falsa.',
      'La tabla de P verdadera y Q falsa: AND falsa, OR verdadera, implicación falsa. Tres respuestas distintas: hay que decir cuál conectivo preguntaron.',
    ],
    [
      ['Conjunción', 'AND. Verdadera solo si las dos lo son.'],
      ['Implicación', 'Falsa únicamente en verdadero → falso.'],
    ],
    [ej('P falsa y Q verdadera', 'El otro renglón de la tabla.', ['AND: falsa.', 'OR: verdadera.', 'P → Q: verdadera, porque el antecedente es falso. Q → P: falsa, porque Q es verdadera y P no.'], 'Falsa, verdadera, verdadera', 'La implicación no es simétrica. El orden de P y Q cambia el renglón.')],
  ),
  'discreta/contra': t(
    'La contrapositiva de «si P, entonces Q» es «si no Q, entonces no P». Es equivalente: misma tabla. El converso «si Q, entonces P» no lo es. «Si es divisible entre 4, es par» equivale a «si no es par, no es divisible entre 4», y no equivale a «si es par, es divisible entre 4».',
    [
      'Equivalente significa que en los cuatro renglones dan lo mismo. Puedes probar con un número: 6 es par y no es divisible entre 4, así que el converso falla.',
      'Negar mal es el otro error: la negación de «divisible entre 4» no es «divisible entre 2». Es «no divisible entre 4».',
      'En una demostración, a veces la contrapositiva es más fácil. Estás demostrando lo mismo, no un primo de la frase.',
    ],
    [
      ['Contrapositiva', 'No Q → no P. Equivalente a P → Q.'],
      ['Converso', 'Q → P. No es equivalente en general.'],
    ],
    [ej('Si el archivo tiene permiso de ejecución, lo puedo correr', 'En el modelo simple del tema de permisos.', ['Contrapositiva: si no lo puedo correr por permiso, entonces no tiene el bit de ejecución. Equivale, en ese modelo.', 'Converso: si lo puedo correr, entonces tiene el bit. Puede correr por otra vía; el converso no está regalado.', 'No uses el converso como si fuera la misma frase.'], 'La contrapositiva se queda; el converso se demuestra aparte', 'Un ejemplo que cumple P y Q no prueba el converso. Hace falta el caso Q sin P.')],
  ),
  'discreta/producto': t(
    'Si una elección tiene a opciones y la siguiente tiene b, y se hacen las dos, hay a·b resultados. Si son alternativas excluyentes, se suman. Un código de 2 dígitos (10 cada uno, con repetición) y luego una letra de 5 es 10·10·5 = 500.',
    [
      'El producto pide que las elecciones se combinen. El orden del código importa y los dígitos pueden repetirse: por eso es 10 y 10, no combinaciones.',
      'La suma entra cuando el código es «o dos dígitos, o una letra», no las dos cosas. 100 + 5 = 105, que es otro problema.',
      'Dibuja un paso y el siguiente. Si el segundo paso existe para cada resultado del primero, multiplica.',
    ],
    [
      ['Principio del producto', 'Decisiones sucesivas: se multiplican las cantidades.'],
      ['Principio de la suma', 'Caminos excluyentes: se suman.'],
    ],
    [ej('Un dígito y luego la letra, sin repetición de nada extra', '10 dígitos y 5 letras, las dos elecciones.', ['10 · 5 = 50.', 'No es 500: falta un dígito respecto al tema.', 'Si la letra fuera de 26, sería 10·26 = 260.'], '50', 'Cuenta los pasos del enunciado antes de reutilizar el 500.')],
  ),
  'discreta/comb': t(
    'Una combinación elige k elementos de n sin que el orden importe. C(5, 2) = 5·4 / 2·1 = 10. La permutación P(5, 2) = 5·4 = 20 sí distingue el orden. Si el problema dice «equipo» o «comité», suele ser combinación.',
    [
      'El denominador k! quita los órdenes del mismo grupo. {A, B} y {B, A} son el mismo equipo.',
      'C(n, k) = C(n, n−k). C(5, 2) = C(5, 3) = 10. A veces contar el complemento es más corto, pero aquí 2 ya es chico.',
      'Si hay repetición o el orden importa, no uses C. Un código 12 no es el mismo que 21.',
    ],
    [
      ['Combinación', 'Subconjunto de tamaño k. El orden no crea otro caso.'],
      ['Permutación', 'Secuencia de k distintos. El orden sí crea otro caso.'],
    ],
    [ej('C(5, 3)', 'Elegir 3 de 5.', ['5·4·3 / 3·2·1 = 60/6 = 10.', 'Igual que C(5, 2), como predice la simetría.', 'P(5, 3) = 5·4·3 = 60, seis veces más, porque ordena.'], '10', 'Si el enunciado dice «en fila», ya no es 10.')],
  ),
  'discreta/grafo-d': t(
    'Un grafo tiene vértices y aristas. En un triángulo hay 3 vértices y 3 aristas, y cada vértice tiene grado 2. El grado es cuántas aristas tocan el vértice. Un camino es una secuencia de aristas que no se atasca: en el triángulo puedes recorrer las tres y volver.',
    [
      'La suma de grados es el doble del número de aristas, porque cada arista suma 1 en cada extremo. 2+2+2 = 6 = 2·3. Si tu dibujo no cumple, contaste mal.',
      'Un camino no repite vértices en la definición estricta que usamos aquí; un paseo puede. Di cuál estás usando. En el triángulo A-B-C es un camino.',
      'Sin dirección, la arista {A, B} es la misma que {B, A}. Con dirección, son distintas. El tema del triángulo es sin dirección.',
    ],
    [
      ['Grado', 'Número de aristas incidentes en el vértice.'],
      ['Camino', 'Secuencia de vértices vecinos, sin repetir vértice en este curso salvo que se diga paseo.'],
    ],
    [ej('Un cuadrado', '4 vértices, 4 aristas, sin diagonales.', ['Cada grado es 2.', 'Suma de grados 8 = 2·4.', 'Hay un camino que visita los cuatro. No es completo: faltan las diagonales, así que los grados no son 3.'], 'Grados 2, 2, 2 y 2', 'El triángulo del tema es K3, todos conectados con todos. El cuadrado sin diagonales no lo es.')],
  ),
  'discreta/bfs-d': t(
    'El recorrido en anchura (BFS) visita el grafo por capas, con una cola. En un árbol con raíz A y hijos B y C, el orden es A, luego B y C. La profundidad (DFS) baja por una rama hasta el fondo antes de probar la otra.',
    [
      'BFS usa cola: metes los vecinos y sacas el más antiguo. Por eso la capa 1 entera sale antes que la capa 2.',
      'DFS usa pila o recursión: metes un hijo y sigues por él. El orden puede ser A, B, y los hijos de B, y al final C.',
      'En un árbol no hay ciclos, así que no marcas «visitado» para evitar un lazo; en un grafo general sí, o cuentas la misma arista dos veces.',
    ],
    [
      ['Anchura', 'Capa por capa. La estructura es una cola.'],
      ['Profundidad', 'Rama por rama. La estructura es una pila.'],
    ],
    [ej('A con hijos B y C, y B con hijo D', 'Árbol.', ['BFS: A, B, C, D. D entra cuando se procesa B, pero C ya estaba en la cola y sale antes.', 'DFS desde A, hijo izquierdo primero: A, B, D, C.', 'El orden de los hermanos se fija de izquierda a derecha para que la respuesta sea única.'], 'BFS: A B C D', 'Si D sale antes que C, usaste pila o metiste los hijos al revés.')],
  ),
  'opt-natural/joule': t(
    'El trabajo de una fuerza constante en la dirección del movimiento es fuerza por distancia, y el joule es newton por metro. Una caja que empujas con 10 N a lo largo de 3 m recibe 30 J de trabajo de esa fuerza. La potencia es qué tan rápido entregas esos joules.',
    [
      'Si la fuerza es perpendicular al desplazamiento, el trabajo de esa fuerza es cero. Empujar hacia abajo mientras la caja avanza horizontal no entra en la cuenta de 10 N, salvo que los 10 N ya sean la componente horizontal.',
      '30 J no dicen en cuánto tiempo. Si tardas 2 s, la potencia media es 15 W. Si tardas 10 s, son 3 W. Mismo trabajo, otra potencia.',
      'El joule también es la unidad de la energía. El trabajo es una forma de transferirla. No llames «potencia» al 30 J.',
    ],
    [
      ['Joule', 'Newton·metro. Unidad de trabajo y de energía.'],
      ['Watt', 'Joule por segundo. Unidad de potencia.'],
    ],
    [ej('10 N a lo largo de 3 m en 6 s', 'Fuerza constante a favor del movimiento.', ['Trabajo: 10 · 3 = 30 J.', 'Potencia media: 30 / 6 = 5 W.', 'Si la fuerza hubiera sido vertical, el trabajo horizontal de esa fuerza sería 0 J y la potencia 0 W.'], '30 J y 5 W', 'Los dos números se reportan con su unidad. 30 a secas no dice cuál es.')],
  ),
  'opt-natural/calor': t(
    'La temperatura es qué tan caliente está un cuerpo. El calor es energía en tránsito por una diferencia de temperatura. No son lo mismo: un café a 80 °C en un cuarto a 20 °C cede calor y su temperatura baja hacia el equilibrio, que es la del cuarto, no un punto medio mágico si las capacidades son muy distintas.',
    [
      'El calor va del más caliente al más frío, espontáneamente. El café no se calienta solo en el cuarto.',
      'En el equilibrio las temperaturas se igualan. Si el cuarto es enorme frente a la taza, el equilibrio está muy cerca de 20 °C. La taza no deja el cuarto a 50 °C.',
      'Un sensor de temperatura no mide «calor». Mide temperatura. El calor se infiere con masa y calor específico, que este tema no necesita calcular para entender la dirección.',
    ],
    [
      ['Temperatura', 'El estado de caliente o frío. Se mide en °C o K.'],
      ['Calor', 'Energía que pasa por diferencia de temperatura. No es una sustancia guardada en el café.'],
    ],
    [ej('Hielo a 0 °C en el mismo cuarto a 20 °C', 'La dirección se invierte respecto al café.', ['El cuarto está más caliente.', 'El hielo recibe calor y tiende a subir hacia 20 °C, pasando por el derretimiento.', 'No pongas el calor yendo hacia el cuarto.'], 'El hielo recibe calor', 'La flecha depende de cuál está más caliente, no de cuál te interesa.')],
  ),
  'opt-hum/minimo': t(
    'Pedir menos datos es un deber de diseño: solo lo que la tarea necesita, dicho de antemano. Una app de lista de clase no necesita el domicilio ni la foto para decir quién expone. Los datos de prueba son de juguete, no de tus compañeros.',
    [
      'El propósito se escribe antes del campo. «Para pasar lista» justifica el nombre. No justifica el número de teléfono.',
      'Lo que ya pediste y no usas se borra del formulario, no se deja «por si acaso». El por si acaso es una base que después se filtra.',
      'En el repositorio de la materia, los ejemplos usan nombres inventados. Pegar la lista real es tratar a otras personas como material de práctica.',
    ],
    [
      ['Minimización', 'El menor dato que permite la tarea.'],
      ['Propósito', 'Para qué se pidió, dicho antes de pedirlo.'],
    ],
    [ej('Lista de exposición', 'Quieres el orden de los nombres.', ['Basta el nombre o un alias de clase.', 'No pidas credencial, foto ni domicilio.', 'El ejemplo del README usa «Ana» y «Luis» inventados, y lo dice.'], 'Datos de juguete y campos mínimos', 'Si la tarea de verdad fuera identificar ante la escuela, el propósito cambia y se escribe de nuevo. No se hereda el formulario viejo.')],
  ),
  'opt-hum/credito': t(
    'El crédito dice quién hizo qué. En un repositorio de dos personas, el historial y el README no pueden quedar a nombre de una sola si la otra escribió la mitad. Lo ajeno —un texto, una foto, un fragmento— se atribuye o no se usa.',
    [
      'Quién hizo qué se puede ver en los commits, si cada quien commitea lo suyo, y en una línea del README. Un zip final sin historial borra el crédito.',
      'Copiar un párrafo de la doc sin decir de dónde es presentarlo como propio. La cita del tema de escritura sirve aquí también.',
      'Pedir prestado el código de un compañero de otro equipo y entregarlo es otro caso: no es colaboración, es sustitución. El crédito no se arregla con un «gracias» al final si la entrega parece tuya.',
    ],
    [
      ['Autoría', 'La relación entre la persona y el trozo de trabajo. Se puede mostrar.'],
      ['Lo ajeno', 'Lo que no escribiste. Se cita, se licencia o se deja fuera.'],
    ],
    [ej('Dos personas, un repositorio', 'Una armó el cálculo y la otra el informe.', ['Los commits están en dos cuentas.', 'El README dice las dos partes en una línea.', 'No se entrega el informe con un solo nombre «porque quien lo subió fui yo».'], 'Crédito repartido', 'Subir el archivo no te vuelve autor de lo que no escribiste.')],
  ),
};
