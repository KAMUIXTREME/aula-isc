#!/usr/bin/env python3
import json
from pathlib import Path

def tema(i, titulo, pasos, ejemplo, pregunta, glosario, errores):
    return {"id": i, "titulo": titulo, "pasos": pasos, "ejemplo": ejemplo,
            "pregunta": pregunta, "glosario": glosario, "errores": errores}

def u(nombre, a, b):
    return {"titulo": nombre, "temas": [a, b]}

def m(i, sem, nombre, resumen, wiki, tool, lect, video, unidades, puente=""):
    return {"id": i, "semestre": sem, "nombre": nombre, "resumen": resumen, "wikipedia": wiki,
            "herramienta": tool, "horas": "Unas 48 a 64 horas", "lecturas": lect, "video": video,
            "puente": puente, "unidades": unidades}

P = lambda a, b, c, d: [[a, b], [c, d]]
E = lambda t, en, pasos, r: [t, en, pasos, r]
Q = lambda t, opts, i, w: [t, opts, i, w]
G = P
R = lambda a, b, c, d, e, f: [[a, b, c], [d, e, f]]

mats = []

mats.append(m("so", 5, "Sistemas Operativos",
    "Procesos, turnos de CPU y páginas de memoria.",
    "Sistema operativo", "planificador", ["ostep", "osbook", "wikiSo"], "os",
    [u("Procesos",
       tema("proceso", "Proceso e hilo",
            P("Proceso", "Un programa en ejecución, con su memoria. El sistema lo separa de los otros.",
              "Hilo", "Una secuencia dentro del proceso. Comparte la memoria, así que una variable global es de todos los hilos."),
            E("Dos hilos suman la misma cuenta", "Sin coordinación se pierde un incremento.", ["El resultado no coincide con la suma de escritorio."], "Condición de carrera"),
            Q("¿Qué comparten los hilos de un proceso?", ["Nada", "La memoria del proceso", "El disco ajeno", "La BIOS"], 1, "Por eso hay que coordinar el acceso al mismo dato."),
            G("Proceso", "Programa en ejecución con recursos.", "Hilo", "Ejecución dentro del proceso."),
            R("Ignorar que dos hilos pisan el dato", "Coordina el acceso", "El sistema no ordena tus sumas.",
              "Crear hilos sin límite", "Acótalos", "Cada uno gasta memoria.")),
       tema("fcfs-t", "FCFS y round robin",
            P("FCFS", "El primero corre hasta acabar si no hay desalojo. Un trabajo largo deja esperando a uno corto.",
              "Round robin", "Cada quien recibe un quantum y, si le queda, vuelve al final de la cola."),
            E("Ráfagas 5, 3 y 4, llegada juntas, FCFS", "Esperas 0, 5 y 8.", ["Promedio (0+5+8)/3."], "13/3"),
            Q("¿Qué corta el turno en round robin?", ["Nada", "El quantum", "El disco", "La contraseña"], 1, "Al terminar el quantum pasa el siguiente."),
            G("Quantum", "Tiempo máximo seguido en el CPU.", "Espera", "Tiempo en cola, sin la ráfaga propia."),
            R("Llamar espera al promedio de las ráfagas", "La espera es el tiempo en cola", "La ráfaga es trabajo.",
              "Quantum enorme", "Se parece a FCFS", "Si el quantum cubre la ráfaga, no hay turno."))),
     u("Memoria",
       tema("pagina", "Páginas",
            P("Página", "Bloque de memoria del proceso. La RAM tiene marcos y no guarda todas las páginas.",
              "FIFO", "Si falta la página, hay fallo. FIFO echa la que lleva más tiempo cargada."),
            E("Refs 1 2 3 1 y 2 marcos", "Entran 1 y 2, 3 echa a 1, y 1 falla de nuevo.", ["4 fallos."], "4"),
            Q("Un acierto de página es cuando…", ["La página no está", "La página ya está en RAM", "El disco está lleno", "El proceso termina"], 1, "No hay que traerla."),
            G("Fallo", "La página no estaba en RAM.", "Marco", "Hueco de RAM."),
            R("Contar aciertos como fallos", "Solo cuenta si no estaba", "El acierto no va al disco.",
              "Echar la más nueva en FIFO", "Echa la más antigua", "Esa es la regla.")),
       tema("permiso", "Archivos y permisos",
            P("Directorio", "El nombre vive en el directorio. Borrar el nombre no siempre borra ya los bytes.",
              "Permiso", "Leer, escribir y ejecutar son distintos. Ver el archivo no es poder ejecutarlo."),
            E("Script sin permiso de ejecución", "El sistema lo rechaza aunque el texto esté bien.", ["El error es de permiso."], "No corre"),
            Q("¿Borrar el nombre garantiza que los bytes desaparecieron?", ["Siempre al instante", "No necesariamente", "Solo si es PDF", "Sí"], 1, "Los bloques pueden seguir hasta reutilizarse."),
            G("Permiso", "La operación autorizada.", "Directorio", "Tabla de nombres."),
            R("chmod 777 para que corra", "El permiso mínimo", "777 abre de más.",
              "Subir un secreto porque el archivo no se ve en el listado", "Si está en el repo, está", "Ocultar no es proteger.")))]))

mats.append(m("computacion", 5, "Teoría de la Computación",
    "Autómatas finitos, lenguajes regulares y el límite de lo decidible.",
    "Teoría de la computación", "automatas", ["stanford", "automata", "crafting"], "algo2",
    [u("Autómatas",
       tema("afd-t", "Autómata finito",
            P("Determinista", "Con un símbolo, desde un estado, hay un solo siguiente.",
              "Aceptar", "La cadena se acepta si terminas en un estado final."),
            E("Cadenas que terminan en 1", "01011 termina en el estado final.", ["Se acepta."], "Acepta"),
            Q("Ese autómata, con la cadena 10, …", ["Acepta", "Rechaza", "Cuenta los ceros y acepta", "No puede leer"], 1, "Termina en 0."),
            G("AFD", "Autómata finito determinista.", "Estado final", "Donde la cadena se acepta."),
            R("Aceptar por tener un 1 en cualquier lugar", "Simula el recorrido", "Este diseño mira cómo terminas.",
              "Dos flechas con el mismo símbolo", "Ya no es determinista", "El siguiente estado debe ser único.")),
       tema("regular", "Lenguaje regular",
            P("Qué cabe", "Lo que un autómata finito reconoce. Las expresiones regulares de los editores están en esta familia.",
              "Qué no", "Paréntesis anidados sin una profundidad máxima no caben en un número fijo de estados."),
            E("a y luego b, con varias a", "aaab sí. Solo a, no.", ["La b final es obligatoria en este patrón."], "aaab acepta"),
            Q("¿Un autómata finito cuenta anidaciones sin tope?", ["Sí", "No", "Solo con dos estados", "Sí si el alfabeto es pequeño"], 1, "La profundidad arbitraria no cabe en estados fijos."),
            G("Regular", "Reconocido por un autómata finito.", "Expresión regular", "Notación de ese lenguaje."),
            R("Decir que todo lenguaje es regular", "El anidado sin cota no lo es", "Pide una pila.",
              "Una sola cadena define el lenguaje", "El patrón completo", "Una cadena es un ejemplo."))),
     u("Límites",
       tema("parada", "Problema de la parada",
            P("Decidible", "Hay un procedimiento que siempre responde sí o no.",
              "La parada", "No existe un programa que diga, para cualquier programa y cualquier dato, si ese programa se detiene."),
            E("El editor de esta aula corta a 1.5 s", "Eso no demuestra que el programa pare en todos los datos.", ["Solo muestra ese intento."], "No es una prueba de parada"),
            Q("¿Hay un verificador universal de parada?", ["Sí", "No", "Solo para SQL", "Solo si el programa es corto"], 1, "El problema de la parada no es decidible."),
            G("Decidible", "Se responde sí o no en todos los casos.", "Parada", "Saber si un programa termina."),
            R("Un límite de tiempo prueba que siempre para", "Solo prueba ese caso", "Otro dato puede ciclar.",
              "Concluir que nada se puede calcular", "Mucho sí se puede", "El límite no borra la suma ni el autómata.")),
       tema("gramatica", "Gramática",
            P("Reglas", "Una gramática produce cadenas. El lenguaje es el conjunto que sí sale.",
              "Variables", "Mientras quede una variable como S, la cadena no está terminada. Se aplican reglas hasta dejar solo símbolos del alfabeto."),
            E("S → aS | b", "Produce b, ab, aab, y así.", ["Todas terminan en b y antes solo hay a."], "b, ab, aab"),
            Q("En S → aS | b, ¿ab sale?", ["No", "Sí", "Solo b", "Solo aa"], 1, "a y luego S, y S puede ser b: ab."),
            G("Gramática", "Reglas que producen cadenas.", "Lenguaje", "Las cadenas que sí se producen."),
            R("Confundir el símbolo inicial con una cadena final", "Hay que aplicar reglas hasta quitar variables", "S no es la cadena.",
              "Decir que una gramática solo produce una cadena", "Puede producir infinitas", "La recursión aS lo permite.")))]))

path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
prev = json.loads(path.read_text())
ids = {item["id"] for item in mats}
base_prev = [item for item in prev if item["id"] not in ids]
path.write_text(json.dumps(base_prev + mats, ensure_ascii=False, indent=2))
print("cerrar", [item["id"] for item in mats], "total", len(base_prev + mats))
