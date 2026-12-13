#!/usr/bin/env python3
import json
from pathlib import Path

def T(i, titulo, a, b, ej, preg, glo, err):
    return {
        "id": i, "titulo": titulo,
        "pasos": [[a[0], a[1]], [b[0], b[1]]],
        "ejemplo": [ej[0], ej[1], ej[2], ej[3]],
        "pregunta": [preg[0], preg[1], preg[2], preg[3]],
        "glosario": glo, "errores": err,
    }

def U(titulo, x, y):
    return {"titulo": titulo, "temas": [x, y]}

def M(**k):
    k.setdefault("puente", "")
    return k

def par(*args):
    if len(args) == 4:
        return [[args[0], args[1]], [args[2], args[3]]]
    if len(args) == 6:
        return [[args[0], args[1], args[2]], [args[3], args[4], args[5]]]
    raise TypeError(len(args))

mats = []

def add(i, sem, nombre, resumen, wiki, tool, horas, lecturas, video, unidades, puente=""):
    mats.append({
        "id": i, "semestre": sem, "nombre": nombre, "resumen": resumen,
        "wikipedia": wiki, "herramienta": tool, "horas": horas,
        "lecturas": lecturas, "video": video, "puente": puente, "unidades": unidades,
    })

add("opt-natural", 4, "Optativa de Estudio General de Ciencias Naturales",
    "Energía, calor y el dato medido: una optativa de ciencias naturales aterrizada en lo que un ingeniero en sistemas sí va a leer en un sensor o en un recibo.",
    "Energía", "fisica", "Unas 40 horas", ["fis2", "fiscol", "desmos"], "electronic",
    [U("Energía",
       T("joule", "Trabajo y joule", ("Fuerza y distancia", "Si la fuerza constante va en la dirección del movimiento, el trabajo es fuerza por distancia. La unidad es el joule: un newton por un metro."),
         ("Potencia", "La potencia es trabajo por segundo, en watts. Un aparato de 100 W consume 100 joules cada segundo."),
         ("Caja de 10 N que avanza 3 m", "El trabajo es 30 J.", ["W = 10 × 3."], "30 J"),
         ("¿Cuántos joules entrega un foco de 60 W en 2 s?", ["30", "120", "62", "2"], 1, "60 joules por segundo durante 2 segundos son 120."),
         par("Joule", "Newton por metro.", "Watt", "Joule por segundo."),
         par("Reportar trabajo sin dirección", "Si la fuerza es perpendicular, el trabajo de esa fuerza es cero", "Empujar hacia arriba mientras el objeto se mueve horizontal no hace ese trabajo.", "Usar el watt como energía", "El watt es potencia", "La energía es el watt por el tiempo.")),
       T("calor", "Calor y temperatura", ("No son lo mismo", "La temperatura es qué tan caliente está, en una escala. El calor es energía que pasa por una diferencia de temperatura."),
         ("Equilibrio", "Dos objetos en contacto largo tienden a la misma temperatura. El que estaba más caliente cedió energía."),
         ("Un café a 80 °C en un cuarto a 20 °C", "El café baja. El cuarto, enorme, casi no sube.", ["La energía sale del café."], "Se acerca a 20 °C"),
         ("¿Qué se transfiere cuando dos cuerpos a distinta temperatura se tocan?", ["Temperatura, como si fuera un fluido que se parte", "Energía, hasta acercar las temperaturas", "Masa", "Voltaje"], 1, "La temperatura no se parte en mitades. Se transfiere energía."),
         par("Temperatura", "Medida de lo caliente, no la energía total.", "Calor", "Energía en tránsito por diferencia de temperatura."),
         par("Promediar temperaturas y llamarlo calor", "El calor depende de la masa y del material", "Un vaso y una alberca a 40 °C no guardan la misma energía.", "Decir que el frío se mueve", "Se mueve energía del caliente al frío", "El frío no es una sustancia.")))],
    "En el plan esta materia es optativa de ciencias naturales. Aquí se concreta en energía y calor, que reaparecen en sensores y en el consumo de un equipo.")

add("opt-hum", 4, "Optativa de Estudio General de Humanidades",
    "Ética para quien construye sistemas: datos, crédito y el límite de lo que un prototipo de clase puede hacer con la vida de otras personas.",
    "Ética", "etica", "Unas 40 horas", ["nist", "owasp", "a11y"], "cyber",
    [U("Datos",
       T("minimo", "Pedir menos", ("El campo sobra", "Si el trámite no usa el CURP, no lo pidas. Cada dato guardado es un dato que se puede filtrar."),
         ("Propósito", "Lo que pediste para inscribir no se reutiliza para un anuncio. El propósito se dice antes."),
         ("App de lista de clase", "Guardas un apodo inventado y una calificación de práctica.", ["No el CURP ni la foto."], "Datos de juguete"),
         ("¿Qué dato no hace falta para calcular un promedio?", ["Los números", "El CURP", "La cantidad de datos", "La suma"], 1, "El promedio no usa la identidad de la persona."),
         par("Minimización", "Pedir solo lo que la tarea usa.", "Propósito", "El uso que anunciaste, no uno posterior."),
         par("Guardar el dato por si después sirve", "No lo guardes", "El después es una filtración esperando.", "Cambiar el propósito en silencio", "Vuelve a pedir permiso o no lo uses", "La persona aceptó otra cosa.")),
       T("credito", "Crédito y autoría", ("Quién hizo qué", "En un equipo, el reporte dice quién depuró y quién escribió. El último que subió el archivo no se queda con todo."),
         ("Lo ajeno", "Un fragmento de un tutorial se estudia y se reescribe, o se cita con la licencia. Pegarlo con tu nombre es plagio aunque compile."),
         ("Dos personas, un repositorio", "El README lista a las dos.", ["El commit de cada una se entiende."], "Crédito repartido"),
         ("Pegar un bloque con los comentarios del autor y tu nombre en la portada es…", ["Cita correcta", "Plagio", "Ingeniería", "Una licencia"], 1, "Ni cita ni reescritura: es entregarlo como tuyo."),
         par("Plagio", "Presentar como propia una obra ajena.", "Licencia", "Las condiciones para usar la obra de otro."),
         par("Borrar el comentario de copyright", "Eso no te vuelve autor", "La licencia no se quita con la tecla suprimir.", "Firmar solo quien entrega el zip", "Nombrar a quienes trabajaron", "Entregar no es haberlo hecho todo.")))],
    "En el plan esta materia es optativa de humanidades. Aquí se estudia como ética profesional de sistemas.")

add("numerico", 5, "Análisis Numérico",
    "Cuando la fórmula exacta no se despeja, un método con paso y error acotado sigue dando un número usable.",
    "Método numérico", "numerico", "Unas 64 horas", ["calc1", "calc2", "desmos"], "calculo",
    [U("Raíces",
       T("biseccion", "Bisección", ("Signo", "Si f(a) y f(b) tienen signo distinto y f es continua, hay una raíz en medio."),
         ("Paso", "El punto medio m = (a+b)/2. Te quedas con la mitad donde el signo cambia."),
         ("f(x) = x² − 2 en [1, 2]", "f(1) = −1, f(2) = 2. El medio es 1.5.", ["f(1.5) = 0.25, positivo: la raíz queda en [1, 1.5]."], "Intervalo a la izquierda"),
         ("¿Qué necesitas para empezar la bisección?", ["Dos puntos del mismo signo", "Dos puntos de signo distinto y continuidad", "La derivada siempre", "Un número complejo"], 1, "Sin cambio de signo el teorema no te da la raíz en ese intervalo."),
         par("Punto medio", "(izquierda + derecha) / 2.", "Raíz", "Donde la función vale cero."),
         par("Quedarte con la mitad que te gusta", "Con la que cambia de signo", "La otra no contiene la raíz que el teorema prometió.", "Parar en el primer medio y llamarlo exacto", "Es una aproximación", "Puedes seguir hasta el error que aceptes.")),
       T("newton-num", "Newton-Raphson", ("Idea", "La tangente corta el eje x más cerca de la raíz, si la derivada no es cero y empezaste razonablemente cerca."),
         ("Fórmula", "x nuevo = x − f(x)/f'(x). En x² − S es el promedio entre x y S/x."),
         ("S = 9, x = 2", "f = 4 − 9 = −5, f' = 4.", ["x nuevo = 2 − (−5)/4 = 3.25."], "3.25, camino a 3"),
         ("¿Qué pasa si f'(x) es 0 en tu punto?", ["El método da la raíz", "No puedes dividir: hay que cambiar de punto o de método", "Da infinito y está bien", "f vale 0"], 1, "La fórmula divide entre la derivada."),
         par("Tangente", "La recta con la pendiente f'(x).", "Iteración", "Repetir el paso con el número nuevo."),
         par("Empezar lejos y confiar en un solo paso", "Mira si se acerca", "Newton puede irse si el arranque es malo.", "Usarlo cuando la derivada es cero", "Cambia de método", "La división no existe."))),
     U("Error",
       T("error-num", "Error absoluto y relativo", ("Absoluto", "Es |aproximado − exacto|. Dice cuántas unidades te faltan."),
         ("Relativo", "El absoluto dividido entre el exacto. Un error de 1 en un valor de 2 es enorme; el mismo 1 en un millón, no."),
         ("Aproximas 3.16 y la raíz de 10 es cerca de 3.162", "El absoluto es cerca de 0.002.", ["El relativo es 0.002/3.162, muy chico."], "Poco relativo"),
         ("Error absoluto 5 sobre un valor de 10. ¿Relativo?", ["5", "0.5", "15", "2"], 1, "5/10 = 0.5, o 50 %."),
         par("Error absoluto", "Diferencia, en las unidades del dato.", "Error relativo", "Esa diferencia dividida entre el valor de referencia."),
         par("Celebrar un absoluto chico sin mirar el tamaño del dato", "Mira el relativo", "0.1 de error en 0.2 es la mitad.", "Dividir entre el aproximado y el exacto al azar", "El enunciado dice cuál es la referencia", "Suele ser el valor exacto o el aceptado.")),
       T("paso-h", "El paso manda el trabajo", ("Más fino", "En Euler o en una suma de rectángulos, partir a la mitad el paso suele acercar y duplica las cuentas."),
         ("Parar", "Paras cuando la diferencia entre dos pasos seguidos cabe en el error que aceptaste, no cuando te cansas."),
         ("h = 0.5 y luego h = 0.25", "El segundo hace el doble de evaluaciones.", ["Si el resultado casi no se movió, ya estabas cerca."], "Comparas las dos aproximaciones"),
         ("¿Qué no es un criterio de paro serio?", ["La diferencia entre dos h ya cabe en la tolerancia", "Me aburrí en el paso 3", "El error estimado está bajo lo pedido", "La raíz cambió menos que 0.001"], 1, "El cansancio no es una tolerancia."),
         par("Tolerancia", "El error que aceptas dejar.", "Paso", "El tamaño con el que avanzas o partes el intervalo."),
         par("Un solo h y publicarlo como exacto", "Repite con un h menor y compara", "Si se mueve mucho, no habías terminado.", "Hacer mil pasos sin mirar", "Para cuando el cambio ya es menor que la tolerancia", "Lo demás es trabajo sin información."))),
     U("Sistemas",
       T("gauss", "Eliminación con números reales", ("El mismo escalón", "Como en álgebra lineal: ceros debajo del pivote. Aquí el pivote puede ser un decimal chico."),
         ("Pivote chico", "Dividir entre un número casi cero infla el error. Si puedes, intercambias la fila con otra de pivote más grande."),
         ("Pivote 0.0001 y uno de 4 en la misma columna", "Intercambias antes de dividir.", ["El error de redondeo no se come la fila."], "Pivoteo parcial"),
         ("¿Por qué intercambiar filas si el pivote es casi cero?", ["Por estética", "Porque dividir entre un número diminuto amplifica el error", "Porque la fila está mal", "No se debe intercambiar nunca"], 1, "Es pivoteo: eliges un divisor más sano."),
         par("Pivoteo", "Elegir un pivote de mayor magnitud.", "Redondeo", "El corte de decimales que la máquina no puede evitar."),
         par("Dividir entre 1e-12 porque «ahí está»", "Busca otra fila", "Esa división domina el error.", "Creer que la computadora guarda decimales infinitos", "Guarda un número finito", "Por eso el orden de las operaciones importa.")),
       T("condicion", "Un sistema delicado", ("Mal condicionado", "Un cambio diminuto en los datos mueve mucho la solución. No es que hayas despejado mal: el problema es sensible."),
         ("Qué hacer", "Lo reportas. Más decimales de teatro no lo curan. A veces hay que replantear las ecuaciones."),
         ("Dos ecuaciones casi la misma recta", "El cruce se va lejos si mueves un coeficiente un poco.", ["La solución existe y es inestable."], "Sensibilidad"),
         ("Si un cambio mínimo en los datos mueve mucho la solución, el sistema está…", ["Perfecto", "Mal condicionado", "Sin solución siempre", "En enteros"], 1, "Sensible: mal condicionado."),
         par("Condición", "Qué tan sensible es la solución a los datos.", "Estabilidad", "Que el método no agregue otro error peor."),
         par("Pedir más decimales y dar por resuelto un sistema sensible", "Replantear o declarar la sensibilidad", "El dígito extra no cambia la geometría.", "Culpar solo al redondeo", "A veces el modelo ya es sensible", "Hay que decirlo.")))])

add_path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
prev = json.loads(add_path.read_text()) if add_path.exists() else []
# Este script reemplaza el extra: corre después de armar_mas.py, que deja solo lo suyo.
# Guardamos solo lo de armar (discreta) más esto, evitando duplicar ids.
ids = {m["id"] for m in mats}
base = [m for m in prev if m["id"] not in ids]
add_path.write_text(json.dumps(base + mats, ensure_ascii=False, indent=2))
print("total", len(base + mats))
