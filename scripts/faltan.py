#!/usr/bin/env python3
import json
from pathlib import Path

def tema(i, titulo, pasos, ejemplo, pregunta, glosario, errores):
    return {"id": i, "titulo": titulo, "pasos": pasos, "ejemplo": ejemplo, "pregunta": pregunta, "glosario": glosario, "errores": errores}

def u(nombre, a, b):
    return {"titulo": nombre, "temas": [a, b]}

def m(i, sem, nombre, resumen, wiki, tool, lect, video, unidades, puente=""):
    return {"id": i, "semestre": sem, "nombre": nombre, "resumen": resumen, "wikipedia": wiki, "herramienta": tool,
            "horas": "Unas 48 a 64 horas", "lecturas": lect, "video": video, "puente": puente, "unidades": unidades}

P = lambda a, b, c, d: [[a, b], [c, d]]
E = lambda t, en, pasos, r: [t, en, pasos, r]
Q = lambda t, opts, i, w: [t, opts, i, w]
G = P
R = lambda a, b, c, d, e, f: [[a, b, c], [d, e, f]]
mats = []

def A(*a, **k):
    mats.append(m(*a, **k))

A("bd-av", 6, "Bases de Datos Avanzadas", "Índices, transacciones y NULL.", "Base de datos", "sql", ["indexluke", "pg", "sqlite"], "mysql", [
    u("Índice y transacción",
      tema("indice", "Índice", P("Atajo", "Sin índice, buscar por id puede leer toda la tabla. El índice apunta a la fila.", "Costo", "Acelera la lectura y encarece la escritura, porque también hay que actualizarlo."),
           E("WHERE id = 4", "Con índice no recorres toda la tabla.", ["El plan de la consulta lo dice."], "Búsqueda directa"),
           Q("¿Indizar todas las columnas conviene siempre?", ["Sí", "No: cada escritura mantiene todos los índices", "Solo si hay NULL", "Sí en textos"], 1, "El índice se paga al escribir."),
           G("Índice", "Estructura para no leer toda la tabla.", "Plan", "Cómo el motor ejecuta la consulta."),
           R("Indizar todo", "Indiza lo que filtras", "Lo demás estorba.", "Creer que cambia el resultado", "Cambia el costo", "Si cambian las filas, la consulta está mal.")),
      tema("tx", "Transacción", P("Grupo", "Varios cambios se confirman juntos o se deshacen juntos.", "Aislamiento", "Otra sesión no debe decidir con tu cambio a medias."),
           E("Pasar 10 pesos de A a B", "La resta y la suma van en la misma transacción.", ["O las dos, o ninguna."], "COMMIT o ROLLBACK"),
           Q("ROLLBACK deja…", ["La mitad de los cambios", "Ningún cambio de esa transacción", "El doble", "La tabla borrada"], 1, "Se deshace el grupo completo."),
           G("COMMIT", "Confirma.", "ROLLBACK", "Deshace."),
           R("Dos UPDATE sueltos que son un solo movimiento", "Una transacción", "Si el proceso muere, queda inconsistente.", "WHERE col = NULL", "IS NULL", "La igualdad no encuentra NULL."))),
    u("NULL y vistas",
      tema("nulls", "NULL no es cero", P("Ausencia", "NULL no es 0 ni cadena vacía. Se pregunta con IS NULL.", "COUNT", "COUNT(columna) se salta los NULL. COUNT(*) cuenta la fila."),
           E("Calificación NULL", "No es un reprobado automático.", ["Hay que decidir si entra al promedio."], "Regla explícita"),
           Q("¿NULL = 0?", ["Sí", "No", "Solo en enteros", "Solo en AVG"], 1, "NULL no es igual a cero."),
           G("NULL", "Ausencia de valor.", "IS NULL", "La comparación correcta."),
           R("Tratar NULL como 0 sin decirlo", "Escríbelo si esa es la regla", "El motor no lo hace solo en las sumas.", "WHERE nota = NULL", "IS NULL", "La igualdad no sirve.")),
      tema("vista", "Vista", P("Consulta con nombre", "La vista normal no copia filas: se calcula al pedirla.", "Un solo filtro", "El reporte usa el nombre y el WHERE vive en un lugar."),
           E("Vista de promedios altos", "Los reportes consultan la vista.", ["No repiten el filtro."], "Un nombre estable"),
           Q("Borrar la vista, ¿borra a los alumnos?", ["Sí", "No: borra la definición", "Solo si tiene JOIN", "Sí si es materializada siempre"], 1, "Las filas siguen en las tablas base."),
           G("Vista", "Consulta guardada con nombre.", "Tabla base", "Donde viven las filas."),
           R("Creer que la vista es otra copia que hay que actualizar a mano", "Se calcula", "Salvo que sea materializada y lo sepas.", "Repetir el filtro en diez reportes", "Una vista", "Si no, se desfasan.")))])

A("devops", 6, "Desarrollo y Operaciones",
  "Integrar, probar y desplegar en un tubo que se detiene si una etapa falla.",
  "DevOps", "devops", ["factor", "git", "k8s"], "node", [
    u("Integración",
      tema("pipeline", "Pipeline", P("Etapas", "Confirmar, construir, probar, desplegar. Si la prueba falla, no se despliega.", "Mismo comando", "Lo que corre en tu máquina y en el tubo debe ser el mismo comando, escrito, no de memoria."),
           E("La prueba falla", "El despliegue no corre.", ["Se corrige la prueba o el código, no se brinca la etapa."], "El tubo se detiene"),
           Q("Si falla la prueba, ¿qué sigue?", ["Se despliega igual", "No se despliega", "Se borra el repositorio", "Se apaga la prueba para siempre"], 1, "El tubo existe para frenar eso."),
           G("Pipeline", "Etapas automáticas de la entrega.", "CI", "Integración continua: construir y probar en cada cambio."),
           R("Desplegar a mano saltando la prueba rota", "Arregla la prueba", "El atajo es el incidente de mañana.", "Un comando que solo tú conoces", "Está en el archivo del tubo", "Si no, no es repetible.")),
      tema("config", "Configuración fuera del código", P("Doce factores", "La configuración que cambia entre tu máquina y el servidor no va hardcodeada. Va en el entorno.", "Secreto", "Una clave no se confirma en Git. Si se coló, se rota: borrarla del último commit no basta si ya se empujó."),
           E("La URL de la base en el código", "Se saca a una variable de entorno.", ["El mismo build sirve en dos lugares."], "Sin la URL pegada"),
           Q("Una clave que ya se empujó a Git se resuelve…", ["Borrando la línea y ya", "Rotándola, porque pudo copiarse", "Ignorándola", "Cambiando el nombre del archivo"], 1, "Quien clonó el repo pudo verla."),
           G("Entorno", "Variables del lugar donde corre el programa.", "Secreto", "Credencial que no va en el repositorio."),
           R("Pegar la contraseña en el código", "Variable de entorno", "El repositorio se copia.", "El mismo secreto en el chat del equipo", "Un gestor", "El chat también se filtra.")))],
    u("Operar",
      tema("log", "Registro", P("Qué anotar", "Hora, qué pasó y un id de la petición. No la contraseña ni el cuerpo completo de un pago.", "Leer", "Cuando algo falla en el servidor, el registro es la evidencia. «A mí me funciona» no lo es."),
           E("Error al guardar", "El registro dice el id de la petición y la excepción.", ["No dice la clave."], "Se puede buscar"),
           Q("¿Qué no va en el registro?", ["El id de la petición", "La contraseña", "La hora", "El tipo de error"], 1, "El registro se copia y se conserva. La contraseña no debe vivir ahí."),
           G("Registro", "Línea de lo que el sistema hizo.", "Id de petición", "Para seguir una llamada entre partes."),
           R("Loguear el cuerpo del pago", "El id y el resultado", "El cuerpo tiene datos que no son del diagnóstico.", "No tener registro", "Tener uno sobrio", "Sin él, el fallo de anoche no existe.")),
      tema("rollback-dep", "Deshacer un despliegue", P("Versión anterior", "Desplegar incluye saber volver a la versión que sí corría.", "Pequeño", "Un cambio chico se revierte chico. Un cambio de veinte cosas no."),
           E("El botón nuevo rompe el guardado", "Se vuelve a la versión previa.", ["El commit del botón se revisa aparte."], "El servicio regresa"),
           Q("¿Por qué el cambio debe poder revertirse?", ["Por estética", "Porque un despliegue puede empeorar el servicio", "Porque Git lo exige siempre", "No hace falta"], 1, "Volver atrás es parte de operar."),
           G("Revertir", "Regresar a una versión conocida.", "Despliegue", "Poner a correr una versión."),
           R("Desplegar el viernes sin poder volver", "Ten el regreso probado", "El lunes no es un plan.", "Mezclar migración de datos irreversible con un experimento visual", "Sepáralos", "El color se revierte; la migración, a veces no.")))])

A = None  # placeholder to catch if I used A
print("partial", len(mats))
