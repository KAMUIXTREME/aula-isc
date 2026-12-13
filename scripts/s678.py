#!/usr/bin/env python3
import json
from pathlib import Path

def tema(i, titulo, pasos, ejemplo, pregunta, glosario, errores):
    return {"id": i, "titulo": titulo, "pasos": pasos, "ejemplo": ejemplo, "pregunta": pregunta, "glosario": glosario, "errores": errores}

def u(n, a, b):
    return {"titulo": n, "temas": [a, b]}

def m(i, sem, nombre, resumen, wiki, tool, lect, video, unidades, puente=""):
    return {"id": i, "semestre": sem, "nombre": nombre, "resumen": resumen, "wikipedia": wiki, "herramienta": tool,
            "horas": "Unas 48 a 64 horas", "lecturas": lect, "video": video, "puente": puente, "unidades": unidades}

def P(a, b, c, d):
    return [[a, b], [c, d]]

def E(t, en, pasos, r):
    return [t, en, pasos, r]

def Q(t, opts, i, w):
    return [t, opts, i, w]

def G(a, b, c, d):
    return [[a, b], [c, d]]

def R(a, b, c, d, e, f):
    return [[a, b, c], [d, e, f]]

mats = []

def add(*args, **kwargs):
    mats.append(m(*args, **kwargs))

add("bd-av", 6, "Bases de Datos Avanzadas",
    "Índices y transacciones: encontrar una fila sin leerlas todas, y no dejar a medias un movimiento de dinero.",
    "Base de datos", "sql", ["indexluke", "pg", "sqlite"], "mysql",
    [u("Rendimiento",
       tema("indice", "Índice",
            P("Para qué", "Sin índice, un WHERE por id puede leer la tabla completa. El índice apunta a la fila.",
              "Costo", "Acelera lecturas y encarece escrituras, porque hay que mantenerlo."),
            E("WHERE id = 4 en una tabla grande", "Con índice el motor no recorre todo.", ["El plan de la consulta lo muestra."], "Búsqueda por índice"),
            Q("¿Indizar todas las columnas es siempre mejor?", ["Sí", "No: cada escritura actualiza cada índice", "Solo en textos", "Sí si hay JOIN"], 1, "El índice se paga al insertar y al actualizar."),
            G("Índice", "Atajo hacia las filas.", "Plan", "La decisión del motor para ejecutar la consulta."),
            R("Indizar por reflejo", "Indiza lo que filtras o unes", "Lo demás estorba en la escritura.",
              "Creer que el índice cambia las filas del resultado", "Cambia el costo", "Si el resultado cambia, la consulta está mal.")),
       tema("tx", "Transacción",
            P("Todo o nada", "Los pasos van juntos. Si uno falla, se deshace el grupo.",
              "Aislamiento", "Otra transacción no debería decidir con tu cambio a medias."),
            E("Pasar 10 de la cuenta A a la B", "La resta y la suma están en la misma transacción.", ["O se confirman las dos o ninguna."], "COMMIT o ROLLBACK"),
            Q("Si la transacción se deshace, ¿qué queda de sus cambios?", ["La mitad", "Ninguno", "El doble", "Solo el primero"], 1, "ROLLBACK regresa el grupo completo."),
            G("COMMIT", "Confirma.", "ROLLBACK", "Deshace."),
            R("Dos UPDATE sueltos que deben ser uno", "Mételos en una transacción", "Si el proceso muere, queda inconsistente.",
              "Leer dinero a medias de otra transacción", "Respeta el aislamiento", "Puedes contar un saldo que ya se fue.")))],
     [u("Consultas",
        tema("vista", "Vista",
             P("Qué es", "Una vista es una consulta con nombre. No copia los datos: los arma cuando la preguntas.",
               "Para qué", "Escondes el JOIN del reporte y das un nombre estable, aunque cambie una tabla por dentro."),
             E("Vista de alumnos con promedio alto", "SELECT sobre la vista no repite el WHERE en cada reporte.", ["El filtro vive en un solo lugar."], "Un nombre para la consulta"),
             Q("¿Una vista guarda una copia de las filas?", ["Siempre", "No en la vista normal: se calcula al consultarla", "Solo los lunes", "Sí si tiene JOIN"], 1, "La vista simple es una consulta guardada, no una tabla nueva."),
             G("Vista", "Consulta con nombre.", "Tabla base", "Donde sí viven las filas."),
             R("Creer que borrar la vista borra a los alumnos", "Borra la definición", "Los datos siguen en las tablas.",
               "Poner lógica distinta en cada reporte", "Una vista", "Si no, el filtro se copia y se desfasa.")),
        tema("nulls", "NULL",
             P("No es cero", "NULL es ausencia. NULL = NULL no es verdadero en SQL: la comparación con NULL se hace con IS NULL.",
               "COUNT", "COUNT(columna) no cuenta los NULL de esa columna. COUNT(*) sí cuenta la fila."),
             E("Calificación NULL", "Ese alumno no tiene número. No es un cero.", ["El promedio no debería tratarlo como reprobado por arte de magia."], "Hay que decidir la regla"),
             Q("¿NULL = 0 es verdadero?", ["Sí", "No", "Solo en enteros", "Solo en textos"], 1, "NULL no es igual a cero. Se pregunta con IS NULL."),
             G("NULL", "Ausencia de valor.", "IS NULL", "La prueba correcta de ausencia."),
             R("Sumar NULL como cero sin decirlo", "Decide y escríbelo", "El motor no suma NULL como cero en un SUM: lo ignora.",
               "WHERE col = NULL", "WHERE col IS NULL", "La igualdad no encuentra NULL.")))])

# Fix: I passed two lists to m() as unidades. m() signature is unidades as one list.
# Looking at def m: unidades is one argument. I passed [u(...)] , [u(...)] as two args.
# That will TypeError. I need to check the call.
print("stop and fix calls")
path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
print("not written yet", len(mats))
