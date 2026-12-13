const t = (intro, desarrollo, conceptos, ejemplos) => ({ intro, desarrollo, conceptos, ejemplos });
const ej = (titulo, enunciado, pasos, resultado, comentario) => ({ titulo, enunciado, pasos, resultado, comentario });

export const s3 = {
  'calculo-2/area': t(
    'El área bajo una curva se aproxima con rectángulos y, cuando existe antiderivada, se calcula de una vez con el teorema fundamental: F(b) − F(a). La integral definida acumula con signo: lo que queda bajo el eje resta. Por eso «área geométrica» e «integral neta» no son la misma pregunta.',
    [
      'Partes [a, b] en n intervalos de ancho Δx. En cada uno tomas una altura f(x) y sumas base por altura. Al crecer n, si f es continua, la suma se acerca al área con signo. Es la definición que justifica el número, no un dibujo decorativo.',
      'Si F′ = f, no hace falta el límite de rectángulos: el acumulado de a a b es F(b) − F(a). Olvidar restar F(a) solo da el valor correcto cuando a es un cero de F, como en el ejemplo que empieza en 0.',
      'Si f es negativa, la integral es negativa. Si te piden el área pintada, tomas valor absoluto por tramos. Si te piden la integral, dejas el signo. El enunciado tiene que decir cuál de las dos.',
    ],
    [
      ['Suma de Riemann', 'Suma de áreas de rectángulos. Es la definición de la integral definida y la razón por la que el teorema fundamental tiene sentido.'],
      ['Integral neta', 'Área por encima del eje menos área por debajo. Puede ser negativa aunque haya mucho dibujo.'],
    ],
    [ej('De 0 a 3 de 2x', 'Antiderivada x².', ['En 3 vale 9.', 'En 0 vale 0.', '9 − 0 = 9. También es el área del triángulo de base 3 y altura 6: (3·6)/2 = 9.'], '9', 'El triángulo confirma el teorema en un caso que puedes ver.')],
  ),
  'calculo-2/potencia': t(
    'La integral de xⁿ, con n distinto de −1, es xⁿ⁺¹/(n+1) más constante. La constante aparece en la indefinida porque muchas funciones tienen la misma derivada. En la definida, la constante se cancela al restar.',
    [
      'Subes el exponente en 1 y divides entre el exponente nuevo. ∫ x² dx = x³/3 + C porque la derivada de x³/3 es x².',
      'Un coeficiente constante sale de la integral: ∫ 4x³ dx = 4 · x⁴/4 + C = x⁴ + C. No se queda el 4 y el denominador a la vez si ya simplificaste.',
      'C no es «cero por costumbre». Dos antiderivadas del mismo f difieren en una constante. En un problema con condición inicial, C se despeja después.',
    ],
    [
      ['Antiderivada', 'Una función cuya derivada es la que estás integrando. No es única: suma C.'],
      ['Regla de la potencia', '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C, si n ≠ −1. El caso 1/x es un logaritmo y no entra en esta regla.'],
    ],
    [ej('∫ 4x³ dx', 'Aplica la potencia y multiplica por 4.', ['La integral de x³ es x⁴/4.', 'Por 4: 4 · x⁴/4 = x⁴.', 'Más C, porque es indefinida.'], 'x⁴ + C', 'Deriva x⁴ + C y recuperas 4x³. Esa es la comprobación.')],
  ),
  'calculo-2/sustitucion': t(
    'La sustitución deshace la regla de la cadena. Eliges u para que du aparezca en la integral, integras en u y vuelves a x. Si du no está, salvo por una constante, la u que elegiste no sirve.',
    [
      'Busca un factor que sea casi la derivada de «lo de adentro». En 2x(x²+1)³, la derivada de x²+1 es 2x, y ese 2x está multiplicando.',
      'Reescribes toda la integral en u, sin dejar x sueltos. ∫ u³ du = u⁴/4 + C.',
      'Regresas: (x²+1)⁴/4 + C. Deriva para comprobar: la cadena saca 4/4 · (x²+1)³ · 2x, que es el integrando.',
    ],
    [
      ['u', 'La expresión interna cuya derivada ya está, o casi, en el integrando.'],
      ['du', 'La diferencial que sustituye al factor dx y a la derivada. Tiene que absorber todo lo que no sea función de u.'],
    ],
    [ej('∫ 3x² (x³+1)² dx', 'u = x³+1, du = 3x² dx.', ['La integral queda ∫ u² du.', 'u³/3 + C.', 'De vuelta: (x³+1)³/3 + C.'], '(x³+1)³/3 + C', 'Si olvidas el 3x² dentro de du, te sobra un factor y la derivada no cierra.')],
  ),
  'calculo-2/partes': t(
    'Integración por partes sale de la derivada de un producto: ∫ u dv = uv − ∫ v du. Conviene que u se simplifique al derivar y que dv sea fácil de integrar. En ∫ x eˣ, u = x y dv = eˣ dx cumplen eso.',
    [
      'Escribe u, du, dv y v antes de armar la fórmula. v = ∫ dv, no «lo que se me ocurra».',
      'Una vuelta basta cuando ∫ v du es más fácil que la original. x baja a 1 y eˣ se queda. Si eliges al revés, u = eˣ crece al derivar y el problema empeora.',
      'uv − ∫ v du = x eˣ − ∫ eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C. Factorizar no cambia el resultado; lo deja listo para derivar.',
    ],
    [
      ['u', 'La parte que derivas. En polinomio por exponencial, el polinomio suele ser u.'],
      ['dv', 'La parte que integras. Tiene que tener una antiderivada que conozcas.'],
    ],
    [ej('∫ x e^(2x) dx', 'u = x, dv = e^(2x) dx, du = dx, v = e^(2x)/2.', ['uv = x e^(2x)/2.', '∫ v du = ∫ e^(2x)/2 dx = e^(2x)/4.', 'Resta: e^(2x) (x/2 − 1/4) + C = e^(2x)(2x − 1)/4 + C.'], 'e^(2x)(2x − 1)/4 + C', 'Deriva con la cadena: el 2 del exponente y la resta tienen que devolver x e^(2x).')],
  ),
  'calculo-2/area-entre': t(
    'El área entre dos curvas es la integral de (la de arriba) − (la de abajo) entre los cruces. No es la integral de cada una por separado. Si no sabes quién va arriba, evalúas un punto de prueba o factorizas la diferencia.',
    [
      'Los límites son las x donde las curvas se cortan, salvo que el enunciado ya los dé. y = x y y = x² se cortan en 0 y 1.',
      'En (0, 1), x está arriba de x² porque, por ejemplo, en 0.5: 0.5 > 0.25. Integras x − x².',
      'Un dibujo de tres puntos evita integrar al revés. Si la diferencia sale negativa, cambiaste el orden: el área pedida es el valor absoluto de esa integral, dicho con la razón.',
    ],
    [
      ['Corte', 'Solución de f(x) = g(x). Marca el intervalo donde una queda arriba.'],
      ['Diferencia', 'Arriba menos abajo. Integrar cada curva y restar las áreas al eje solo funciona si ambas están del mismo lado y no se cruzan de otra forma.'],
    ],
    [ej('y = 2x y y = x² entre 0 y 2', 'Se cortan en 0 y 2. En x = 1, 2 > 1, así que 2x va arriba.', ['∫ (2x − x²) dx = x² − x³/3.', 'En 2: 4 − 8/3 = 4/3.', 'En 0: 0. Área = 4/3.'], '4/3', 'Si restas x² − 2x obtienes −4/3: el signo te avisa que invertiste las curvas.')],
  ),
  'calculo-2/solido': t(
    'El volumen por discos gira una región alrededor de un eje y suma cilindros de radio la función y espesor dx. El volumen de un disco es π (radio)² por el espesor, así que integras π [R(x)]².',
    [
      'Alrededor del eje x, el radio es y = f(x). No integras f(x): integras π [f(x)]². El cuadrado es el paso que la gente se salta.',
      'Los límites son los del intervalo que gira, no «donde se me ocurra». y = √x de 0 a 4 tiene radio √x, y (√x)² = x.',
      'π sale de la integral si es constante. π ∫₀⁴ x dx = π [x²/2]₀⁴ = π · 8 = 8π. El π se queda en la respuesta si no te pidieron un decimal.',
    ],
    [
      ['Disco', 'Cilindro delgado perpendicular al eje de giro. Su radio es la distancia de la curva al eje.'],
      ['π R²', 'Área del círculo que giras. Sin el cuadrado estás calculando un área, no un volumen.'],
    ],
    [ej('y = x de 0 a 1, alrededor del eje x', 'Radio = x.', ['V = π ∫₀¹ x² dx.', 'π [x³/3]₀¹ = π/3.', 'En 0 el término vale 0.'], 'π/3', 'Es un cono de radio 1 y altura 1: (1/3)π r² h = π/3. El sólido conocido confirma la integral.')],
  ),
  'circuitos/ohm-c': t(
    'La ley de Ohm, V = IR, se aplica a un elemento y también a una red ya reducida. En serie la corriente es la misma y las resistencias se suman. En paralelo el voltaje es el mismo y se suman los recíprocos. Mezclar las dos reglas es el error de las ramas.',
    [
      'Sobre una sola resistencia, si conoces dos de V, I, R, despejas la tercera. Las unidades tienen que cerrar: volt, ampere, ohm.',
      'En serie, Req = R1 + R2. La corriente de la malla es I = Vfuente / Req. Cada caída es I por su R, y la suma de caídas iguala a la fuente.',
      'En paralelo no sumes los ohmios. 4 Ω junto a 6 Ω en paralelo no son 10 Ω. Primero la equivalente, luego la corriente de la fuente, luego la de cada rama con el mismo voltaje.',
    ],
    [
      ['Serie', 'Un solo camino. Misma corriente, voltajes que se suman.'],
      ['Paralelo', 'Mismos dos nodos. Mismo voltaje, corrientes que se suman.'],
    ],
    [ej('12 V con 3 Ω y 3 Ω en serie', 'Req = 6 Ω.', ['I = 12/6 = 2 A en las dos.', 'Cada caída: 2 · 3 = 6 V.', '6 + 6 = 12 V. Cierra con la fuente.'], '2 A y 6 V en cada una', 'Si estuvieran en paralelo, Req sería 1.5 Ω e I total 8 A. El dibujo decide la fórmula.')],
  ),
  'circuitos/kirchhoff': t(
    'Kirchhoff en un nodo dice que la suma de corrientes que entran es la suma de las que salen: no se acumula carga. En una malla, la suma de las caídas, con signo según el sentido que elegiste, iguala a las subidas de las fuentes.',
    [
      'Marca flechas antes de sumar. «Entran 2 A y 3 A y sale una rama» obliga a que esa rama lleve 5 A. Si sale otra más, reparte, pero la suma de salidas sigue siendo 5 A.',
      'En la malla recorre en un sentido. Si cruzas una resistencia a favor de la corriente, restas IR. Si el resultado da negativo, la corriente real va al revés de la flecha que supusiste: no repitas la cuenta, interpreta el signo.',
      'El sentido que elegiste es arbitrario y se mantiene en toda la ecuación. Cambiarlo a la mitad cambia todos los signos y parece otro circuito.',
    ],
    [
      ['Nodo', 'Punto donde se juntan ramas. La corriente se conserva.'],
      ['Malla', 'Camino cerrado. Las subidas y bajadas de voltaje suman cero.'],
    ],
    [ej('Entran 4 A y sale 1 A', 'Hay una tercera rama.', ['4 = 1 + I.', 'I = 3 A saliendo.', 'Si la flecha de I la habías dibujado entrando, el signo negativo te dice que en realidad sale.'], '3 A', 'Suma las que entran y las que salen por separado. No restes 4 − 1 y luego lo vuelvas a restar.')],
  ),
  'circuitos/potencia-c': t(
    'La potencia eléctrica en una resistencia es P = VI, y con Ohm también P = I²R = V²/R. El watt que calculas es calor por segundo en la resistencia, o energía por segundo que entrega la fuente. El signo depende de si el elemento absorbe o entrega.',
    [
      'Con I y R, P = I²R evita buscar V. I = 2 A y R = 5 Ω dan 4 · 5 = 20 W. V = IR = 10 V y P = VI = 20 W confirman.',
      'La fuente que empuja esa corriente entrega 20 W. La resistencia los convierte en calor. No se «pierden» de la cuenta: cambian de forma.',
      'El watt es joule por segundo. Un número sin decir si es de la fuente o de la resistencia deja la frase a medias.',
    ],
    [
      ['Potencia absorbida', 'En una resistencia, siempre positiva con P = I²R: se calienta.'],
      ['Watt', 'Un joule cada segundo. Es unidad de potencia, no de energía acumulada.'],
    ],
    [ej('12 V y 0.5 A en una resistencia', 'P = VI.', ['12 · 0.5 = 6 W.', 'R = V/I = 24 Ω.', 'I²R = 0.25 · 24 = 6 W. Coincide.'], '6 W', 'Si usas V²/R: 144/24 = 6. Las tres formas son la misma ley.')],
  ),
  'circuitos/divisor': t(
    'En un divisor de voltaje en serie, la caída de una resistencia es la fuente por su fracción de la suma. La de abajo, si está entre la salida y tierra, ve V · R2/(R1+R2). La carga que cuelgues en paralelo con R2 cambia el valor: el divisor ideal supone que no le pides corriente.',
    [
      'La corriente es la misma. Por eso la caída es proporcional a la resistencia. La grande se queda con más volts.',
      '9 V, 2 kΩ arriba y 1 kΩ abajo: fracción 1/3, salida 3 V. La de arriba se queda con 6 V. 6 + 3 = 9.',
      'Si conectas un aparato que pide corriente comparable, R2 deja de ser 1 kΩ efectivo. El divisor sin carga es el caso de clase; con carga hay que volver a calcular el paralelo.',
    ],
    [
      ['Fracción', 'R del tramo entre la salida total. No es «la mitad» salvo que las dos resistencias sean iguales.'],
      ['Sin carga', 'La salida no alimenta nada, o alimenta algo que casi no pide corriente.'],
    ],
    [ej('12 V y dos resistencias de 1 kΩ', 'R1 arriba, R2 abajo, iguales.', ['Fracción de abajo: 1/(1+1) = 1/2.', 'V2 = 6 V.', 'V1 = 6 V. La corriente es 12/2000 = 6 mA.'], '6 V', 'Cuando son iguales, el punto medio es la mitad. En el ejemplo de 2 kΩ y 1 kΩ no lo era.')],
  ),
  'circuitos/medidores': t(
    'El amperímetro se inserta en serie porque tiene que dejar pasar la misma corriente que quieres medir, y su resistencia interna es muy baja. El voltímetro se pone en paralelo porque compara los dos nodos del voltaje, y su resistencia es muy alta para no alterar el circuito.',
    [
      'Abrir la rama, meter el amperímetro y cerrar: la corriente que lo cruza es la de la serie. Ponerlo en paralelo es un corto, porque casi no tiene resistencia.',
      'El voltímetro toca los dos extremos de la resistencia, sin abrir el circuito. En serie mediría mal y además se sumaría su resistencia enorme.',
      'La escala se elige por encima del valor esperado. Si no sabes el orden, empiezas por la escala alta y bajas. Un medidor digital de laboratorio de clase sigue la misma idea: serie o paralelo no cambia.',
    ],
    [
      ['Amperímetro', 'En serie, resistencia interna baja. Mide corriente.'],
      ['Voltímetro', 'En paralelo, resistencia interna alta. Mide diferencia de potencial.'],
    ],
    [ej('Caída en R2', 'La malla ya está armada y quieres el voltaje de R2, no la corriente.', ['No abres la rama.', 'El voltímetro va de un extremo de R2 al otro.', 'Si lo pusieras en serie estarías midiendo otra cosa y cambiando Req.'], 'Voltímetro en paralelo con R2', 'La corriente de la serie se mide en cualquier punto del único camino, con el amperímetro abriendo ese camino.')],
  ),
  'circuitos/equivalente': t(
    'La resistencia equivalente es la que, puesta sola en la fuente, pide la misma corriente que la red. Se reduce de adentro hacia afuera: primero el paralelo más interno, luego la serie que lo rodea.',
    [
      'Marca con un lápiz el grupo que ya puedes sustituir. 6 Ω en paralelo con 3 Ω: 1/Req = 1/6 + 1/3 = 1/6 + 2/6 = 3/6, así Req = 2 Ω.',
      'Ese bloque de 2 Ω queda en serie con los 6 Ω de afuera: 8 Ω. La fuente ve 8 Ω.',
      'Comprueba con la corriente. Si la fuente es 8 V, I = 1 A. Luego reparte en el paralelo original para ver si las ramas cierran. La equivalente no borra el circuito: lo resume.',
    ],
    [
      ['Reducción', 'Sustituir un grupo por un solo resistor antes de tocar el resto.'],
      ['Paralelo de dos', 'Req = (R1 R2)/(R1 + R2). Con 6 y 3: 18/9 = 2 Ω. Es el mismo resultado que los recíprocos.'],
    ],
    [ej('4 Ω en paralelo con 4 Ω, y eso en serie con 2 Ω', 'Primero el paralelo.', ['Dos iguales en paralelo: 4/2 = 2 Ω.', 'En serie con 2 Ω: 4 Ω.', 'La fuente ve 4 Ω, no 10 Ω ni 4+4+2.'], '4 Ω', 'Si sumaste todo, trataste un paralelo como serie. El dibujo de nodos lo impide.')],
  ),
  'escritura/oracion': t(
    'Una oración académica dice una cosa y se puede señalar con el dedo. Sujeto y verbo visibles, sin tres ideas pegadas con comas. Si al leerla en voz alta necesitas respirar dos veces, pártela.',
    [
      'El sujeto es quién o qué hace. El verbo es la acción precisa: «mide», «rechaza», «suma», no «realiza la realización».',
      'Una oración larga suele esconder dos afirmaciones. Sepáralas. La segunda puede empezar por el dato que la primera anunció.',
      'El verbo vago («hacer», «tener que ver») obliga al lector a adivinar. Cámbialo por el verbo del procedimiento.',
    ],
    [
      ['Oración', 'Una proposición con sujeto y verbo. En este curso, una idea comprobable.'],
      ['Verbo preciso', 'El que nombra la acción del experimento o del código, no un relleno.'],
    ],
    [ej('Parte esta frase', '«El circuito es interesante y la corriente dio 0.2 A y además la fuente estaba en 5 V y se concluye que sirve.»', ['Primera: «La fuente estaba en 5 V y la corriente midió 0.2 A».', 'Segunda: «La resistencia que se obtiene es 5/0.2 = 25 Ω».', 'Se elimina «interesante» y «sirve»: no dicen qué pasó.'], 'Dos oraciones con números', 'Cada oración deja un hecho. La opinión, si hace falta, va después del número.')],
  ),
  'escritura/parrafo-esc': t(
    'Un párrafo de evidencia abre con la idea, sigue con el dato y cierra atando el dato a la idea. No abre un tema nuevo en la última línea. Tres oraciones bien puestas se leen mejor que un bloque de ocho.',
    [
      'La primera oración dice qué vas a sostener. Si el lector solo lee esa, ya sabe de qué lado está el párrafo.',
      'El dato es el número, la cita o el caso. Sin él, la primera oración es un deseo. 9.6, 10.0 y 9.8 son datos; «salió bien» no lo es.',
      'El cierre repite la relación, no el siguiente capítulo. «Con tres lecturas hablo de compatibilidad, no de demostración» cierra. «Además el foco estaba caliente» abre otra cosa.',
    ],
    [
      ['Oración temática', 'La primera del párrafo. Anuncia la idea.'],
      ['Evidencia', 'El dato que una persona puede señalar en la tabla o en la fuente.'],
    ],
    [ej('Párrafo de una serie', 'Idea: las caídas cierran con la fuente.', ['Datos: 4.8 V y 7.2 V, fuente 12.0 V, suma 12.0 V.', 'Cierre: la medición es compatible con la serie, dentro de lo que muestra la tabla.', 'No añadas el paralelo en esa última oración.'], 'Un párrafo, un reclamo', 'Si quieres hablar del paralelo, le toca el párrafo siguiente.')],
  ),
  'escritura/resumen-txt': t(
    'Un resumen de laboratorio dice qué se hizo y qué número salió, en tus palabras y más corto que el informe. No copia el procedimiento entero ni adelanta una opinión que el dato no sostiene.',
    [
      'Entran el objetivo, el método en una frase y el resultado. Sale el relato de cómo pasaste la mañana.',
      'El tamaño se nota: si el resumen es tan largo como la práctica, no resumiste. Un párrafo basta para un lab de una sesión.',
      'Tus palabras no cambian el número. Cambian la sintaxis. Pegar el PDF del fabricante no es resumir.',
    ],
    [
      ['Resumen', 'Versión corta que conserva la afirmación y el dato, y tira el relleno.'],
      ['Parafraseo', 'Decir lo mismo con tu sintaxis, sin mover la cifra.'],
    ],
    [ej('Lab de serie', 'Mediste 10 V y 0.05 A con dos resistencias de 100 Ω.', ['Método: serie, fuente de 10 V, un amperímetro en el camino.', 'Número: I = 0.05 A implica Req = 200 Ω.', 'No cuentes que el cable rojo se cayó, salvo que eso explique una diferencia.'], 'Método y 200 Ω', 'Quien no hizo el lab entiende qué afirmar y con qué cifra.')],
  ),
  'escritura/informe-esc': t(
    'El informe de laboratorio tiene un orden fijo: objetivo, materiales, procedimiento, tabla, conclusión. La conclusión cita el número de la tabla. No dice «se cumplió la ley» sin mostrar la cuenta.',
    [
      'El objetivo es una frase medible: «obtener la resistencia de un foco a partir de V e I», no «aprender electricidad».',
      'La tabla trae unidades en el encabezado y el valor crudo, no solo el ya procesado. Quien lee puede rehacer R = V/I.',
      'La conclusión apunta a una fila: «con 5.0 V y 10 mA, R = 500 Ω». Si el nominal era otro, dices la diferencia en la misma frase.',
    ],
    [
      ['Orden fijo', 'El lector sabe dónde buscar el número. No lo escondas en el procedimiento.'],
      ['Conclusión', 'Una frase que usa el dato de la tabla para responder el objetivo.'],
    ],
    [ej('Foco', 'Objetivo: resistencia a partir de voltaje y corriente.', ['Tabla: 5.0 V, 10 mA.', 'R = 5.0 / 0.010 = 500 Ω.', 'Conclusión: «En esta condición el foco se comportó como 500 Ω».'], 'La conclusión cita 500 Ω', '«El foco funciona» no responde el objetivo.')],
  ),
  'escritura/cita-esc': t(
    'Citar es separar tu oración de la fuente. Primero dices qué afirmas tú; luego das autor, obra y el lugar donde está el dato. No cites un libro que no abriste, ni una URL que no carga.',
    [
      'Tu oración puede ser: «La integral definida de a a b es F(b) − F(a) cuando F′ = f». Esa frase es tuya en la sintaxis, y el teorema no lo inventaste tú.',
      'La fuente de esta aula para ese teorema es Calculus Volume 2 de OpenStax, que ya está en las lecturas del tema. No hace falta una liga nueva.',
      'Si no leíste la página, no la pongas. Un resumen de Wikipedia puede orientar, pero la afirmación de un teorema se apoya en el libro que sí consultaste.',
    ],
    [
      ['Cita', 'Datos suficientes para que otra persona encuentre la frase: autor, título, liga estable.'],
      ['Voz propia', 'Tu sintaxis y tu ejemplo. La fuente no se pega en bloque sin comillas ni crédito.'],
    ],
    [ej('Atribuir el teorema', 'Quieres usar F(b) − F(a) en el informe.', ['Escribes la afirmación con el ejemplo de 0 a 2 de 3x, que da 6.', 'Añades: OpenStax, Calculus Volume 2, en la liga de las lecturas de Cálculo II.', 'No escribes «según internet».'], 'Afirmación tuya y fuente localizable', 'La liga tiene que ser la del libro, no un buscador.')],
  ),
  'escritura/revision': t(
    'Revisar en tres pasadas evita el intento de verlo todo a la vez. Primero el sentido, luego los números, luego la forma. Un 2 % sin decir de qué se cae en la segunda pasada, no en la de comas.',
    [
      'Sentido: ¿la conclusión responde el objetivo? Si no, no sirve corregir tildes.',
      'Números: cada cifra tiene unidad y un referente. «2 %» puede ser error relativo, tolerancia o otra cosa. Escríbelo: «2 % de error relativo respecto al nominal».',
      'Forma: ortografía, una idea por oración, citas completas. Es la última pasada porque es la más barata de rehacer y la más fácil de confundir con «ya acabé».',
    ],
    [
      ['Pasada', 'Una lectura con un solo encargo. Tres lecturas cortas vencen a una confusa.'],
      ['Ancla', 'El dato queda pegado a lo que mide. Un porcentaje suelto no dice nada.'],
    ],
    [ej('El 2 % huérfano', 'En el cierre dice «hubo 2 %».', ['Pasada de números: ¿2 % de qué? De la tolerancia del resistor, del error relativo, ¿de la fuente?', 'Lo anclas: «el error relativo fue 2 % respecto a 100 Ω».' , 'Entonces la forma: que la frase tenga sujeto.'], 'El porcentaje queda anclado', 'Corregir la coma antes de saber de qué es el 2 % fija un texto que sigue sin decir nada.')],
  ),
  'estructuras/lista': t(
    'Un arreglo guarda elementos en posiciones contiguas: el acceso por índice es directo y meter algo al inicio obliga a correr a los demás. Una lista enlazada guarda nodos con un apuntador al siguiente: meter al inicio es barato y llegar al elemento n obliga a caminar.',
    [
      'En un arreglo de n, insertar al inicio mueve n elementos. Eso es proporcional a n, y se escribe O(n). Leer el índice 7, si existe, es un solo paso.',
      'En una lista enlazada, insertar al inicio cambia dos apuntadores, sin importar cuántos nodos haya después. Llegar al décimo nodo cuesta diez saltos.',
      'El bootcamp vive en arreglos. Conviene mientras el acceso por posición gana y las inserciones al frente son raras. Cuando insertas y borras al frente todo el tiempo, la enlazada deja de ser un capricho.',
    ],
    [
      ['Arreglo', 'Bloque contiguo. Índice en tiempo constante, inserción al inicio en tiempo proporcional a n.'],
      ['Lista enlazada', 'Nodos dispersos unidos por apuntadores. Inserción al inicio barata, acceso por posición caro.'],
    ],
    [ej('Insertar al final', 'Arreglo con espacio de sobra, y lista enlazada sin apuntador al último.', ['En el arreglo, escribir en la posición n es directo si la longitud está guardada.', 'En la enlazada hay que caminar hasta el último y luego enganchar. Eso es O(n) salvo que guardes la cola.', 'Por eso «enlazada siempre es mejor» es falso: depende de la operación que más haces.'], 'El costo sigue a la operación, no al nombre', 'Dibuja los apuntadores. Si no puedes señalar cuál cambia, no insertaste.')],
  ),
  'estructuras/pila-cola': t(
    'La pila saca el último que entró (LIFO). La cola saca el primero que entró (FIFO). Push 4, push 7, pop devuelve 7 en una pila y devolvería 4 en una cola. Usar la estructura equivocada invierte el orden de deshacer o de atender.',
    [
      'Pila: como un montón de platos. El de encima es el único que sale. Sirve para deshacer, para llamadas de función y para recorrer en profundidad.',
      'Cola: como la fila de una taquilla. Sale quien llegó primero. Sirve para turnos de impresora, para BFS y para atender peticiones en orden de llegada.',
      'El error clásico es hacer pop y creer que sale el primero que metiste. Mira la estructura antes de decir el número. En la herramienta, el dibujo de la pila crece hacia arriba y la cola hacia un extremo.',
    ],
    [
      ['LIFO', 'Last in, first out. La pila.'],
      ['FIFO', 'First in, first out. La cola.'],
    ],
    [ej('Cola: entra 4, entra 7, sale', 'Misma secuencia de operaciones, otra estructura.', ['La cola entrega primero el 4.', 'El 7 se queda al frente.', 'Un segundo pop entrega 7.'], 'Primero sale 4', 'En la pila del tema el primer pop es 7. La diferencia es solo el contrato, y hay que nombrarlo.')],
  ),
  'estructuras/abb': t(
    'Un árbol binario de búsqueda guarda en cada nodo una clave: las menores van a la izquierda y las mayores a la derecha. Buscar es bajar por una rama, no recorrer todo. Si insertas ya ordenado, el árbol se vuelve una lista y pierdes la ventaja.',
    [
      'Insertar 5, luego 2, luego 8: 5 queda raíz, 2 es hijo izquierdo, 8 es hijo derecho. Buscar 8 baja a la derecha y lo encuentra. Buscar 3 bajaría a la izquierda de 5 y no está.',
      'La comparación es estricta con la clave del nodo actual. No «más o menos a la izquierda». Si permites duplicados, tienes que decir de qué lado caen; si no, recházalos.',
      'Un árbol degenerado —insertar 1, 2, 3, 4 en orden— tiene solo hijos derechos. Buscar cuesta n pasos. El balance es otro tema; aquí basta reconocer cuándo el dibujo ya no ayuda.',
    ],
    [
      ['Raíz', 'El único nodo sin padre. Por ahí empieza toda búsqueda.'],
      ['Hijo izquierdo y derecho', 'Menores y mayores, según la regla que declaraste.'],
    ],
    [ej('Buscar 3 después de insertar 5, 2, 8, 1, 3', '3 es menor que 5 y mayor que 2.', ['Bajas a la izquierda de 5: llegas a 2.', '3 es mayor que 2: bajas a su derecha.', 'Ahí está 3. Dos comparaciones después de la raíz.'], 'Encontrado como hijo derecho de 2', 'Si lo hubieras colgado a la izquierda de 2, la regla estaba mal y 1 y 3 quedarían del mismo lado.')],
  ),
  'estructuras/orden': t(
    'Los ordenamientos simples comparan vecinos o insertan cada elemento en la parte ya ordenada. La burbuja, en una pasada, empuja el mayor hacia el final. No son los más rápidos; sirven para ver el costo O(n²) con un arreglo chico antes de usar los de la biblioteca.',
    [
      'Burbuja compara i con i+1 y los cambia si están al revés. En [3, 1, 2], 3 y 1 se cambian → [1, 3, 2]; 3 y 2 se cambian → [1, 2, 3]. El 3 viajó al final en una pasada.',
      'Inserción toma el siguiente y lo mete en su lugar entre los que ya quedaron ordenados. En arreglos casi ordenados hace poco trabajo. En el peor caso también es cuadrático.',
      'Sirven para entender intercambios, no para ordenar un millón de registros. Ahí el lenguaje ya trae un algoritmo mejor. Saber por qué el simple es O(n²) te dice cuándo dejarlo.',
    ],
    [
      ['Pasada', 'Un recorrido del arreglo. En burbuja, una pasada deja el máximo actual al final.'],
      ['Inversión', 'Una pareja que está al revés. Cada intercambio de burbuja quita una inversión de vecinos.'],
    ],
    [ej('Inserción en [3, 1, 2]', 'La parte ordenada empieza con [3].', ['Entra 1: se coloca antes de 3 → [1, 3].', 'Entra 2: se coloca entre 1 y 3 → [1, 2, 3].', 'Mismo resultado que la burbuja, otro camino.'], '[1, 2, 3]', 'Cuenta los movimientos. No basta decir «ya quedó ordenado».')],
  ),
  'estructuras/mapa': t(
    'Un mapa asocia una clave con un valor y busca por la clave, no por recorrer todo. Un conjunto guarda claves sin valor repetido: «¿está el alumno 4?» es la pregunta del conjunto. La clave tiene que ser estable; si cambia, el lugar donde se guardó deja de coincidir.',
    [
      'En un mapa, alumno 4 puede apuntar a su nombre. Buscar 4 no mira a los demás. En el caso promedio de una tabla hash eso es tiempo constante; en el peor, una lista.',
      'El conjunto responde sí o no. No tiene «el valor del alumno» porque el alumno es la clave. Meter el mismo 4 otra vez no duplica.',
      'Si usas el nombre como clave y luego corriges el nombre, tienes que borrar la clave vieja e insertar la nueva. La clave no es un campo que se edita en su lugar.',
    ],
    [
      ['Clave', 'Lo que identifica. No se repite en el mapa ni en el conjunto.'],
      ['Valor', 'Lo que el mapa guarda junto a la clave. El conjunto no lo necesita.'],
    ],
    [ej('Cambiar el grupo del alumno 4', 'El mapa es id → grupo. El 4 está en «A».', ['Buscas 4. Está.', 'Sustituyes el valor por «B». La clave no se mueve.', 'Buscar 4 ahora da «B». No creaste un alumno nuevo.'], 'Misma clave, valor nuevo', 'Si hubieras borrado el 4, la pregunta «¿está?» pasaría a no. Actualizar no es borrar.')],
  ),
  'estructuras/big-o': t(
    'O grande dice cómo crece el trabajo cuando n crece, no cuántos milisegundos tarda hoy. Se queda el término que domina: n² se come a n. Un for hasta n dentro de otro hasta n es O(n²) porque hace del orden de n·n comparaciones.',
    [
      'Cuentas operaciones que crecen con n, no las constantes del lenguaje. Un for de n es O(n) aunque adentro haya tres sumas fijas.',
      'Formas que vas a leer: O(1) no depende de n, O(log n) parte el problema, O(n) lo recorre, O(n log n) es el orden típico de un buen sort, O(n²) es el doble ciclo.',
      'El dominante gana: 3n² + 100n + 7 es O(n²). No sumes los exponentes. Y O describe el peor caso salvo que digas «promedio».',
    ],
    [
      ['n', 'El tamaño de la entrada: elementos del arreglo, nodos, filas.'],
      ['Término dominante', 'El que crece más rápido. Los demás se ignoran en la notación O.'],
    ],
    [ej('Un for de n y dentro un if, no otro for', 'El if es trabajo constante.', ['El ciclo corre n veces.', 'Cada vez hace un número fijo de operaciones.', 'Eso es O(n), no O(n²). El cuadrado aparece cuando el trabajo interno también crece con n.'], 'O(n)', 'Mira si el ciclo de adentro depende de n. Si no, no lo multipliques.')],
  ),
  'lab-circuitos/armar': t(
    'En la mesa se arma con la fuente apagada o en cero. Un cambio de resistor con voltaje puesto puede hacer chispa, mover el medidor de escala o dejarte la mano en el camino. Un cambio a la vez: si cambias dos cosas y la lectura se mueve, no sabes cuál fue.',
    [
      'Apaga o baja la fuente a 0 V antes de soltar un cable. Revisa polaridad de la fuente y, si hay capacitor o diodo, la suya. En un circuito de solo resistencias la polaridad de R no importa; la de la fuente sí, para el signo del voltaje.',
      'Cambia R2, vuelve a apretar, enciende, mide. Anota. Si vas a cambiar R1 después, apaga otra vez.',
      'El diagrama de lo que armaste tiene que coincidir con el del cuaderno antes de encender. Un cable de más es un paralelo que no estaba en la cuenta.',
    ],
    [
      ['Fuente en cero', 'No hay energía mientras tus manos están en el circuito.'],
      ['Un cambio', 'Una sola diferencia entre la medición anterior y la siguiente.'],
    ],
    [ej('Cambiar de serie a paralelo', 'Ya mediste la serie y ahora quieres las mismas dos R en paralelo.', ['Apagas.', 'Rearmas los nodos. No dejas el cable de la serie «por si acaso».', 'Enciendes y mides de nuevo. La corriente de la fuente tiene que subir si el voltaje es el mismo.'], 'Fuente apagada durante el rearme', 'Si enciendes a medias, la primera lectura no corresponde ni a la serie ni al paralelo.')],
  ),
  'lab-circuitos/tabla-c': t(
    'La tabla guarda lo crudo: voltaje medido, corriente medida, unidad y la resistencia que calculas aparte. R de la mesa es V/I con las unidades bien puestas. La diferencia con el nominal se anota, no se esconde.',
    [
      'Columnas mínimas: elemento, V, I, R calculada, R nominal, diferencia. 5.0 V y 10 mA no se restan: 10 mA son 0.010 A, y 5.0/0.010 = 500 Ω.',
      'Escribe la unidad en el encabezado. Un 10 suelto puede ser mA o A, y el resultado cambia mil veces.',
      'La diferencia no es un fracaso. Es el dato que la siguiente sección (tolerancia, contacto, resolución) va a explicar.',
    ],
    [
      ['Valor crudo', 'Lo que el medidor mostró, antes de «arreglarlo» para que coincida.'],
      ['mA a A', 'Dividir entre 1000 antes de usar V/I en ohmios.'],
    ],
    [ej('3.0 V y 15 mA', 'Quieres R.', ['15 mA = 0.015 A.', 'R = 3.0 / 0.015 = 200 Ω.', 'Si el nominal era 220 Ω, la diferencia se escribe, no se borra la fila.'], '200 Ω medidos', 'Dejar los mA en la división da 0.2 Ω, que es falso y se nota al comparar con el nominal.')],
  ),
  'lab-circuitos/serie-lab': t(
    'En serie la corriente es una sola y las caídas suman el voltaje de la fuente. Con dos resistencias de 100 Ω y 10 V, la equivalente nominal es 200 Ω y la corriente nominal es 0.05 A. La mesa tiene que parecerse a eso, dentro de la tolerancia.',
    [
      'Mides I en un solo punto del camino. Si mides en dos puntos y no coincide, hay una rama que no dibujaste.',
      'Mides la caída de cada R y las sumas. Deben acercarse a 10 V. 9.2 contra 10.0 es una diferencia para la bitácora, no un número que se corrige con el borrador.',
      'Req medida = Vfuente / I. Con I = 0.05 A y 10 V, 200 Ω. Comparas con 100+100.',
    ],
    [
      ['Misma I', 'La firma de la serie. Si las corrientes de «cada resistor» difieren, no es una serie limpia.'],
      ['Suma de caídas', 'Tiene que acercarse a la fuente. La diferencia es dato.'],
    ],
    [ej('Caídas 4.7 V y 5.1 V con fuente de 10.0 V', 'I midió 0.049 A.', ['Suma de caídas: 9.8 V. Faltan 0.2 V frente a la fuente.', 'Req = 10.0 / 0.049 ≈ 204 Ω, contra 200 Ω nominales.', 'Ambas diferencias se anotan. No se reescribe 5.1 como 5.0 para que cierre exacto.'], 'Casi 200 Ω, con la diferencia visible', 'El informe dice 9.8 V y 204 Ω, y luego comenta la tolerancia.')],
  ),
  'lab-circuitos/paralelo-lab': t(
    'En paralelo el voltaje de las ramas es el de la fuente y las corrientes se suman. La equivalente es menor que la rama más chica. Dos ramas de 0.1 A y 0.2 A piden 0.3 A a la fuente.',
    [
      'Mides el voltaje en los nodos comunes, una vez. Si una rama marca otro voltaje, no está en esos nodos.',
      'Mides la corriente de cada rama y la de la fuente. La suma de ramas tiene que acercarse a la fuente.',
      'Req = V / I_total. Con más corriente que en la serie de las mismas R, Req baja. Si subió, armaste otra cosa.',
    ],
    [
      ['Corriente de rama', 'La que pasa por un resistor. Se mide abriendo solo esa rama.'],
      ['Corriente de fuente', 'La suma. Es la que «ve» la equivalente.'],
    ],
    [ej('Fuente 6 V, ramas de 0.1 A y 0.2 A', 'I total esperada 0.3 A.', ['Req = 6 / 0.3 = 20 Ω.', 'Cada rama: R1 = 6/0.1 = 60 Ω, R2 = 6/0.2 = 30 Ω.', 'Paralelo de 60 y 30: producto sobre suma = 1800/90 = 20 Ω. Cierra.'], '20 Ω y 0.3 A', 'Si la fuente midió 0.25 A, no tapes el 0.05 A: es el dato de la bitácora.')],
  ),
  'lab-circuitos/error-c': t(
    'La diferencia entre nominal y medido sale de la tolerancia del componente, de la resolución del medidor y del contacto. Un resistor de 100 Ω al 5 % puede medir 104 Ω y estar dentro de especificación. No es un error tuyo hasta que te sales de la banda.',
    [
      '5 % de 100 Ω es 5 Ω. El intervalo válido es de 95 a 105 Ω. 104 entra. 110 no entra: ahí buscas contacto, escala o el componente equivocado.',
      'La resolución es el último dígito que el medidor puede mostrar. No reportes milésimas si el aparato no las da.',
      'Un contacto flojo sube la resistencia leída. Aprietas y repites. Si el número salta, el dato no es del resistor: es de la conexión.',
    ],
    [
      ['Tolerancia', 'La banda que el fabricante acepta alrededor del nominal.'],
      ['Resolución', 'El paso más pequeño que el instrumento distingue.'],
    ],
    [ej('220 Ω al 5 %, mides 230 Ω', 'El 5 % de 220 es 11 Ω.', ['Intervalo: 209 a 231 Ω.', '230 entra por poco.', 'Lo escribes como compatible. No lo «corriges» a 220.'], 'Compatible con la tolerancia', '232 Ω ya no entra. Entonces sí investigas contacto o valor equivocado.')],
  ),
  'lab-circuitos/bitacora-c': t(
    'La bitácora se escribe el mismo día, con los números en bruto, el diagrama de lo que estaba armado y una frase de la diferencia. Al día siguiente ya no recuerdas si la fuente marcaba 10.0 o si la suma daba 9.2.',
    [
      'En bruto: lo que viste, no lo que «debía» salir. 9.2 V y 10.0 V van los dos.',
      'El diagrama incluye el medidor. Sin él, no se sabe si la corriente se tomó en serie.',
      'Una frase: «la suma de caídas quedó 0.8 V por debajo de la fuente; se revisó el contacto y se repitió». Si no repetiste, no inventes la repetición.',
    ],
    [
      ['En bruto', 'Lectura sin maquillaje.'],
      ['Misma sesión', 'La memoria del detalle dura horas, no semanas.'],
    ],
    [ej('Dos lecturas de la misma serie', 'Primera suma 9.2 V; después de apretar, 9.9 V. Fuente 10.0 V.', ['Anotas las dos, con la hora.', 'La frase dice que el contacto cambió la segunda.', 'El informe puede usar la segunda y mencionar la primera, no sustituirla en silencio.'], 'Las dos sumas quedan escritas', 'Quedarte solo con 9.9 hace desaparecer el fallo que aprendiste a buscar.')],
  ),
  'ingles-3/firma': t(
    'La firma de una función en la documentación dice el nombre, los parámetros y lo que regresa. Parameters son las entradas con su tipo o su significado. Return es el valor de salida. Throws o raises avisa el error que puede salir.',
    [
      'clamp(value, min, max) limita value al intervalo. Si value es 10, min es 0 y max es 10, el retorno es 10. Lees el orden: no adivines cuál argumento es el tope.',
      'Returns describe el tipo y el caso. «The clamped number» no es lo mismo que «true si cupo».',
      'Si la página lista un throw cuando min > max, ese caso no es un retorno normal. Pruébalo aparte.',
    ],
    [
      ['Parameter', 'Entrada con nombre. El orden de la firma es el orden de la llamada.'],
      ['Return', 'Lo que la función entrega a quien la llamó. No es un mensaje impreso, salvo que la doc diga que imprime.'],
    ],
    [ej('clamp(−3, 0, 10)', 'value por debajo del mínimo.', ['value = −3, min = 0, max = 10.', 'Está fuera por abajo, así que el retorno es min.', 'Devuelve 0, no −3 ni 10.'], '0', 'El ejemplo del tema con value dentro del rango devolvía el propio value. El borde de abajo es el otro caso de la misma firma.')],
  ),
  'ingles-3/ejemplo-doc': t(
    'El example de la documentación se corre igual, antes de cambiar un número. Si no reproduce lo que la página promete, o leíste mal la firma o tu entorno no es el de la doc. Improvisar primero mezcla los dos problemas.',
    [
      'Copia el example. Si dice que 2 + 2 es 4, corre eso y mira el 4.',
      'Luego cambia un solo número. Anotas qué verbo usaste (call, return, print) porque en inglés técnico no son intercambiables.',
      'Si el example oficial ya falla, no sigas con tu caso. Anota el mensaje y vuelve a la firma.',
    ],
    [
      ['Example', 'El fragmento que el autor garantiza. Es tu prueba de que sabes leer la página.'],
      ['Verbo', 'return entrega, print muestra, throw interrumpe. La doc los distingue.'],
    ],
    [ej('Después del 2 + 2', 'El example oficial ya dio 4.', ['Cambias a 2 + 5 y esperas 7.', 'Si imprimes y además regresas, no confundas la consola con el return.', 'Anota: «return 7».'], 'El ejemplo oficial corre antes de improvisar', 'Un solo cambio respecto al example. Si cambias tres cosas, no sabes cuál rompió el 4.')],
  ),
  'ingles-3/funcion-en': t(
    'Describir tu función en inglés técnico es una oración con el verbo de la acción, más un caso concreto y el borde. No es una lista de sinónimos. Quien lee el comentario tiene que poder escribir la llamada.',
    [
      'Una oración: «buscar returns the index of value in the list, or −1 if it is absent». Sujeto, verbo, objeto.',
      'El caso: buscar([4, 7], 7) returns 1. Un número que se puede comprobar.',
      'El borde: lista vacía o valor ausente. Si no lo dices, el lector asume que siempre hay índice.',
    ],
    [
      ['Docstring o comentario', 'La descripción junto al código. En inglés porque el repositorio y la doc lo están.'],
      ['Edge case', 'El caso límite: vacío, cero, ausente, fuera de rango.'],
    ],
    [ej('Describe promedio', 'promedio de una lista de números.', ['«promedio returns the arithmetic mean of a non-empty list of numbers.»', 'Caso: promedio([2, 4]) returns 3.', 'Borde: lista vacía no se divide entre cero; lo dices o lanzas un error, y lo escribes.'], 'Oración, caso y borde', '«This function does the average» no dice qué regresa ni qué pasa con la lista vacía.')],
  ),
  'ingles-3/pr-en': t(
    'Un párrafo de pull request dice qué cambió, por qué y cómo probarlo, en inglés corto y en ese orden. Quien revisa no estaba en tu tarde: si el párrafo no trae el caso de prueba, el diff se lee a ciegas. No es el lugar para la historia de cómo llegaste al cambio.',
    [
      'Qué: «Reject empty email in the form». Un cambio que se puede señalar en el diff.',
      'Por qué: «Empty strings were stored as accounts». El motivo, no «mejoras varias».',
      'Cómo probar: «Submit the form with no email and expect the message email required». Quien revisa no adivina el clic.',
    ],
    [
      ['Pull request', 'La propuesta de cambio. El párrafo es la puerta, el diff es la prueba.'],
      ['How to test', 'Los pasos mínimos para ver el comportamiento nuevo.'],
    ],
    [ej('El párrafo', 'Cambiaste la validación del correo.', ['What: reject emails without @.', 'Why: the form stored the word correo as an address.', 'How: leave the field empty, submit, and expect the error text.'], 'Cambio, motivo y prueba', 'Tres frases. Si necesitas más, el cambio mezcla dos y conviene partir el PR.')],
  ),
  'ingles-3/stack': t(
    'Un stack trace se lee desde la primera línea que es tuya, no desde el fondo de la librería. TypeError: Cannot read properties of undefined dice que pediste una propiedad de algo que no existe. El archivo y la línea de tu código están más abajo o justo en el encabezado, según el motor.',
    [
      'La primera línea útil nombra el tipo y el mensaje. Undefined no es un objeto vacío: es la ausencia de valor.',
      'Busca tu archivo en la pila. La librería aparece porque tú la llamaste; el fallo suele ser el argumento que le pasaste.',
      'Corrige esa línea y vuelve a correr. No empieces por actualizar media dependencia si la línea señala tu variable.',
    ],
    [
      ['Stack trace', 'La cadena de llamadas en el momento del fallo, de la más reciente hacia el origen.'],
      ['TypeError', 'Usaste un valor como si fuera de otro tipo. Aquí, undefined no tiene propiedades.'],
    ],
    [ej('lista[i].nombre y lista[i] es undefined', 'El mensaje es Cannot read properties of undefined (reading \'nombre\').', ['i se salió del arreglo o el hueco está vacío.', 'Tu línea es la del .nombre, no la de la librería que pintó el error.', 'Revisas i y la longitud antes de tocar node_modules.'], 'El fallo está en tu índice', 'Leer solo la última línea, dentro de la librería, te manda a editar código que no escribiste.')],
  ),
  'ingles-3/lectura': t(
    'Subrayar un texto técnico en inglés es contestar tres cosas: qué pregunta responde el párrafo, qué definición introduce y qué número de ejemplo trae. Sin esas tres, el marcatextos solo decora la página y a la hora de la tarea no puedes reconstruir la cuenta.',
    [
      'La pregunta puede ser «¿cómo se suma R en serie?». El párrafo que no la responde no se subraya entero.',
      'La definición se copia con la palabra del autor: series resistances add. La traduces después, sin cambiar el sentido.',
      'El ejemplo numérico se rehace. Si el texto dice que 2 Ω y 3 Ω en serie dan 5 Ω, la suma es el chequeo de que entendiste la definición.',
    ],
    [
      ['Definición operativa', 'La que te deja calcular, no solo reconocer la palabra.'],
      ['Ejemplo del texto', 'El número que el autor ya resolvió. Lo repites antes de inventar otro.'],
    ],
    [ej('Serie en el párrafo', 'El texto dice que en serie las resistencias se suman y muestra 2 Ω + 3 Ω.', ['Pregunta: ¿cuánto vale Req?', 'Definición: in series, R adds.', '2 + 3 = 5 Ω. Lo anotas al margen.'], '5 Ω', 'Subrayar la frase entera sin el 5 no te deja comprobar nada.')],
  ),
  'proba/centro': t(
    'Media, mediana y moda resumen el centro de otra manera. La media suma y divide. La mediana es el dato del medio ya ordenado. La moda es el que más se repite. Con un dato extremo, la media se va y la mediana se queda.',
    [
      'Datos 2, 2, 3, 9. Media: (2+2+3+9)/4 = 16/4 = 4. El 9 jaló el promedio por encima de la mayoría.',
      'Ordenados ya están. Con cuatro datos, la mediana es el promedio de los dos centrales: (2+3)/2 = 2.5. No elijas «el segundo» por costumbre de listas impares.',
      'La moda es 2, porque aparece dos veces. Puede haber más de una moda, o ninguna clara. No fuerces una.',
    ],
    [
      ['Media', 'Suma entre cantidad. Sensible a un valor muy grande o muy chico.'],
      ['Mediana', 'El centro del orden. Con n par, promedio de los dos del medio.'],
    ],
    [ej('Datos 1, 2, 2, 3, 20', 'Cinco números, uno extremo.', ['Media: 28/5 = 5.6.', 'Mediana: el tercero ordenado, 2.', 'Moda: 2. El 20 mueve la media y no mueve la mediana ni la moda.'], 'Media 5.6, mediana 2, moda 2', 'Decir solo «el promedio es 5.6» esconde que tres de los cinco datos están en 1, 2 y 3.')],
  ),
  'proba/dispersion': t(
    'La varianza promedia los cuadrados de las distancias a la media. La desviación estándar es su raíz y vuelve a la unidad del dato. Sin dispersión, una media de 4 puede ser «todos 4» o «datos de 0 a 100».',
    [
      'Con 2, 4 y 6 la media es 4. Distancias: −2, 0, 2. Cuadrados: 4, 0, 4.',
      'Si es la población completa, divides entre 3: varianza 8/3. Si es una muestra y usas la fórmula con n−1, divides entre 2: s² = 8/2 = 4, y s = 2. El tema usa la muestral: dilo, porque el divisor cambia el número.',
      'La desviación está en las mismas unidades que los datos. La varianza está al cuadrado: no la compares directo con la media.',
    ],
    [
      ['Varianza muestral', 'Suma de cuadrados de desviaciones, dividida entre n−1.'],
      ['Desviación estándar', 'Raíz de la varianza. Se interpreta junto a la media, no sola.'],
    ],
    [ej('Datos 5 y 5', 'No hay dispersión.', ['Media 5.', 'Distancias 0 y 0.', 's² = 0 y s = 0. La media basta porque no hay nada alrededor distinto.'], 's = 0', 'Contrasta con 2, 4, 6, donde s = 2. Misma idea de centro, otra dispersión.')],
  ),
  'proba/clasica': t(
    'Si todos los casos son igual de posibles, la probabilidad es favorables entre totales. Una urna con 3 rojas y 5 azules tiene 8 bolas. Sacar roja es 3/8. El complemento (no roja) es 5/8, y suma 1 con la primera.',
    [
      'Equiprobable significa que ninguna bola está trucada ni es más fácil de tomar. Si la urna no es así, la fórmula clásica no aplica y lo dices.',
      'La fracción se simplifica si se puede, pero 3/8 ya está simplificada. No la conviertas a decimal si el enunciado pide exacto.',
      'El complemento sirve cuando «al menos uno» o «no esto» es más corto de contar. P(A) + P(no A) = 1 solo si no hay otros huecos: o es roja o no lo es.',
    ],
    [
      ['Caso favorable', 'El resultado que el enunciado pide, contado una vez.'],
      ['Complemento', 'Lo que no es el evento. Su probabilidad es 1 menos la del evento, si cubren todo.'],
    ],
    [ej('Sacar azul', 'La misma urna: 3 rojas y 5 azules.', ['Favorables: 5.', 'Totales: 8.', '5/8. Y 3/8 + 5/8 = 1.'], '5/8', 'No uses 5/3: el denominador es el total, no el otro color.')],
  ),
  'proba/reglas': t(
    'La suma se usa cuando juntas eventos que no ocurren a la vez: P(A o B) = P(A) + P(B) si son excluyentes. El producto se usa cuando ocurren juntos y son independientes: P(A y B) = P(A)·P(B). Si no son independientes, multiplicar las probabilidades por separado miente.',
    [
      'Excluyentes: no pueden salir juntos. Cara y cruz en una sola moneda. La suma no resta la intersección porque la intersección es vacía.',
      'Independientes: saber uno no cambia el otro. Moneda y dado justos. P(cara y 6) = (1/2)·(1/6) = 1/12.',
      'Si sacas dos bolas sin regresar, la segunda probabilidad cambia. Ahí no multipliques 3/8 por 3/8. Cuentas 3/8 por 2/7.',
    ],
    [
      ['Excluyentes', 'Intersección vacía. La suma no se empalma.'],
      ['Independientes', 'P(B dado A) = P(B). El producto simple es válido.'],
    ],
    [ej('Dos bolas sin reemplazo', 'Urna de 3 rojas y 5 azules. Quieres dos rojas seguidas.', ['Primera roja: 3/8.', 'Segunda roja, ya sin esa bola: 2/7.', 'Producto: 6/56 = 3/28. No es (3/8)·(3/8).'], '3/28', 'Sin regresar, los eventos no son independientes. El denominador baja.')],
  ),
  'proba/histograma': t(
    'Un histograma cuenta cuántos datos caen en cada clase. El alto es la frecuencia, no el valor del dato. No es una gráfica de puntos ni una de barras con categorías sueltas: el eje horizontal es numérico y continuo.',
    [
      'Eliges clases del mismo ancho, salvo que declares otro diseño. De 0 a 10 en 0–5 y 5–10 obliga a decir dónde cae el 5. La regla del borde se escribe: por ejemplo, el límite derecho entra en la clase siguiente, y la última clase lo incluye.',
      'El alto no es el dato: es cuántos cayeron ahí. Un dato 9 en la segunda clase suma 1 a esa barra, no dibuja una barra de altura 9.',
      'Si las clases tienen distinto ancho, la altura cruda engaña. En este curso los anchos van iguales para que la altura sí se compare.',
    ],
    [
      ['Clase', 'Intervalo del eje. Los datos se cuentan dentro, no se grafican uno por uno.'],
      ['Frecuencia', 'Cuántos datos cayeron en la clase. Es el alto de la barra.'],
    ],
    [ej('Datos 1, 4, 5, 9 con clases 0–5 y 5–10', 'El 5 va en la segunda clase (borde izquierdo incluido en la de la derecha, y la última cerrada).', ['0–5 recibe 1 y 4: frecuencia 2. El 5 no entra.', '5–10 recibe 5 y 9: frecuencia 2.', 'Dos barras del mismo alto. El 9 no hace la barra más alta que el 1.'], 'Frecuencias 2 y 2, con la regla escrita', 'Si metes el 5 en las dos clases, lo contaste doble.')],
  ),
  'proba/muestra': t(
    'La población es el conjunto del que quieres hablar. La muestra es el pedazo que sí mediste. Una encuesta a tus amigos del equipo describe al equipo, no a la carrera, salvo que el equipo sea toda la población que declaraste.',
    [
      'Escribe la población en una frase antes de calcular. «Alumnos de la materia» no es «mis amigos».',
      'La muestra tiene que darles oportunidad a los miembros de esa población. Si solo respondes tú y tu fila, el sesgo está en quién entró, no en la fórmula de la media.',
      'El sesgo no se quita con más decimales. Se discute: a quién no preguntaste y por qué la conclusión no sale de este grupo.',
    ],
    [
      ['Población', 'Todos los individuos de la afirmación.'],
      ['Sesgo de selección', 'La muestra deja fuera, de forma sistemática, a parte de la población.'],
    ],
    [ej('Quieres hablar de tu generación', 'Encuestas a los cinco del equipo de laboratorio.', ['La media que salga es la del equipo.', 'La generación incluye a quien no está en el equipo.', 'O cambias la frase a «en mi equipo» o cambias la forma de elegir. El número no se estira solo.'], 'El alcance es el equipo', 'Escribir «los alumnos piensan» con cinco amigos es el salto que el tema prohíbe.')],
  ),
};
