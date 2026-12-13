#!/usr/bin/env python3
import json
from pathlib import Path

def T(i, titulo, a, b, ej, preg, glo, err):
    return {"id": i, "titulo": titulo, "pasos": [[a[0], a[1]], [b[0], b[1]]],
            "ejemplo": [ej[0], ej[1], ej[2], ej[3]], "pregunta": preg, "glosario": glo, "errores": err}

def U(n, x, y):
    return {"titulo": n, "temas": [x, y]}

def g(a, b, c, d):
    return [[a, b], [c, d]]

def e(a, b, c, d, f, h):
    return [[a, b, c], [d, f, h]]

out = []

def pack(i, sem, nombre, resumen, wiki, tool, horas, lect, video, u1, u2, puente=""):
    add(id=i, semestre=sem, nombre=nombre, resumen=resumen, wikipedia=wiki, herramienta=tool,
        horas=horas, lecturas=lect, video=video, puente=puente, unidades=[u1, u2])

def add(**k):
    k.setdefault("puente", "")
    out.append(k)

def pack(i, sem, nombre, resumen, wiki, tool, horas, lect, video, u1, u2, puente=""):
    add(id=i, semestre=sem, nombre=nombre, resumen=resumen, wikipedia=wiki, herramienta=tool,
        horas=horas, lecturas=lect, video=video, puente=puente, unidades=[u1, u2])

pack("so", 5, "Sistemas Operativos",
     "Procesos, el planificador y la memoria: quién corre, cuánto espera y qué página está en RAM.",
     "Sistema operativo", "planificador", "Unas 64 horas", ["ostep", "osbook", "wikiSo"], "os",
     U("Procesos",
       T("proceso", "Proceso e hilo", ("Proceso", "Un programa en ejecución con su memoria y sus archivos. El sistema lo aísla de los demás."),
         ("Hilo", "Una secuencia de instrucciones dentro del proceso. Los hilos de un proceso comparten la memoria y por eso hay que cuidar las variables."),
         ("Dos hilos suman la misma variable", "Sin candado, el resultado puede perder una suma.", ["El valor final no es el de la cuenta de escritorio."], "Condición de carrera"),
         ("¿Qué comparten los hilos de un mismo proceso?", ["Nada", "La memoria del proceso", "El disco de otro usuario", "La BIOS"], 1, "Comparten el espacio del proceso. Por eso una variable global es de todos."),
         g("Proceso", "Programa en ejecución con sus recursos.", "Hilo", "Secuencia de ejecución dentro del proceso."),
         e("Creer que dos hilos no se pisan", "Si tocan el mismo dato, hace falta coordinación", "El sistema no adivina tu intención.", "Un hilo por cada clic sin límite", "Un número acotado", "Cada hilo cuesta memoria.")),
       T("fcfs-t", "FCFS y round robin", ("FCFS", "El primero que llega corre hasta terminar, si no hay desalojo. Es simple y puede dejar un trabajo largo delante de uno corto."),
         ("Round robin", "Cada uno corre un quantum y, si le queda trabajo, vuelve al final de la cola. Nadie se queda con el procesador."),
         ("Ráfagas 5, 3 y 4, todos llegan juntos, FCFS", "Esperas 0, 5 y 8. Promedio 13/3.", ["El corto espera al largo."], "4.33"),
         ("¿Qué evita que un proceso largo no suelte el CPU en round robin?", ["Nada", "El quantum", "La memoria RAM", "El disco"], 1, "Al acabarse el quantum, sale y pasa el siguiente."),
         g("Quantum", "El tiempo máximo seguido que corre un proceso.", "Espera", "Tiempo en la cola, sin contar su propia ráfaga."),
         e("Promediar las ráfagas y llamarlo espera", "La espera es el tiempo en cola", "La ráfaga es trabajo, no espera.", "Round robin con quantum enorme", "Se parece a FCFS", "Si el quantum cabe toda la ráfaga, no hay turnos."))),
     U("Memoria",
       T("pagina", "Páginas y fallos", ("Página", "La memoria del proceso se parte en bloques del mismo tamaño. La RAM guarda algunas, no todas."),
         ("Fallo", "Si la página no está en RAM, hay un fallo y hay que traerla. FIFO echa la que lleva más tiempo."),
         ("Referencias 1 2 3 1 con 2 marcos, FIFO", "1 falla, 2 falla, 3 falla y echa a 1, 1 falla otra vez.", ["4 fallos."], "4"),
         ("Con más marcos, ¿qué suele pasar con los fallos?", ["Siempre suben", "Suelen bajar, porque cabe más", "No cambian nunca", "Se vuelven cero con 2"], 1, "Más espacio evita echar páginas que vas a volver a usar. Hay excepciones, pero la idea de partida es esa."),
         g("Fallo de página", "La referencia no está en RAM.", "Marco", "Hueco de RAM del tamaño de una página."),
         e("Contar un acierto como fallo", "Fallo es cuando no estaba", "El acierto no trae la página de disco.", "FIFO que echa la más reciente", "Echa la más antigua", "Esa es la regla."))),
       T("archivo-so", "Archivos", ("Nombre y bytes", "El sistema guarda el nombre en un directorio y los bytes en bloques. Borrar el nombre no siempre borra ya los bytes."),
         ("Permiso", "Leer, escribir y ejecutar son permisos distintos. Que veas el archivo no implica que puedas ejecutarlo."),
         ("chmod y un script", "Sin permiso de ejecución, el sistema se niega aunque el texto esté bien.", ["El fallo es de permiso, no de sintaxis."], "Permiso"),
         ("¿Borrar el nombre en el directorio garantiza que los bytes ya no existen?", ["Sí, al instante siempre", "No necesariamente: pueden seguir hasta que se reutilicen", "Solo en Windows", "Sí si es de texto"], 1, "El directorio y los bloques no son el mismo paso."),
         g("Directorio", "La tabla de nombres.", "Permiso", "Qué operación se permite sobre el archivo."),
         e("Subir un secreto al repo porque el archivo «no se ve»", "Si está en el árbol, se ve", "Ocultar no es cifrar.", "chmod 777 para que compile", "El permiso mínimo que necesitas", "777 abre de más."))))

pack("computacion", 5, "Teoría de la Computación",
     "Lenguajes, autómatas y el límite de lo que un programa puede decidir.",
     "Teoría de la computación", "automatas", "Unas 64 horas", ["stanford", "automata", "crafting"], "algo2",
     U("Autómatas",
       T("afd-t", "Autómata finito", ("Estados", "Un AFD lee un símbolo y pasa a un solo estado siguiente. No adivina."),
         ("Aceptar", "La cadena se acepta si, al terminarla, estás en un estado final. El camino importa, no solo cuántos unos hubo, salvo que el autómata esté diseñado para contarlos."),
         ("Termina en 1: q0 y q1, 1 cambia de estado", "01011 termina en q1.", ["Se acepta."], "Acepta"),
         ("Si el AFD solo acepta las que terminan en 1, ¿qué hace con 10?", ["Acepta", "Rechaza", "Se queda a la mitad", "Cuenta los unos"], 1, "Termina en 0, fuera del estado final."),
         g("AFD", "Autómata finito determinista.", "Estado final", "Uno en el que la cadena se acepta."),
         e("Aceptar porque «tiene un 1»", "Simula hasta el final", "El diseño de esta página mira el último símbolo.", "Dos flechas con el mismo símbolo saliendo del mismo estado", "Eso ya no es determinista", "En un AFD el siguiente estado es único.")),
       T("regular", "Lenguaje regular", ("Lo que un AFD puede", "Los lenguajes regulares son los que un autómata finito reconoce. Las expresiones regulares de los editores viven en esta familia, con detalles de sintaxis."),
         ("Lo que no", "«Tantas aperturas como cierres» en el centro, como paréntesis anidados sin cota, no cabe en un número fijo de estados."),
         ("a* b", "Cualquier cantidad de a y luego una b.", ["aaab se acepta. b se acepta. a no."], "La b final es obligatoria"),
         ("¿Un autómata finito puede contar paréntesis anidados sin un tope?", ["Sí, siempre", "No: le faltan estados para profundidades arbitrarias", "Solo si el alfabeto es binario", "Sí si es determinista"], 1, "La profundidad no está acotada y los estados sí."),
         g("Lenguaje regular", "El que reconoce un autómata finito.", "Expresión regular", "Una forma de escribir ese lenguaje."),
         e("Creer que toda propiedad de cadenas es regular", "Anidar sin cota no lo es", "Hace falta una pila.", "Probar con una sola cadena y dar por descrito el lenguaje", "Mira el patrón completo", "Una cadena no fija el lenguaje."))),
     U("Límite",
       T("turing", "Lo computable", ("Idea", "Una máquina de Turing es el modelo de lo que un programa puede calcular si le das tiempo y cinta."),
         ("No todo", "Hay preguntas bien planteadas que ningún programa responde para todas las entradas. El ejemplo clásico es saber si un programa cualquiera se detiene."),
         ("Tu ciclo infinito", "No hay un verificador universal que, mirando cualquier programa, diga siempre si va a parar.", ["Por eso pruebas con un tiempo límite en el editor de esta aula."], "No es decidible en general"),
         ("¿Existe un programa que diga, para cualquier otro, si se detiene?", ["Sí", "No, no en el caso general", "Solo en JavaScript", "Solo si tiene menos de 10 líneas"], 1, "El problema de la parada no es decidible."),
         g("Decidible", "Hay un programa que responde sí o no en todos los casos.", "Problema de la parada", "Decidir si un programa se detiene."),
         e("Un tiempo límite en una prueba demuestra que el programa para siempre", "Solo demuestra que paró en ese caso", "Otro dato puede no parar.", "Concluir que nada es computable", "Muchas cosas sí lo son", "El límite no borra lo que sí sabemos calcular."))))

# El resto de materias, dos unidades cada una, texto propio.
def duo(i, sem, nombre, resumen, wiki, tool, lect, video, puente, temas):
    # temas: 4 tuples (id, titulo, s1, s2, ej, preg, glo, err) agrupadas de 2 en 2 con nombres de unidad u1 u2
    u1, n1, a, b = temas[0]
    u2, n2, c, d = temas[1]
    pack = None
    add(id=i, semestre=sem, nombre=nombre, resumen=resumen, wikipedia=wiki, herramienta=tool,
        horas="Unas 48 a 64 horas, según la materia", lecturas=lect, video=video, puente=puente,
        unidades=[U(n1, a, b), U(n2, c, d)])

# helper local uses add already; duo above calls add. But U is defined. duo references add. Good.
# Wait I defined duo to call add but the first line uses pack unused. Fine.

def top(i, titulo, s1h, s1, s2h, s2, eh, ee, es, er, q, opts, ci, why, g1, g1d, g2, g2d, e1, e2, e3, e4, e5, e6):
    return T(i, titulo, (s1h, s1), (s2h, s2), (eh, ee, es, er), (q, opts, ci, why), g(g1, g1d, g2, g2d), e(e1, e2, e3, e4, e5, e6))

# I'll add subjects with explicit U() calls via add() to avoid the duo bug if T isn't in scope - T is in scope.

add(id="bd-av", semestre=6, nombre="Bases de Datos Avanzadas",
    resumen="Índices, transacciones y el momento en que dos personas escriben a la vez.",
    wikipedia="Base de datos", herramienta="sql", horas="Unas 64 horas",
    lecturas=["indexluke", "pg", "sqlite"], video="mysql", puente="",
    unidades=[
        U("Índices y transacciones",
          T("indice", "Para qué un índice", ("Búsqueda", "Sin índice, encontrar un alumno por id puede leer la tabla entera. El índice es una estructura que apunta a la fila."),
            ("Costo", "El índice acelera la lectura y vuelve más cara la escritura, porque hay que mantenerlo. No indizas cada columna por reflejo."),
            ("WHERE id = 4 en una tabla grande", "Con índice, el motor no recorre todo.", ["El plan lo dice."], "Búsqueda directa"),
            ("¿Un índice en cada columna es siempre mejor?", ["Sí", "No: cada escritura tiene que actualizarlos", "Solo en SQLite", "Sí si son textos"], 1, "El índice se paga en las escrituras."),
            g("Índice", "Estructura para encontrar filas sin leerlas todas.", "Plan", "Cómo el motor decidió ejecutar la consulta."),
            e("Indizar todo", "Indiza lo que filtras o unes seguido", "Lo demás estorba.", "Creer que el índice cambia el resultado", "Cambia el costo, no las filas correctas", "Si el resultado cambia, la consulta está mal.")),
          T("tx", "Transacción", ("Todo o nada", "Una transacción agrupa pasos. Si uno falla, se deshace el grupo. No queda el cargo sin el abono."),
            ("Aislamiento", "Dos transacciones no deben verse a medias. El nivel de aislamiento dice qué sí pueden ver."),
            ("Transferir 10 de A a B", "Restas A y sumas B en la misma transacción.", ["Si la segunda falla, la primera no se queda."], "COMMIT o ROLLBACK"),
            ("¿Qué pasa si la transacción se deshace?", ["Queda la mitad", "Ninguno de sus cambios permanece", "Se borra la base", "Se duplica el dinero"], 1, "ROLLBACK regresa al estado anterior del grupo."),
            g("COMMIT", "Confirma la transacción.", "ROLLBACK", "La deshace."),
            e("Dos UPDATEs sueltos que deben ir juntos", "Una transacción", "Si el proceso muere en medio, queda inconsistente.", "Leer un dato a medias de otra transacción y decidir con eso", "Conoce el aislamiento", "Puedes contar dinero que ya no está.")))
    ])

path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
prev = json.loads(path.read_text())
ids = {m["id"] for m in out}
base = [m for m in prev if m["id"] not in ids]
path.write_text(json.dumps(base + out, ensure_ascii=False, indent=2))
print("agregadas", [m["id"] for m in out], "total", len(base + out))
