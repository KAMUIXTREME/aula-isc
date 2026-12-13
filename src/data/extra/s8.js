const t = (intro, desarrollo, conceptos, ejemplos) => ({ intro, desarrollo, conceptos, ejemplos });
const ej = (titulo, enunciado, pasos, resultado, comentario) => ({ titulo, enunciado, pasos, resultado, comentario });

export const s8 = {
  'ml/recta-ml': t(
    'La regresión lineal busca una recta y = mx + b que se acerque a los puntos. Con (1, 2) y (3, 4), la pendiente entre ellos es (4−2)/(3−1) = 1, y la recta y = x + 1 pasa por los dos. El error en esos puntos es cero. Con más puntos, casi nunca será cero: se minimiza la suma de errores al cuadrado.',
    [
      'm es la pendiente y b el cruce con el eje. No son «el modelo» en abstracto: son dos números.',
      'El error de un punto es la diferencia vertical, observado menos predicho. Se eleva al cuadrado para que fallar por arriba o por abajo cueste, y para que un error grande pese más.',
      'Pasar exactamente por dos puntos no demuestra que la recta sirva para un tercero. Ese tercero es el que hay que apartar, y es el tema siguiente.',
    ],
    [
      ['Pendiente', 'Cuánto sube y cuando x aumenta una unidad.'],
      ['Error cuadrático', 'La suma de (y − ŷ)². Es la cuenta que el ajuste intenta bajar.'],
    ],
    [ej('Tres puntos, la recta no puede con todos', 'Puntos (0, 0), (1, 0) y (2, 2).', ['Una recta que pase por (0, 0) y (2, 2) es y = x.', 'En x = 1 predice 1, y el dato es 0. Error −1, cuadrado 1.', 'El ajuste de mínimos cuadrados puede mover la recta para bajar esa suma; no va a dejar los tres errores en cero.'], 'Hay error residual', 'En la herramienta de regresión coloca estos puntos y mira que la recta no los atraviesa a todos.')],
  ),
  'ml/grad': t(
    'El descenso de gradiente mueve los parámetros en contra del gradiente del error, un paso a la vez. Si empiezas con m = 0 y los puntos suben, el error empuja m hacia arriba. El tamaño del paso decide si te acercas o si das bandazos.',
    [
      'El gradiente dice la dirección en la que el error crece. Caminas al revés.',
      'Un paso enorme puede cruzar el mínimo y quedar peor. Un paso diminuto se acerca tan lento que parece detenido. En clase se prueba un paso y se mira si el error bajó.',
      'Parar es una decisión: cuando el error ya casi no cambia, o cuando llegaste al número de pasos que fijaste. No existe el «ya quedó perfecto» solo porque la animación se ve suave.',
    ],
    [
      ['Paso', 'Cuánto se mueven m y b en una iteración. También se llama tasa.'],
      ['Descenso', 'Moverse hacia donde el error baja, no hacia donde la recta «se ve bien».'],
    ],
    [ej('Un paso que sí baja el error', 'Empiezas en m = 0, b = 0, puntos (1, 2) y (3, 4). La recta ideal es y = x + 1.', ['Con m = 0 y b = 0 predices 0 en los dos. Los errores son grandes y positivos en y.', 'Un paso moderado sube m y b.', 'El error cuadrático de después es menor que el de antes. Si no lo es, el paso era demasiado grande o el signo estaba al revés.'], 'Se acerca', 'Anota el error antes y después. «Se vio mejor» no es la medición.')],
  ),
  'ml/aparte': t(
    'Los datos con los que ajustas la recta no sirven para presumir el error. Apartas un pedazo antes de mover m y b. Con 10 ejemplos, dejas 2 sin tocar. Entrenas con 8 y mides el error en los 2. Esa es una prueba honesta, chica pero honesta.',
    [
      'Si eliges los 2 después de ver que «le atinó», ya no están apartados: los elegiste para que se viera bien.',
      'El error de entrenamiento puede ser casi cero y el de los apartados, alto. Ese hueco es el síntoma de haber memorizado, no de haber aprendido una regla que viaja.',
      'Con solo 2 de prueba, el número es ruidoso. Aun así es mejor que reportar el error de los 10. Si puedes, repites el corte; si no, al menos no mientes con el de entrenamiento.',
    ],
    [
      ['Entrenamiento', 'Los ejemplos que sí mueven los parámetros.'],
      ['Prueba', 'Los que no se usaron para mover nada. Ahí se mide.'],
    ],
    [ej('10 puntos, apartas 2 al azar antes de ajustar', 'Los 2 quedan en un sobre.', ['Ajustas m y b con los otros 8.', 'Predices los 2 y anotas el error.', 'No vuelves a correr el descenso para «mejorar» esos 2. Si lo haces, ya contaminaste la prueba.'], 'Prueba honesta', 'Reportar solo el error de los 8 es el número fácil. El tema pide el de los 2.')],
  ),
  'ml/sesgo-ml': t(
    'El sesgo aquí es el de la muestra: si solo hay correos de una persona, la recta o el clasificador describe a esa persona. Hay que decirlo en el informe. No se cura con más épocas de entrenamiento sobre los mismos correos.',
    [
      'La muestra es el límite de la afirmación. «Predice el correo» es falso; «separa los de esta bandeja» puede ser cierto.',
      'Más datos de la misma fuente refuerzan el sesgo. Hacen falta ejemplos de lo que quedó fuera, o una frase que reconozca el hueco.',
      'Decirlo no es un adorno ético al final: cambia qué botón te atreves a poner en el producto.',
    ],
    [
      ['Sesgo de muestra', 'Lo que el conjunto de ejemplos deja fuera de forma sistemática.'],
      ['Alcance escrito', 'La frase que dice para quién vale el modelo y para quién no.'],
    ],
    [ej('Solo correos de una persona', 'El modelo separa bien esa bandeja.', ['No lo pruebas con un banco, un hospital o tu otro compañero: no están en los datos.', 'El informe dice: «entrenado con una bandeja personal; no se afirma nada fuera de ella».', 'El producto no gana un botón de «clasifica cualquier correo».'], 'Límite escrito', 'Entrenar más tiempo baja el error de esa bandeja y no inventa a las personas que faltan.')],
  ),
  'nube/map': t(
    'Map aplica una función a cada pedazo y emite pares. Reduce junta los pares de la misma clave y los agrega. En «la red la red», map emite (la, 1) dos veces y (red, 1) dos veces. Reduce suma: la cuenta 2 y red cuenta 2. El orden de los pares puede cambiar; las cuentas, no.',
    [
      'Map no suma. Solo parte. Si sumas dentro del map, estás adelantando el trabajo del reduce y te cuesta partir en máquinas distintas.',
      'Reduce ve todos los valores de una clave. Suma, o lo que la operación diga. Contar es sumar unos.',
      'El texto se puede partir en dos máquinas: una ve «la red» y la otra «la red». Cada una emite sus pares. El reduce de «la» recibe dos unos venga de donde venga.',
    ],
    [
      ['Map', 'De un trozo, cero o más pares clave-valor.'],
      ['Reduce', 'De una clave y su lista de valores, un agregado.'],
    ],
    [ej('«la red la»', 'Tres palabras.', ['Map: (la, 1), (red, 1), (la, 1).', 'Reduce de la: 1+1 = 2. Reduce de red: 1.', 'Si una máquina vio solo el primer «la» y la otra el resto, el reduce de «la» igual recibe dos unos.'], 'la: 2, red: 1', 'En la herramienta pega la frase del tema y la de este ejemplo. El conteo no depende del orden en que se listen los pares.')],
  ),
  'nube/imagen': t(
    'Una imagen de contenedor es el sistema de archivos con el que arranca el proceso. La configuración que cambia por entorno —y sobre todo la clave— no va horneada en la imagen. Va fuera, inyectada al correr. Si la clave está en la imagen, quien se baje la imagen se la lleva, y rotarla obliga a reconstruir.',
    [
      'La imagen se puede publicar y reutilizar. Por eso no es lugar de secretos.',
      'Al escalar, arrancas varias copias de la misma imagen. La clave llega por el entorno de cada arranque, no porque cada copia tenga la suya compilada.',
      'Un valor de ejemplo para desarrollo se marca como ejemplo. La clave real no se commitea «para que en la demo jale».',
    ],
    [
      ['Imagen', 'La plantilla inmutable del sistema de archivos. Se construye, se versiona, se arranca muchas veces.'],
      ['Configuración', 'Lo que cambia por entorno. Se inyecta al correr.'],
    ],
    [ej('La clave dentro del Dockerfile', 'Quedó en una capa de la imagen.', ['Quien tiene la imagen puede leer la capa.', 'Sacas la clave a una variable de entorno.', 'Reconstruyes la imagen sin esa capa y rotas la clave, porque la vieja ya viajó.'], 'Secreto fuera', 'Borrar la línea en un commit nuevo de la imagen no borra las copias que ya se bajaron.')],
  ),
  'nube/apagar': t(
    'Lo que dejas encendido se cobra, aunque ya no lo uses. Una práctica de una tarde incluye, en el plan, apagar o borrar la máquina al terminar. «Luego lo quito» es la forma en que una cuenta de estudiante sigue gastando el fin de semana.',
    [
      'Antes de crear el recurso, sabes cómo se borra. Si no sabes, no lo creas en una cuenta real.',
      'Borrar es distinto de apagar en algunos servicios: lo apagado a veces sigue guardando el disco y el disco cobra. Lees qué detuviste.',
      'El recurso de la práctica tiene fin: la hora en la que lo destruyes, escrita en la bitácora.',
    ],
    [
      ['Recurso', 'Máquina, disco, dirección. Algo con costo y con nombre.'],
      ['Fin', 'El momento en que deja de existir, no solo en que dejas de mirarlo.'],
    ],
    [ej('Práctica de una tarde', 'Levantaste una máquina a las 16:00.', ['Anotas el nombre del recurso.', 'A las 19:00, al cerrar el informe, lo borras y confirmas que la lista queda vacía.', 'Si solo cerraste la laptop, la máquina sigue.'], 'Recurso con fin', 'Una captura de la lista vacía en la bitácora vale más que la promesa.')],
  ),
  'nube/region': t(
    'Los datos viven en un lugar físico, aunque la consola diga «la nube». Un respaldo en el mismo disco que los datos no es respaldo: si el disco muere, mueren los dos. Hacen falta dos lugares, y de preferencia dos fallos distintos.',
    [
      'La región o la zona es parte del diseño. Dos copias en la misma máquina comparten la fuente de poder y el disco.',
      'La copia tiene que poder restaurarse. Un archivo que nunca probaste abrir no es un respaldo comprobado.',
      'La ley y la política de la escuela pueden decir en qué país puede estar el dato. «Donde esté más barato» no es la única restricción.',
    ],
    [
      ['Lugar', 'Región, zona o disco concreto. Se puede nombrar.'],
      ['Copia independiente', 'Sobrevive al fallo del lugar original.'],
    ],
    [ej('Respaldo en el mismo disco', 'El original está en /datos y la copia en /datos/backup.', ['Si el disco falla, se van los dos directorios.', 'La copia va a otro disco o a otro servicio.', 'Restauras un archivo de prueba desde ese otro lugar, una vez, para saber que se puede.'], 'Dos lugares', 'Renombrar la carpeta a «backup» no crea un segundo lugar.')],
  ),
  'gestion/critica': t(
    'La ruta crítica es el camino más largo de tareas dependientes. Su duración es la del proyecto. A dura 3, C depende de A y dura 4, D espera a C: el camino A-C-D no puede empezar C antes de que A termine. Si D dura 2, el largo es 3+4+2 = 9, y C está en la ruta porque alargarla alarga el fin.',
    [
      'La holgura es lo que una tarea puede retrasarse sin mover la fecha final. En la ruta crítica la holgura es cero.',
      'Una tarea fuera de la ruta puede tener holgura. Retrasarla más que esa holgura crea una ruta crítica nueva.',
      'No sumes todas las tareas: las que van en paralelo no se suman entre sí. Se suma el camino, y te quedas con el mayor.',
    ],
    [
      ['Ruta crítica', 'El camino de dependencias más largo. Marca la duración del proyecto.'],
      ['Holgura', 'Margen antes de afectar el fin. Cero en la crítica.'],
    ],
    [ej('B en paralelo con A', 'B dura 2 y no depende de nadie. A dura 3, C depende de A y dura 4, D depende de C y dura 2. El fin también espera a B.', ['Camino A-C-D: 3+4+2 = 9.', 'Camino B: 2.', 'Manda el 9. B tiene holgura. C sigue en la ruta crítica.'], 'C está en la ruta', 'Acortar B no adelanta el proyecto. Acortar C, sí.')],
  ),
  'gestion/alcance-g': t(
    'El alcance de esta entrega es una lista. Lo que no está en ella no entra. Si a medias piden exportar a PDF, se anota como pendiente o se agrega con su prueba, y se dice qué sale para hacerle lugar. La decisión queda visible.',
    [
      'La lista se puede señalar. «Lo que platiqué con alguien» no es un ítem.',
      'Un cambio toca la lista y la prueba. El código solo es la tercera pieza, no la única.',
      'Si el pedido no cabe en una frase, son dos pedidos. Uno puede entrar y el otro no.',
    ],
    [
      ['Lista de alcance', 'Lo que esta entrega incluye, escrito.'],
      ['Cambio controlado', 'Entra con prueba o se queda pendiente. No hay tercera vía silenciosa.'],
    ],
    [ej('Piden el PDF y también el modo de impresión', 'Son dos frases.', ['PDF: se evalúa si cabe, con una prueba de «descarga un archivo».', 'Impresión: otro ítem. Puede quedar pendiente aunque el PDF entre.', 'Las dos decisiones se escriben. No se implementan «de una vez» porque suenan parecidas.'], 'Decisión visible', 'El tema de ingeniería de software ya vio este corte. Aquí se suma el calendario: meter los dos mueve la ruta crítica.')],
  ),
  'gestion/hecho': t(
    'Terminado significa que se cumple una lista común: el caso funciona, la prueba pasa, el README dice cómo verlo, nadie debe datos ajenos en el ejemplo. «Ya lo programé» no está en la lista. Si falta la prueba, falta un requisito, no un detalle.',
    [
      'La lista se acuerda antes, no el día de la entrega. Si cada quien tiene la suya, el equipo no puede decir que acabó.',
      'Común quiere decir que quien revisa usa la misma lista que quien construye.',
      'Un ítem falso —«probado» sin prueba— se nota al pedir el comando. Por eso el ítem es el comando, no el adjetivo.',
    ],
    [
      ['Definición de terminado', 'La lista que cierra una tarea. Mientras falte un ítem, la tarea sigue abierta.'],
      ['Requisito de cierre', 'Cada ítem de esa lista. La prueba es uno de ellos.'],
    ],
    [ej('Falta la prueba de sumaHasta(0)', 'El caso feliz ya corre.', ['La definición incluye el borde.', 'La tarea no está terminada.', 'Se escribe la prueba, pasa, y entonces se mueve la tarjeta.'], 'Falta un requisito', 'Mover la tarjeta a «hecho» para la foto del tablero no cambia la definición.')],
  ),
  'gestion/riesgo': t(
    'Un riesgo se nombra, se dice qué lo dispara y qué harás si ocurre. «Solo corre en mi laptop» es un riesgo de la entrega: si tú faltas o la máquina falla, nadie corre el proyecto. Mitigar es dejar el comando en el README y probarlo en otra máquina, o en la de un compañero, antes del día.',
    [
      'Nombrarlo en una frase evita el riesgo fantasma («algo puede salir mal»).',
      'Mitigar es una acción de ahora. «Ya veremos» no baja el riesgo.',
      'El riesgo que ya ocurrió es un problema, y se atiende distinto. La lista de riesgos es para lo que todavía no pasa.',
    ],
    [
      ['Riesgo', 'Un hecho futuro posible, con efecto en la entrega.'],
      ['Mitigación', 'Lo que haces antes para que el efecto sea menor o no llegue.'],
    ],
    [ej('Solo corre en tu laptop', 'El README no tiene versión ni comando.', ['Lo escribes hoy.', 'Un compañero lo clona y lo corre.', 'Si en su máquina falta una dependencia, se anota en el README, no se espera al viernes.'], 'Riesgo bajado', 'Seguir siendo la única persona que puede ejecutarlo deja el riesgo igual de alto.')],
  ),
  'innovacion/chico': t(
    'Lo más chico que enseña es la porción mínima con la que una persona real puede completar una tarea y tú puedes ver si la completa. «Guardar el avance y ya» enseña si alguien vuelve a abrir el tema. Un plan de veinte páginas antes del primer guardado no enseña eso.',
    [
      'El corte incluye la tarea entera en miniatura: guardar y recuperar. A medias, un botón que no persiste, no enseña.',
      'Aprender es observar el resultado, no celebrar que se programó. Si nadie regresa, aprendiste eso.',
      'Lo que sobra —exportar, compartir, puntajes— espera a que el guardado muestre que importa.',
    ],
    [
      ['Corte mínimo', 'La tarea completa más pequeña, no la mitad de una pantalla.'],
      ['Señal', 'Lo que vas a mirar para decidir si sigues. Se elige antes de construir.'],
    ],
    [ej('Guardar el avance', 'Nada más en esta vuelta.', ['La persona marca un tema y, al recargar, sigue marcado.', 'Eso es la tarea completa.', 'PDF, cuentas y ranking no entran en esta vuelta.'], 'Una tarea completa', 'Un botón Guardar que olvida al recargar no es el corte: no se puede aprender de él más que el fallo, y ese fallo se arregla antes de llamarlo experimento.')],
  ),
  'innovacion/tablero': t(
    'El tablero tiene pocas columnas —por hacer, en curso, hecho— y un límite de tarjetas en curso. Cinco en curso, si el límite es dos, esconden el trabajo. El resto vuelve a por hacer hasta que haya espacio. Mover una tarjeta es decir en qué estado está, no decorar.',
    [
      'Tres columnas bastan para una práctica. Más columnas simulan progreso que no existe.',
      'El límite fuerza a terminar antes de abrir. Sin límite, todo está «en curso» y nada termina.',
      'La tarjeta dice la tarea comprobable. «Investigar» no se puede mover a hecho con un criterio. «README con el comando» sí.',
    ],
    [
      ['En curso', 'Lo que de verdad está abierto. Pocas cosas.'],
      ['Límite', 'El máximo de tarjetas en esa columna. Al pasarlo, se devuelven.'],
    ],
    [ej('Cinco tarjetas en curso y límite de dos', 'El equipo abrió de más.', ['Se eligen las dos que se pueden terminar esta semana.', 'Las otras tres vuelven a por hacer.', 'No se abre una sexta.'], 'El resto vuelve a por hacer', 'En la herramienta de tablero mueve una y deja las demás quietas. El tablero es el acuerdo, no la lista de deseos.')],
  ),
  'innovacion/numero': t(
    'Un número, definido antes, dice si el corte funcionó. «5 de 8 terminan el guardado» es un número. «Les gustó» no lo es. Se mide igual antes y después, con la misma definición de «terminan».',
    [
      'Antes: cuántos de 8 podían recuperar el avance. Si era 0 de 8, el después se compara con 0.',
      'Después: 5 de 8. No escondas los 3. Son parte del número.',
      'La definición: «recarga la página y el tema sigue marcado», no «dijo que sí en una charla».',
    ],
    [
      ['Numerador y denominador', 'Los dos. 5 sin el 8 no se interpreta.'],
      ['Misma definición', 'El criterio no cambia entre el antes y el después para hacer ver el resultado.'],
    ],
    [ej('Antes 1 de 8, después 5 de 8', 'La tarea es recuperar el avance al recargar.', ['El salto es de 1 a 5, no «de poco a mucho».', 'Siguen 3 sin lograrlo. El informe los cuenta.', 'No cambies la pregunta a «¿te gustó?» para subir el número.'], '5 de 8', 'Si el denominador cambia porque tres personas se fueron, se dice. No se recalcula en silencio como 5 de 5.')],
  ),
  'innovacion/no-grande': t(
    'Si nadie guarda, agrandar el proyecto —más pantallas, más cuentas, un video— escala el fracaso. Se para, se mira el número y se cambia el corte o se abandona la idea. El costo de seguir crece con cada semana que construyes encima de un uso que no ocurrió.',
    [
      'Parar no es tirar el aprendizaje. El aprendizaje es que, con esta tarea, 0 de 8 guardaron.',
      'El siguiente corte puede ser más chico o distinto, no más grande. Quizá el guardado está escondido, y el arreglo es mostrarlo, no añadir un foro.',
      'Escalar sería contratar, publicar, añadir semestres enteros de función. Eso multiplica un cero.',
    ],
    [
      ['Parar', 'No construir la siguiente capa hasta entender el número.'],
      ['Escalar el fracaso', 'Poner más recursos sobre una señal negativa.'],
    ],
    [ej('0 de 8 guardan', 'El botón existe y nadie vuelve.', ['No añades exportación ni cuentas.', 'Preguntas, con la tarea enfrente, en qué paso se fueron. Puede ser que el botón no se ve.', 'El siguiente cambio es uno, chico, y se vuelve a medir.'], 'El corte se revisa', 'Un plan de «fase 2» escrito esa misma noche es la forma educada de no parar.')],
  ),
  'vanguardia/llm': t(
    'Un modelo de lenguaje predice el siguiente trozo de texto. Puede decir que 2+3*4 es 20. La cuenta con precedencia es 14. En 2026 eso ya aparece en el trabajo diario: se usa para borradores y se verifica lo que se entrega. No es una fuente ni una calculadora.',
    [
      'Predice lo probable, no lo verdadero. Una frase bien formada puede ser falsa.',
      'Verificar es rehacer el paso que importa: la cuenta, el código, la cita en el libro que sí está en las lecturas.',
      'Si no puedes explicar el resultado, no lo entregas como tuyo. Preguntarle al modelo está bien; firmar su salida sin mirarla, no.',
    ],
    [
      ['Predicción', 'Continuación probable. Se juzga con una comprobación externa.'],
      ['Verificación', 'Tu cuenta o tu ejecución, no otro párrafo del mismo modelo.'],
    ],
    [ej('2+3*4 otra vez', 'El modelo contesta 20.', ['3*4 = 12.', '2+12 = 14.', 'Entregas 14 y escribes el orden. El 20 sirve como el ejemplo de por qué no se copia.'], '14', 'Pedirle al modelo que «revise» su propio 20 puede repetir el 20. La revisión es tuya.')],
  ),
  'vanguardia/borde': t(
    'El cómputo en el borde ocurre en el aparato, cerca de los datos: un filtro de imagen en el teléfono, sin subir la foto. Sirve cuando la red no alcanza, cuando el tiempo no da para un viaje de ida y vuelta, o cuando la foto no debería salir del aparato. El límite es la batería, la memoria y lo que el teléfono puede calcular.',
    [
      'Cerca: el píxel no viaja a un centro de datos para volverse gris. El filtro del tema de visión cabe aquí.',
      'El límite: un modelo enorme no entra o agota la pila. Se elige un cálculo que el aparato aguanta, o se manda solo lo que sí puede salir.',
      'Privacidad y borde se tocan: si el filtro es local, la imagen no se va. Eso no excuse guardar la foto de otra persona. Sigue vigente el límite de los datos ajenos.',
    ],
    [
      ['Borde', 'El aparato del usuario o un equipo junto a los datos, no el centro lejano.'],
      ['Límite del aparato', 'Memoria, batería y tiempo de respuesta. El algoritmo tiene que caber.'],
    ],
    [ej('Umbral en el teléfono', 'La imagen de prueba es un degradado generado en el aparato.', ['El umbral corre local.', 'No hay petición de red en ese paso.', 'Si más adelante quisieras un clasificador grande, ese sí podría no caber, y lo dirías antes de prometerlo.'], 'Borde', 'Subir la foto «porque es más fácil» abandona la razón del borde. Se hace solo si el cálculo no cabe y la persona lo entiende.')],
  ),
  'vanguardia/huella-v': t(
    'La huella de un archivo cambia si cambias un byte. No es el contenido ni un resumen legible: es un testigo de que el archivo es el mismo. Publicas la huella por un canal y el archivo por otro, y quien lo recibe recalcula.',
    [
      'Cambiar un byte del entregable —un espacio, una fecha— produce otra huella. No se «parece».',
      'La huella no demuestra autoría. Demuestra integridad respecto a la huella que guardaste.',
      'Guardar la huella dentro del mismo zip que el archivo no ayuda si el zip completo se sustituye. Va aparte.',
    ],
    [
      ['Integridad', 'El archivo que llegó es el que salió, byte a byte.'],
      ['Canal aparte', 'Donde publicas la huella, distinto de donde publicas el archivo.'],
    ],
    [ej('Cambias un byte del entregable', 'El README gana un espacio.', ['Recalculas la huella.', 'No coincide con la que habías publicado.', 'Quien verifica lo nota, aunque el texto «se vea igual».'], 'Archivo distinto', 'Actualizas la huella publicada si el cambio fue intencional. Si no lo fue, investigas antes de actualizarla.')],
  ),
  'vanguardia/explicar': t(
    'Si no puedes trazar una función —de dónde sale el número, qué caso la rompe—, no la entregas como tuya. Puede venir de un modelo, de un compañero o de un tutorial. El criterio es el mismo: explicación oral o en el informe, con la fuente si no es tuya, o se queda fuera de la entrega.',
    [
      'Trazar es decir las entradas, el paso decisivo y la salida, con un ejemplo chico. Si te atoras, todavía no es tuya.',
      'La fuente se cita: el tutorial, el libro de las lecturas, la documentación. «Lo saqué de internet» no localiza nada.',
      'Una función que no puedes explicar y que tampoco citas se presenta como propia. Eso es lo que el criterio rechaza.',
    ],
    [
      ['Trazar', 'Seguir el dato de la entrada a la salida en un caso concreto.'],
      ['Fuente', 'El lugar localizable del código o de la idea que no escribiste tú.'],
    ],
    [ej('Una función de promedio que no puedes explicar', 'Está en tu archivo y da 8.', ['Intentas el caso [2, 4, 6] a mano: la media es 4, no 8. Ya hay algo que no entiendes, o el ejemplo guardado es otro.', 'Si el 8 es de [7, 9], lo dices y recorres la suma.', 'Si no puedes, la sacas de la entrega o te sientas hasta poder trazarla. No la dejas «porque el test pasa».'], 'Tuya solo si la trazas', 'El test que pasa con un número que no sabes justificar no te salva en la revisión oral.')],
  ),
};
