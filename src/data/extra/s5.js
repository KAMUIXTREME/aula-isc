const t = (intro, desarrollo, conceptos, ejemplos) => ({ intro, desarrollo, conceptos, ejemplos });

export const s5 = {
  'numerico/biseccion': t(
    'La bisección busca una raíz cuando no puedes despejar x. Si la función es continua y cambia de signo entre a y b, el teorema de Bolzano garantiza al menos una raíz en el intervalo. Cada paso se queda con la mitad donde el signo sigue cambiando, así que el error máximo se parte a la mitad aunque no conozcas la raíz exacta.',
    [
      'El producto f(a)·f(b) negativo es la señal de trabajo. Si ambos extremos dan positivo o ambos negativo, este intervalo no te promete raíz: elige otro. La continuidad importa porque una función con un salto puede cambiar de signo sin cruzar el cero.',
      'El punto medio m = (a+b)/2 no es la respuesta final. Evalúas f(m) y comparas su signo con f(a). Si f(a) y f(m) cambian de signo, la raíz está en [a, m]; si no, está en [m, b]. Parar en el primer medio y llamarlo exacto es confundir una aproximación con la raíz.',
    ],
    [
      ['Teorema de Bolzano', 'Si f es continua en [a, b] y f(a) y f(b) tienen signo distinto, existe c en (a, b) con f(c) = 0. La bisección no inventa esa c: solo encoge el intervalo que la contiene.'],
      ['Error máximo', 'Después de n pasos el ancho es (b−a)/2ⁿ. Ese ancho es lo más que puedes equivocarte si tomas cualquier punto del intervalo, aunque no hayas calculado f en la raíz.'],
    ],
    [{
      titulo: 'Segunda iteración de √2',
      enunciado: 'f(x) = x² − 2 sigue en [1, 1.5]. Ya sabes f(1) = −1 y f(1.5) = 0.25.',
      pasos: [
        'm = (1 + 1.5) / 2 = 1.25.',
        'f(1.25) = 1.5625 − 2 = −0.4375.',
        'El signo cambia entre 1.25 y 1.5, así que el nuevo intervalo es [1.25, 1.5]. El ancho bajó de 0.5 a 0.25.',
      ],
      resultado: 'La raíz queda en [1.25, 1.5]',
      comentario: '√2 ≈ 1.414 está dentro. Un paso más daría m = 1.375 y f(1.375) ≈ −0.109: seguirías a la derecha.',
    }],
  ),
  'numerico/newton-num': t(
    'Newton-Raphson usa la recta tangente para saltar hacia la raíz: x nuevo = x − f(x)/f′(x). Converge rápido cuando arrancas cerca y la derivada no se anula, y puede irse lejos si la tangente es casi horizontal.',
    [
      'Necesitas f y f′ en el punto actual. La tangente corta el eje x en el siguiente candidato. No estás evaluando un intervalo: estás siguiendo la pendiente.',
      'Si f′(x) es muy chica, el paso se dispara. Si la raíz es múltiple o arrancas del lado equivocado, puedes ciclar o divergir. Por eso se combina con un método seguro, como la bisección, cuando el paso deja de tener sentido.',
    ],
    [
      ['Tangente', 'La recta que toca la curva en x con pendiente f′(x). Su cruce con el eje horizontal es el siguiente estimado.'],
      ['Arranque', 'El primer x se elige con una pista del problema (un cuadrado cercano, un intervalo donde ya viste el cambio de signo), no al azar.'],
    ],
    [{
      titulo: 'Un paso más para √9',
      enunciado: 'f(x) = x² − 9, f′(x) = 2x. El tema parte de x = 2 y llega a 3.25. Da otro paso desde 3.25.',
      pasos: [
        'f(3.25) = 10.5625 − 9 = 1.5625.',
        'f′(3.25) = 6.5.',
        'x = 3.25 − 1.5625/6.5 = 3.25 − 0.2404 ≈ 3.0096.',
      ],
      resultado: '≈ 3.01, ya junto a 3',
      comentario: 'La raíz exacta es 3. El segundo paso corrigió casi todo el exceso del primero.',
    }],
  ),
  'numerico/error-num': t(
    'El error absoluto es |valor aproximado − valor de referencia|. El relativo lo divide entre el tamaño del valor de referencia, así que un milímetro en un kilómetro no pesa igual que un milímetro en un centímetro. Sin decir cuál de los dos reportas, el número no se puede juzgar.',
    [
      'El absoluto conserva la unidad del dato. Sirve cuando la tolerancia del problema está en esas unidades: «a lo más 0.01».',
      'El relativo es un cociente, a menudo en porcentaje. Sirve para comparar errores de magnitudes distintas. Si la referencia es cero, el relativo no se define: quédate con el absoluto y dilo.',
    ],
    [
      ['Error absoluto', '|aproximado − referencia|. No lleva signo: la distancia, no la dirección del fallo.'],
      ['Error relativo', 'Error absoluto dividido entre |referencia|. Multiplicado por 100 es el porcentaje de error.'],
    ],
    [{
      titulo: 'Misma diferencia, otra escala',
      enunciado: 'Aproximas 1000 con 1002, y 2 con 4.',
      pasos: [
        'Absoluto en ambos: |1002−1000| = 2 y |4−2| = 2.',
        'Relativo del primero: 2/1000 = 0.002, o 0.2 %.',
        'Relativo del segundo: 2/2 = 1, o 100 %.',
      ],
      resultado: 'El absoluto empata; el relativo no',
      comentario: 'Decir «me equivoqué por 2» esconde que en el segundo caso duplicaste el valor.',
    }],
  ),
  'numerico/paso-h': t(
    'En un método de paso, h es el tamaño de cada avance. Partirlo a la mitad suele bajar el error, pero duplica el trabajo. El tema no es «el h más chico posible»: es el h que cumple la tolerancia con el costo que puedes pagar.',
    [
      'Si pasas de h = 0.5 a h = 0.25, recorres el mismo intervalo con el doble de evaluaciones. En Euler el error local de cada paso es proporcional a h² y el acumulado, a h: al partir h, esperas cortar el error global cerca de la mitad, no a cero.',
      'Un h diminuto también acumula redondeo. Llega un punto en que afinar más no mejora el resultado que imprimes. Anota h, el número de pasos y el error, los tres juntos.',
    ],
    [
      ['Paso h', 'Cuánto avanzas de la variable independiente en cada iteración.'],
      ['Costo', 'Número de evaluaciones. En un intervalo de longitud L hace falta cerca de L/h pasos.'],
    ],
    [{
      titulo: 'De h = 0.5 a h = 0.25 en [0, 1]',
      enunciado: 'Quieres ir de 0 a 1.',
      pasos: [
        'Con h = 0.5 necesitas 1/0.5 = 2 pasos.',
        'Con h = 0.25 necesitas 4 pasos.',
        'Si el error de Euler era proporcional a h, esperas cerca de la mitad del error anterior, a cambio del doble de cuentas.',
      ],
      resultado: '4 evaluaciones en lugar de 2',
      comentario: 'No afirmes que el error desapareció: afirma que cambió de orden con h.',
    }],
  ),
  'numerico/gauss': t(
    'La eliminación gaussiana con números reales se tropieza con pivotes diminutos: al dividir entre un número casi cero, el error de redondeo se amplifica y contamina las filas de abajo. Intercambiar la fila del pivote por otra con un coeficiente más grande en esa columna es pivoteo parcial.',
    [
      'Un pivote de 0.0001 frente a un 4 en la misma columna no es «casi cero, lo dejo». Es una división que multiplica el ruido por miles.',
      'El intercambio de filas no cambia el sistema: las ecuaciones siguen siendo las mismas, en otro orden. Lo que cambia es la estabilidad del algoritmo.',
    ],
    [
      ['Pivote', 'El coeficiente con el que eliminas la columna. Conviene que su valor absoluto sea el mayor disponible en esa columna.'],
      ['Pivoteo parcial', 'Buscar en la columna, de la fila actual hacia abajo, el mayor valor absoluto y subir esa fila.'],
    ],
    [{
      titulo: 'Elegir fila antes de dividir',
      enunciado: 'En la columna del pivote tienes 0.0001 en la fila actual y 4 en la de abajo.',
      pasos: [
        'Sin intercambio dividirías entre 0.0001: cada residuo se multiplica por 10000.',
        'Intercambias las dos filas. El pivote pasa a ser 4.',
        'El multiplicador para eliminar es un número moderado y el error no se dispara.',
      ],
      resultado: 'Pivote 4, no 0.0001',
      comentario: 'El sistema es el mismo. Solo cambió el orden de las ecuaciones.',
    }],
  ),
  'numerico/condicion': t(
    'Un sistema está mal condicionado cuando un cambio pequeño en los datos mueve mucho la solución. Las ecuaciones casi paralelas, o casi la misma recta, son el caso típico: el cruce existe, pero su posición es inestable.',
    [
      'No es lo mismo un algoritmo inestable que un problema delicado. Puedes pivotear perfecto y aun así la solución se mueve si los datos cambian en la última cifra.',
      'El número de condición resume esa sensibilidad. Si es grande, reporta la solución con menos cifras de las que imprimió la calculadora y di que el sistema es delicado.',
    ],
    [
      ['Condición', 'Qué tanto se amplifica un error de los datos al pasar a la solución.'],
      ['Rectas casi paralelas', 'Su intersección se va lejos si inclinas una un poco. En la matriz, el determinante queda cerca de cero.'],
    ],
    [{
      titulo: 'Dos rectas que casi coinciden',
      enunciado: 'x + y = 2 y 1.001x + y = 2.001. La solución exacta es x = 1, y = 1.',
      pasos: [
        'Si el 2.001 se mide como 2.002, resta: 0.001x = 0.002, así x = 2.',
        'Entonces y = 0.',
        'Un milésimo en el dato movió la solución de (1, 1) a (2, 0).',
      ],
      resultado: 'El sistema está mal condicionado',
      comentario: 'Más decimales en la calculadora no arreglan un problema que amplifica el dato.',
    }],
  ),
  'ihc/contraste-t': t(
    'El contraste es la diferencia de luminosidad entre el texto y el fondo. Si es bajo, la persona no lee; no es un gusto estético. En esta aula el texto va en negro sobre blanco o sobre azul muy claro precisamente para que se separe.',
    [
      'La relación de contraste compara la luminancia clara con la oscura. Para texto normal, la guía WCAG pide al menos 4.5 a 1. Negro (#121212) sobre blanco supera eso de sobra. Azul medio sobre blanco puede fallar si lo usas como texto chico.',
      'No confíes en tu monitor: mide. Un gris claro para «verse suave» es el error típico. El acento azul puede ir en encabezados y botones; el párrafo se queda negro.',
    ],
    [
      ['Contraste', 'Separación entre el color del texto y el del fondo, medida como razón de luminancias.'],
      ['Texto de interfaz', 'El que hay que leer para completar la tarea. No se pinta de gris para decorar.'],
    ],
    [{
      titulo: 'Azul de botón, no de párrafo',
      enunciado: 'El azul #0b4fc4 funciona como fondo de un botón con texto blanco. ¿Y como color de un párrafo sobre blanco?',
      pasos: [
        'Blanco sobre #0b4fc4 es un botón grande: el blanco es el texto y el azul es el fondo.',
        'El mismo azul como letras chicas sobre blanco baja la razón y cuesta más leerlo.',
        'Decisión: botón azul con texto blanco; párrafos en negro sobre blanco.',
      ],
      resultado: 'El acento no sustituye al texto',
      comentario: 'La herramienta de usabilidad de la materia mide pares. Úsala con estos dos casos, no solo con el que ya se ve bien.',
    }],
  ),
  'ihc/fitts': t(
    'La ley de Fitts dice que el tiempo para apuntar un objetivo crece con la distancia y baja con el tamaño del objetivo. En una interfaz, el botón de la acción principal se hace grande y cercano; el destructivo no se pone pegado y del mismo tamaño.',
    [
      'A la misma distancia, un botón de 80 px se apunta más rápido que uno de 20 px. El borde de la pantalla es fácil porque el puntero se detiene ahí: por eso los menús de sistema viven en el borde.',
      'En táctil el «puntero» es el dedo, que es ancho. Dos botones chicos y juntos se pulsan mal. Separar y agrandar la acción principal baja el error, no solo el tiempo.',
    ],
    [
      ['Objetivo', 'El área que hay que alcanzar: botón, liga, control.'],
      ['Distancia', 'Lo que recorre el puntero o el dedo desde donde está hasta el objetivo.'],
    ],
    [{
      titulo: 'Guardar frente a borrar',
      enunciado: 'Guardar y Borrar están a la misma distancia del último campo. Guardar mide 80 px; Borrar, 20 px y está pegado.',
      pasos: [
        'Guardar, más grande, se alcanza con menos precisión.',
        'Borrar, chico y junto, se pulsa por error al buscar Guardar.',
        'Se agranda Guardar, se separa Borrar y se le pide confirmación.',
      ],
      resultado: 'La acción principal es el objetivo fácil',
      comentario: 'Fitts no elige el color: elige tamaño y posición.',
    }],
  ),
  'opt-artes/una-cosa': t(
    'La jerarquía visual decide qué se mira primero. Si Guardar y Cancelar pesan igual, la página no tiene una acción principal. Una sola cosa principal —tamaño, color o posición— ordena la lectura.',
    [
      'El peso visual sale del tamaño, del contraste y del lugar. El elemento que gana en los tres se lee como el título de la pantalla.',
      'Lo demás se baja de peso: texto negro más chico, botones secundarios con borde y sin relleno. No se trata de esconder Cancelar, sino de no competir con Guardar.',
    ],
    [
      ['Jerarquía', 'Orden en el que el ojo recorre la página.'],
      ['Acción primaria', 'La que la tarea quiere que ocurra. Hay una por pantalla.'],
    ],
    [{
      titulo: 'Una pantalla de confirmación',
      enunciado: 'El título dice «¿Borrar el borrador?» y los dos botones son azules del mismo tamaño.',
      pasos: [
        'El ojo no sabe si la acción de la pregunta es borrar o volver.',
        'Borrar pasa a botón con borde, texto negro, y Conservar queda azul y más grande.',
        'El título y el botón grande cuentan la misma historia.',
      ],
      resultado: 'Una sola acción primaria',
      comentario: 'En una destrucción, a veces la primaria es Conservar. La jerarquía sigue a la consecuencia, no al verbo que gritaste.',
    }],
  ),
  'opt-artes/espacio': t(
    'El espacio en blanco agrupa lo que va junto y separa lo que no. Una etiqueta pegada al campo de arriba se lee como etiqueta de ese campo, no del de abajo. El espacio es parte del diseño, no un hueco que haya que llenar.',
    [
      'La ley de proximidad: lo cercano se percibe como grupo. El margen entre grupos tiene que ser mayor que el espacio interno del grupo.',
      'Compacto no significa apretado. Esta aula usa aire entre tarjetas y entre secciones para que se distingan, sin reducir el texto.',
    ],
    [
      ['Proximidad', 'La distancia que dice «esto pertenece a aquello».'],
      ['Grupo', 'Etiqueta + campo, o título + párrafo. Por dentro van juntos; por fuera, separados.'],
    ],
    [{
      titulo: 'Etiqueta y campo',
      enunciado: 'La etiqueta «Correo» queda a 2 px del campo de arriba y a 16 px del campo de abajo.',
      pasos: [
        'El ojo junta la etiqueta con el campo de arriba.',
        'La persona escribe el correo en el nombre.',
        'Se invierte: 2 px entre etiqueta y su campo, 16 px antes del grupo siguiente.',
      ],
      resultado: 'La etiqueta pertenece a su campo',
      comentario: 'Añadir más campos no arregla el grupo mal armado.',
    }],
  ),
  'practicas-1/bitacora-p': t(
    'La bitácora semanal es la memoria del trabajo: qué hiciste, qué quedó pendiente y qué bloqueo apareció. Sin ella, el informe final inventa una historia. Se escribe la misma semana, con hechos, no con adjetivos.',
    [
      'Una entrada útil cabe en pocas líneas: fecha, tarea, resultado observable y siguiente paso. «Avancé mucho» no se puede auditar.',
      'No copies datos de personas del lugar de práctica. El repositorio puede volverse público. Describe el formulario, no el nombre del cliente.',
    ],
    [
      ['Bitácora', 'Registro fechado de lo que ocurrió, escrito mientras ocurre.'],
      ['Hecho observable', 'Algo que otra persona puede ver: un comando, una pantalla, una prueba que pasa o falla.'],
    ],
    [{
      titulo: 'Una semana de formulario',
      enunciado: 'Arreglaste la validación del correo y falta la del teléfono.',
      pasos: [
        'Fecha y frase: «Validación de correo: rechaza el texto sin arroba».',
        'Pendiente: «Teléfono: todavía acepta letras».',
        'No anotes correos reales de prueba. Usa uno inventado.',
      ],
      resultado: 'Una entrada que se puede leer en el informe',
      comentario: 'Si la escribes un mes después, ya olvidaste qué fallaba.',
    }],
  ),
  'practicas-1/entregable': t(
    'Un entregable de práctica corre en otra máquina con las instrucciones del README. «En mi laptop funciona» no es entrega. El comando, la versión y un dato de prueba inventado tienen que bastar.',
    [
      'El README dice qué problema resuelve, cómo se ejecuta y qué se debería ver. Si falta el comando, el código es un archivo mudo.',
      'Los datos de ejemplo son ficticios. Un volcado de la base del lugar de trabajo no se sube, aunque «solo sea para la demo».',
    ],
    [
      ['Entregable', 'El paquete que otra persona ejecuta sin llamarte.'],
      ['README', 'La puerta: problema, comando y límite.'],
    ],
    [{
      titulo: 'node promedio.js',
      enunciado: 'El script imprime 8 con la lista de ejemplo del README.',
      pasos: [
        'Otra persona clona, lee el comando y lo corre.',
        'Ve 8, que es el promedio de los números del ejemplo, no de una persona real.',
        'Si en su máquina falta Node, el README dice la versión. Si no lo dice, la entrega está incompleta.',
      ],
      resultado: 'Alguien más lo corre y ve 8',
      comentario: 'Guarda en el portafolio el comando y la salida, no una captura con nombres de clientes.',
    }],
  ),
  'embebidos/pin': t(
    'Un pin del microcontrolador es entrada o salida, y en salida un nivel alto o bajo. El LED enciende cuando el pin que lo alimenta está en el nivel que cierra el circuito, no «porque el programa llegó a esa línea» si configuraste el pin al revés.',
    [
      'Antes de escribir el pin hay que declararlo salida. Un pin de entrada no sostiene el LED. El nivel alto suele ser el voltaje de alimentación del micro y el bajo, tierra, pero el circuito (LED a tierra o a Vcc) decide cuál enciende.',
      'Lee el esquema: resistencia en serie con el LED para limitar la corriente. Sin ella, el pin puede dañarse. El ejemplo de clase asume esa resistencia.',
    ],
    [
      ['Pin de salida', 'El micro impone un voltaje. Sirve para encender un LED o activar un transistor.'],
      ['Nivel', 'Alto o bajo. No es un brillo intermedio, salvo que uses una modulación aparte.'],
    ],
    [{
      titulo: 'LED hacia tierra',
      enunciado: 'El LED tiene el ánodo al pin, con resistencia, y el cátodo a tierra.',
      pasos: [
        'Configuras el pin como salida.',
        'Escribes nivel alto: hay voltaje, circula corriente, el LED enciende.',
        'Escribes nivel bajo: los dos lados quedan cerca de tierra y el LED se apaga.',
      ],
      resultado: 'Alto enciende, bajo apaga',
      comentario: 'Si el LED estuviera hacia Vcc, la lógica se invierte. El esquema manda, no la costumbre.',
    }],
  ),
  'embebidos/tiempo-e': t(
    'Un delay largo detiene todo el programa: mientras espera, no lee el botón ni cambia otro pin. En un semáforo eso significa ignorar al peatón durante tres segundos. El tiempo se cuenta con un tic y una máquina de estados, y el lazo sigue girando.',
    [
      'delay(3000) es fácil de leer y malo en cuanto hay dos cosas a la vez. El micro solo hace una: esperar.',
      'Con un contador de milisegundos comparas «¿ya pasó el tiempo de este estado?». Si no, atiendes el botón. El estado (verde, ámbar, rojo, peatón) cambia cuando toca, sin congelar el resto.',
    ],
    [
      ['Bloqueo', 'Una espera que impide leer entradas.'],
      ['Máquina de estados', 'Variables que dicen en qué fase está el sistema y qué la hace pasar a la siguiente.'],
    ],
    [{
      titulo: 'Semáforo con botón',
      enunciado: 'El verde de autos dura 3 s y un peatón puede pedir cruce.',
      pasos: [
        'Con delay(3000) el botón no se lee hasta que el delay termina.',
        'Con un tic, cada vuelta mira el botón y el reloj.',
        'Si el peatón pidió y ya se cumplió el mínimo de verde, pasas a ámbar.',
      ],
      resultado: 'El lazo no se duerme',
      comentario: 'La herramienta del semáforo de la materia avanza por tics. Úsala para ver el estado, no para insertar un delay.',
    }],
  ),
  'so/proceso': t(
    'Un proceso es un programa en ejecución con su propia memoria. El sistema operativo lo separa de los demás: un fallo no tiene por qué pisar el código de otro. Un hilo es una secuencia de ejecución dentro de ese proceso y comparte su memoria, así que una variable global es de todos los hilos.',
    [
      'Crear un proceso cuesta: hay que reservar memoria y estructuras del sistema. Crear un hilo cuesta menos porque reutiliza el espacio del proceso. Esa economía se paga con el cuidado de no escribir el mismo dato a la vez.',
      'Si dos hilos leen una cuenta, le suman 1 y la escriben, uno de los incrementos se pierde: los dos leyeron el mismo valor. Eso es una condición de carrera. Hay que coordinar el acceso (un cerrojo, una operación atómica) o no compartir la variable.',
    ],
    [
      ['Proceso', 'Programa en ejecución con sus recursos: memoria, archivos abiertos, identidad.'],
      ['Hilo', 'Camino de ejecución dentro del proceso. Comparte el espacio de direcciones con sus hermanos.'],
      ['Condición de carrera', 'El resultado depende de qué hilo escribe primero. Sin coordinación, la suma no coincide con la de escritorio.'],
    ],
    [{
      titulo: 'Dos incrementos que se pisan',
      enunciado: 'cuenta vale 0. Dos hilos hacen cuenta = cuenta + 1.',
      pasos: [
        'Ambos leen 0.',
        'Ambos calculan 1 y escriben 1.',
        'Hicieron dos sumas y la variable queda en 1.',
      ],
      resultado: 'Se perdió un incremento',
      comentario: 'En la herramienta de procesos puedes comparar turnos; el dato compartido pide una regla aparte del calendario de la CPU.',
    }],
  ),
  'so/fcfs-t': t(
    'FCFS atiende los procesos en orden de llegada y no los interrumpe: la ráfaga corta que llegó detrás de una larga espera todo ese tiempo. Round robin da un quantum a cada uno y rota. El promedio de espera cambia aunque el trabajo total sea el mismo.',
    [
      'En FCFS, con llegadas juntas, el orden de la cola es el orden de la lista. La espera del primero es 0; la del segundo es la ráfaga del primero; la del tercero es la suma de las dos anteriores.',
      'Round robin parte las ráfagas en trozos de quantum. Nadie espera el trabajo completo del vecino, pero hay más cambios de contexto. Si el quantum es enorme, se parece a FCFS.',
    ],
    [
      ['FCFS', 'First come, first served: la cola no se reordena y el proceso corre hasta terminar.'],
      ['Round robin', 'Cada proceso corre a lo más un quantum y pasa al final de la cola.'],
    ],
    [{
      titulo: 'Ráfagas 5, 3 y 4 en FCFS',
      enunciado: 'Llegan juntas, en ese orden.',
      pasos: [
        'P1 corre 5. Espera de P2 = 5, espera de P3 = 5+3 = 8.',
        'Espera de P1 = 0.',
        'Promedio de espera = (0+5+8)/3 = 13/3 ≈ 4.33.',
      ],
      resultado: 'Promedio de espera 13/3',
      comentario: 'Si el quantum de round robin es 2, P1 no retiene la CPU los 5 de un jalón. Dibuja el Gantt en la herramienta y suma de nuevo.',
    }],
  ),
  'so/pagina': t(
    'La memoria se parte en páginas de tamaño fijo. El proceso cree tener un bloque continuo; el sistema lo arma con marcos físicos que no tienen que ser vecinos. Si hay menos marcos que páginas vivas, hay que sacar una: FIFO saca la que lleva más tiempo cargada.',
    [
      'Un fallo de página ocurre cuando la referencia no está en un marco. Hay que traerla. Con 2 marcos y la secuencia 1, 2, 3, 1, la 3 no cabe: sale la 1, que fue la primera en entrar.',
      'FIFO es simple y no mira si la página que sale se usará enseguida. Por eso a veces saca justo la que la siguiente referencia necesita. Anota la cola de llegada, no solo «la que se me ocurra».',
    ],
    [
      ['Página', 'Bloque lógico del proceso, de tamaño fijo.'],
      ['Marco', 'Bloque físico de la RAM donde se coloca una página.'],
      ['FIFO', 'Se reemplaza la página que entró primero.'],
    ],
    [{
      titulo: 'Refs 1 2 3 1 con 2 marcos',
      enunciado: 'Empiezas vacío.',
      pasos: [
        '1 entra en el marco A. 2 entra en el marco B. Fallos: 2.',
        '3 no cabe. FIFO saca 1. Entra 3. Fallo.',
        'La siguiente referencia es 1, que ya no está. Otro fallo. Entra 1 y sale 2.',
      ],
      resultado: '4 fallos',
      comentario: 'Con 3 marcos, 1, 2 y 3 caben y la segunda visita a 1 no falla. El número de marcos cambia el resultado.',
    }],
  ),
  'so/permiso': t(
    'En un sistema tipo Unix, un archivo tiene permisos de lectura, escritura y ejecución para dueño, grupo y otros. Un script sin permiso de ejecución no corre, aunque el texto esté bien: el sistema niega la acción antes de interpretar la primera línea.',
    [
      'r, w y x son bits distintos. Poder leer no implica poder ejecutar. «Permission denied» habla de estos bits o de la cuenta, no de un error de sintaxis.',
      'No des 777 para «que ya jale». Eso deja escribir y ejecutar a cualquiera. El mínimo es el que la tarea necesita: a menudo dueño rwx y el resto r, o solo rwx para el dueño.',
    ],
    [
      ['Permiso de ejecución', 'El bit que permite tratar el archivo como programa.'],
      ['Privilegio mínimo', 'La cuenta y el archivo reciben solo lo necesario para la tarea.'],
    ],
    [{
      titulo: 'Script que no arranca',
      enunciado: 'promedio.sh tiene rw- para el dueño y el shebang es correcto.',
      pasos: [
        'Al invocarlo, el sistema revisa x y no lo encuentra.',
        'Responde permission denied antes de leer el script como programa.',
        'chmod u+x promedio.sh agrega ejecución solo al dueño. Entonces sí entra al intérprete.',
      ],
      resultado: 'Faltaba el bit de ejecución',
      comentario: 'Si después falla el intérprete, ya es otro error. El primero era el permiso.',
    }],
  ),
  'computacion/afd-t': t(
    'Un autómata finito determinista lee la cadena de izquierda a derecha y, en cada símbolo, pasa de un estado a exactamente uno. Acepta si termina en un estado marcado como final. No tiene memoria más allá del estado en el que está.',
    [
      'Determinista quiere decir que desde un estado y un símbolo no hay dos flechas. Si falta la flecha, la cadena se rechaza o va a un estado sumidero, según cómo lo hayas definido: dilo.',
      '«Termina en 1» se modela con dos estados: el último símbolo fue 0, o fue 1. El estado final es el segundo. Una cadena vacía no ha visto un 1: no acepta, salvo que declares lo contrario.',
    ],
    [
      ['Estado', 'La memoria finita del autómata. Solo importa en cuál estás, no el camino completo.'],
      ['Estado final', 'Si la lectura termina ahí, la cadena pertenece al lenguaje.'],
    ],
    [{
      titulo: 'Cadenas que terminan en 1',
      enunciado: 'q0: último fue 0 (inicial). q1: último fue 1 (final).',
      pasos: [
        '«01»: de q0 con 0 sigues en q0; con 1 pasas a q1. Acepta.',
        '«10»: de q0 con 1 vas a q1; con 0 vuelves a q0. Rechaza.',
        '«111»: terminas en q1. Acepta.',
      ],
      resultado: 'Acepta solo si el último símbolo deja el estado final',
      comentario: 'Prueba las tres en la herramienta. Si «10» acepta, la flecha del 0 desde q1 está mal.',
    }],
  ),
  'computacion/regular': t(
    'Un lenguaje regular es el que un autómata finito puede reconocer. Las expresiones regulares describen esos lenguajes: concatenación, unión y repetición. «Una a y luego varias b» es a seguido de b repetida, no «cualquier cosa que tenga una a».',
    [
      'La estrella significa cero o más. Si escribes b* aceptas la cadena vacía de bes. Si el enunciado pide al menos una b, es bb* o b+.',
      'No todo lenguaje es regular. «Tantas aes como bes» necesita contar sin límite y un autómata finito no puede. Si el tema solo pide a y luego bes, sí cabe en un autómata de dos estados.',
    ],
    [
      ['Lenguaje regular', 'Conjunto de cadenas que reconoce algún autómata finito.'],
      ['Cerradura', 'Repetir un bloque cero o más veces, o una o más, según el operador.'],
    ],
    [{
      titulo: 'a y luego una o más b',
      enunciado: 'Quieres ab, abb, abbb, y no a ni ba.',
      pasos: [
        'La expresión ab+ (o abb*) exige una a y al menos una b.',
        'ab cumple. a no, porque falta la b. ba no, porque la a no va primero.',
        'Un autómata: estado inicial —a→ estado intermedio —b→ estado final, con un lazo b en el final.',
      ],
      resultado: 'ab+ ',
      comentario: 'Si usas b* aceptas «a» sola. Lee el «al menos» del enunciado antes de poner la estrella.',
    }],
  ),
  'computacion/parada': t(
    'El problema de la parada pregunta si un programa, con una entrada, termina o se queda corriendo para siempre. No existe un algoritmo que conteste bien todos los casos. Por eso un editor corta a un tiempo fijo: eso no resuelve la parada, solo se protege.',
    [
      'La demostración es por contradicción: si existiera un detector de parada, se arma un programa que hace lo opuesto de lo que el detector dice de sí mismo y el detector se equivoca.',
      'En la práctica pones un límite de tiempo o de pasos. Si se corta, no sabes si iba a terminar después. El mensaje honesto es «no terminó dentro del límite», no «este programa nunca para».',
    ],
    [
      ['Problema indecidible', 'No hay algoritmo que lo resuelva para todas las entradas.'],
      ['Límite de ejecución', 'Una política de la herramienta, no una solución del problema.'],
    ],
    [{
      titulo: 'El corte a 1.5 s',
      enunciado: 'El editor de esta aula corta la ejecución.',
      pasos: [
        'Si tu ciclo imprime y sale, ves la salida.',
        'Si el ciclo no tiene salida, a los 1.5 s se interrumpe.',
        'Eso no prueba que el programa fuera infinito. Prueba que pasó el límite.',
      ],
      resultado: 'Corte de seguridad, no decisión de parada',
      comentario: 'No escribas en el informe «el programa no para» solo porque el editor lo detuvo.',
    }],
  ),
  'computacion/gramatica': t(
    'Una gramática genera cadenas con reglas de reescritura. En S → aS | b, puedes cambiar S por aS las veces que quieras y cerrar con b. El lenguaje es una o más aes seguidas de una b, si exiges al menos una a, o cero o más aes y una b si aceptas aplicar b de inmediato.',
    [
      'Cada paso sustituye un símbolo no terminal por el lado derecho de una regla. La cadena está terminada cuando solo quedan terminales.',
      'El orden de las reglas no es el orden de la cadena: tú eliges qué regla aplicar. Dos derivaciones pueden llevar al mismo texto. Anota la que usaste.',
    ],
    [
      ['No terminal', 'Un símbolo que todavía hay que reescribir, como S.'],
      ['Terminal', 'Un símbolo que ya es parte de la cadena, como a o b.'],
    ],
    [{
      titulo: 'Derivar aab',
      enunciado: 'Reglas: S → aS y S → b.',
      pasos: [
        'S ⇒ aS.',
        'aS ⇒ aaS.',
        'aaS ⇒ aab.',
      ],
      resultado: 'aab',
      comentario: 'b, ab y aaab también se derivan. ba no: la b cierra y no hay regla que ponga una a después.',
    }],
  ),
};
