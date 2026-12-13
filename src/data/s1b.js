import { materia } from './forma.js';

const p = (titulo, texto) => ({ titulo, texto });
const g = (termino, definicion) => ({ termino, definicion });
const e = (mal, bien, porque) => ({ mal, bien, porque });
const c = (frente, reverso) => ({ frente, reverso });
const ej = (titulo, enunciado, pasos, resultado) => ({ titulo, enunciado, pasos, resultado });
const pregunta = (enunciado, opciones, correcta, explicacion) => ({ enunciado, opciones, correcta, explicacion });

function bloque(id, titulo, objetivos, pasos, ejemplo, extra) {
  return {
    id, titulo, objetivos, pasos, ejemplo,
    resumen: extra.resumen,
    glosario: extra.glosario,
    errores: extra.errores,
    tarjetas: extra.tarjetas,
    pregunta: extra.pregunta,
    codigo: extra.codigo || null,
    diagrama: extra.diagrama || null,
    puente: extra.puente || '',
  };
}

export const materias = [
  materia({
    id: 'cultura', semestre: 1, nombre: 'Cultura Digital',
    resumen: 'Cómo está hecha una computadora, cómo viaja un dato y qué hábitos evitan que te quedes sin cuenta o sin archivo.',
    wikipedia: 'Computadora', herramienta: 'bases', horas: 'Unas 40 horas',
    lecturas: ['how', 'khanCs', 'missing'], video: 'early',
  }, [
    { titulo: 'La máquina', temas: [
      bloque('hw-sw', 'Hardware, software y datos', ['Nombrar las piezas que tocas y las que no', 'Distinguir dato de programa'], [
        p('Hardware es lo físico', 'Procesador, memoria, almacenamiento, pantalla y teclado se pueden señalar. El procesador ejecuta instrucciones. La memoria guarda lo que está en uso y se vacía al apagar. El almacenamiento (SSD o disco) conserva archivos.'),
        p('Software son instrucciones', 'El sistema operativo administra la máquina. Una aplicación, como el navegador o tu editor, corre encima. Sin sistema operativo tendrías que hablarle al hardware instrucción por instrucción.'),
        p('El dato no es el programa', 'Un archivo de texto es dato. El editor que lo abre es programa. Borrar el editor no borra tus tareas; borrar la carpeta sí.'),
        p('Todo cabe en bits', 'Un bit es 0 o 1. Ocho bits hacen un byte. Mil bytes no son lo mismo que 1024: el sistema a veces cuenta en potencias de dos y la caja del disco en potencias de diez. Por eso 256 GB «no dan» 256 cuando abres el equipo.'),
      ], ej('¿Cuántos bytes son 2 KiB?', 'Usa 1 KiB = 1024 bytes.', ['1 KiB = 1024 bytes.', '2 KiB = 2048 bytes.'], '2048 bytes'), {
        resumen: ['Hardware se toca; software se ejecuta.', 'Memoria es temporal; almacenamiento persiste.', 'El dato y el programa son archivos distintos.', 'Ocho bits, un byte.'],
        glosario: [g('Bit', 'La unidad mínima: 0 o 1.'), g('Byte', 'Ocho bits.'), g('Sistema operativo', 'El programa que administra hardware y abre el espacio para las demás aplicaciones.')],
        errores: [e('Llamar memoria al disco', 'Memoria es RAM; el disco es almacenamiento', 'La RAM se pierde al apagar.'), e('Creer que borrar la app borra los archivos', 'Los documentos viven en su carpeta', 'La app solo los abre.')],
        tarjetas: [c('¿Qué se pierde al apagar, RAM o SSD?', 'La RAM.'), c('¿Cuántos bits tiene un byte?', '8')],
        pregunta: pregunta('¿Qué pieza ejecuta las instrucciones?', ['El SSD', 'El procesador', 'La pantalla', 'El teclado'], 1, 'El procesador ejecuta. El SSD guarda. La pantalla muestra.'),
        diagrama: { tipo: 'bloques', partes: [{ nombre: 'Procesador', nota: 'Ejecuta' }, { nombre: 'Memoria', nota: 'Uso inmediato' }, { nombre: 'Almacenamiento', nota: 'Archivos' }] },
      }),
      bloque('archivos', 'Archivos, carpetas y copias', ['Nombrar una ruta', 'Hacer una copia que sí puedas recuperar'], [
        p('La ruta es la dirección del archivo', 'Documentos/tareas/parcial1.js dice carpeta, subcarpeta y archivo. En la carrera vas a vivir en rutas. Un nombre final claro gana a «final-final-de-verdad.js».'),
        p('Guardar no es respaldar', 'Guardar escribe en el mismo disco. Si ese disco muere, el archivo se fue. Un respaldo es otra copia en otro lugar: otra unidad o la nube, y de preferencia las dos.'),
        p('La nube es la computadora de alguien más', 'Está bien usarla, con contraseña y doble factor. No subas tareas con datos personales de otras personas «para tenerlas a la mano».'),
        p('Git es el respaldo del código', 'Un commit con mensaje corto («agrega el promedio») deja historia. Empujar a GitHub copia esa historia fuera de tu laptop.'),
      ], ej('Tres copias de una tarea', 'Código en la laptop, repositorio remoto y PDF en otra cuenta.', ['La laptop puede fallar.', 'El remoto sobrevive a eso.', 'El PDF sirve si el repositorio se desconfigura el día de la entrega.'], 'Tres lugares distintos'), {
        resumen: ['La ruta localiza el archivo.', 'Guardar y respaldar no son lo mismo.', 'La nube también se cuida.', 'Git guarda la historia del código.'],
        glosario: [g('Ruta', 'La secuencia de carpetas hasta el archivo.'), g('Respaldo', 'Copia en otro medio para poder recuperar.'), g('Commit', 'Una foto con mensaje del estado del código.')],
        errores: [e('Un solo archivo en el escritorio', 'Copia en otro medio', 'El escritorio vive en el mismo disco.'), e('Commit con mensaje «x»', 'Una frase que diga qué cambió', 'Dentro de un mes no vas a recordar x.')],
        tarjetas: [c('¿Guardar reemplaza al respaldo?', 'No. Guardar escribe en el mismo lugar.'), c('¿Qué es una ruta?', 'La dirección de carpetas hasta el archivo.')],
        pregunta: pregunta('¿Cuál es un respaldo de verdad?', ['Pulsar Guardar', 'Otra copia en otro disco o en un remoto', 'Cambiar el nombre a final2', 'Dejar la pestaña abierta'], 1, 'El respaldo tiene que sobrevivir a la falla del lugar original.'),
        video: 'cs50',
      }),
    ]},
    { titulo: 'Redes y criterio', temas: [
      bloque('internet', 'Cómo viaja un mensaje', ['Seguir un mensaje de tu casa a un servidor', 'Separar dirección IP y nombre de dominio'], [
        p('Tu equipo no le grita al servidor', 'El mensaje sale de tu módem, pasa por equipos de tu proveedor y va brincando routers hasta la red donde vive el servidor. Cada brinco es un salto.'),
        p('La IP es la dirección numérica', 'IPv4 se ve como 192.168.1.20 en tu casa. En internet pública es otra. IPv6 es más larga porque las direcciones de 32 bits se estaban acabando.'),
        p('El nombre es para las personas', 'udlap.mx lo traduce el DNS a una IP. Si el DNS falla, el nombre no abre aunque el servidor esté bien.'),
        p('HTTP es el idioma de la página', 'El navegador pide un recurso y el servidor responde con un código: 200 si está, 404 si no existe. HTTPS cifra ese diálogo en el camino.'),
      ], ej('Qué falla si el nombre no carga', 'La IP del servidor responde y el nombre no.', ['El servidor está vivo.', 'La traducción del nombre falló o quedó vieja.', 'Eso apunta al DNS, no al procesador de tu laptop.'], 'Revisar DNS'), {
        resumen: ['Un mensaje da saltos entre routers.', 'IP numérica, nombre para humanos.', 'DNS traduce el nombre.', 'HTTPS cifra la página en tránsito.'],
        glosario: [g('Router', 'Equipo que reenvía paquetes hacia otra red.'), g('DNS', 'El directorio de nombres a direcciones IP.'), g('HTTPS', 'HTTP con cifrado en el camino.')],
        errores: [e('Apagar el módem porque una página dio 404', '404 es del sitio, no de tu módem', 'El mensaje sí llegó y el recurso no está.'), e('Publicar la IP de tu casa como si fuera un secreto militar', 'Entender qué identifica', 'La IP casera cambia; el riesgo real es abrir puertos sin saber.')],
        tarjetas: [c('¿Qué traduce un nombre a una IP?', 'El DNS.'), c('¿Qué significa 404?', 'El servidor respondió: ese recurso no está.')],
        pregunta: pregunta('Si el sitio carga por IP y no por nombre, ¿qué falló con más probabilidad?', ['El teclado', 'El DNS', 'El byte', 'La RAM'], 1, 'La IP ya ubica al servidor. El nombre necesita traducción.'),
        video: 'internet',
      }),
      bloque('criterio', 'Cuentas, engaños y autoría', ['Reconocer un mensaje que pide prisa', 'Citar y no apropiarte de código'], [
        p('La prisa es la señal', 'Un mensaje que dice que tu banco, tu escuela o tu correo se cierran hoy y trae un enlace no se atiende desde el enlace. Entras escribiendo tú la dirección o por la aplicación oficial.'),
        p('Doble factor', 'La contraseña sola se filtra. Un segundo paso (aplicación o llave) corta el uso de esa filtración. El SMS es mejor que nada y peor que una aplicación de códigos.'),
        p('El código también tiene autor', 'Copiar un bloque y entregarlo como propio es plagio, aunque compile. Si usas un fragmento con licencia, conserva el aviso y di de dónde salió.'),
        p('La IA no firma por ti', 'Puedes usarla para entender un error. Lo que entregas tienes que poder explicarlo en voz alta. Si no puedes, no es tuyo todavía.'),
      ], ej('Correo de «la universidad»', 'Pide tu contraseña en un enlace y el dominio es ud1ap.mx.', ['El dominio no es el de la escuela.', 'No abras el enlace.', 'Entra por el sitio que ya tienes guardado.'], 'No entregar la contraseña'), {
        resumen: ['No sigas enlaces de emergencia.', 'Activa un segundo factor.', 'El código ajeno se cita.', 'Lo que no puedes explicar no está listo para entregarse.'],
        glosario: [g('Phishing', 'Un mensaje que se disfraza de alguien de confianza para robar acceso.'), g('Doble factor', 'Un segundo comprobante además de la contraseña.'), g('Licencia', 'Las condiciones con las que el autor deja usar su obra.')],
        errores: [e('Reenviar el enlace «para avisar»', 'Avisar sin el enlace, o con la dirección oficial', 'El reenvío propaga el fraude.'), e('Pegar una solución completa de un foro', 'Leerla, cerrarla y escribir la tuya', 'Entregar el pegado es plagio y no te deja el procedimiento.')],
        tarjetas: [c('¿Dónde escribes la contraseña del banco?', 'En el sitio o la app a los que entraste tú, no desde el mensaje.'), c('¿Qué haces con un fragmento de código con licencia?', 'Conservas el aviso y dices de dónde salió.')],
        pregunta: pregunta('Un SMS dice que tu paquete llega si abres un enlace y pagas un peso. ¿Qué haces?', ['Abres el enlace, es un peso', 'No lo abres y revisas el pedido en la tienda oficial', 'Respondes tus datos', 'Lo reenvías a la familia'], 1, 'La urgencia y el enlace son el patrón. El pedido se consulta en la tienda.'),
      }),
    ]},
    { titulo: 'Trabajo digital', temas: [
      bloque('oficio', 'Estudiar con la computadora', ['Organizar una sesión de dos horas', 'Dejar el proyecto en un estado que otro entienda'], [
        p('Una sesión tiene una salida', '«Entender ciclos» es vago. «Que sumaHasta(4) devuelva 10 y yo pueda explicarlo» se puede terminar. Al acabar, escribes una línea de qué quedó pendiente.'),
        p('El editor no es el cuaderno', 'El cuaderno trae el pseudocódigo y el caso de prueba. El editor trae la implementación. Si solo vive en el editor, se pierde el razonamiento cuando el archivo se rompe.'),
        p('Nombres de archivo aburridos y claros', 'unidad2-ciclos.js gana a nuevo.js. La fecha puede ir en el commit, no hace falta en el nombre cada hora.'),
        p('Cierra con una prueba', 'Antes de levantarte, corre el caso que ya resolviste a mano. Si no corre, no marques la sesión como hecha.'),
      ], ej('Sesión de 90 minutos', 'Meta: el ciclo de la suma.', ['25 min de pseudocódigo y caso en papel.', '40 min de implementación.', '15 min de prueba y una nota de qué falló.'], 'Un ejercicio que corre y una nota'), {
        resumen: ['La sesión tiene una salida comprobable.', 'Papel y editor se acompañan.', 'El nombre del archivo se entiende mañana.', 'Cierras ejecutando el caso.'],
        glosario: [g('Caso de prueba', 'Una entrada con la salida que ya conoces.'), g('Pendiente', 'Lo que no cupo y queda escrito para la siguiente sesión.')],
        errores: [e('Estudiar «todo el semestre» en una sentada', 'Una salida concreta', 'Sin meta, las horas se van en pestañas.'), e('Cerrar el editor sin correr', 'Ejecutar el caso de prueba', 'Compilar no es lo mismo que que el resultado sea el correcto.')],
        tarjetas: [c('¿Qué anotas al terminar?', 'Qué quedó resuelto y qué sigue.'), c('¿Dónde vive el caso de prueba?', 'En el cuaderno y, cuando puedas, en el propio código.')],
        pregunta: pregunta('¿Cuál es una meta de sesión útil?', ['Avanzar mucho', 'Que la función par devuelva false con 17', 'Estudiar programación', 'Abrir el editor'], 1, 'Se puede comprobar. Las otras no dicen cuándo terminaste.'),
      }),
      bloque('ia-2026', 'Leer con criterio lo que genera una IA', ['Pedir explicación y no solo código', 'Verificar un resultado con un caso propio'], [
        p('La respuesta suena segura aunque esté mal', 'Un modelo puede inventar un método de una biblioteca o un paso de álgebra. Tu trabajo es correrlo o recalcularlo.'),
        p('Pide el procedimiento', '«Dame el código» te deja sin el algoritmo. «Explícame el ciclo y dame un caso» te deja algo que puedes contrastar con esta aula.'),
        p('No le pases datos de otras personas', 'Calificaciones, CURP, correos de clientes o capturas de un grupo no van en el prompt. Inventa datos.'),
        p('Cita si el entregable lo usó de forma sustancial', 'En 2026 muchas materias ya lo piden. Aunque no lo pidan, saber qué parte escribiste tú te salva en el oral.'),
      ], ej('La IA dice que 2 + 3 * 4 es 20', 'Tú recalculas.', ['La multiplicación va primero.', '3 * 4 = 12.', '2 + 12 = 14. La respuesta del modelo está mal.'], '14, y no entregas el 20'), {
        resumen: ['Verifica con un caso.', 'Pide el procedimiento.', 'No subas datos ajenos.', 'Separa lo que escribiste tú.'],
        glosario: [g('Alucinación', 'Una respuesta fluida y falsa.'), g('Prompt', 'La instrucción que le escribes al modelo.')],
        errores: [e('Entregar el código porque compiló', 'Probar el caso de la tarea', 'Compilar no prueba el algoritmo.'), e('Pegar la lista del grupo para «que quede real»', 'Inventar nombres', 'Esos datos no son tuyos.')],
        tarjetas: [c('¿Un programa que corre está bien?', 'No necesariamente. Hay que comparar con la salida esperada.'), c('¿Qué no pegas en un chat de IA?', 'Datos personales de otras personas.')],
        pregunta: pregunta('El modelo afirma que todo número par es divisible entre 4. ¿Qué haces?', ['Lo copias: suena a definición', 'Pruebas con 6', 'Lo entregas citándolo', 'Apagas la computadora'], 1, '6 es par y 6 % 4 no es 0. Un caso tumba la frase.'),
      }),
    ]},
    { titulo: 'Seguridad personal', temas: [
      bloque('cuentas', 'Contraseñas y sesiones', ['Armar una frase larga', 'Cerrar sesión en un equipo compartido'], [
        p('Larga y única', 'Una frase que solo tú uses, de varias palabras, supera a una palabra con un símbolo cambiado. Cada sitio tiene la suya. Un gestor las guarda.'),
        p('No se recicla', 'Si una tienda filtra su base y tu clave era la misma del correo, pierdes el correo. De ahí se recuperan las demás.'),
        p('Equipo compartido', 'En la escuela cierras sesión y no dejes «recordarme» en un navegador del laboratorio.'),
        p('El doble factor en el correo primero', 'Quien entra al correo recupera todo lo demás. Empieza por ahí, luego banco, luego GitHub.'),
      ], ej('Dos sitios, una clave', 'Filtran el foro del juego.', ['Entran al foro con esa clave.', 'Prueban la misma en tu correo.', 'Si coincidía, el correo ya no es tuyo.'], 'Claves distintas habrían cortado el segundo paso'), {
        resumen: ['Frase larga, una por sitio.', 'Un gestor evita reciclar.', 'Cierra sesión en equipos ajenos.', 'El correo va primero en el doble factor.'],
        glosario: [g('Gestor de contraseñas', 'Programa que guarda claves distintas y largas.'), g('Sesión', 'El periodo en el que el sitio ya te reconoció.')],
        errores: [e('Cambiar una letra de la misma base', 'Frases distintas', 'Quien vio una, prueba las variantes.'), e('Dejar la sesión abierta en el laboratorio', 'Cerrar sesión', 'La siguiente persona queda dentro de tu cuenta.')],
        tarjetas: [c('¿Por qué el correo es la cuenta prioritaria?', 'Porque desde ahí se recuperan las otras.'), c('¿Reutilizar la clave es cómodo y suficiente?', 'Es cómodo y es la forma en que una filtración se vuelve varias.')],
        pregunta: pregunta('Filtraron una tienda donde usabas la misma clave que en el correo. ¿Qué está en riesgo inmediato?', ['Solo la tienda', 'También el correo, y desde ahí lo demás', 'Nada, si la tienda es pequeña', 'Solo si abriste el enlace'], 1, 'La clave repetida se prueba en el correo aunque tú no hagas clic.'),
      }),
      bloque('autor', 'Licencias y entrega', ['Elegir una foto o un ícono que puedas usar', 'Decir qué herramientas usaste'], [
        p('No todo lo que se ve se puede poner en un trabajo', 'Una foto de búsqueda tiene autor. Para un sitio usas material propio, de dominio público o con licencia que permita el uso, y conservas el crédito que pida.'),
        p('El código de un tutorial se estudia', 'Reescribirlo con tus nombres y tus datos demuestra que lo entendiste. Pegarlo con los comentarios del autor y tu nombre en la portada no.'),
        p('La licencia del repositorio', 'Si publicas, elige una licencia a propósito. Sin licencia, otras personas no saben si pueden usarlo.'),
        p('En la entrega, una nota de herramientas', '«Pseudocódigo mío, implementación mía, revisé el caso con la calculadora» es una frase honesta. También lo es decir que un modelo te explicó un error de sintaxis.'),
      ], ej('Ícono para una tarea', 'Encuentras uno que dice CC BY.', ['Puedes usarlo.', 'Tienes que dar el crédito en la forma que pide esa licencia.', 'Quitarle la firma no la convierte en tuya.'], 'Usarlo con crédito'), {
        resumen: ['Buscar no otorga permiso.', 'Reescribe para aprender.', 'Una licencia dice qué pueden hacer los demás.', 'Declara las herramientas.'],
        glosario: [g('CC BY', 'Licencia que permite usar la obra si das crédito.'), g('Dominio público', 'Obra que puedes usar sin pedir permiso.')],
        errores: [e('«Si está en internet, es libre»', 'Revisar la licencia', 'La mayoría de las páginas tienen autor.'), e('Borrar el comentario de copyright', 'Dejar el aviso o no usar el archivo', 'Borrarlo no cambia la licencia.')],
        tarjetas: [c('¿Qué exige CC BY?', 'Dar crédito.'), c('¿Pegar el tutorial con tu nombre es aprenderlo?', 'No. Reescríbelo y pruébalo con otro dato.')],
        pregunta: pregunta('Un ícono no dice su licencia. ¿Qué es lo prudente para una entrega?', ['Usarlo: nadie va a ver', 'Buscar otro con licencia clara o hacerlo tú', 'Recortarlo para que no se note', 'Ponerlo y citar «internet»'], 1, 'Sin licencia no sabes si puedes. Otro recurso o uno propio sí queda claro.'),
      }),
    ]},
  ]),
];
