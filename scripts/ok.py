#!/usr/bin/env python3
import json
from pathlib import Path

def top(i, titulo, pasos, ej, q, g, e):
    assert len(pasos) == 2 and len(ej) == 4 and len(q[1]) == 4 and len(e) == 2
    return {"id": i, "titulo": titulo, "pasos": [list(p) for p in pasos],
            "ejemplo": [ej[0], ej[1], [ej[2]], ej[3]],
            "pregunta": [q[0], q[1], q[2], q[3]],
            "glosario": [list(x) for x in g], "errores": [list(x) for x in e]}

def unit(name, a, b):
    return {"titulo": name, "temas": [a, b]}

def sub(i, sem, nombre, resumen, wiki, tool, lect, video, units, puente=""):
    return {"id": i, "semestre": sem, "nombre": nombre, "resumen": resumen, "wikipedia": wiki,
            "herramienta": tool, "horas": "Unas 48 a 64 horas", "lecturas": lect, "video": video,
            "puente": puente, "unidades": units}

S = []

S.append(sub("bd-av", 6, "Bases de Datos Avanzadas", "Índices, transacciones y el significado de NULL.", "Base de datos", "sql", ["indexluke", "pg", "sqlite"], "mysql", [
    unit("Encontrar y confirmar",
         top("indice", "Índice", [("Atajo", "Sin índice, buscar por id puede leer la tabla entera. El índice apunta a la fila."), ("Costo", "La lectura baja y la escritura sube, porque el índice también se actualiza.")], ("WHERE id = 4", "El motor no recorre toda la tabla.", "El plan lo muestra.", "Búsqueda por índice"), ("¿Indizar cada columna es siempre mejor?", ["Sí", "No: cada escritura mantiene todos los índices", "Solo en textos", "Sí si hay JOIN"], 1, "El índice se paga al escribir."), [("Índice", "Estructura para no leer toda la tabla."), ("Plan", "Cómo el motor ejecuta la consulta.")], [("Indizar todo", "Indiza lo que filtras o unes", "Lo demás estorba."), ("Creer que cambia las filas", "Cambia el costo", "Si cambian las filas, la consulta está mal.")]),
         top("tx", "Transacción", [("Grupo", "Varios cambios se confirman juntos o se deshacen juntos."), ("Aislamiento", "Otra sesión no debería decidir con tu cambio a medias.")], ("Pasar 10 de A a B", "La resta y la suma van juntas.", "O las dos, o ninguna.", "COMMIT o ROLLBACK"), ("ROLLBACK deja…", ["La mitad", "Ningún cambio de esa transacción", "El doble", "La tabla vacía"], 1, "Se deshace el grupo completo."), [("COMMIT", "Confirma."), ("ROLLBACK", "Deshace.")], [("Dos UPDATE sueltos que son un movimiento", "Una transacción", "Si el proceso muere, queda inconsistente."), ("Leer un saldo a medias", "Respeta el aislamiento", "Puedes contar dinero que ya se fue.")])),
    unit("NULL",
         top("nulls", "NULL no es cero", [("Ausencia", "NULL no es 0 ni texto vacío. Se pregunta con IS NULL."), ("Conteo", "COUNT(columna) se salta los NULL. COUNT(*) cuenta la fila.")], ("Calificación NULL", "No es un reprobado automático.", "Hay que decir si entra al promedio.", "Regla explícita"), ("¿NULL = 0?", ["Sí", "No", "Solo en enteros", "Solo en AVG"], 1, "NULL no es igual a cero."), [("NULL", "Ausencia de valor."), ("IS NULL", "La prueba correcta.")], [("Tratarlo como 0 sin decirlo", "Escribe la regla", "El motor no lo convierte solo."), ("WHERE nota = NULL", "IS NULL", "La igualdad no encuentra NULL.")]),
         top("vista", "Vista", [("Nombre", "Una vista normal es una consulta con nombre. No copia las filas."), ("Un filtro", "El reporte usa el nombre y el WHERE vive en un solo lugar.")], ("Vista de promedios altos", "Los reportes no repiten el filtro.", "El filtro vive en la vista.", "Un nombre estable"), ("Borrar la vista, ¿borra alumnos?", ["Sí", "No: borra la definición", "Solo con JOIN", "Siempre"], 1, "Las filas siguen en las tablas."), [("Vista", "Consulta guardada."), ("Tabla base", "Donde viven las filas.")], [("Creer que hay que actualizar la vista a mano", "Se calcula al consultarla", "Salvo una materializada, que se declara."), ("Copiar el filtro en diez reportes", "Una vista", "Si no, se desfasan.")])),
]))

S.append(sub("devops", 6, "Desarrollo y Operaciones", "Probar y desplegar en un tubo que se detiene si una etapa falla.", "DevOps", "devops", ["factor", "git", "k8s"], "node", [
    unit("Tubo",
         top("pipeline", "Pipeline", [("Etapas", "Confirmar, construir, probar, desplegar. Si la prueba falla, no hay despliegue."), ("Comando", "El del tubo está escrito. No es el que recuerdas.")], ("La prueba falla", "Esa versión no se publica.", "Se corrige la causa.", "El tubo se detiene"), ("Si la prueba falla, ¿se despliega?", ["Sí", "No", "Solo el viernes", "Si lo piden en el chat"], 1, "El tubo existe para frenar eso."), [("Pipeline", "Etapas automáticas."), ("CI", "Construir y probar cada cambio.")], [("Saltar la prueba rota", "Arreglarla", "El atajo es el incidente."), ("Un comando que solo tú sabes", "Escrito en el tubo", "Si no, no se repite.")]),
         top("secreto", "Secretos", [("Entorno", "Lo que cambia entre máquinas va en variables, no pegado en el archivo."), ("Filtración", "Si la clave ya se empujó, hay que rotarla: borrarla del archivo no alcanza.")], ("URL de la base en el fuente", "Pasa a una variable.", "El mismo build sirve en dos lugares.", "Sin la URL pegada"), ("Una clave ya empujada se atiende…", ["Borrando la línea", "Rotándola", "Cambiando el título", "Ignorándola"], 1, "Quien clonó pudo verla."), [("Secreto", "Credencial fuera del repositorio."), ("Entorno", "Variables del lugar donde corre.")], [("Pegar la contraseña", "Variable de entorno", "El repo se copia."), ("Mandarla por el chat", "Un gestor", "El chat también se filtra.")])),
    unit("Operación",
         top("log", "Registro", [("Sí", "Hora, qué pasó y un id de la petición."), ("No", "Ni la contraseña ni el cuerpo de un pago.")], ("Falla al guardar", "El registro trae el id y la excepción.", "No trae la clave.", "Se puede buscar"), ("¿Qué no va en el registro?", ["La hora", "La contraseña", "El tipo de error", "El id"], 1, "El registro se conserva."), [("Registro", "Línea de lo ocurrido."), ("Id", "Para seguir una petición.")], [("Loguear el pago completo", "Id y resultado", "El cuerpo no es el diagnóstico."), ("No registrar", "Un registro sobrio", "Sin él no hay evidencia.")]),
         top("revertir", "Volver atrás", [("Regreso", "Desplegar incluye poder publicar otra vez la versión que sí corría."), ("Tamaño", "Un cambio de una cosa se revierte. Uno de veinte, no.")], ("El botón nuevo rompe el guardado", "Se vuelve a la versión anterior.", "El botón se mira aparte.", "El servicio regresa"), ("¿Por qué poder revertir?", ["Por estética", "Porque un despliegue puede empeorar el servicio", "Porque Git es rojo", "No hace falta"], 1, "Volver atrás es parte de operar."), [("Revertir", "Regresar a una versión conocida."), ("Despliegue", "Poner a correr una versión.")], [("Desplegar sin regreso", "Prueba el regreso antes", "El lunes no es un plan."), ("Mezclar migración irreversible y un experimento visual", "Sepáralos", "El color se quita; la migración, a veces no.")])),
]))

path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
prev = json.loads(path.read_text())
ids = {s["id"] for s in S}
base = [x for x in prev if x["id"] not in ids]
path.write_text(json.dumps(base + S, ensure_ascii=False, indent=2))
print("ok", [s["id"] for s in S], "total", len(base + S))
