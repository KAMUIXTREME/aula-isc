#!/usr/bin/env python3
import json
from pathlib import Path

def top(i, titulo, pasos, ej, q, g, e):
    return {"id": i, "titulo": titulo, "pasos": [list(p) for p in pasos],
            "ejemplo": [ej[0], ej[1], [ej[2]], ej[3]],
            "pregunta": [q[0], list(q[1]), q[2], q[3]],
            "glosario": [list(x) for x in g], "errores": [list(x) for x in e]}

def unit(name, a, b):
    return {"titulo": name, "temas": [a, b]}

def sub(i, sem, nombre, resumen, wiki, tool, lect, video, units, puente=""):
    return {"id": i, "semestre": sem, "nombre": nombre, "resumen": resumen, "wikipedia": wiki,
            "herramienta": tool, "horas": "Unas 48 a 64 horas", "lecturas": lect, "video": video,
            "puente": puente, "unidades": units}

S = []

S.append(sub("moviles", 7, "Desarrollo de Aplicaciones Móviles", "Pantallas estrechas, toque y un estado que sobrevive a girar el teléfono.", "Aplicación móvil", "cajas", ["rn", "android", "m3"], "react", [
    unit("Pantalla",
         top("toque", "Toque, no cursor", [("Dedo", "El objetivo se diseña para un dedo, no para un píxel de mouse. Un botón diminuto se falla."), ("Alcance", "Lo frecuente queda en la zona que el pulgar alcanza. Lo destructivo no queda pegado a lo frecuente.")], ("Borrar junto a Guardar, del mismo tamaño", "El dedo equivoca.", "Borrar se separa y se confirma.", "Menos accidentes"), ("¿Por qué un botón de 16 px falla en el teléfono?", ["Porque es azul", "Porque el dedo no apunta un píxel", "Porque no hay red", "Porque el hash cambia"], 1, "El tamaño del objetivo es el del dedo."), [("Objetivo táctil", "El área que el dedo debe acertar."), ("Confirmación", "Un segundo paso antes de borrar.")], [("Mismos botones minúsculos del escritorio", "Agranda y separa", "El dedo no es un cursor.", "Borrar al lado de guardar sin confirmar", "Sepáralo y confirma", "Un toque no se deshace fácil.")]),
         top("estado-m", "Girar y no perder", [("Rotación", "Girar la pantalla puede recrear la vista. El texto a medio escribir tiene que vivir en un estado que sobreviva."), ("Un lugar", "El estado de la pantalla no se guarda solo en el dibujo. Si el dibujo se rehace, el estado sigue.")], ("Formulario a medias y giras el teléfono", "El texto sigue ahí si lo guardaste en el estado.", "Si solo estaba en el control viejo, se fue.", "No se pierde"), ("¿Dónde no debe vivir lo único del formulario?", ["En el estado que sobrevive a recrear la vista", "Solo en el control que se destruye al girar", "En ambos con una fuente", "Da igual"], 1, "El control se puede recrear. El estado tiene que sobrevivir."), [("Estado", "Los datos de la pantalla, aparte del dibujo."), ("Rotación", "Cambio de orientación que puede recrear la vista.")], [("Probar solo vertical", "Prueba el giro", "Ahí se cae el texto.", "Dos copias del texto sin decir cuál manda", "Una fuente", "Si no, se desfasan.")])),
    unit("Red y permiso",
         top("offline", "Sin red", [("Borrador", "Si el teléfono pierde la red a la mitad, el borrador local no se tira."), ("Cola", "Lo que no se pudo enviar se queda en una cola y se reintenta, o se avisa. No se finge que salió.")], ("Se corta al enviar", "El mensaje queda pendiente, no «enviado».", "Al volver la red, se reintenta o se pregunta.", "Estado honesto"), ("¿Qué no debes mostrar si el envío no salió?", ["Pendiente", "Enviado", "Sin red", "Reintentar"], 1, "Enviado es una mentira si no hubo confirmación."), [("Borrador", "Copia local antes de confirmar el envío."), ("Cola", "Lo que espera red.")], [("Marcar enviado al pulsar", "Al confirmar el servidor", "El pulso no es la red.", "Tirar el texto si falla", "Consérvalo", "Reescribirlo es castigo.")]),
         top("permiso-m", "Permisos", [("Pedir tarde", "El permiso del micrófono se pide cuando la tarea lo necesita, con una frase de por qué."), ("No de más", "Una app de notas no pide contactos. El permiso sobrante es daño si la cuenta se compromete.")], ("Notas que pide la agenda", "No hay tarea que lo justifique.", "Se quita el permiso.", "Menos datos"), ("¿Cuándo pides un permiso delicado?", ["Al instalar, todos juntos", "Cuando la acción lo necesita y dices para qué", "Nunca, aunque haga falta", "En cada pantalla"], 1, "El contexto explica el pedido."), [("Permiso", "Autorización del sistema para un sensor o un dato."), ("Justificación", "La frase de para qué.")], [("Pedir todo al inicio", "Pide lo de esa acción", "El montón asusta y sobra.", "Usar el permiso para otra cosa", "Solo para lo dicho", "El propósito no se estira.")])),
]))

S.append(sub("perspectivas", 7, "Perspectivas Disciplinares", "Qué hace quien egresa de sistemas y qué no se firma sin cédula ni sin evidencia.", "Ingeniería de sistemas", "linea", ["udlap", "roadmap", "git"], "cs50", [
    unit("El campo",
         top("oficio", "Qué se hace", [("Construir y cuidar", "Diseñar, programar, probar y operar. No es solo escribir ni solo juntarse."), ("Evidencia", "Un proyecto que corre pesa más que una lista de siglas.")], ("Tres proyectos con README", "Cada uno dice el problema y el comando.", "Se pueden enseñar.", "Portafolio"), ("¿Qué demuestra mejor tu trabajo?", ["Veinte siglas", "Un proyecto que otra persona corre", "Un logo", "Una diapositiva"], 1, "Correr es evidencia."), [("Portafolio", "Muestra con instrucciones."), ("Operar", "Cuidar el sistema ya entregado.")], [("Listar lo que no has usado", "Muestra lo que corre", "La lista no se sostiene sola.", "Esconder que es un prototipo", "Dilo", "No es un sistema de banco.")]),
         top("cedula", "Lo que no se firma", [("Sin cédula", "Sistemas no te autoriza a firmar un dictamen médico, legal o estructural."), ("Tu límite", "Puedes hacer la herramienta y decir que no sustituye a quien sí firma.")], ("Una app que «diagnostica»", "La quitas o la marcas como juego educativo sin conclusión clínica.", "No das una consulta.", "Límite escrito"), ("¿Puedes firmar un cálculo estructural por haber hecho el programa?", ["Sí", "No", "Solo si el programa está en Python", "Solo los viernes"], 1, "El programa no es la cédula."), [("Cédula", "La autorización para ciertos actos profesionales."), ("Límite", "Lo que tu entrega no sustituye.")], [("Ofrecer diagnóstico", "Derivar al profesionista", "El software no consulta.", "Callar el límite", "Escríbelo", "Quien usa la herramienta tiene que verlo.")])),
    unit("Carrera",
         top("puente-tt", "Bootcamp y carrera", [("Los dos", "TripleTen te da páginas que corren. La carrera te da por qué el algoritmo, la base y el sistema se portan así."), ("Puente", "El mismo JavaScript sirve para el promedio y para el componente. El rigor cambia, el lenguaje no tiene que cambiar.")], ("Un formulario del bootcamp", "Ahora dices qué valida, qué guarda y qué no pide de más.", "Eso es la materia aplicada al proyecto que ya tienes.", "El mismo proyecto, más preciso"), ("¿El bootcamp sustituye la carrera en este sitio?", ["Sí, sobra todo", "No: aquí está el mapa de la carrera, con puente a lo que ya haces", "Solo el último semestre", "Solo matemáticas"], 1, "El sitio recorre la carrera y usa tu práctica web como ejemplo."), [("Puente", "Conexión entre lo que ya sabes y la materia."), ("Rigor", "Decir la regla, el caso y el límite.")], [("Tirar el bootcamp por «no es universitario»", "Úsalo de ejemplo", "Ya tienes código.", "Copiar la tarea del bootcamp sin la regla de la materia", "Añade la regla", "Entregar la página no responde el algoritmo.")]),
         top("plan-real", "El plan cambia", [("Campus", "Este mapa sigue las materias de ISC en la UDLAP consultadas en diciembre de 2026. Otro campus mueve optativas."), ("Confirmar", "Antes de inscribirte, el plan vigente es el de la escuela, no esta aula.")], ("Una optativa con otro nombre en tu escuela", "Buscas el tema equivalente.", "No fuerzas el nombre.", "El contenido se parece"), ("¿Esta aula reemplaza la inscripción?", ["Sí", "No: confirma el plan con la universidad", "Solo en línea", "Solo el primer semestre"], 1, "Los planes cambian por campus y por año."), [("Plan vigente", "El que publica la escuela para tu generación."), ("Optativa", "Materia que el plan deja elegir dentro de un área.")], [("Memorizar el nombre y no el tema", "El tema es lo que estudias", "El nombre varía.", "No confirmar antes de pagar inscripción", "Confirma", "Esta aula no es la oficina escolar.")])),
]))

path = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
prev = json.loads(path.read_text())
ids = {s["id"] for s in S}
base = [x for x in prev if x["id"] not in ids]
path.write_text(json.dumps(base + S, ensure_ascii=False, indent=2))
print("ok4", [s["id"] for s in S], "total", len(base + S))
