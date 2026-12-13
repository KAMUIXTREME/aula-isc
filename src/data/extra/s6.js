const t = (intro, desarrollo, conceptos, ejemplos) => ({ intro, desarrollo, conceptos, ejemplos });
const ej = (titulo, enunciado, pasos, resultado, comentario) => ({ titulo, enunciado, pasos, resultado, comentario });

export const s6 = {
  'bd-av/indice': t(
    'Un índice es una estructura aparte que permite encontrar filas por una columna sin leer la tabla entera. WHERE id = 4 puede ir al índice de la primaria y saltar a la fila. El índice acelera la lectura y encarece la escritura, porque cada alta o cambio también actualiza el índice.',
    [
      'Sirve cuando buscas por igualdad o por un rango de esa columna. No ayuda a un WHERE sobre otra columna que no está indexada.',
      'El costo es espacio y tiempo de escritura. Indexar todas las columnas «por si acaso» vuelve lentos los INSERT. Se indexa lo que las consultas de verdad filtran.',
    ],
    [
      ['Índice', 'Atajo ordenado o hash de una columna hacia las filas.'],
      ['Búsqueda por índice', 'El motor localiza la clave y de ahí salta a la fila, en lugar de un recorrido completo.'],
    ],
    [ej('WHERE nombre = \'Ana\' sin índice en nombre', 'El id sí tiene índice.', ['La condición no usa el id.', 'El motor puede recorrer la tabla.', 'Un índice en nombre cambiaría este plan; no cambia el resultado, solo el camino.'], 'Misma respuesta, otro costo', 'EXPLAIN, si lo ves en la documentación de la base, muestra el camino. El resultado de Ana no depende del índice.')],
  ),
  'bd-av/tx': t(
    'Una transacción agrupa varios cambios para que se vean todos o ninguno. Pasar 10 de la cuenta A a la B es restar 10 y sumar 10. Si el proceso muere en medio, COMMIT no ocurrió y ROLLBACK deja las dos cuentas como estaban.',
    [
      'Sin transacción, A puede quedar debitada y B no acreditada. El dinero se evaporó en el modelo.',
      'El aislamiento evita que otra sesión lea el punto medio. Si alguien consulta el saldo total a mitad del pase, no debería ver 10 menos.',
      'COMMIT fija. ROLLBACK deshace lo no fijado. Olvidar el COMMIT en una herramienta interactiva deja la transacción abierta.',
    ],
    [
      ['Atomicidad', 'Todo o nada. El pase de dinero es un solo hecho, aunque sean dos UPDATE.'],
      ['COMMIT', 'Hace visibles y duraderos los cambios de la transacción.'],
    ],
    [ej('A tiene 50 y B tiene 20', 'Pasas 10.', ['BEGIN. A queda en 40. B todavía en 20, dentro de la transacción.', 'B queda en 30. COMMIT.', 'Si fallara antes del segundo UPDATE, ROLLBACK dejaría 50 y 20.'], '40 y 30, o nada', 'Consultar fuera de la transacción a mitad del camino no debe mostrar 40 y 20 como estado final.')],
  ),
  'bd-av/nulls': t(
    'NULL significa desconocido o no aplicable, no cero y no cadena vacía. Una calificación NULL no es 0: es «no hay calificación». Las comparaciones con NULL no dan verdadero ni falso de la forma ordinaria, y COUNT(calificacion) no cuenta esas filas.',
    [
      'WHERE calificacion = 0 no trae los NULL. WHERE calificacion IS NULL sí. Son preguntas distintas.',
      'El promedio de una columna ignora NULL en las funciones de agregación habituales. Si tratas NULL como 0, bajas el promedio de quien simplemente no ha presentado.',
      'La regla tiene que ser explícita en el informe: «los NULL no entran al promedio» o «el ausente cuenta como 0». Las dos son decisiones; el silencio no lo es.',
    ],
    [
      ['NULL', 'Ausencia de valor. No es un número.'],
      ['IS NULL', 'La comparación correcta. = NULL no filtra como la gente espera.'],
    ],
    [ej('Tres calificaciones: 8, 10 y NULL', 'Quieres el promedio de quienes sí tienen nota.', ['AVG ignora el NULL: (8+10)/2 = 9.', 'Si sustituyes NULL por 0: (8+10+0)/3 = 6.', 'El informe dice cuál de las dos reglas usaste.'], '9 si NULL se excluye', 'Contar filas con COUNT(*) sí incluye la fila del NULL. COUNT(calificacion) da 2.')],
  ),
  'bd-av/vista': t(
    'Una vista es una consulta con nombre. No copia los datos: cada vez que la lees, se calcula. «Promedios altos» puede ser el SELECT de quienes superan 8. El nombre queda estable aunque alguien más no recuerde el WHERE.',
    [
      'Sirve para no repetir un JOIN largo y para esconder columnas que esa persona no necesita.',
      'Una vista simple a veces se puede actualizar; una con agregados, en general no. No prometas INSERT sobre un GROUP BY.',
      'Si cambia la tabla base, la vista ve el cambio. No es una foto. Si necesitas la foto del viernes, es otra cosa: un informe guardado, no una vista.',
    ],
    [
      ['Vista', 'Consulta guardada. El nombre se usa como si fuera tabla.'],
      ['Filtro con nombre', 'El WHERE vive en un solo lugar. Lo corriges ahí, no en diez programas.'],
    ],
    [ej('Vista de alumnos de Puebla', 'CREATE VIEW alumnos_puebla AS SELECT id, nombre FROM alumno WHERE ciudad = \'Puebla\'.', ['SELECT * FROM alumnos_puebla devuelve ese subconjunto.', 'Un alumno nuevo de Puebla aparece sin alterar la vista.', 'Un alumno de Monterrey no entra. La regla está en la definición, no en la aplicación.'], 'Un nombre estable para el filtro', 'Borrar la vista no borra a los alumnos. Borra el nombre de la consulta.')],
  ),
  'devops/pipeline': t(
    'Un pipeline es una secuencia de etapas: instalar, probar, desplegar. Si la prueba falla, el tubo se detiene y no hay despliegue. Esa es la gracia: lo rojo no llega a la página pública.',
    [
      'Cada etapa es un comando que termina con éxito o fracaso. El orden importa: no despliegues antes de probar.',
      'Una prueba que falla debe fallar el proceso, no imprimir un aviso y seguir. Si el script ignora el código de salida, el tubo miente.',
      'El arreglo es corregir el código o la prueba, y volver a correr desde un commit. No se «salta» la etapa en la rama principal para salir del paso.',
    ],
    [
      ['Etapa', 'Un paso con éxito o fracaso claro.'],
      ['Parar', 'No ejecutar lo que sigue. El despliegue es lo que sigue de las pruebas.'],
    ],
    [ej('La prueba de sumaHasta(0) falla', 'El pipeline tiene test y luego deploy.', ['test termina con error.', 'deploy no corre.', 'La página pública sigue en el commit anterior, que sí pasaba.'], 'El tubo se detiene', 'En la herramienta de pipeline de la materia puedes ver la etapa roja y la siguiente gris.')],
  ),
  'devops/secreto': t(
    'Un secreto —contraseña, llave, URL con credenciales— no se escribe en el fuente que se commitea. Vive en el entorno del lugar donde corre, o en un almacén de secretos. Si la URL de la base está en el archivo, quien clone el repositorio se la lleva.',
    [
      'El código lee process.env o el mecanismo equivalente. El ejemplo local usa un valor de mentira, no la clave real.',
      'Si el secreto ya se fue en un commit, borrarlo en un commit nuevo no lo saca del historial. Hay que rotar la clave: la vieja se da por filtrada.',
      'Los logs tampoco imprimen la clave. Un console.log de la configuración completa la vuelve a filtrar en la herramienta de CI.',
    ],
    [
      ['Secreto', 'Dato que da acceso. No es documentación.'],
      ['Rotar', 'Invalidar la clave filtrada y emitir otra. Borrar el archivo no basta.'],
    ],
    [ej('La URL iba en config.js', 'Ya hay un commit público con la contraseña.', ['Das la clave por filtrada.', 'La cambias en el proveedor de la base.', 'El código nuevo lee la variable de entorno, y el historial deja de ser suficiente para entrar.'], 'Sin la URL pegada, y la clave vieja muerta', 'Reescribir el README para «no decirle a nadie» no cierra el acceso.')],
  ),
  'devops/log': t(
    'Un registro útil dice cuándo, qué operación y el identificador del fallo, sin datos personales ni secretos. «Falla al guardar» con la hora y el id del intento se puede buscar. «Error» a secas no.',
    [
      'Sí: marca de tiempo, operación, resultado, un id. No: la contraseña, el número de tarjeta, el contenido completo del formulario de un alumno real.',
      'El nivel importa. Un fallo de guardado es error. Cada clic exitoso no necesita un ensayo.',
      'Quien opera busca ese id en el tubo. Si el mensaje solo vivió en la pantalla del usuario, no hay registro.',
    ],
    [
      ['Registro', 'Línea durable de un hecho del sistema.'],
      ['Identificador', 'Lo que permite juntar las líneas de un mismo intento.'],
    ],
    [ej('Guardar el avance', 'Falló la escritura.', ['Línea: hora, «guardar avance», id del intento, «no se escribió».', 'No incluyas el texto del tema ni el nombre del estudiante.', 'Con el id buscas esa línea entre las demás.'], 'Se puede buscar', 'Un alert en el navegador no es registro del servidor.')],
  ),
  'devops/revertir': t(
    'Volver atrás es deshacer el despliegue que rompió el guardado y dejar el servicio en el commit anterior, que sí funcionaba. El cambio se revierte entero si iba en un commit separable. Mientras tanto, las personas pueden guardar.',
    [
      'El regreso es una decisión de operación, no una discusión de diseño. Primero vuelve el servicio. Luego se mira el diff con calma.',
      'Si el commit mezcló el botón nuevo con otra corrección, al revertir pierdes las dos. Por eso el historial se separa antes.',
      'El tamaño del cambio importa: un commit chico se entiende y se revierte. Un fin de semana entero en un commit no.',
    ],
    [
      ['Revert', 'Un cambio nuevo que deshace otro. El historial no se reescribe.'],
      ['Servicio anterior', 'El despliegue que las pruebas sí habían dejado pasar.'],
    ],
    [ej('El botón nuevo rompe el guardado', 'El commit solo contiene ese botón.', ['Revert de ese commit.', 'El pipeline del revert pasa, porque el guardado vuelve a la versión probada.', 'El botón se rehace en otra rama, con una prueba que guarda.'], 'El servicio regresa', 'Hotfix en caliente sobre la producción, sin prueba, es otra forma de romper el guardado.')],
  ),
  'videojuegos/loop': t(
    'El ciclo del juego, en cada cuadro, lee la entrada, actualiza el mundo y luego dibuja. La paleta sigue al mouse porque la posición se copia en actualizar, y dibujar solo muestra la posición ya guardada. Dibujar en medio de la física deja el cuadro a medias.',
    [
      'El orden es fijo. Si dibujas antes de actualizar, se ve el cuadro anterior.',
      'El tiempo entre cuadros, dt, escala el movimiento. 60 cuadros por segundo no están garantizados. Multiplicar la velocidad por dt evita que en una máquina lenta la paleta viaje menos.',
      'Leer el mouse y mover la paleta en la misma función de dibujo mezcla las tres fases. Separa, aunque el programa sea corto.',
    ],
    [
      ['Cuadro', 'Una vuelta del ciclo. Un estado del mundo mostrado.'],
      ['dt', 'El tiempo real desde el cuadro anterior. El movimiento se multiplica por él.'],
    ],
    [ej('La pelota avanza 100 px por segundo', 'Un cuadro tardó 0.5 s en vez de 0.016.', ['Sin dt, avanzaría lo de un cuadro: se siente lenta o rápida según la máquina.', 'Con dt, avanza 100 · 0.5 = 50 px en ese cuadro.', 'El dibujo ocurre después, en la posición nueva.'], 'El desplazamiento sigue al reloj', 'En la herramienta de paleta y pelota identifica las tres fases en un solo clic de avance.')],
  ),
  'videojuegos/colision': t(
    'Un choque simple compara cajas: si los rectángulos de la pelota y la paleta se enciman, hay colisión. La respuesta es parte de la regla: invertir la velocidad vertical, no borrar la pelota ni teletransportarla sin decirlo.',
    [
      'La caja es una aproximación. Para una pelota redonda y una paleta rectangular basta en este curso. No hace falta física de motores.',
      'La respuesta ocurre en actualizar, no en dibujar. Inviertes vy y, si hace falta, sacas la pelota de la paleta para que el siguiente cuadro no vuelva a detectar el mismo choque y se quede vibrando.',
      'Si las cajas se tocan por un borde exacto, decide si eso cuenta. Escríbelo. «Casi» no es una condición.',
    ],
    [
      ['Caja', 'El rectángulo que envuelve al objeto para la prueba.'],
      ['Respuesta', 'El cambio de estado: velocidad, puntos, vida. El choque sin respuesta no se nota.'],
    ],
    [ej('Pelota bajando, paleta quieta', 'vy es positiva hacia abajo y las cajas se cruzan.', ['Detectas el cruce.', 'vy pasa a negativa: la pelota sube.', 'La colocas justo encima de la paleta para no re-detectar en el mismo punto.'], 'Rebote', 'Sumar un punto puede ser parte de la misma respuesta, si la regla del juego lo dice. No lo sumes dos veces en el mismo cruce.')],
  ),
  'videojuegos/regla': t(
    'Una regla jugable se puede explicar en una frase y se puede fallar de forma visible. «La pelota cae y pierdes una vida» se ve. «El juego es divertido» no es una regla. Si el jugador no puede notar que falló, la regla no está en el programa.',
    [
      'Clara: condición y consecuencia. Si la pelota pasa de cierta y, vida = vida − 1 y la pelota vuelve al centro.',
      'Visible: la vida en pantalla cambia, o la pelota reaparece. Un contador escondido no comunica.',
      'Una regla primero. La segunda se añade cuando la primera ya se puede fallar a propósito. Cinco reglas a la vez no se pueden depurar.',
    ],
    [
      ['Regla', 'Condición observable y efecto en el estado.'],
      ['Fallo visible', 'El jugador ve la consecuencia sin leer el código.'],
    ],
    [ej('La pelota sale por abajo', 'y mayor que el alto de la pantalla.', ['Restas una vida.', 'Repones la pelota arriba, con velocidad hacia abajo.', 'Si la vida llega a 0, el ciclo deja de actualizar y muestra el fin.'], 'Regla visible', 'No añadas potencia, ladrillos y sonido en el mismo paso. La caída tiene que poder probarse sola.')],
  ),
  'videojuegos/estado-j': t(
    'El estado del mundo es el conjunto de variables que bastan para seguir: posición, velocidad, puntos, vidas. Los puntos viven en una variable, no en el texto dibujado. Pausar deja de actualizar y sigue pudiendo dibujar el mismo estado.',
    [
      'Una sola cuenta. Si los puntos se suman en dos variables, se van a desfasar. El dibujo lee esa única variable.',
      'La pausa no reinicia. Copia el estado a un lado solo si vas a ofrecer «reanudar», y no sigas integrando la física mientras tanto.',
      'Guardar la partida es guardar el estado, no una captura. Al cargar, actualizas desde esos números.',
    ],
    [
      ['Estado', 'Los números que determinan el siguiente cuadro, dada la entrada.'],
      ['Pausa', 'Dejar de llamar a actualizar. Dibujar puede repetir el último estado.'],
    ],
    [ej('Sumar un punto', 'La pelota rebotó, según la regla.', ['puntos = puntos + 1, una vez.', 'El texto en pantalla se arma con ese número al dibujar.', 'En pausa, un rebote que ya no se simula no suma otro.'], 'Una sola cuenta', 'Leer el texto de la pantalla para saber el puntaje invierte la dependencia: el texto es salida, no fuente.')],
  ),
  'ia/bfs-ia': t(
    'La búsqueda en anchura explora un mapa por capas, con una cola, y no vuelve a visitar una casilla. Un muro no es casilla vecina. El primer camino que llega a la meta es el más corto en número de pasos, si cada paso cuesta lo mismo.',
    [
      'Metes el inicio. Sacas una casilla y metes sus vecinos libres que no estén visitados. El muro se omite.',
      'Marcar visitado al meter, no al sacar, evita meter la misma casilla dos veces desde dos padres.',
      'Si guardas quién descubrió a cada casilla, reconstruyes el camino al llegar. Sin eso solo sabes que existe.',
    ],
    [
      ['Cola', 'Lo próximo a explorar es lo que lleva más tiempo esperando: la capa actual.'],
      ['Visitado', 'Para no dar vueltas. En una cuadrícula con muros, sin esta marca el algoritmo no termina.'],
    ],
    [ej('Un muro entre tú y la meta', 'La línea recta está bloqueada. Hay un rodeo de una casilla.', ['El vecino del muro no se encola.', 'La capa siguiente incluye el rodeo.', 'Llegas un paso más tarde que si no hubiera muro, y el camino no atraviesa la pared.'], 'Rodeo', 'En la herramienta de búsqueda avanza un nivel y comprueba que el muro no cambia de color como visitado transitable.')],
  ),
  'ia/heuristica': t(
    'Una heurística estima lo que falta, sin ser el costo real. La distancia en línea recta en una cuadrícula con muros es optimista: ignora el muro, así que nunca sobreestima el paso que de verdad darás si pudieras volar. Por eso puede guiar una búsqueda, y por eso sola no es un camino.',
    [
      'Estimación: te dice hacia dónde mirar primero. No sustituye a la cola de vecinos reales.',
      'Si la heurística sobreestima, una búsqueda tipo A* puede dejar de ser óptima. La línea recta, al ignorar muros, no sobreestima el número de pasos: el rodeo será más largo o igual, nunca más corto que la recta.',
      'Codicia pura —ir siempre al vecino con mejor estimación— puede meterse a un callejón. La heurística ordena; no autoriza a cruzar el muro.',
    ],
    [
      ['Heurística', 'Una pista barata. Admisible si no exagera el costo restante.'],
      ['Línea recta', 'En la cuadrícula, |Δx| + |Δy| o la euclidiana. No ve muros.'],
    ],
    [ej('Meta a dos pasos en recta, con muro', 'La heurística dice 2. El rodeo mide 4.', ['La estimación 2 es menor que el costo real 4: no sobreestimó.', 'El algoritmo igual tiene que rodear.', 'Si usaras la estimación como si fuera el camino, chocarías con el muro.'], 'Estimación, no camino', 'Anota los dos números: el de la heurística y el de los pasos que de verdad diste.')],
  ),
  'ia/ejemplos': t(
    'Aprender de ejemplos es ajustar una regla a los casos que te dieron. Si todos los correos de ejemplo son de una persona, la regla describe a esa persona, no «el correo» en abstracto. El modelo no sabe lo que no vio.',
    [
      'Los datos son el límite. Más ejemplos del mismo tipo no amplían el mundo: lo confirman.',
      'No es magia ni comprensión. Es una regularidad de la muestra. Decir que «aprendió a detectar spam» exige ejemplos de spam y de no spam, de más de una fuente.',
      'El informe dice de quién son los ejemplos. Ese es el alcance de la afirmación, igual que en estadística la muestra no es la población.',
    ],
    [
      ['Muestra de entrenamiento', 'Los ejemplos que sí se usaron para ajustar.'],
      ['Sesgo de la muestra', 'Lo que queda fuera deforma la regla. Una sola persona es un sesgo claro.'],
    ],
    [ej('Solo correos de tu bandeja de la escuela', 'Quieres clasificar «correo urgente».', ['La regla verá palabras de tareas y de profesores.', 'Un correo urgente de un banco no se parece.', 'La frase honesta: «separa los avisos de mi escuela en esta bandeja», no «detecta urgencia».'], 'El alcance es la bandeja', 'Añadir cien correos más de la misma bandeja no presenta al banco.')],
  ),
  'ia/neurona': t(
    'Una neurona de juguete suma entradas por sus pesos y compara con un umbral, o pasa la suma por una función. Si el peso de la primera entrada es grande y el de la segunda es casi cero, la primera decide. El ajuste mueve los pesos para que los ejemplos queden del lado que quieres.',
    [
      'Salida antes del umbral: w1·x1 + w2·x2. Con w1 = 10, w2 = 0.1, x1 = 1 y x2 = 1, la suma es 10.1. Casi todo viene de x1.',
      'Cambiar el peso es el aprendizaje de este modelo mínimo. No «entiende» la entrada: multiplica.',
      'Dos ejemplos que piden salidas distintas con las mismas entradas no se pueden satisfacer. El dato contradice, no la neurona.',
    ],
    [
      ['Peso', 'Cuánto cuenta esa entrada. Grande en valor absoluto: cuenta mucho.'],
      ['Suma ponderada', 'El número que la neurona mira antes de decidir.'],
    ],
    [ej('w1 = 0.1 y w2 = 10', 'Las mismas entradas x1 = 1, x2 = 1.', ['Suma: 0.1 + 10 = 10.1, otra vez, pero ahora manda la segunda.', 'Si x2 pasa a 0, la suma cae a 0.1.', 'La primera entrada casi no se nota.'], 'La segunda pesa más', 'No digas que la neurona «prefiere» un tema. Di qué peso es mayor.')],
  ),
  'lab-redes/ipv4-lab': t(
    'Una dirección IPv4 con prefijo /24 tiene 24 bits de red y 8 de host. 192.168.1.20/24 vive en la red 192.168.1.0. Los hosts útiles van de .1 a .254: 254 direcciones, porque .0 nombra la red y .255 es la difusión de esa red.',
    [
      'La máscara /24 es 255.255.255.0. Al aplicar AND con la dirección obtienes la red.',
      'Compruebas en la mesa o en la herramienta: la dirección de red, la máscara y un host. 192.168.1.20 y 192.168.1.21 se hablan directo. 192.168.2.20 ya es otra red.',
      'No cuentes 256 útiles. Los dos extremos de este prefijo están reservados en el uso clásico de una red local.',
    ],
    [
      ['Prefijo', 'Cuántos bits identifican la red. /24 deja 8 para el host.'],
      ['Dirección de red', 'Los bits de host en cero. Aquí, 192.168.1.0.'],
    ],
    [ej('10.0.0.5/24', 'Otro número, el mismo prefijo.', ['Red: 10.0.0.0.', 'Difusión: 10.0.0.255.', 'Útiles: 254, de .1 a .254. El .5 es un host de esa red.'], '254 direcciones útiles', 'Cambia el prefijo a /25 y el conteo se parte a la mitad. El /24 del tema no se reutiliza sin mirar la máscara.')],
  ),
  'lab-redes/ping': t(
    'Ping prueba si hay respuesta ICMP hasta esa dirección. Si la puerta de enlace contesta, el tramo hasta tu router vive. Si no contesta, el fallo está en el cable, la IP, la máscara o el propio router. Ping no dice que el sitio web funcione: no habla HTTP.',
    [
      'Qué dice: ida y vuelta hasta esa IP, y un tiempo. Qué no dice: que el DNS resuelva, que el puerto 443 esté abierto, que la página exista.',
      'Ping a la puerta de enlace aísla el primer tramo. Si ese falla, no tiene caso culpar al servidor lejano.',
      'Un firewall puede tragarse el ICMP y el host estar bien para TCP. «No hubo ping» no es «está apagado» sin ese contexto. En el laboratorio de clase, si el router debe contestar, la ausencia sí señala el tramo.',
    ],
    [
      ['Puerta de enlace', 'El router de tu red. La primera IP que debería contestar fuera de tu máquina.'],
      ['Tramo', 'El pedazo del camino que esa prueba aísla.'],
    ],
    [ej('La puerta contesta y la IP pública no', 'Dos ping distintos.', ['El cable y tu IP local sirven: llegaste al router.', 'De ahí hacia afuera hay otro fallo: ruta, DNS no entra en esta prueba, o el destino no responde ICMP.', 'Anotas los dos resultados. No escribes «no hay internet» como única frase.'], 'Aíslas el tramo', 'El siguiente experimento, si toca, es otro destino o otro protocolo, no repetir el mismo ping diez veces.')],
  ),
  'lab-redes/trama': t(
    'La trama es el sobre de la capa de enlace, en tu red local, con direcciones físicas. El paquete IP va dentro y puede saltar a otra red si el destino no es local. Un ping a otra red sale en una trama hacia la puerta de enlace, no hacia la dirección física del destino lejano, que tu máquina no conoce.',
    [
      'En la misma red, la trama va dirigida al destino. En otra red, la trama va dirigida al router y el paquete IP conserva la IP del destino final.',
      'Son dos capas. Romper el cable impide la trama. Una IP mal puesta impide que el paquete tenga sentido aunque la trama llegue al router.',
      'El ping de ida es un paquete ICMP dentro de IP, dentro de una trama. Ver «dos capas» es no mezclar la MAC del router con la IP del servidor.',
    ],
    [
      ['Trama', 'Unidad de la capa de enlace. Vive en un segmento local.'],
      ['Paquete', 'Unidad IP. Su dirección de destino no cambia en cada salto; la trama sí se reescribe.'],
    ],
    [ej('Ping a otra red', 'Tu IP es 192.168.1.20/24 y el destino es 8.8.8.8.', ['El destino no está en 192.168.1.0/24.', 'La trama se dirige a la MAC de la puerta de enlace.', 'El paquete IP dice destino 8.8.8.8. El router armará la trama siguiente.'], 'Dos capas, dos direcciones', 'Si la trama intentara una MAC «de 8.8.8.8», el modelo estaría mal contado.')],
  ),
  'lab-redes/puerto': t(
    'El puerto distingue conversaciones en la misma IP. Dos pestañas al mismo sitio son dos conexiones TCP, con puertos efímeros distintos en tu máquina y el mismo puerto de destino, 443 si es HTTPS. La IP sola no separa las pestañas.',
    [
      '80 y 443 son puertos bien conocidos del servidor: HTTP y HTTPS. El navegador elige 443 cuando la URL es https.',
      'Tu puerto de origen es alto y temporal. Por eso las dos pestañas no se confunden en el regreso: la respuesta vuelve al par (IP, puerto) correcto.',
      'Un firewall que cierra 443 impide la página aunque el ping a la IP funcione. Ping no usa 443.',
    ],
    [
      ['Puerto', 'Número de 16 bits que identifica la aplicación en el transporte.'],
      ['Conexión', 'El cuádruplo: IP y puerto de cada lado. Dos pestañas difieren en el puerto local.'],
    ],
    [ej('HTTP plano contra HTTPS', 'La misma IP de servidor.', ['Puerto 80: HTTP, sin el cifrado de TLS.', 'Puerto 443: HTTPS.', 'Abrir el 80 no abre el 443. Son puertas distintas.'], 'Varias conversaciones, o ninguna, según el puerto', 'En el laboratorio anotas IP y puerto. La IP sola deja el informe a medias.')],
  ),
  'redes/osi-t': t(
    'OSI es un modelo de siete capas para nombrar de qué estás hablando. TCP/IP es la familia que de verdad corre en internet, más compacta. Si una página no carga y el ping a la IP sí, el problema no es el enlace ni la IP: está más arriba, en el nombre, en el transporte o en la aplicación.',
    [
      'De abajo hacia arriba, en la forma en que este curso las usa: enlace, red (IP), transporte (TCP o UDP), aplicación (HTTP, DNS). OSI detalla más; para aislar un fallo bastan estas.',
      'Ping usa ICMP, al lado de IP. Que funcione dice que la red alcanza esa IP. No dice que el puerto 443 acepte ni que el DNS haya resuelto el nombre.',
      'Aíslas la capa con una prueba que solo mueva esa capa. Primero IP, luego nombre, luego puerto.',
    ],
    [
      ['Capa', 'Un nivel de responsabilidad. Mezclarlas en una frase confunde el arreglo.'],
      ['Aislar', 'Una prueba que falla o pasa en un solo nivel.'],
    ],
    [ej('El nombre no resuelve y la IP sí abre', 'Ping a la IP funciona. El navegador con el nombre, no.', ['La red y, si probaste el puerto, quizá el transporte, viven.', 'Falla DNS, que es aplicación.', 'No cambies el cable: el cable ya demostró que la IP viaja.'], 'Aíslas la capa', 'Arreglar «el internet» no es un procedimiento. Arreglar el resolutor sí puede serlo.')],
  ),
  'redes/ip': t(
    'Una dirección IP identifica un punto en una red, junto con el prefijo que dice qué parte es red y qué parte es host. IPv6 escribe 128 bits en hexadecimal, con ceros comprimidos. 2001:db8:0:1::/64 usa el prefijo de documentación y un /64, el tamaño habitual de una red local en IPv6.',
    [
      'El :: sustituye una sola racha de ceros. No puedes poner dos :: en la misma dirección.',
      '/64 deja 64 bits para el host. No se cuenta como el /24 de IPv4: la máscara y el número de bits se leen del prefijo escrito.',
      '2001:db8::/32 es el bloque de documentación. No lo anuncies en internet como si fuera tuyo. Sirve para ejemplos, como el de este tema.',
    ],
    [
      ['Prefijo', 'Los bits de red. En el ejemplo, 64.'],
      ['Compresión', ':: representa ceros contiguos, una vez.'],
    ],
    [ej('2001:db8:0:1::5/64', 'Un host de esa red.', ['La red es 2001:db8:0:1::/64.', 'El host es el 5 en los últimos bits.', 'Otro host 2001:db8:0:2::5 ya es otra red /64, porque el cuarto grupo cambió.'], 'Prefijo /64', 'Expandir los ceros a mano y volver a comprimir tiene que dar la misma cadena. Si no, el :: estaba mal puesto.')],
  ),
  'redes/tcp': t(
    'TCP es un transporte orientado a conexión: numera los bytes, pide acuses y retransmite lo que no se acusó. Si se pierde un segmento, el emisor lo manda otra vez. El puerto identifica qué aplicación de esa IP recibe el flujo.',
    [
      'La conexión empieza con un apretón de manos. Sin eso no hay flujo de datos de TCP.',
      'La pérdida no se ignora: hay retransmisión. Por eso una página puede tardar en vez de llegar a medias sin avisar, aunque la aplicación igual puede fallar si el tiempo se agota.',
      'UDP no hace esto. Si el tema dice TCP, no describas «se pierde y ya». Describe el reenvío.',
    ],
    [
      ['Segmento', 'El trozo de TCP. Lleva puertos y números de secuencia.'],
      ['Retransmisión', 'Volver a enviar lo que no fue acusado.'],
    ],
    [ej('Se pierde el segundo segmento', 'El primero sí llegó y fue acusado.', ['El emisor espera el acuse del segundo.', 'Al vencer el tiempo, reenvía ese segmento.', 'El receptor lo coloca en orden gracias al número de secuencia.'], 'Retransmisión', 'La aplicación ve el flujo completo, más tarde. No ve el hueco, salvo que la conexión se caiga.')],
  ),
  'redes/dns-t': t(
    'DNS traduce un nombre a una dirección. Si el nombre no abre y la IP sí, el fallo está en esa traducción o en la caché que guardó una respuesta vieja, no en el cable. El navegador pregunta a un resolutor; el resolutor pregunta, si hace falta, a los servidores del dominio.',
    [
      'La caché acelera y también miente durante su TTL. Una IP que cambió puede seguir vieja en tu máquina hasta que el tiempo se cumple.',
      'El nombre y la IP son capas distintas. Pegar la IP en el navegador salta DNS a propósito: es una prueba, no la forma normal de publicar un sitio.',
      'Un nombre puede tener varias IP. «La» dirección no siempre es única. El tema de esta aula basta con: si el nombre falla y la IP no, mira DNS.',
    ],
    [
      ['Resolución', 'El proceso de obtener una IP a partir del nombre.'],
      ['Caché', 'Una respuesta guardada. Tiene caducidad.'],
    ],
    [ej('Cambiaste la IP del servidor y el nombre sigue yendo a la vieja', 'El ping a la IP nueva funciona. El nombre, no.', ['La caché o el registro DNS aún apuntan a la anterior.', 'Esperar el TTL o limpiar la caché local es el experimento.', 'Cambiar el cable no actualiza el registro.'], 'DNS', 'Anota las dos IP: la que el nombre devuelve y la que tú crees correcta. Si coinciden, el fallo ya no es DNS.')],
  ),
  'selectos/hash': t(
    'Un hash criptográfico resume un mensaje en una huella de tamaño fijo. La avalancha: cambiar una letra cambia la huella por completo, no «un poquito». No recuperas el texto desde la huella. Sirve para detectar que un archivo cambió, no para esconderlo de quien pueda probar candidatos.',
    [
      'Dos textos que difieren en una letra tienen que verse como huellas sin relación. Si se parecen, no estás viendo un hash criptográfico de verdad.',
      'La misma entrada da la misma huella. Eso permite comprobar un archivo: calculas de nuevo y comparas.',
      'No es cifrado. No hay llave para «deshacer». Quien adivine el texto corto puede probarlo y ver si la huella coincide.',
    ],
    [
      ['Huella', 'La salida del hash. Mucho más corta que un archivo largo, y de longitud fija en los algoritmos habituales.'],
      ['Avalancha', 'Un cambio mínimo de la entrada revuelve toda la salida.'],
    ],
    [ej('«hola» y «holb»', 'Una letra de diferencia.', ['Calculas las dos huellas en la herramienta de la materia.', 'No compartes un prefijo largo.', 'Guardar solo la huella no te deja leer el saludo de vuelta.'], 'Huellas distintas', 'Si la herramienta muestra parecido visual, revisa que no estés viendo un checksum débil de juguete sin querer. El de la página de seguridad está pensado para que el cambio se note entero.')],
  ),
  'selectos/ia-entrega': t(
    'Un modelo de lenguaje predice texto. Puede decir que 2+3*4 es 20 porque junta tokens, no porque haya ejecutado la precedencia. En una entrega, tú verificas el número y puedes explicar el procedimiento. Si no puedes, no es tu solución.',
    [
      'La precedencia: 3*4 es 12, más 2 es 14. 20 sería (2+3)*4. El modelo eligió una lectura plausible y falsa.',
      'Verificar es rehacer la cuenta o correr el código. No es «me late». El dato que invente sobre una cita o una URL se comprueba en la fuente real, que en esta aula ya está en las lecturas.',
      'Pegar la respuesta del modelo como propia, sin poder trazarla, falla el criterio de autoría del curso. Puedes usarlo para preguntar, y la entrega lleva tu procedimiento.',
    ],
    [
      ['Predicción', 'El siguiente trozo probable. No es una calculadora ni una fuente.'],
      ['Verificación', 'Rehacer el paso decisivo tú, con una cuenta o con el programa.'],
    ],
    [ej('2+3*4', 'El modelo dice 20.', ['Multiplicas primero: 3*4 = 12.', 'Sumas: 2+12 = 14.', 'Entregas 14 y el orden de las operaciones. El 20 queda como ejemplo de por qué se verifica.'], '14', 'Si el enunciado pedía paréntesis (2+3)*4, entonces sí es 20, y lo escribes así. El modelo no sustituye la lectura del enunciado.')],
  ),
  'selectos/actualiza': t(
    'Actualizar una librería con un fallo conocido cierra una puerta que ya está descrita en público. El parche se prueba: la prueba del proyecto tiene que seguir pasando. No actualizar «porque ahorita jala» deja el fallo abierto.',
    [
      'Lees el aviso: qué versiones y qué condición. Si tu versión está en la lista, te toca.',
      'Actualizas en una rama, corres las pruebas y miras el changelog por cambios que rompan tu uso.',
      'Si la prueba falla por un cambio honesto de la librería, adaptas tu código. Eso también es cerrar el fallo, no quedarte en la versión vulnerable.',
    ],
    [
      ['Parche', 'La versión que corrige el fallo anunciado.'],
      ['Fallo conocido', 'Uno que ya tiene descripción pública. Seguir con él es una decisión, y se nota.'],
    ],
    [ej('El aviso nombra la versión que usas', 'La siguiente versión corrige el fallo.', ['Creas la rama y subes la versión.', 'Corre la prueba de la materia o del proyecto.', 'Si pasa, ese es el commit. El fallo conocido deja de estar en el árbol.'], 'El fallo conocido se cierra', 'Ignorar el aviso porque «es de desarrollo» no cambia que la librería esté en el proyecto.')],
  ),
  'selectos/minimo-priv': t(
    'El privilegio mínimo da a la cuenta o al token solo lo necesario para la tarea. Una app de notas no necesita ser administrador de la máquina. Si la app falla o la engañan, el daño cabe en las notas, no en todo el sistema.',
    [
      'La cuenta de ejecución no es tu cuenta personal de administrador. Se crea una con permiso de escribir su carpeta y nada más.',
      'El token de un servicio lleva los alcances justos. Un token que puede borrar la base, puesto en una app que solo lee, sobra.',
      'Cuando algo «no jala», ampliar a administrador esconde el permiso que faltaba y deja la puerta abierta. Se añade el permiso concreto.',
    ],
    [
      ['Cuenta de servicio', 'La identidad con la que corre el programa, distinta de la tuya.'],
      ['Alcance', 'La lista corta de lo que el token puede hacer.'],
    ],
    [ej('La app de notas pide permiso de administrador', 'Solo guarda texto en su carpeta.', ['Ese permiso no hace falta para escribir un archivo propio.', 'Se rechaza y se deja el permiso de esa carpeta.', 'Si más adelante hace falta leer el reloj del sistema, se pide eso, no el admin.'], 'Menos daño si falla', '«Así es más fácil en mi laptop» no es el requisito. El requisito es guardar notas.')],
  ),
};
