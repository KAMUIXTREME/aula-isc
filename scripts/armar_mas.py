#!/usr/bin/env python3
"""Arma src/data/mas.json con las materias de 4.º (las que faltan) a 8.º."""
import json
from pathlib import Path

def T(i, titulo, pasos, ejemplo, pregunta, glosario, errores):
    return {
        "id": i,
        "titulo": titulo,
        "pasos": pasos,
        "ejemplo": ejemplo,
        "pregunta": pregunta,
        "glosario": glosario,
        "errores": errores,
    }

def U(titulo, a, b):
    return {"titulo": titulo, "temas": [a, b]}

def P(*pares):
    return [[a, b] for a, b in pares]

def E(titulo, enunciado, pasos, resultado):
    return [titulo, enunciado, pasos, resultado]

def Q(texto, opciones, correcta, porque):
    return [texto, opciones, correcta, porque]

def G(pares):
    return pares

def R(pares):
    return pares

def materia(i, sem, nombre, resumen, wiki, tool, horas, lecturas, video, unidades, puente=""):
    return {
        "id": i, "semestre": sem, "nombre": nombre, "resumen": resumen,
        "wikipedia": wiki, "herramienta": tool, "horas": horas,
        "lecturas": lecturas, "video": video, "puente": puente,
        "unidades": unidades,
    }

mats = []

mats.append(materia(
    "discreta", 4, "Matemáticas Discretas",
    "Lógica, conjuntos, conteo y grafos: la matemática que no es continua y que usa la computación todos los días.",
    "Matemática discreta", "discreta", "Unas 64 horas",
    ["mcs", "khanAlg", "complexity"], "algo2",
    [
        U("Lógica",
          T("prop", "Conectivos",
            P(("Y, o, no", "La conjunción pide las dos. La disyunción de este curso es inclusiva: basta una, y valen las dos. La negación niega la frase entera."),
              ("Implicación", "Si P entonces Q es falsa solo cuando P es verdadera y Q es falsa. Si P es falsa, la implicación es verdadera."),
              ("Tabla", "Con dos proposiciones hay cuatro filas. No declares una ley con una sola fila.")),
            E("P verdadera y Q falsa", "¿P → Q?", ["El antecedente se cumple y el consecuente no.", "La implicación es falsa."], "Falsa"),
            Q("¿Cuándo es falsa P → Q?", ["Cuando P es falsa", "Cuando P es verdadera y Q es falsa", "Cuando las dos son verdaderas", "Nunca"], 1, "Es el único caso falso de la implicación."),
            G([["Implicación", "Si P entonces Q."], ["Inclusiva", "El o que acepta las dos."]]),
            R([["Creer que si P es falsa la implicación es falsa", "Ahí es verdadera", "Solo falla el caso verdadero → falso."], ["Probar una ley con un solo renglón de la tabla", "Las cuatro filas", "Un caso no es la función."]])),
          T("contra", "Contrapositiva",
            P(("Equivalente", "Si P entonces Q equivale a si no Q entonces no P. Sirve cuando negar la conclusión es más fácil."),
              ("No es lo mismo que el converso", "Si Q entonces P no está garantizado por si P entonces Q. Aprobar no implica que hayas estudiado esta página, aunque ayudó.")),
            E("Si el número es divisible entre 4, es par", "La contrapositiva: si no es par, no es divisible entre 4.", ["Es la misma afirmación, volteada y negada."], "Equivalente"),
            Q("La contrapositiva de «si llueve, llevo paraguas» es…", ["Si llevo paraguas, llueve", "Si no llevo paraguas, no llueve", "Si no llueve, no llevo paraguas", "Siempre llueve"], 1, "Niegas las dos y cambias el orden."),
            G([["Contrapositiva", "Si no Q, entonces no P."], ["Converso", "Si Q, entonces P. No es equivalente."]]),
            R([["Usar el converso como si fuera la misma frase", "El converso puede ser falso", "Hay pares que cumplen una y no la otra."], ["Negar solo el antecedente", "Se niegan las dos y se voltean", "Si no, no es la contrapositiva."]]))),
        U("Conteo",
          T("producto", "Producto y suma",
            P(("Producto", "Etapas independientes se multiplican: 4 camisas y 3 pantalones dan 12 outfits."),
              ("Suma", "Casos que no ocurren juntos se suman: camión o bici, si no haces las dos, sumas las rutas.")),
            E("Código de 2 dígitos y una letra de 5", "10 × 10 × 5 = 500.", ["Cada posición es una etapa."], "500"),
            Q("3 caminos y luego 2 puertas. ¿Rutas?", ["5", "6", "3", "2"], 1, "3 × 2 = 6. Son etapas, no alternativas excluyentes."),
            G([["Producto", "Multiplicas etapas."], ["Suma", "Sumas casos excluyentes."]]),
            R([["Sumar camisas y pantalones", "Multiplicar", "Son etapas."], ["Multiplicar dos rutas excluyentes", "Sumar", "No las tomas las dos."]])),
          T("comb", "Combinaciones",
            P(("Sin orden", "Elegir un comité no distingue el orden de los nombres. C(n, k) = n! / (k! (n−k)!)."),
              ("Con orden", "Si el orden arma otro resultado, es permutación: el primero y el segundo no son intercambiables.")),
            E("C(5, 2)", "5! / (2! 3!) = 10.", ["El par {a,b} se cuenta una vez."], "10"),
            Q("¿Cuántos comités de 2 salen de 4 personas?", ["12", "6", "8", "4"], 1, "C(4,2) = 6. El orden de los nombres no hace otro comité."),
            G([["Combinación", "Selección sin orden."], ["Permutación", "Selección con orden."]]),
            R([["Usar n! para un comité", "C(n, k)", "El orden no importa."], ["Dividir de más", "Solo los k! del grupo elegido y el resto", "Si divides de más, el número baja de la cuenta real."]]))),
        U("Grafos",
          T("grafo-d", "Vértices y aristas",
            P(("Definición", "Un grafo es un conjunto de vértices y aristas que unen pares. El grado de un vértice es cuántas aristas lo tocan."),
              ("Camino", "Una sucesión de aristas sin repetir vértices, en este curso, es un camino simple. Si además cierra, es un ciclo.")),
            E("Triángulo", "Tres vértices, cada uno de grado 2.", ["Hay un ciclo."], "Grados 2, 2 y 2"),
            Q("En un triángulo, el grado de cada vértice es…", ["1", "2", "3", "0"], 1, "Cada vértice toca a los otros dos."),
            G([["Grado", "Aristas que tocan al vértice."], ["Ciclo", "Camino que regresa al inicio."]]),
            R([["Contar dos veces la misma arista en los dos extremos y sumar grados como si fueran aristas", "La suma de grados es el doble de las aristas", "Cada arista aporta a dos grados."], ["Llamar camino a un vértice suelto sin decirlo", "Un camino tiene aristas, salvo el trivial", "Precisa el enunciado."]])),
          T("bfs-d", "Recorrer",
            P(("BFS", "La cola visita primero a los vecinos. En un árbol, el orden queda determinado si fijas cómo encolas a los hijos."),
              ("DFS", "La pila o la recursión baja hasta el fondo antes de probar el hermano. El orden no es el de la cola.")),
            E("Árbol A con hijos B y C", "BFS desde A: A, B, C, y luego los hijos de B antes que seguir solo por C si así encolaste.", ["La cola, no la prisa."], "Anchura"),
            Q("¿Qué estructura usa el recorrido en anchura?", ["Pila", "Cola", "Árbol binario de búsqueda", "Ninguna"], 1, "La cola atiende en el orden en que los vértices fueron descubiertos."),
            G([["BFS", "Búsqueda en anchura, con cola."], ["DFS", "Búsqueda en profundidad, con pila o recursión."]]),
            R([["Usar pila y llamarlo BFS", "La cola es la anchura", "La pila cambia el orden."], ["No marcar visitados en un grafo con ciclos", "Márcalos", "Si no, el recorrido no termina."]]))),
    ],
))

out = Path("/agent/repos/tmp-9a972843f3389b29/src/data/mas.json")
out.write_text(json.dumps(mats, ensure_ascii=False, indent=2))
print("materias", len(mats), "temas", sum(len(u["temas"]) for m in mats for u in m["unidades"]))