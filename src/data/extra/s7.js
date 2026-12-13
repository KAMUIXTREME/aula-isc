const t = (intro, desarrollo, conceptos, ejemplos) => ({ intro, desarrollo, conceptos, ejemplos });
const ej = (titulo, enunciado, pasos, resultado, comentario) => ({ titulo, enunciado, pasos, resultado, comentario });

export const s7 = {
  'moviles/toque': t(
    'En el teléfono el puntero es el dedo, ancho e impreciso. Un botón de Borrar del mismo tamaño que Guardar y pegado a él se pulsa por accidente. La acción principal se agranda y se separa; la destructiva se aleja o pide confirmación.',
    [
      'El área táctil recomendada ronda los 44 px o más. Dos controles por debajo de eso, juntos, compiten.',
      'El alcance del pulgar no llega igual a todas las esquinas. La acción frecuente va donde el pulgar llega; no se esconde arriba a la izquierda solo por costumbre de escritorio.',
    ],
    [
      ['Toque', 'Un área, no un pixel. El dedo tapa el control que está pulsando.'],
      ['Separación', 'El espacio que evita que el toque de uno active el otro.'],
    ],
    [ej('Guardar abajo a la derecha, Borrar en un menú', 'La pantalla es estrecha.', ['Guardar ocupa el ancho útil del pulgar.', 'Borrar no está al lado: vive en un segundo paso.', 'Un toque fallido cae en el margen, no en borrar.'], 'Menos accidentes', 'En la herramienta de cajas sube el margen y mira cómo el dedo imaginario deja de cubrir los dos.')],
  ),
  'moviles/estado-m': t(
    'Girar el teléfono destruye y recrea la pantalla en muchos marcos. El formulario a medias se pierde si el texto solo vivía en la vista. El estado se guarda en un lugar que sobrevive a la rotación y se vuelve a pintar.',
    [
      'Lo que el usuario escribió es estado, no un detalle del dibujo. Va a un modelo que la nueva pantalla lee.',
      'Probar es escribir, girar y ver el mismo texto. Si el campo amanece vacío, el guardado no está.',
      'Un solo lugar: si guardas en dos sitios, la rotación puede restaurar el viejo.',
    ],
    [
      ['Rotación', 'Un cambio de configuración que puede recrear la interfaz.'],
      ['Estado de la pantalla', 'Los campos que el usuario espera encontrar después de girar.'],
    ],
    [ej('Tres campos, escribiste el primero', 'Giras a horizontal.', ['El modelo tenía el primer campo.', 'La vista nueva lo pinta.', 'Los otros dos siguen vacíos, que es lo correcto: no inventes texto.'], 'No se pierde lo escrito', 'Guardar solo al pulsar Enviar no cubre el giro de a medias. El giro ocurre antes.')],
  ),
  'moviles/offline': t(
    'La red del teléfono se corta. Si el envío falla a la mitad, la interfaz dice qué pasó y conserva el borrador. Una cola puede reintentar cuando vuelva la red. Decir «enviado» cuando no salió es el fallo de diseño.',
    [
      'El borrador vive en el aparato. Cerrar la app no debería tirar el texto que no alcanzó a salir.',
      'La cola guarda el intento con un id. Al volver la red se reintenta ese id, no se crea otro envío duplicado.',
      'El estado honesto es «pendiente» o «no enviado». El usuario decide si espera o edita.',
    ],
    [
      ['Borrador', 'La copia local de lo que todavía no confirmó el servidor.'],
      ['Cola', 'Intentos pendientes, con identidad, para cuando haya red.'],
    ],
    [ej('Se corta al enviar la nota', 'El servidor no respondió.', ['La nota sigue en el borrador.', 'La pantalla dice «no enviada», no «lista».', 'Al volver la red, el mismo intento sale una vez.'], 'Estado honesto', 'Borrar el texto al pulsar Enviar, antes de la respuesta, es perderlo en el corte.')],
  ),
  'moviles/permiso-m': t(
    'Un permiso se pide cuando hace falta, y se pide el mínimo. Una app de notas no necesita la agenda. Pedirla «por si acaso» al abrir enseña a la persona a aceptar todo, y deja datos de contactos en una app que no los usa.',
    [
      'Pedir tarde: en el momento de la función. Si nunca hay una función de contactos, no hay permiso.',
      'No de más: el permiso de leer la agenda es distinto del de guardar un archivo propio. No se canjean.',
      'Si el usuario niega, la app sigue para lo demás. Un rechazo no es un fallo fatal de las notas.',
    ],
    [
      ['Permiso', 'Una autorización del sistema, no un campo del formulario.'],
      ['Mínimo', 'Solo el acceso de la función que estás mostrando.'],
    ],
    [ej('Notas que exportan un txt', 'No hay razón para la agenda.', ['Pides, si acaso, el acceso a guardar el archivo en el momento de exportar.', 'No pides contactos al arranque.', 'Negar el almacenamiento cancela la exportación y deja las notas usables.'], 'Menos datos', 'Un permiso concedido y no usado sigue siendo una puerta si la app se ve comprometida.')],
  ),
  'perspectivas/oficio': t(
    'Quien egresa de sistemas construye y cuida software: requisitos, código, pruebas, operación. La evidencia es el trabajo que otra persona puede correr. Tres proyectos con README, comando y una prueba cuentan más que una lista de herramientas en una diapositiva.',
    [
      'El oficio incluye decir qué no hace el sistema y qué datos no guarda. Eso también es cuidar.',
      'La evidencia se enseña: repositorio, instrucción, salida. «Sé programar» no se adjunta.',
      'El portafolio de este curso junta esas piezas sin datos de personas reales.',
    ],
    [
      ['Evidencia', 'Un artefacto que se puede abrir y correr.'],
      ['Portafolio', 'La selección corta de esos artefactos, con contexto.'],
    ],
    [ej('Tres proyectos', 'Cada uno con README.', ['Uno dice el comando y la salida esperada.', 'Otro tiene una prueba automática del borde.', 'El tercero explica un límite: prototipo de clase, datos inventados.'], 'Portafolio', 'Tres repos vacíos con el título de la materia no son evidencia.')],
  ),
  'perspectivas/cedula': t(
    'Hay trabajos que en México piden cédula profesional para firmarse como responsabilidad de ingeniería, y hay afirmaciones —diagnosticar, tratar, dictaminar— que no te tocan aunque sepas programar. Una app que «diagnostica» una enfermedad cruza ese límite. Se escribe el límite en el producto.',
    [
      'Sin cédula no firmas como responsable de una obra que la ley reserva. El prototipo de clase se etiqueta como prototipo.',
      'Tu límite personal es más estrecho que el de la ley si no puedes explicar el algoritmo. No entregues un dictamen automático.',
      'El texto visible dice qué no es: «no sustituye una valoración profesional». Esconderlo en los ajustes no cuenta.',
    ],
    [
      ['Cédula', 'El registro que habilita cierta firma profesional. No sale del repositorio.'],
      ['Límite escrito', 'La frase, en el producto, de lo que no hace.'],
    ],
    [ej('App de síntomas', 'El equipo quiere un botón «diagnóstico».', ['Ese botón afirma una conclusión clínica.', 'Se cambia a «información general, no es un diagnóstico» o se quita.', 'El README lo repite. El prototipo no trata personas.'], 'Límite escrito', 'Un disclaimer de dos píxeles no es el límite. La función misma no debe diagnosticar.')],
  ),
  'perspectivas/puente-tt': t(
    'El bootcamp y la carrera no son el mismo documento, y se tocan. Un formulario del bootcamp puede volverse el caso de una materia si le añades prueba, datos de juguete y el límite de lo que no cubre. El mismo proyecto, más preciso.',
    [
      'Lo que ya sabes —HTML, un formulario, un fetch— es el punto de partida, no un atajo para saltarte el modelo.',
      'La carrera pide el criterio: qué pasa sin red, quién es el usuario, dónde está la prueba.',
      'En el portafolio se nota la diferencia: el antes y el después del mismo formulario.',
    ],
    [
      ['Puente', 'Reusar un proyecto real de aprendizaje y subir el rigor, no tirarlo.'],
      ['Precisión', 'Prueba, datos ficticios y una frase de alcance.'],
    ],
    [ej('El formulario de registro del bootcamp', 'Ya guarda el nombre en memoria.', ['Añades la prueba del nombre vacío.', 'Quitas cualquier dato real del README.', 'Describes que no es el sistema de inscripciones de una escuela.'], 'El mismo proyecto, más preciso', 'Decir «eso ya lo vi en TripleTen» no sustituye la prueba ni el límite.')],
  ),
  'perspectivas/plan-real': t(
    'El plan de estudios cambia por campus y por año. La optativa de tu escuela puede llamarse distinto y cubrir un contenido parecido. Esta aula sigue la malla de referencia de la UDLAP y el hábito del temario mexicano; antes de inscribirte, confirmas el plan vigente. No es el contrato de tu campus.',
    [
      'El nombre de la materia en tu historial manda para el trámite. El contenido de aquí sirve para estudiar aunque el título no coincida letra por letra.',
      'Una optativa con otro nombre se aprovecha si el tema de fondo es el mismo: datos, energía, escritura, lo que toque.',
      'Confirmar es leer el plan publicado por la escuela, no suponer que esta página se actualiza con tu coordinación.',
    ],
    [
      ['Plan vigente', 'El documento de tu campus y tu generación.'],
      ['Contenido parecido', 'La razón para estudiar el tema aquí aunque la optativa se llame diferente.'],
    ],
    [ej('Tu optativa se llama distinto', 'En esta aula aparece «humanidades» y en tu escuela «ética y tecnología».', ['Lees el temario de tu escuela.', 'Si habla de datos y autoría, el tema de esta aula te sirve.', 'La inscripción se hace con el nombre de tu escuela, no con el id de esta página.'], 'El contenido se parece; el trámite usa el nombre real', 'No cites esta aula como si fuera el plan oficial de tu campus.')],
  ),
  'practicas-2/informe-p': t(
    'El informe de la segunda práctica se puede auditar: cada afirmación apunta a un hecho, una fecha y un artefacto. «Cerré el formulario» se acompaña de qué validación quedó y cómo se prueba. El límite dice qué no alcanzó.',
    [
      'Hecho: «el correo vacío muestra el mensaje de error». No «mejoré la UX».',
      'Límite: «el teléfono sigue sin validarse». Esconderlo hace el informe falso.',
      'Quien audita abre el repositorio y corre el comando. Si no puede, el informe está incompleto aunque esté bien redactado.',
    ],
    [
      ['Auditable', 'Otra persona llega al mismo hecho sin creerte de palabra.'],
      ['Límite', 'Lo que queda fuera, escrito a propósito.'],
    ],
    [ej('Cierre del formulario', 'Validaste el correo y no el teléfono.', ['Hecho: campo correo, mensaje si falta el @.', 'Prueba: el comando o el paso de la demo.', 'Límite: teléfono pendiente. Fecha de la bitácora.'], 'Auditable', 'Un párrafo de gratitud al equipo no sustituye el caso del correo.')],
  ),
  'practicas-2/demo-p': t(
    'La demo dura pocos minutos y muestra el caso que fallaba, ahora con el resultado. Datos inventados. Ensayas el clic antes. Si el caso feliz es el único que muestras, escondes justo lo que la práctica te pidió arreglar.',
    [
      'Dos minutos: el fallo de antes, el arreglo, la prueba. No el tour de todas las pantallas.',
      'Datos: «ana@ejemplo.com», no el correo de una persona del lugar de práctica.',
      'Si en el ensayo falla, se anota y no se improvisa un dato real para «que se vea».',
    ],
    [
      ['Caso que fallaba', 'El escenario concreto del informe. La demo lo repite.'],
      ['Demo limpia', 'Sin datos ajenos y sin sorpresas que no estén en el README.'],
    ],
    [ej('El correo vacío', 'Antes se guardaba. Ahora no.', ['Muestras el campo vacío y el mensaje.', 'Muestras un correo de ejemplo inventado que sí pasa.', 'Cierras. No abras el panel de administración.'], 'Demo limpia', 'Si necesitas más de dos minutos, la demo está contando otra historia.')],
  ),
  'practicas-2/retro': t(
    'La retro elige qué repetir y qué soltar. «El README salvó la entrega» es un hecho: alguien pudo correr el proyecto sin ti. Se queda. «Trabajamos mucho» se suelta, porque no dice qué hacer el próximo mes.',
    [
      'Repetir: una práctica concreta que funcionó. README con comando, bitácora el mismo día, prueba del borde.',
      'Soltar: la costumbre que estorbó. Commit gigante, datos reales en el ejemplo, demo sin ensayo.',
      'Dos frases bastan. Una lista de veinte propósitos no se cumple.',
    ],
    [
      ['Repetir', 'Lo que tuvo un efecto observable y quieres conservar.'],
      ['Soltar', 'Lo que esta vez estorbó, dicho como acción, no como culpa.'],
    ],
    [ej('La demo se ensayó y el commit no', 'Dos hechos de la misma práctica.', ['Repetir: ensayo de la demo con dato inventado.', 'Soltar: el commit único del último día. La próxima, commits separados.', 'Nada más. Dos frases.'], 'Dos frases', 'Añadir «comunicar mejor» sin un caso es volver al propósito vacío.')],
  ),
  'practicas-2/referencia': t(
    'Una referencia de práctica se sostiene en hechos que la otra persona puede ver, y solo si te dio permiso de dar su contacto. El repositorio y la bitácora son la evidencia. «Es muy trabajador» sin permiso y sin artefacto no es una referencia de este curso.',
    [
      'Hechos: el comando corre, la bitácora tiene fechas, la demo enseñó el caso. Eso lo puede mirar quien recibe la referencia, si el repo es el que tú compartes.',
      'Permiso: preguntas antes de dar el nombre de alguien del lugar de práctica. Si dice que no, no va.',
      'No inventes un cargo ni un tiempo. La fecha de la bitácora es la fecha.',
    ],
    [
      ['Evidencia', 'Repo y bitácora. Lo que no depende del adjetivo.'],
      ['Permiso', 'Un sí explícito antes de compartir el contacto de otra persona.'],
    ],
    [ej('Te piden referencia del proyecto', 'Tienes el repo y la bitácora. Tu asesor de práctica no ha autorizado que des su correo.', ['Compartes el repo, que no tiene datos reales.', 'No pones el correo del asesor.', 'Si más adelante autoriza, entonces sí, y solo para lo que dijo.'], 'Evidencia sin contacto ajeno', 'Un enlace al repo pesa más que un párrafo de elogio.')],
  ),
  'seguridad/cia': t(
    'Confidencialidad, integridad y disponibilidad son los tres objetivos. Subir uno puede bajar otro. Un respaldo cifrado sin la llave protege la confidencialidad y destruye la disponibilidad: el respaldo no se puede leer. El diseño dice cuál objetivo ganó y por qué.',
    [
      'Confidencialidad: que no lo lea quien no debe. Cifrado, permisos, menos copias.',
      'Integridad: que no cambie sin que se note. Hash, permisos de escritura.',
      'Disponibilidad: que se pueda usar cuando toca. Respaldo que sí puedes abrir, y la llave guardada en otro lugar distinto del disco que se quemó.',
    ],
    [
      ['Equilibrio', 'No se maximizan los tres a la vez sin una decisión explícita.'],
      ['Llave del respaldo', 'Si vive solo junto al cifrado, perder el disco pierde los dos.'],
    ],
    [ej('Respaldo cifrado, llave en el mismo disco', 'Se pierde el disco.', ['El cifrado impide que quien encuentre el disco lea los datos: confidencialidad del disco robado, bien.', 'Tú tampoco tienes la llave: el respaldo no está disponible.', 'La llave va a otro medio, o el respaldo no cumple disponibilidad.'], 'Equilibrio roto', 'Cifrar no es el único requisito del respaldo. Tiene que poder abrirse el día del fallo.')],
  ),
  'seguridad/clave': t(
    'Una frase larga y distinta por cuenta, más un segundo factor, aguanta mejor que una palabra corta reutilizada. Si la misma clave está en el foro y en el correo, el foro filtrado entrega el correo. El segundo factor corta ese salto solo si el correo no es, a la vez, el único factor de recuperación.',
    [
      'Distinta: el filtrado de un sitio no abre los demás. Un gestor de contraseñas recuerda las frases; tú recuerdas la del gestor.',
      'El correo es la llave de recuperación de casi todo. Reutilizar su clave es el peor lugar para hacerlo.',
      'El segundo factor por mensaje llega al teléfono. Si el atacante ya tiene el correo y el teléfono, el modelo cambia; para el foro filtrado, el segundo factor del correo aún sirve.',
    ],
    [
      ['Frase', 'Varias palabras. Más larga que un nombre con un 1.'],
      ['Segundo factor', 'Algo además de la clave: un código que cambia, una llave. No una segunda copia de la misma clave.'],
    ],
    [ej('Foro filtrado, correo con otra frase y segundo factor', 'La clave del foro se publicó.', ['El correo no se abre con esa clave, porque es otra.', 'Aunque probaran, falta el segundo factor.', 'Cambias igual la clave del foro, porque ya es pública, y no tocas la del correo más que para vigilarla.'], 'El correo no cae', 'Si eran la misma frase, el segundo factor del correo es lo único que quedó, y hay que cambiar la frase hoy.')],
  ),
  'seguridad/hash-s': t(
    'La huella de un archivo detecta un cambio: si un punto del archivo cambia, la huella criptográfica cambia por completo. No demuestra quién lo cambió. Sirve para comparar el archivo que te entregaron con el que crees haber publicado.',
    [
      'Calculas la huella al publicar y la guardas por otro canal. Al recibir, recalculas y comparas.',
      'Un bit distinto basta para que no coincidan. No mires «si se parecen».',
      'La avalancha es la misma idea que en el hash de un texto corto. El archivo largo no se vuelve reversible por ser largo.',
    ],
    [
      ['Integridad', 'Detectar alteración. No es confidencialidad: la huella no esconde el archivo.'],
      ['Canal distinto', 'La huella publicada al lado del archivo en el mismo sitio cae junta si ese sitio se modifica. Mejor un segundo lugar.'],
    ],
    [ej('Dos archivos, difieren en un punto', 'El resto es idéntico.', ['Las huellas no comparten un parecido útil.', 'Sabes que no son el mismo archivo.', 'No sabes, solo con eso, si el cambio fue malicioso o un guardado accidental.'], 'Huellas distintas', 'Para saber quién, hace falta otro control: permisos, historial, firma. El hash no lo trae.')],
  ),
  'seguridad/superficie': t(
    'La superficie es el conjunto de puertas por donde algo puede salir mal: servicios expuestos, librerías, cuentas. Menos puertas, menos avisos que atender. Un aviso en una librería que sí usas se parcha. Una librería que no usas se quita, y el aviso desaparece con ella.',
    [
      'El parche cierra el fallo conocido de lo que te quedas.',
      'El mínimo quita lo que no participa en la tarea. Dependencia sin uso es superficie gratis.',
      'Después de quitar o parchar, corre la prueba. El cierre del fallo incluye que el proyecto sigue haciendo lo que prometía.',
    ],
    [
      ['Superficie', 'Lo que está expuesto: código, puertos, cuentas, dependencias.'],
      ['Fallo conocido', 'El que ya tiene aviso. Dejarlo es una decisión visible, no un descuido elegante.'],
    ],
    [ej('Aviso en una librería que solo usas en un ejemplo viejo', 'El ejemplo ya no está en el README.', ['Quitas la dependencia.', 'El aviso deja de aplicar porque el código ya no está.', 'Las pruebas del proyecto siguen.'], 'Fallo conocido cerrado, o puerta eliminada', 'Actualizar sin quitar lo inútil también vale si aún la necesitas. Las dos rutas reducen superficie; dejar el aviso abierto no.')],
  ),
  'distribuidos/orden': t(
    'En un sistema distribuido el mensaje tarda, y el reloj de pared de cada máquina no está de acuerdo. Que A haya escrito «primero» en su reloj no significa que su mensaje llegue antes que el de B. El orden de llegada no es el orden de causa.',
    [
      'La demora es normal, no un error raro. Diseñas para ella.',
      'El reloj de pared sirve para mostrar una hora a una persona, no para ordenar eventos de dos máquinas.',
      'Si la causa importa —A produjo el dato que B consumió—, hace falta un reloj lógico o un orden explícito en el mensaje, no la hora local.',
    ],
    [
      ['Demora', 'El tiempo entre enviar y recibir. Distinto en cada mensaje.'],
      ['Orden de llegada', 'Lo que ve el receptor. Puede contradecir el orden de envío.'],
    ],
    [ej('A envía a las 10:00:01 y B a las 10:00:02', 'El mensaje de B llega primero.', ['El receptor ve B y luego A.', 'Concluir que B ocurrió antes es falso si solo miras la llegada, y también es débil si solo miras los relojes: no están sincronizados.', 'Para la causa, A y B necesitan un mecanismo distinto del reloj de pared.'], 'No basta el reloj de pared', 'En la herramienta de mensajes deja que uno se atrase y anota los dos órdenes.')],
  ),
  'distribuidos/lamport': t(
    'Un reloj lógico de Lamport numera eventos para respetar la causa: si A ocurre antes y manda un mensaje, el receptor le asigna un tiempo mayor. A envía con 1; B, que iba en 0, recibe y pasa al menos a 2. Ese par respeta que el envío causó la recepción. No ordena eventos que no tienen relación.',
    [
      'Cada proceso incrementa su contador al hacer algo.',
      'Al enviar, manda el contador. Al recibir, el contador queda en el máximo entre el suyo y el del mensaje, más uno.',
      'Si dos eventos no se comunican, sus números no dicen quién fue «antes» en el mundo. Solo dicen un orden posible. La causa que sí viajó en el mensaje queda respetada.',
    ],
    [
      ['Reloj lógico', 'Un contador, no una hora. Sirve para la causa, no para citar las 10:00.'],
      ['Causa', 'El envío ocurre antes que su recepción. El número lo refleja.'],
    ],
    [ej('B ya iba en 5 cuando recibe el 1 de A', 'El mensaje trae 1.', ['max(5, 1) + 1 = 6.', 'La recepción queda en 6, que es mayor que 1.', 'El 5 local no se «baja» al 1: el reloj no retrocede.'], 'Recepción en 6', 'Si B respondiera, mandaría al menos 7. Ese par sigue respetando la causa.')],
  ),
  'distribuidos/reintento': t(
    'Reintentar un mensaje que quizá ya se aplicó cobra dos veces, salvo que la operación sea idempotente: el mismo identificador de cargo no crea un segundo cargo. El receptor guarda los id ya vistos y, ante el repetido, contesta el mismo resultado sin repetir el efecto.',
    [
      'La red puede perder la respuesta, no solo la petición. El cliente reintenta porque no supo que el primero sí se aplicó.',
      'El id viaja con el cargo. El servidor lo busca. Si ya está, no resta otra vez.',
      'Sin id, no hay forma de distinguir un cobro nuevo de un reintento. El botón de «pagar» necesita ese id antes de salir.',
    ],
    [
      ['Idempotente', 'Aplicar la operación varias veces con el mismo id equivale a aplicarla una.'],
      ['Reintento', 'Volver a enviar porque no hubo respuesta. No significa que la primera haya fallado.'],
    ],
    [ej('El mismo id de cargo llega dos veces', 'La primera ya restó 10.', ['La segunda trae el mismo id.', 'El servidor reconoce el id y no resta.', 'Responde éxito, con el saldo ya correcto.'], 'Idempotente', 'Un id nuevo sí sería otro cargo. La identidad del intento es el dato decisivo.')],
  ),
  'distribuidos/replica': t(
    'Las copias permiten seguir leyendo si una máquina cae, y pueden contradecirse un rato. Dos copias del saldo no son un hecho hasta que hay una regla: cuál manda, o cómo se reconcilian. Leer de cualquiera sin regla es una lotería.',
    [
      'Sobrevivir es el motivo de la copia. Si las dos deben caer juntas para que el dato viva, no ganaste disponibilidad.',
      'La regla puede ser «la primaria manda y la secundaria va atrás» o «acepto leer un saldo de hace unos segundos». Las dos son honestas si están dichas.',
      'Escribir en las dos a la vez y quedarte con la que conteste primero produce los dos saldos distintos. Hace falta un orden.',
    ],
    [
      ['Réplica', 'Otra copia del mismo dato, en otra máquina.'],
      ['Coherencia', 'Qué tan de acuerdo están las lecturas. Se elige; no sale gratis.'],
    ],
    [ej('Dos copias, escribes en una', 'El saldo pasa de 20 a 30 en la copia A. B sigue en 20.', ['Una lectura a B ve 20.', 'Una lectura a A ve 30.', 'Sin regla, las dos respuestas son «válidas» y el usuario ve magia. La regla puede decir: lee siempre A, o espera a que B alcance.'], 'Lecturas coherentes según la regla', 'Poner dos copias y no escribir la regla es el sistema que este tema critica.')],
  ),
  'vision/pixel': t(
    'Un píxel de color se guarda como números por canal. 200, 10, 10 en RGB es mucho rojo y casi nada de verde ni azul: se ve rojo. El gris de ese píxel es una cuenta sobre los tres números, no un cuarto dato mágico.',
    [
      'Cada canal cabe, en el caso de 8 bits, entre 0 y 255. 200 está cerca del máximo de rojo.',
      'Una conversión simple a gris promedia los tres: (200+10+10)/3 = 73. Hay fórmulas que pesan más el verde porque el ojo lo hace; si usas el promedio, dilo.',
      'El píxel no sabe que es «un foco» o «una playera». Es el número. El significado lo pone quien mira, o un modelo entrenado con datos, que es otro tema.',
    ],
    [
      ['Canal', 'Un componente: R, G o B. Un número.'],
      ['Gris', 'Un solo número derivado de los tres. Pierde el matiz.'],
    ],
    [ej('Píxel 10, 10, 200', 'El azul es el alto.', ['Se ve azul, no rojo.', 'Promedio: 220/3 ≈ 73, el mismo gris que 200, 10, 10.', 'El gris no distingue el rojo del azul. Por eso a veces no quieres pasar a gris antes de una decisión que usa el color.'], 'Azul, y un gris que ya no lo dice', 'En la herramienta de filtros mira el número de salida, no solo el color pintado.')],
  ),
  'vision/filtro': t(
    'Un filtro recorre píxeles y calcula otros. El umbral compara con un número: por encima de 140 se vuelve blanco, por debajo negro, o la regla que declares. Un filtro de vecinos mira alrededor. Ninguno «reconoce» un objeto: produce otra matriz de números.',
    [
      'Umbral en 140: el píxel 200 pasa y el 10 no, si la regla es «mayor o igual que 140 → 255, si no → 0».',
      'Los bordes de la imagen no tienen vecinos completos. Decides: no filtrar el borde, o rellenar. Sin esa decisión el programa truena o inventa píxeles.',
      'El resultado se mira número por número en un caso chico antes de aplicarlo a la foto.',
    ],
    [
      ['Umbral', 'Una comparación por píxel. Parte la imagen en dos tonos.'],
      ['Vecindario', 'Los píxeles de alrededor que entran en la cuenta de un desenfoque o un borde.'],
    ],
    [ej('Umbral 140 sobre 200, 140 y 139', 'Regla: si el gris es mayor o igual que 140, 255; si no, 0.', ['200 → 255.', '140 → 255.', '139 → 0.', 'El corte exacto en 140 entra. Si la regla hubiera sido «mayor que», 140 saldría 0. La igualdad se escribe.'], 'Dos tonos, con el borde dicho', 'Aplicar el umbral y luego decir que «detectó la playera» es saltar del número al objeto. El filtro no dio ese salto.')],
  ),
  'vision/no-magia': t(
    'Pasar una foto a gris deja una matriz de números. No clasifica, no cuenta personas, no entiende la escena. Reconocer es otro problema, que necesita un modelo y datos, y aun así se equivoca. El filtro es el paso anterior y honesto.',
    [
      'La salida tiene las mismas dimensiones, o las que el filtro declare, y un número por píxel.',
      'Cualquier frase del tipo «vio un gato» requiere un clasificador y una prueba con imágenes que no usaste para ajustarlo. El gris no lo es.',
      'En el informe separas: «convertí a gris» de «creo que hay una persona». La segunda frase, con fotos reales de personas, además tropieza con el tema ético.',
    ],
    [
      ['Matriz', 'Lo que de verdad tienes después del filtro.'],
      ['Clasificador', 'Otra pieza, entrenada con ejemplos. No está incluida en el promedio de los canales.'],
    ],
    [ej('Gris de una foto de un escritorio', 'Aplicaste el promedio por píxel.', ['Obtienes números.', 'Puedes umbralizarlos.', 'No obtuviste «laptop» ni «taza». Si alguien etiqueta, es una persona o un modelo aparte, y el error se mide.'], 'Sigue siendo una matriz', 'El nombre del archivo, foto-taza.jpg, no es una detección. Es el nombre que alguien puso.')],
  ),
  'vision/etica-v': t(
    'Las imágenes de personas no son material de prueba libre. Una foto de compañeros «para ver el filtro» usa su cara sin un propósito que lo justifique y sin un lugar serio donde guardarla. En clase se usan imágenes sintéticas, propias con consentimiento claro, o bancos pensados para ello. El filtro se prueba igual con un degradado que tú generas.',
    [
      'No son libres porque estén en un grupo de chat. Reenviarlas al repositorio las vuelve más públicas.',
      'El propósito de probar un umbral no necesita caras. Un rectángulo de píxeles 200, 10, 10 basta.',
      'Si el ejercicio de verdad pidiera rostros, sería otro curso, con reglas de datos que esta práctica no tiene. Aquí el límite es: sin datos ajenos.',
    ],
    [
      ['Dato personal', 'La cara lo es. No se vuelve anónimo por estar en una tarea.'],
      ['Imagen de prueba', 'La que tú generas o una que tienes derecho explícito de usar para eso.'],
    ],
    [ej('Probar el umbral', 'Quieres ver blancos y negros.', ['Generas una imagen de 4 píxeles en código.', 'Aplicas el umbral 140.', 'No subes la foto del grupo.'], 'Sin datos ajenos', 'Borrar la foto después de subirla al repo no la quita del historial. Mejor no subirla.')],
  ),
};
