#!/usr/bin/env python3
import json
from pathlib import Path

def T(i, titulo, a, b, ej, preg, glo, err):
    return {"id": i, "titulo": titulo, "pasos": [[a[0], a[1]], [b[0], b[1]]],
            "ejemplo": [ej[0], ej[1], ej[2], ej[3]], "pregunta": preg,
            "glosario": glo, "errores": err}

def U(titulo, x, y):
    return {"titulo": titulo, "temas": [x, y]}

def g(a, b, c, d):
    return [[a, b], [c, d]]

def e(a, b, c, d, f, h):
    return [[a, b, c], [d, f, h]]

out = []

def add(i, sem, nombre, resumen, wiki, tool, horas, lecturas, video, unidades, puente=""):
    out.append({"id": i, "semestre": sem, "nombre": nombre, "resumen": resumen, "wikipedia": wiki,
                 "herramienta": tool, "horas": horas, "lecturas": lecturas, "video": video,
                 "puente": puente, "unidades": unidades})

add("ihc", 5, "Interacción Humano-Computadora",
    "Diseñar para que una persona termine la tarea: contraste, nombres de los botones y el tiempo que cuesta apuntarlos.",
    "Interacción persona-computadora", "usabilidad", "Unas 48 horas", ["nng", "a11y", "m3"], "html",
    [U("Ver y apuntar",
       T("contraste-t", "Contraste", ("4.5 a 1", "WCAG AA pide esa razón para texto normal. Si no llega, el texto se pierde en el fondo."),
         ("Probarlo", "No lo decidas en el monitor calibrado de tu casa solamente. La herramienta de la materia calcula la razón de dos colores."),
         ("Azul #0b4fc4 sobre blanco", "La razón pasa AA.", ["El texto se lee."], "Sirve para texto normal"),
         ("¿Qué razón pide AA para texto normal?", ["1.5", "3", "4.5", "10"], 2, "4.5 a 1 es el umbral de AA para texto normal."),
         g("Contraste", "Razón de luminosidad entre texto y fondo.", "AA", "El nivel WCAG que pide 4.5 a 1 en texto normal."),
         e("Elegir dos azules parecidos porque combinan", "Medir la razón", "Combinar no es leerse.", "Dejar el contraste para el final", "Es de la primera pantalla", "Si no se lee, la tarea no existe.")),
       T("fitts", "Ley de Fitts", ("Grande y cerca", "Apuntar es más rápido si el objetivo es grande y está cerca del inicio del movimiento."),
         ("Fórmula", "El índice de dificultad crece con log2(2D/W): D es la distancia y W el ancho."),
         ("Dos botones a la misma distancia, uno de 80 px y otro de 20", "El de 80 se apunta antes.", ["W mayor baja el índice."], "El grande"),
         ("A la misma distancia, ¿qué botón se apunta más fácil?", ["El más chico", "El más ancho", "El que no tiene texto", "Da igual"], 1, "Mayor W, menor índice de dificultad."),
         g("D", "Distancia al objetivo.", "W", "Ancho del objetivo en la dirección del movimiento."),
         e("Esconder la acción principal en un ícono de 16 px en la esquina", "Hacerla grande y cerca", "El tiempo de apuntar es parte de la tarea.", "Medir solo si se ve bonito", "Medir si se alcanza", "Bonito no es el criterio de Fitts.")))],
    "La optativa de artes del plan, más abajo, vuelve a este criterio visual. Aquí el foco es la tarea de la persona.")

add("opt-artes", 5, "Optativa de Estudio General de Artes",
    "Composición, contraste y jerarquía visual para una interfaz, no para decorar un sistema que no se puede usar.",
    "Diseño", "usabilidad", "Unas 40 horas", ["m3", "a11y", "html"], "html2",
    [U("Jerarquía",
       T("una-cosa", "Una cosa principal", ("El ojo llega a una", "En una pantalla de tarea hay una acción primaria. El resto es apoyo, más chico o más quieto."),
         ("No competir", "Dos botones del mismo tamaño y color pelean. Quien llega no sabe cuál es el paso."),
         ("Guardar y Cancelar", "Guardar es el primario, con el color de acción. Cancelar queda en segundo.", ["No los pintes iguales."], "Se distingue la acción"),
         ("¿Qué falla si Guardar y Borrar se ven idénticos?", ["Nada", "La persona puede disparar el destructivo creyendo que guarda", "El servidor", "La tipografía serif"], 1, "La jerarquía visual es una defensa, no un adorno."),
         g("Acción primaria", "La que la pantalla existe para completar.", "Jerarquía", "Qué se ve primero y qué es apoyo."),
         e("Pintar todo de azul", "Un solo llamado a la acción", "Si todo grita, nada se elige.", "Esconder Guardar en un menú de tres niveles", "Dejarlo visible", "La acción principal no se busca.")),
       T("espacio", "Espacio en blanco", ("Separar grupos", "Lo que va junto se acerca. Lo que es otro grupo se separa. El espacio es el agrupador, no una línea en cada cosa."),
         ("No apretar", "Un formulario con 8 px entre campos se lee como un bloque. El doble de aire deja ver dónde empieza cada dato."),
         ("Etiqueta pegada al campo de arriba", "Parece del campo anterior.", ["Baja la etiqueta junto a su campo."], "El grupo se lee bien"),
         ("¿Para qué sirve el espacio entre bloques?", ["Para gastar pixeles", "Para decir qué va junto y qué no", "Para el SEO", "No sirve"], 1, "La proximidad agrupa."),
         g("Proximidad", "Lo cercano se lee como un grupo.", "Aire", "Separación que evita amontonar."),
         e("Encerrar cada campo en una caja y además separarlos y además poner líneas", "Elige un solo agrupador", "Tres señales gritan.", "Pegar la etiqueta al campo equivocado", "La etiqueta toca a su campo", "Si no, el dato se llena en el lugar mal.")))],
    "En el plan es optativa de artes. Aquí se estudia como criterio visual para interfaces.")

add("practicas-1", 5, "Prácticas en la Profesión 1",
    "La primera práctica: bitácora, un entregable que otra persona corre y el cuidado de no meter datos ajenos al repositorio.",
    "Práctica profesional", "portafolio", "Las horas de la práctica más la bitácora", ["git", "github", "md"], "cs50",
    [U("En el lugar",
       T("bitacora-p", "Bitácora semanal", ("Qué hiciste", "Una página: tarea, horas, qué quedó bloqueado. No un diario de ánimo."),
         ("Evidencia", "Enlace al commit o al documento. Si no hay enlace, la semana no se puede revisar."),
         ("Semana de arreglar el formulario", "Commit abc y la nota de que el campo vacío ya avisa.", ["Eso es la bitácora."], "Revisable"),
         ("¿Qué no sustituye al enlace del trabajo?", ["El commit", "«Estuve ocupado»", "La captura del resultado", "El README"], 1, "Sin evidencia no hay práctica que revisar."),
         g("Bitácora", "Registro semanal de tarea, horas y evidencia.", "Bloqueo", "Lo que no pudiste avanzar y por qué."),
         e("Escribir la bitácora el último día de memoria", "Cada semana", "La memoria inventa.", "Pegar datos de la empresa en el repo público", "Pedir un ejemplo anonimizado", "La práctica no es una fuga.")),
       T("entregable", "Un entregable que corre", ("README", "Qué es, cómo se corre, qué no hace."),
         ("Otra persona", "Si tu compañero de práctica no lo corre con el README, el README está mal, no la persona."),
         ("node promedio.js imprime 8", "El README dice ese comando y ese resultado.", ["Se comprueba en un minuto."], "Corre"),
         ("¿Quién tiene que poder correr el entregable?", ["Solo quien lo escribió, en su máquina", "Otra persona, siguiendo el README", "Nadie", "Solo el profesor en tu laptop"], 1, "Si solo corre en tu máquina con pasos orales, no está entregado."),
         g("Entregable", "El producto de la práctica, no la intención.", "README", "Las instrucciones para correrlo."),
         e("Entregar un zip sin decir cómo abrirlo", "README con el comando", "El zip mudo no es un entregable.", "Depender de un archivo que no está en el repo", "Lo necesario va en el repo o se dice cómo obtenerlo", "Si no, en otra máquina falla.")))])

add("embebidos", 5, "Sistemas Embebidos",
    "Un programa pegado a pines, tiempos y un estado que cambia con un botón o un tic, como un semáforo o un sensor.",
    "Sistema embebido", "embebidos", "Unas 64 horas", ["arduino", "arduinoref", "nand"], "ben",
    [U("El micro y el pin",
       T("pin", "Entrada, salida y nivel", ("Salida", "Un pin de salida pone un nivel alto o bajo. Ahí conectas un LED con su resistor."),
         ("Entrada", "Un pin de entrada lee un botón. Sin resistor de pull, el pin flotante inventa unos y ceros."),
         ("LED a un pin alto", "Enciende si el circuito cierra hacia tierra con el resistor.", ["El pin no alimenta un motor grande."], "Señal, no potencia"),
         ("¿Qué le pasa a un pin de entrada sin pull?", ["Lee siempre 0", "Flota y puede leer ruido", "Se vuelve analógico solo", "Se apaga el micro"], 1, "Sin un nivel definido, el pin no tiene un 0 ni un 1 estables."),
         g("Pull", "Resistor que deja el pin en un nivel cuando nadie lo fuerza.", "Nivel", "Alto o bajo, los dos estados digitales."),
         e("Conectar un motor directo al pin", "El pin da señal; la corriente la da un transistor o un módulo", "El pin no es una fuente de potencia.", "Dejar el botón sin pull", "Pull-up o pull-down", "Si no, el lectura baila.")),
       T("tiempo-e", "No bloquees el universo", ("delay largo", "Un delay de tres segundos impide leer el botón en esos tres segundos. El semáforo se vuelve sordo."),
         ("Millis", "Guardas el tiempo del último cambio y comparas con millis(). El lazo sigue leyendo."),
         ("Semáforo con delay(3000)", "Durante el verde no ves el botón de peatón.", ["Con millis() el lazo sí lo ve."], "El botón cuenta"),
         ("¿Por qué un delay largo estorba en un semáforo con botón?", ["Porque gasta memoria", "Porque el programa no lee el botón mientras espera", "Porque apaga el pin", "No estorba"], 1, "delay detiene todo el programa."),
         g("Lazo", "El ciclo que lee y decide todo el tiempo.", "millis", "El reloj de milisegundos desde que arrancó el micro."),
         e("Resolver toda la espera con delay", "Comparar tiempos en el lazo", "El botón tiene que poder interrumpir la espera.", "Leer el botón una sola vez al inicio", "Leerlo en cada vuelta", "Si no, el peatón llega tarde.")))],
    [U("Estado",
       T("fsm", "Máquina de estados", ("Un estado, una conducta", "Verde, amarillo, rojo. En cada uno sabes qué luces están y qué evento te saca."),
         ("Evento", "Un tic o el botón. El estado siguiente depende del actual y del evento, no de una cadena de if sueltos que se contradicen."),
         ("Botón en verde", "No saltas a rojo: pasas a amarillo.", ["El peatón espera un tic más."], "Transición explícita"),
         ("¿Dónde vive la regla de «en verde, el botón acorta»?", ["En un comentario", "En la transición de ese estado", "En el LED", "En la fuente"], 1, "La transición es la regla."),
         g("Estado", "Una conducta completa del sistema.", "Transición", "El paso a otro estado ante un evento."),
         e("Un if por cada combinación histórica", "Estados con nombre", "La historia cabe en el estado actual.", "Saltar de verde a rojo sin amarillo si el requisito lo pide", "Respeta la secuencia del requisito", "El botón no borra la seguridad del amarillo.")),
       T("sensor", "Leer un sensor", ("Analógico", "Un pin analógico da un entero en un rango, no la temperatura en grados. La conversión es tuya y la anotas."),
         ("Promedio", "Una lectura sola brinca. Promedias varias seguidas si el dato es lento, como una temperatura."),
         ("Lecturas 20, 22, 18", "El promedio es 20.", ["Publicas 20 y dices que fueron tres muestras."], "20"),
         ("¿El número crudo del pin ya es grados?", ["Sí", "No: hay que convertirlo con la escala del sensor", "Solo si es par", "Siempre es voltaje de línea"], 1, "El pin da cuentas. La hoja del sensor dice cómo pasarlas a unidades."),
         g("Conversión", "De cuentas del pin a la unidad física.", "Muestra", "Una lectura."),
         e("Publicar la cuenta cruda como °C", "Aplicar la escala", "210 no es 210 grados.", "Una sola lectura ruidosa como verdad", "Promediar o filtrar y decirlo", "El ruido no es la magnitud.")))])

print("definidas", len(out) if False else "pending")
path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
prev = json.loads(path.read_text())
ids = {m["id"] for m in out}
base = [m for m in prev if m["id"] not in ids]
path.write_text(json.dumps(base + out, ensure_ascii=False, indent=2))
print("total", len(base + out), [m["id"] for m in out])
