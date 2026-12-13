import {
  montarBases, montarCalculo, montarCircuitos, montarCompuertas, montarDiscreta,
  montarEditor, montarEstadistica, montarEstructuras, montarFisica, montarMatrices, montarViz,
} from './parte-a.js';
import {
  montarArgumentacion, montarAutomatas, montarCajas, montarClases, montarDevops, montarDistribuidos,
  montarEdo, montarEmbebidos, montarEscritura, montarEtica, montarIa, montarIngles, montarJuego,
  montarKanban, montarLinea, montarMapReduce, montarNumerico, montarPlanificador, montarPortafolio,
  montarProyectos, montarRegresion, montarSeguridad, montarSql, montarSubredes, montarUsabilidad, montarVision,
} from './parte-b.js';

export const HERRAMIENTAS = {
  viz: ['Ordenamiento y búsqueda', 'Mira cómo una pasada compara, intercambia y descarta la mitad del arreglo.', montarViz],
  estructuras: ['Pilas, colas, árboles y grafos', 'Opera las estructuras y recorre un grafo en anchura.', montarEstructuras],
  editor: ['Editor de JavaScript', 'Ejecuta algoritmos en una consola aislada del resto de la página.', montarEditor],
  bases: ['Bases y aritmética binaria', 'Convierte entre bases, suma en binario y estima el peso de una imagen.', montarBases],
  matrices: ['Calculadora de matrices', 'Suma, multiplica, determinante e inversa de matrices 2×2, con el procedimiento.', montarMatrices],
  calculo: ['Graficador de cálculo', 'Dibuja f(x), aproxima la derivada y la integral.', montarCalculo],
  fisica: ['Cinemática', 'Tabla y gráfica del movimiento con aceleración constante.', montarFisica],
  circuitos: ['Circuitos serie y paralelo', 'Resistencia equivalente, corriente y caídas de voltaje.', montarCircuitos],
  estadistica: ['Probabilidad y estadística', 'Media, mediana, moda, dispersión, histograma y una binomial.', montarEstadistica],
  compuertas: ['Compuertas y tablas de verdad', 'Prende entradas y lee la salida, incluida la del sumador medio.', montarCompuertas],
  discreta: ['Conteo y conjuntos', 'Combinaciones y el tamaño de una unión.', montarDiscreta],
  sql: ['Editor SQL', 'Consulta una base de práctica con SQLite dentro del navegador.', montarSql],
  edo: ['Ecuaciones diferenciales', 'Compara el método de Euler con la solución exacta.', montarEdo],
  numerico: ['Métodos numéricos', 'Bisección paso a paso sobre una raíz.', montarNumerico],
  planificador: ['Procesos y memoria', 'FCFS, SJF, round robin y reemplazo de páginas FIFO.', montarPlanificador],
  subredes: ['Subredes y modelo OSI', 'Dirección de red IPv4, prefijo IPv6 y las siete capas.', montarSubredes],
  automatas: ['Autómata finito', 'Simula un AFD que acepta cadenas binarias terminadas en 1.', montarAutomatas],
  ia: ['Búsqueda en un mapa', 'BFS en una cuadrícula con muros.', montarIa],
  regresion: ['Regresión lineal', 'Descenso de gradiente sobre puntos que tú colocas.', montarRegresion],
  vision: ['Filtros de imagen', 'Grises, umbral y desenfoque píxel por píxel.', montarVision],
  mapreduce: ['Conteo al estilo MapReduce', 'Parte el texto en pares y suma las repeticiones.', montarMapReduce],
  devops: ['Pipeline', 'Mira cómo una prueba fallida detiene el despliegue.', montarDevops],
  juego: ['Ciclo de un juego', 'Paleta y pelota: entrada, actualización y dibujo.', montarJuego],
  seguridad: ['Hábitos de seguridad', 'Hash, frase de acceso y un cifrado histórico de clase.', montarSeguridad],
  distribuidos: ['Mensajes y demora', 'El orden de llegada no es el orden de envío.', montarDistribuidos],
  embebidos: ['Semáforo como máquina de estados', 'Tic del temporizador y botón de peatón.', montarEmbebidos],
  usabilidad: ['Contraste y ley de Fitts', 'Mide si un texto se lee y qué tan fácil es apuntar un botón.', montarUsabilidad],
  cajas: ['Caja y flexbox', 'Contenido, relleno, borde y margen, en fila o en columna.', montarCajas],
  proyectos: ['Ruta crítica', 'Holgura de cuatro tareas y duración del proyecto.', montarProyectos],
  kanban: ['Tablero de práctica', 'Mueve pendientes de la práctica profesional.', montarKanban],
  clases: ['Clases y objetos', 'Una subclase hereda el campo; el valor vive en el objeto.', montarClases],
  argumentacion: ['Mapa de argumento', 'Revisa si la conclusión se apoya en las premisas.', montarArgumentacion],
  ingles: ['Vocabulario técnico', 'Traduce al inglés que vas a encontrar en la documentación.', montarIngles],
  escritura: ['Párrafo académico', 'Arma idea, evidencia y cierre, y cuenta las palabras.', montarEscritura],
  etica: ['Casos de datos', 'Decisiones sobre datos que no son tuyos.', montarEtica],
  linea: ['Línea de la computación', 'Hitos para situar la carrera.', montarLinea],
  portafolio: ['Lista de portafolio', 'Lo que un proyecto de práctica tiene que poder mostrar.', montarPortafolio],
};

export function montarPorId(id, raiz, ctx) {
  const item = HERRAMIENTAS[id];
  if (!item) {
    raiz.innerHTML = '<p>Esta materia todavía no tiene herramienta propia.</p>';
    return () => {};
  }
  return item[2](raiz, ctx.estado, ctx.guardar) || (() => {});
}
