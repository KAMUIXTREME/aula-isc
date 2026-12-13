import { barajar, elegir, entero, mulberry32 } from './rng.js';
import { normalizar } from './util.js';

const VOCAB = [
  ['algoritmo', 'algorithm', 'un procedimiento finito y preciso'],
  ['arreglo', 'array', 'una colección ordenada de elementos'],
  ['bucle', 'loop', 'una repetición de instrucciones'],
  ['función', 'function', 'un bloque de código con nombre y parámetros'],
  ['variable', 'variable', 'un nombre que guarda un valor'],
  ['compilador', 'compiler', 'traduce todo el programa antes de ejecutarlo'],
  ['depurar', 'debug', 'buscar y corregir fallos'],
  ['repositorio', 'repository', 'el lugar donde vive el historial del código'],
  ['rama', 'branch', 'una línea de trabajo en Git'],
  ['solicitud', 'request', 'lo que el cliente envía a un servidor'],
  ['respuesta', 'response', 'lo que el servidor devuelve'],
  ['base de datos', 'database', 'un conjunto organizado de datos'],
  ['consulta', 'query', 'una pregunta al motor de datos, a menudo en SQL'],
  ['llave primaria', 'primary key', 'el identificador único de una fila'],
  ['herencia', 'inheritance', 'una clase que recibe atributos de otra'],
  ['objeto', 'object', 'una instancia de una clase'],
  ['pila', 'stack', 'estructura último en entrar, primero en salir'],
  ['cola', 'queue', 'estructura primero en entrar, primero en salir'],
  ['red', 'network', 'computadoras conectadas que intercambian datos'],
  ['enrutador', 'router', 'equipo que reenvía paquetes entre redes'],
  ['cifrado', 'encryption', 'transformar datos para que solo quien tenga la clave los lea'],
  ['respaldo', 'backup', 'una copia para recuperar información'],
  ['latencia', 'latency', 'el tiempo que tarda un dato en llegar'],
  ['ancho de banda', 'bandwidth', 'cuántos datos pueden pasar por unidad de tiempo'],
  ['hilo', 'thread', 'una secuencia de ejecución dentro de un proceso'],
  ['proceso', 'process', 'un programa en ejecución con sus recursos'],
  ['memoria', 'memory', 'donde la computadora guarda datos en uso'],
  ['archivo', 'file', 'datos con nombre guardados en almacenamiento'],
  ['prueba', 'test', 'una comprobación automática de que el código hace lo esperado'],
  ['error', 'bug', 'un comportamiento distinto al que querías'],
];

const ALUMNOS = [
  { nombre: 'Carlos', ciudad: 'Puebla', promedio: 9.4 },
  { nombre: 'Mariana', ciudad: 'Puebla', promedio: 8.1 },
  { nombre: 'Luis', ciudad: 'CDMX', promedio: 7.5 },
  { nombre: 'Fernanda', ciudad: 'Guadalajara', promedio: 9.8 },
  { nombre: 'Diego', ciudad: 'Monterrey', promedio: 6.4 },
  { nombre: 'Ana', ciudad: 'CDMX', promedio: 8.8 },
  { nombre: 'Sofía', ciudad: 'Puebla', promedio: 7.2 },
  { nombre: 'Mateo', ciudad: 'Monterrey', promedio: 9.0 },
];

function texto(semilla, tipo, extra) {
  return {
    id: `${tipo}-${semilla}`,
    tipo,
    entrada: 'texto',
    ...extra,
  };
}

function numero(semilla, tipo, extra) {
  return {
    id: `${tipo}-${semilla}`,
    tipo,
    entrada: 'numero',
    tolerancia: extra.tolerancia ?? 0.011,
    ...extra,
  };
}

function opcion(semilla, tipo, extra) {
  return {
    id: `${tipo}-${semilla}`,
    tipo,
    entrada: 'opcion',
    ...extra,
  };
}

function mcq(rng, correcta, incorrectas) {
  const opciones = barajar(rng, [correcta, ...incorrectas]);
  return { opciones, respuesta: opciones.indexOf(correcta) };
}

function factorial(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function combinaciones(n, k) {
  return factorial(n) / (factorial(k) * factorial(n - k));
}

function paseBurbuja(arr) {
  const a = arr.slice();
  const pasos = [];
  for (let j = 0; j < a.length - 1; j++) {
    const izq = a[j];
    const der = a[j + 1];
    if (izq > der) {
      a[j] = der;
      a[j + 1] = izq;
      pasos.push(`Comparas ${izq} y ${der}. ${izq} es mayor, así que intercambias. El arreglo queda ${a.join(', ')}.`);
    } else {
      pasos.push(`Comparas ${izq} y ${der}. Ya están en orden y no hay intercambio.`);
    }
  }
  return { arreglo: a, pasos };
}

function aBase(n, base) {
  const digitos = '0123456789ABCDEF';
  if (n === 0) return { texto: '0', pasos: ['Cero se escribe 0 en cualquier base.'] };
  const pasos = [];
  const restos = [];
  let x = n;
  while (x > 0) {
    const r = x % base;
    const q = Math.floor(x / base);
    pasos.push(`Divide ${x} entre ${base}: cociente ${q}, residuo ${r} (${digitos[r]}).`);
    restos.push(digitos[r]);
    x = q;
  }
  const texto = restos.reverse().join('');
  pasos.push(`Lee los residuos de último a primero: ${texto}.`);
  return { texto, pasos };
}

function sumaBinaria(a, b) {
  const n = Math.max(a.toString(2).length, b.toString(2).length);
  const ba = a.toString(2).padStart(n, '0');
  const bb = b.toString(2).padStart(n, '0');
  let acarreo = 0;
  let res = '';
  const pasos = [`Alineas ${ba} y ${bb}.`];
  for (let i = n - 1; i >= 0; i--) {
    const suma = Number(ba[i]) + Number(bb[i]) + acarreo;
    const bit = suma % 2;
    const nuevo = Math.floor(suma / 2);
    pasos.push(`Columna ${n - i}: ${ba[i]} + ${bb[i]} + acarreo ${acarreo} = ${suma}. Escribes ${bit} y el nuevo acarreo es ${nuevo}.`);
    res = String(bit) + res;
    acarreo = nuevo;
  }
  if (acarreo) {
    res = `1${res}`;
    pasos.push('Quedó un acarreo final de 1. Se agrega a la izquierda.');
  }
  pasos.push(`El resultado binario es ${res}, que en decimal es ${a + b}.`);
  return { texto: res, pasos };
}

function ipANumero(octetos) {
  return (((octetos[0] * 256 + octetos[1]) * 256 + octetos[2]) * 256 + octetos[3]) >>> 0;
}

function numeroAIp(n) {
  return [24, 16, 8, 0].map((d) => (n >>> d) & 255).join('.');
}

function simularRR(rafagas, quantum) {
  const restante = rafagas.slice();
  const cola = rafagas.map((_, i) => i);
  const fin = Array(rafagas.length).fill(0);
  let tiempo = 0;
  const gantt = [];
  while (cola.length) {
    const i = cola.shift();
    const uso = Math.min(quantum, restante[i]);
    gantt.push(`P${i + 1} corre ${uso} u (de t=${tiempo} a t=${tiempo + uso}).`);
    restante[i] -= uso;
    tiempo += uso;
    if (restante[i] === 0) fin[i] = tiempo;
    else cola.push(i);
  }
  const espera = fin.map((f, i) => f - rafagas[i]);
  const promedio = espera.reduce((s, x) => s + x, 0) / rafagas.length;
  return { fin, espera, promedio, gantt };
}

function luminancia(hex) {
  const n = parseInt(hex.slice(1), 16);
  const canales = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * canales[0] + 0.7152 * canales[1] + 0.0722 * canales[2];
}

function contraste(a, b) {
  const l1 = luminancia(a);
  const l2 = luminancia(b);
  const claro = Math.max(l1, l2);
  const oscuro = Math.min(l1, l2);
  return (claro + 0.05) / (oscuro + 0.05);
}

function hexColor(rng) {
  const n = entero(rng, 0, 0xffffff);
  return `#${n.toString(16).padStart(6, '0')}`;
}

function evalBool(nodo, env) {
  if (nodo.t === 'var') return env[nodo.v];
  if (nodo.t === 'not') return evalBool(nodo.a, env) ? 0 : 1;
  const a = evalBool(nodo.a, env);
  const b = evalBool(nodo.b, env);
  if (nodo.t === 'and') return a && b ? 1 : 0;
  if (nodo.t === 'or') return a || b ? 1 : 0;
  if (nodo.t === 'xor') return a ^ b;
  throw new Error('nodo');
}

function textoBool(nodo) {
  if (nodo.t === 'var') return nodo.v;
  if (nodo.t === 'not') return `NOT ${textoBool(nodo.a)}`;
  const ops = { and: 'AND', or: 'OR', xor: 'XOR' };
  return `(${textoBool(nodo.a)} ${ops[nodo.t]} ${textoBool(nodo.b)})`;
}

function arbolBool(rng, prof) {
  if (prof <= 0 || rng() < 0.35) return { t: 'var', v: elegir(rng, ['A', 'B', 'C']) };
  const op = elegir(rng, ['and', 'or', 'xor', 'not']);
  if (op === 'not') return { t: 'not', a: arbolBool(rng, prof - 1) };
  return { t: op, a: arbolBool(rng, prof - 1), b: arbolBool(rng, prof - 1) };
}

const GENERADORES = {
  bucle(rng, semilla) {
    const n = entero(rng, 4, 12);
    let suma = 0;
    const pasos = [];
    for (let i = 1; i <= n; i++) {
      suma += i;
      pasos.push(`i = ${i}. La suma pasa de ${suma - i} a ${suma}.`);
    }
    return numero(semilla, 'bucle', {
      enunciado: `Un ciclo for suma los enteros del 1 al ${n}, incluidos. ¿Cuánto vale la suma al terminar?`,
      formato: 'Un número entero.',
      respuesta: suma,
      tolerancia: 0,
      pista: 'La suma 1 + 2 + … + n es n(n + 1) / 2.',
      solucion: pasos.concat([`Fórmula: ${n} × ${n + 1} / 2 = ${suma}.`]),
    });
  },
  arreglo(rng, semilla) {
    const n = entero(rng, 4, 6);
    const arr = Array.from({ length: n }, () => entero(rng, 1, 9));
    const i = entero(rng, 0, n - 1);
    const j = entero(rng, 0, n - 1);
    const copia = arr.slice();
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
    return texto(semilla, 'arreglo', {
      enunciado: `El arreglo a = [${arr.join(', ')}] (índices desde 0). Intercambias a[${i}] con a[${j}]. Escribe el arreglo resultante.`,
      formato: 'Números separados por espacios.',
      respuesta: copia.join(' '),
      pista: 'Solo cambian las dos posiciones; el resto se queda.',
      solucion: [
        `a[${i}] vale ${arr[i]} y a[${j}] vale ${arr[j]}.`,
        `Después del intercambio el arreglo es [${copia.join(', ')}].`,
      ],
    });
  },
  burbuja(rng, semilla) {
    const arr = Array.from({ length: entero(rng, 4, 5) }, () => entero(rng, 1, 9));
    const { arreglo, pasos } = paseBurbuja(arr);
    return texto(semilla, 'burbuja', {
      enunciado: `Haz una sola pasada de burbuja (de izquierda a derecha, comparando vecinos) sobre [${arr.join(', ')}]. Escribe el arreglo después de esa pasada.`,
      formato: 'Números separados por espacios.',
      respuesta: arreglo.join(' '),
      pista: 'En una pasada, el mayor de todos termina al final.',
      solucion: pasos,
    });
  },
  condicional(rng, semilla) {
    const a = entero(rng, -5, 12);
    const b = entero(rng, -5, 12);
    const c = entero(rng, 0, 9);
    let resultado;
    const pasos = [`Entras con n = ${a} y umbral = ${b}.`];
    if (a > b) {
      resultado = a + c;
      pasos.push(`${a} > ${b}, así que tomas la rama verdadera y calculas n + ${c} = ${resultado}.`);
    } else if (a === b) {
      resultado = c;
      pasos.push(`${a} es igual a ${b}, así que el resultado es el ajuste ${c}.`);
    } else {
      resultado = b - a;
      pasos.push(`${a} no es mayor ni igual. La rama final calcula ${b} − (${a}) = ${resultado}.`);
    }
    return numero(semilla, 'condicional', {
      enunciado: `Traza este fragmento con n = ${a}, umbral = ${b} y ajuste = ${c}:\nsi n > umbral entonces resultado = n + ajuste;\nsi no, si n == umbral entonces resultado = ajuste;\nsi no resultado = umbral - n.\n¿Qué valor queda en resultado?`,
      formato: 'Un número entero.',
      respuesta: resultado,
      tolerancia: 0,
      pista: 'Solo una rama se ejecuta.',
      solucion: pasos,
    });
  },
  bases(rng, semilla) {
    const n = entero(rng, 5, 250);
    const base = elegir(rng, [2, 8, 16]);
    const nombre = { 2: 'binario', 8: 'octal', 16: 'hexadecimal' }[base];
    const conv = aBase(n, base);
    return texto(semilla, 'bases', {
      enunciado: `Convierte el decimal ${n} a ${nombre} (base ${base}).`,
      formato: base === 16 ? 'Dígitos 0-9 y A-F, sin prefijo 0x.' : 'Solo dígitos de esa base, sin espacios.',
      respuesta: conv.texto,
      pista: 'Divide entre la base y junta los residuos de abajo hacia arriba.',
      solucion: conv.pasos,
    });
  },
  binaria(rng, semilla) {
    const a = entero(rng, 1, 15);
    const b = entero(rng, 1, 15);
    const suma = sumaBinaria(a, b);
    return texto(semilla, 'binaria', {
      enunciado: `Suma en binario ${a.toString(2)} (${a}) y ${b.toString(2)} (${b}).`,
      formato: 'El resultado en binario, sin espacios.',
      respuesta: suma.texto,
      pista: 'Suma columna por columna: 1+1 es 0 y acarreo 1.',
      solucion: suma.pasos,
    });
  },
  archivo(rng, semilla) {
    const megapixeles = entero(rng, 2, 12);
    const pixeles = megapixeles * 1_000_000;
    const bytes = pixeles * 3;
    return numero(semilla, 'archivo', {
      enunciado: `Una foto tiene ${megapixeles} megapíxeles (1 megapíxel = 1 000 000 píxeles) y cada píxel guarda 3 bytes, uno por canal de color, sin compresión. ¿Cuántos bytes ocupa?`,
      formato: 'Un entero. Puedes usar 12000000, sin comas.',
      respuesta: bytes,
      tolerancia: 0,
      pista: 'Multiplica píxeles × 3.',
      solucion: [
        `${megapixeles} × 1 000 000 = ${pixeles} píxeles.`,
        `${pixeles} × 3 bytes = ${bytes} bytes.`,
        'La compresión JPEG reduciría esto; aquí pedimos el mapa de bits sin comprimir.',
      ],
    });
  },
  mru(rng, semilla) {
    const v = entero(rng, 2, 20);
    const t = entero(rng, 2, 12);
    return numero(semilla, 'mru', {
      enunciado: `Un auto viaja en línea recta a ${v} m/s constantes durante ${t} s. ¿Qué distancia recorre?`,
      formato: 'Metros, número.',
      respuesta: v * t,
      tolerancia: 0,
      pista: 'En MRU, d = v · t.',
      solucion: [`d = ${v} m/s × ${t} s = ${v * t} m.`, 'La velocidad no cambia, así que no hay término de aceleración.'],
    });
  },
  mrua(rng, semilla) {
    const x0 = entero(rng, 0, 10);
    const v0 = entero(rng, 0, 8);
    const a = elegir(rng, [2, 4, -2]);
    const t = elegir(rng, [2, 4]);
    const x = x0 + v0 * t + 0.5 * a * t * t;
    return numero(semilla, 'mrua', {
      enunciado: `Una partícula parte en x₀ = ${x0} m con velocidad inicial ${v0} m/s y aceleración constante ${a} m/s². ¿Dónde está a los ${t} s?`,
      formato: 'Metros. Si hay decimal usa punto.',
      respuesta: x,
      tolerancia: 0.011,
      pista: 'x = x₀ + v₀ t + ½ a t².',
      solucion: [
        `Sustituye: ${x0} + (${v0})(${t}) + ½ (${a}) (${t})².`,
        `½ × ${a} × ${t * t} = ${0.5 * a * t * t}.`,
        `x = ${x} m.`,
      ],
    });
  },
  newton(rng, semilla) {
    const m = entero(rng, 2, 12);
    const a = entero(rng, 1, 8);
    return numero(semilla, 'newton', {
      enunciado: `Una caja de ${m} kg recibe una fuerza neta horizontal de ${m * a} N. No hay otra fuerza neta. ¿Cuál es su aceleración?`,
      formato: 'm/s², número.',
      respuesta: a,
      tolerancia: 0,
      pista: 'Segunda ley: F = m a, así que a = F / m.',
      solucion: [`a = ${m * a} N / ${m} kg = ${a} m/s².`, 'La masa está en kilogramos y la fuerza en newtons, así que la aceleración sale en m/s².'],
    });
  },
  ohm(rng, semilla) {
    const r = elegir(rng, [2, 4, 5, 10, 20]);
    const i = entero(rng, 1, 6);
    const v = i * r;
    return numero(semilla, 'ohm', {
      enunciado: `Un resistor de ${r} Ω se conecta a una fuente de ${v} V. ¿Qué corriente lo recorre?`,
      formato: 'Amperes.',
      respuesta: i,
      tolerancia: 0,
      pista: 'Ley de Ohm: I = V / R.',
      solucion: [`I = ${v} V / ${r} Ω = ${i} A.`],
    });
  },
  serie(rng, semilla) {
    const r1 = elegir(rng, [2, 4, 5, 10]);
    const r2 = elegir(rng, [2, 4, 5, 10]);
    const req = r1 + r2;
    const i = entero(rng, 1, 4);
    const v = i * req;
    return numero(semilla, 'serie', {
      enunciado: `Dos resistores en serie, ${r1} Ω y ${r2} Ω, se alimentan con ${v} V. ¿Qué corriente sale de la fuente?`,
      formato: 'Amperes.',
      respuesta: i,
      tolerancia: 0.011,
      pista: 'En serie las resistencias se suman y hay una sola corriente.',
      solucion: [
        `R_eq = ${r1} + ${r2} = ${req} Ω.`,
        `I = ${v} / ${req} = ${i} A.`,
        'Esa misma corriente cruza ambos resistores.',
      ],
    });
  },
  error(rng, semilla) {
    const aceptado = entero(rng, 8, 20);
    const delta = elegir(rng, [0.2, 0.4, 0.5, 1]);
    const medido = aceptado + delta;
    const porcentaje = (Math.abs(medido - aceptado) / aceptado) * 100;
    return numero(semilla, 'error', {
      enunciado: `El valor aceptado de una magnitud es ${aceptado}. Tu medición dio ${medido}. ¿Cuál es el error porcentual absoluto?`,
      formato: 'Porcentaje, sin el símbolo %. Un decimal si hace falta.',
      respuesta: porcentaje,
      tolerancia: 0.05,
      pista: '|medido − aceptado| / aceptado × 100.',
      solucion: [
        `Diferencia absoluta: |${medido} − ${aceptado}| = ${delta}.`,
        `Error porcentual: ${delta} / ${aceptado} × 100 = ${porcentaje.toFixed(2)} %.`,
      ],
    });
  },
  ecuacion(rng, semilla) {
    const x = entero(rng, -6, 8);
    const a = entero(rng, 2, 6);
    const b = entero(rng, -8, 8);
    const c = a * x + b;
    return numero(semilla, 'ecuacion', {
      enunciado: `Resuelve ${a}x + (${b}) = ${c}.`,
      formato: 'El valor de x.',
      respuesta: x,
      tolerancia: 0,
      pista: 'Pasa el término independiente y luego divide entre el coeficiente de x.',
      solucion: [
        `${a}x = ${c} − (${b}) = ${c - b}.`,
        `x = ${c - b} / ${a} = ${x}.`,
      ],
    });
  },
  recta(rng, semilla) {
    const x1 = entero(rng, -4, 3);
    const y1 = entero(rng, -4, 4);
    const dx = entero(rng, 1, 5);
    const m = entero(rng, -3, 4);
    const x2 = x1 + dx;
    const y2 = y1 + m * dx;
    return numero(semilla, 'recta', {
      enunciado: `¿Cuál es la pendiente de la recta que pasa por (${x1}, ${y1}) y (${x2}, ${y2})?`,
      formato: 'Un número. Usa punto decimal si hace falta.',
      respuesta: m,
      tolerancia: 0,
      pista: 'm = (y₂ − y₁) / (x₂ − x₁).',
      solucion: [`m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${dx} = ${m}.`],
    });
  },
  logaritmo(rng, semilla) {
    const k = entero(rng, 2, 6);
    const base = elegir(rng, [2, 10]);
    const n = base ** k;
    return numero(semilla, 'logaritmo', {
      enunciado: `Calcula log base ${base} de ${n}.`,
      formato: 'El exponente, un entero.',
      respuesta: k,
      tolerancia: 0,
      pista: `Pregunta: ¿a qué potencia elevo ${base} para obtener ${n}?`,
      solucion: [`${base}^${k} = ${n}, así que el logaritmo es ${k}.`],
    });
  },
  conjuntos(rng, semilla) {
    const a = entero(rng, 8, 20);
    const b = entero(rng, 8, 20);
    const inter = entero(rng, 0, Math.min(a, b));
    const union = a + b - inter;
    return numero(semilla, 'conjuntos', {
      enunciado: `|A| = ${a}, |B| = ${b} y |A ∩ B| = ${inter}. ¿Cuántos elementos tiene A ∪ B?`,
      formato: 'Un entero.',
      respuesta: union,
      tolerancia: 0,
      pista: '|A ∪ B| = |A| + |B| − |A ∩ B|. Si no restas la intersección, cuentas dos veces a quienes están en ambas.',
      solucion: [`${a} + ${b} − ${inter} = ${union}.`],
    });
  },
  combinatoria(rng, semilla) {
    const n = entero(rng, 5, 8);
    const k = entero(rng, 2, Math.min(4, n - 1));
    const c = combinaciones(n, k);
    return numero(semilla, 'combinatoria', {
      enunciado: `¿De cuántas formas puedes elegir ${k} personas de un grupo de ${n}, si el orden no importa?`,
      formato: 'El número de combinaciones.',
      respuesta: c,
      tolerancia: 0,
      pista: 'C(n, k) = n! / (k! (n − k)!).',
      solucion: [
        `${n}! = ${factorial(n)}, ${k}! = ${factorial(k)}, ${n - k}! = ${factorial(n - k)}.`,
        `C(${n}, ${k}) = ${factorial(n)} / (${factorial(k)} × ${factorial(n - k)}) = ${c}.`,
      ],
    });
  },
  sistema(rng, semilla) {
    let a;
    let b;
    let c;
    let d;
    let x;
    let y;
    let e;
    let f;
    for (let intento = 0; intento < 30; intento++) {
      x = entero(rng, -4, 5);
      y = entero(rng, -4, 5);
      a = entero(rng, 1, 4);
      b = entero(rng, -3, 3) || 1;
      c = entero(rng, -3, 3) || 1;
      d = entero(rng, 1, 4);
      if (a * d - b * c === 0) continue;
      e = a * x + b * y;
      f = c * x + d * y;
      break;
    }
    return texto(semilla, 'sistema', {
      enunciado: `Resuelve el sistema:\n${a}x + (${b})y = ${e}\n${c}x + (${d})y = ${f}`,
      formato: 'Escribe x y y separados por un espacio. Ejemplo: 2 -1',
      respuesta: `${x} ${y}`,
      pista: 'Puedes usar sustitución o eliminación. El determinante a·d − b·c no es cero, así que hay una sola solución.',
      solucion: [
        `La solución que satisface ambas ecuaciones es x = ${x}, y = ${y}.`,
        `Comprueba la primera: ${a}(${x}) + (${b})(${y}) = ${e}.`,
        `Comprueba la segunda: ${c}(${x}) + (${d})(${y}) = ${f}.`,
      ],
    });
  },
  matriz(rng, semilla) {
    const A = [entero(rng, -3, 4), entero(rng, -3, 4), entero(rng, -3, 4), entero(rng, -3, 4)];
    const B = [entero(rng, -3, 4), entero(rng, -3, 4), entero(rng, -3, 4), entero(rng, -3, 4)];
    const c00 = A[0] * B[0] + A[1] * B[2];
    const c01 = A[0] * B[1] + A[1] * B[3];
    const c10 = A[2] * B[0] + A[3] * B[2];
    const c11 = A[2] * B[1] + A[3] * B[3];
    return texto(semilla, 'matriz', {
      enunciado: `Multiplica las matrices 2×2.\nA = [[${A[0]}, ${A[1]}], [${A[2]}, ${A[3]}]]\nB = [[${B[0]}, ${B[1]}], [${B[2]}, ${B[3]}]]\nEscribe A·B por filas.`,
      formato: 'Cuatro números separados por espacios: c11 c12 c21 c22.',
      respuesta: `${c00} ${c01} ${c10} ${c11}`,
      pista: 'Cada entrada es el producto punto de una fila de A con una columna de B.',
      solucion: [
        `c11 = (${A[0]})(${B[0]}) + (${A[1]})(${B[2]}) = ${c00}.`,
        `c12 = (${A[0]})(${B[1]}) + (${A[1]})(${B[3]}) = ${c01}.`,
        `c21 = (${A[2]})(${B[0]}) + (${A[3]})(${B[2]}) = ${c10}.`,
        `c22 = (${A[2]})(${B[1]}) + (${A[3]})(${B[3]}) = ${c11}.`,
      ],
    });
  },
  determinante(rng, semilla) {
    const a = entero(rng, -4, 5);
    const b = entero(rng, -4, 5);
    const c = entero(rng, -4, 5);
    const d = entero(rng, -4, 5);
    return numero(semilla, 'determinante', {
      enunciado: `Calcula el determinante de [[${a}, ${b}], [${c}, ${d}]].`,
      formato: 'Un entero.',
      respuesta: a * d - b * c,
      tolerancia: 0,
      pista: 'En 2×2, det = ad − bc.',
      solucion: [`(${a})(${d}) − (${b})(${c}) = ${a * d} − ${b * c} = ${a * d - b * c}.`],
    });
  },
  silogismo(rng, semilla) {
    const grupos = ['los routers', 'los compiladores', 'los árboles binarios de búsqueda', 'las llaves primarias'];
    const props = ['encaminan paquetes', 'traducen código', 'mantienen un orden', 'identifican una fila'];
    const nombres = ['Este equipo', 'Este programa', 'Este nodo', 'Este campo'];
    const i = entero(rng, 0, grupos.length - 1);
    const valido = rng() < 0.5;
    const j = valido ? i : (i + 1 + entero(rng, 0, 2)) % grupos.length;
    const enunciado = valido
      ? `Todos ${grupos[i]} ${props[i]}. ${nombres[i]} es uno de ${grupos[i]}. ¿Se sigue que ${nombres[i].toLowerCase()} ${props[i]}?`
      : `Todos ${grupos[i]} ${props[i]}. ${nombres[j]} ${props[j]}. ¿Se sigue, solo con eso, que ${nombres[j].toLowerCase()} es uno de ${grupos[i]}?`;
    const correcta = valido ? 'Sí, el caso particular hereda la propiedad del grupo.' : 'No. Afirmar el consecuente no demuestra que pertenezca al grupo.';
    const eleccion = mcq(rng, correcta, [
      valido ? 'No, hace falta un tercer dato numérico.' : 'Sí, porque la propiedad solo la tiene ese grupo.',
      'Solo si el texto está en inglés.',
      'Sí, pero únicamente los martes.',
    ].filter((x) => x !== correcta).slice(0, 3));
    return opcion(semilla, 'silogismo', {
      enunciado,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Revisa si la conclusión está obligada por las dos premisas o si solo “suena” bien.',
      solucion: valido
        ? ['La premisa mayor cubre a todo el grupo.', 'La menor mete al individuo en el grupo.', 'Por lo tanto la propiedad se aplica. Es un silogismo válido.']
        : ['Que algo tenga una propiedad del grupo no implica que solo ese grupo la tenga, ni que este caso venga de ahí.', 'Esa forma (afirmar el consecuente) no es válida.'],
    });
  },
  limite(rng, semilla) {
    const a = entero(rng, -6, 6) || 2;
    return numero(semilla, 'limite', {
      enunciado: `Calcula el límite cuando x tiende a ${a} de (x² − ${a * a}) / (x − ${a}).`,
      formato: 'El valor del límite.',
      respuesta: 2 * a,
      tolerancia: 0,
      pista: 'Sustituir directo da 0/0. Factoriza la diferencia de cuadrados.',
      solucion: [
        `x² − ${a * a} = (x − ${a})(x + ${a}).`,
        `Para x distinto de ${a} la expresión se simplifica a x + ${a}.`,
        `El límite es ${a} + ${a} = ${2 * a}.`,
      ],
    });
  },
  derivada(rng, semilla) {
    const grado = rng() < 0.5 ? 2 : 3;
    const coef = [];
    for (let i = grado; i >= 0; i--) coef.push(entero(rng, -4, 5));
    if (coef[0] === 0) coef[0] = 2;
    const deriv = coef.slice(0, -1).map((c, idx) => c * (grado - idx));
    const formatear = (cs, g) => {
      const partes = [];
      cs.forEach((c, idx) => {
        const p = g - idx;
        if (c === 0) return;
        const signo = c < 0 ? ' − ' : partes.length ? ' + ' : '';
        const abs = Math.abs(c);
        const cuerpo = p === 0 ? `${abs}` : p === 1 ? `${abs === 1 ? '' : abs}x` : `${abs === 1 ? '' : abs}x^${p}`;
        partes.push(`${signo}${c < 0 && !partes.length ? '−' : ''}${partes.length && c < 0 ? '' : ''}${cuerpo}`.replace('− −', '−'));
      });
      // rebuild cleanly
      const limpio = [];
      cs.forEach((c, idx) => {
        const p = g - idx;
        if (!c) return;
        const abs = Math.abs(c);
        let cuerpo = '';
        if (p === 0) cuerpo = String(abs);
        else if (p === 1) cuerpo = abs === 1 ? 'x' : `${abs}x`;
        else cuerpo = abs === 1 ? `x^${p}` : `${abs}x^${p}`;
        if (!limpio.length) limpio.push(c < 0 ? `−${cuerpo}` : cuerpo);
        else limpio.push(`${c < 0 ? '−' : '+'} ${cuerpo}`);
      });
      return limpio.join(' ') || '0';
    };
    const original = formatear(coef, grado);
    const resultado = formatear(deriv, grado - 1);
    return texto(semilla, 'derivada', {
      enunciado: `Deriva el polinomio f(x) = ${original}.`,
      formato: 'Por ejemplo 6x^2 + 2x − 1, con espacios alrededor de + y −.',
      respuesta: resultado,
      pista: 'La derivada de a x^n es n·a x^(n−1). La derivada de una constante es 0.',
      solucion: coef.map((c, idx) => {
        const p = grado - idx;
        if (p === 0) return `La constante ${c} desaparece.`;
        return `Derivada de ${c}x^${p} es ${c * p}x^${p - 1}.`;
      }).concat([`f'(x) = ${resultado}.`]),
    });
  },
  'recta-tangente'(rng, semilla) {
    const a = entero(rng, -4, 6) || 1;
    return numero(semilla, 'recta-tangente', {
      enunciado: `f(x) = x². ¿Cuál es la pendiente de la recta tangente en x = ${a}?`,
      formato: 'Un número.',
      respuesta: 2 * a,
      tolerancia: 0,
      pista: 'La pendiente de la tangente es f\'(a). Aquí f\'(x) = 2x.',
      solucion: [`f'(x) = 2x.`, `f'(${a}) = ${2 * a}.`],
    });
  },
  integral(rng, semilla) {
    const a = elegir(rng, [2, 4, 6]);
    const b = entero(rng, 0, 5);
    const n = entero(rng, 1, 4);
    const valor = (a / 2) * n * n + b * n;
    return numero(semilla, 'integral', {
      enunciado: `Calcula la integral definida de ${a}x + ${b} desde 0 hasta ${n}.`,
      formato: 'Un número.',
      respuesta: valor,
      tolerancia: 0.011,
      pista: 'La antiderivada de ax + b es (a/2)x² + bx. Evalúa en los extremos y resta.',
      solucion: [
        `Antiderivada F(x) = ${a / 2} x² + ${b}x.`,
        `F(${n}) = ${a / 2}×${n * n} + ${b}×${n} = ${valor}.`,
        `F(0) = 0. La integral es ${valor}.`,
      ],
    });
  },
  promedio(rng, semilla) {
    const datos = Array.from({ length: 4 }, () => entero(rng, 2, 18));
    const suma = datos.reduce((s, n) => s + n, 0);
    const media = suma / datos.length;
    return numero(semilla, 'promedio', {
      enunciado: `Calcula la media aritmética de estos datos: ${datos.join(', ')}.`,
      formato: 'Decimal con punto si no es entero.',
      respuesta: media,
      tolerancia: 0.011,
      pista: 'Suma y divide entre cuántos datos hay.',
      solucion: [`Suma = ${suma}.`, `Media = ${suma} / ${datos.length} = ${media}.`],
    });
  },
  urna(rng, semilla) {
    const rojas = entero(rng, 1, 8);
    const azules = entero(rng, 1, 8);
    const total = rojas + azules;
    return texto(semilla, 'urna', {
      enunciado: `Una urna tiene ${rojas} canicas rojas y ${azules} azules. Sacas una al azar. ¿Cuál es la probabilidad de roja, como fracción irreducible o no, en la forma favorable/total?`,
      formato: 'Por ejemplo 3/10.',
      respuesta: `${rojas}/${total}`,
      pista: 'Casos favorables entre casos totales. No hace falta simplificar: acepto rojas/total.',
      solucion: [
        `Favorables = ${rojas}.`,
        `Totales = ${rojas} + ${azules} = ${total}.`,
        `P(roja) = ${rojas}/${total}.`,
      ],
    });
  },
  conteo(rng, semilla) {
    const camisas = entero(rng, 2, 6);
    const pantalones = entero(rng, 2, 5);
    return numero(semilla, 'conteo', {
      enunciado: `Para ir a la universidad puedes combinar ${camisas} camisas con ${pantalones} pantalones. Cada outfit usa una camisa y un pantalón. ¿Cuántos outfits distintos hay?`,
      formato: 'Un entero.',
      respuesta: camisas * pantalones,
      tolerancia: 0,
      pista: 'Principio del producto: si las elecciones son independientes, multiplicas.',
      solucion: [`${camisas} × ${pantalones} = ${camisas * pantalones}.`],
    });
  },
  sqlconteo(rng, semilla) {
    const ciudades = ['Puebla', 'CDMX', 'Guadalajara', 'Monterrey'];
    const modo = rng() < 0.55 ? 'ciudad' : 'promedio';
    if (modo === 'ciudad') {
      const ciudad = elegir(rng, ciudades);
      const n = ALUMNOS.filter((a) => a.ciudad === ciudad).length;
      return numero(semilla, 'sqlconteo', {
        enunciado: `Tabla alumno(nombre, ciudad, promedio) con estas filas: ${ALUMNOS.map((a) => `${a.nombre}/${a.ciudad}/${a.promedio}`).join('; ')}. ¿Cuántos alumnos tienen ciudad = ${ciudad}?`,
        formato: 'Un entero. Equivale a SELECT COUNT(*) ... WHERE ciudad = esa.',
        respuesta: n,
        tolerancia: 0,
        pista: 'Cuenta filas, no sumes el promedio.',
        solucion: [
          `Filtras ciudad = ${ciudad}.`,
          `Coinciden: ${ALUMNOS.filter((a) => a.ciudad === ciudad).map((a) => a.nombre).join(', ') || 'ninguno'}.`,
          `El conteo es ${n}.`,
        ],
      });
    }
    const umbral = elegir(rng, [7, 8, 9]);
    const quienes = ALUMNOS.filter((a) => a.promedio >= umbral);
    return numero(semilla, 'sqlconteo', {
      enunciado: `Con la misma tabla alumno: ${ALUMNOS.map((a) => `${a.nombre} ${a.promedio}`).join(', ')}. ¿Cuántos tienen promedio mayor o igual que ${umbral}?`,
      formato: 'Un entero.',
      respuesta: quienes.length,
      tolerancia: 0,
      pista: 'El límite es inclusivo: quien tiene exactamente ese promedio también cuenta.',
      solucion: [
        `Cumplen: ${quienes.map((a) => `${a.nombre} (${a.promedio})`).join(', ') || 'nadie'}.`,
        `Total: ${quienes.length}.`,
      ],
    });
  },
  boole(rng, semilla) {
    const nodo = arbolBool(rng, 2);
    const env = { A: entero(rng, 0, 1), B: entero(rng, 0, 1), C: entero(rng, 0, 1) };
    const valor = evalBool(nodo, env);
    return numero(semilla, 'boole', {
      enunciado: `Con A=${env.A}, B=${env.B} y C=${env.C}, evalúa ${textoBool(nodo)}.`,
      formato: '0 o 1.',
      respuesta: valor,
      tolerancia: 0,
      pista: 'NOT invierte, AND pide ambos en 1, OR pide al menos uno, XOR pide que sean distintos.',
      solucion: [
        `Sustituye A=${env.A}, B=${env.B}, C=${env.C}.`,
        `El valor de la expresión es ${valor}.`,
      ],
    });
  },
  bigO(rng, semilla) {
    const patrones = [
      {
        codigo: 'para i de 1 a n:\n    procesa(i)',
        respuesta: 'O(n)',
        porque: 'El cuerpo se ejecuta n veces y cada vez hace trabajo constante.',
      },
      {
        codigo: 'para i de 1 a n:\n    para j de 1 a n:\n        procesa(i, j)',
        respuesta: 'O(n²)',
        porque: 'Hay dos ciclos anidados y cada uno llega hasta n. Son n × n visitas.',
      },
      {
        codigo: 'mientras n > 1:\n    n = n / 2',
        respuesta: 'O(log n)',
        porque: 'n se parte a la mitad en cada vuelta. El número de vueltas es el logaritmo.',
      },
      {
        codigo: 'para i de 1 a n:\n    procesa(i)\npara j de 1 a n:\n    procesa(j)',
        respuesta: 'O(n)',
        porque: 'Son dos ciclos seguidos, no anidados. n + n sigue siendo lineal.',
      },
    ];
    const item = elegir(rng, patrones);
    const eleccion = mcq(rng, item.respuesta, ['O(1)', 'O(n)', 'O(log n)', 'O(n²)', 'O(2^n)'].filter((x) => x !== item.respuesta).slice(0, 3));
    return opcion(semilla, 'bigO', {
      enunciado: `¿Cuál es la complejidad de tiempo dominante de este fragmento?\n${item.codigo}`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Cuenta cuántas veces corre la instrucción más interna cuando n crece.',
      solucion: [item.porque, `La clase es ${item.respuesta}.`],
    });
  },
  busqueda(rng, semilla) {
    const n = 7;
    const arr = [];
    let v = entero(rng, 1, 4);
    for (let i = 0; i < n; i++) {
      arr.push(v);
      v += entero(rng, 1, 3);
    }
    const idx = entero(rng, 0, n - 1);
    const objetivo = arr[idx];
    const pasos = [];
    let lo = 0;
    let hi = n - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      pasos.push(`Rango ${lo}..${hi}. Punto medio ${mid}, valor ${arr[mid]}.`);
      if (arr[mid] === objetivo) {
        pasos.push(`Coincide con ${objetivo}. El índice es ${mid}.`);
        break;
      }
      if (arr[mid] < objetivo) {
        pasos.push(`${arr[mid]} es menor. El objetivo, si está, queda a la derecha.`);
        lo = mid + 1;
      } else {
        pasos.push(`${arr[mid]} es mayor. Buscas a la izquierda.`);
        hi = mid - 1;
      }
    }
    return numero(semilla, 'busqueda', {
      enunciado: `Búsqueda binaria en el arreglo ordenado [${arr.join(', ')}], índices desde 0. ¿En qué índice está ${objetivo}?`,
      formato: 'El índice, empezando en 0.',
      respuesta: idx,
      tolerancia: 0,
      pista: 'En cada paso comparas con el elemento de en medio y descartas la mitad.',
      solucion: pasos,
    });
  },
  pila(rng, semilla) {
    const pila = [];
    const pasos = ['La pila empieza vacía. La cima es el último que entró.'];
    const ops = entero(rng, 4, 6);
    for (let k = 0; k < ops; k++) {
      if (pila.length === 0 || rng() < 0.65) {
        const valor = entero(rng, 1, 9);
        pila.push(valor);
        pasos.push(`push(${valor}). La cima ahora es ${valor}.`);
      } else {
        const valor = pila.pop();
        pasos.push(`pop() saca ${valor}.`);
      }
    }
    if (!pila.length) {
      const valor = entero(rng, 1, 9);
      pila.push(valor);
      pasos.push(`push(${valor}) para no dejarla vacía. La cima es ${valor}.`);
    }
    return numero(semilla, 'pila', {
      enunciado: `Empiezas con una pila vacía y haces, en orden:\n${pasos.slice(1).map((p) => p.split('.')[0]).join('\n')}\n¿Qué valor queda en la cima?`,
      formato: 'Un entero.',
      respuesta: pila.at(-1),
      tolerancia: 0,
      pista: 'pop quita el último push que todavía no se ha sacado.',
      solucion: pasos.concat([`La cima es ${pila.at(-1)}. El resto de la pila, del fondo a la cima: ${pila.join(', ')}.`]),
    });
  },
  grafo(rng, semilla) {
    const etiquetas = barajar(rng, ['A', 'B', 'C', 'D', 'E', 'F']);
    const hijos = { 0: [1, 2], 1: [3, 4], 2: [5], 3: [], 4: [], 5: [] };
    const orden = [];
    const cola = [0];
    const pasos = ['BFS visita un nodo y luego encola a sus vecinos, de izquierda a derecha.'];
    while (cola.length) {
      const u = cola.shift();
      orden.push(etiquetas[u]);
      const vec = hijos[u].map((h) => etiquetas[h]);
      pasos.push(`Visitas ${etiquetas[u]}. Encolas ${vec.join(', ') || 'a nadie'}.`);
      hijos[u].forEach((h) => cola.push(h));
    }
    return texto(semilla, 'grafo', {
      enunciado: `Árbol: ${etiquetas[0]} tiene hijos ${etiquetas[1]} y ${etiquetas[2]}; ${etiquetas[1]} tiene hijos ${etiquetas[3]} y ${etiquetas[4]}; ${etiquetas[2]} tiene hijo ${etiquetas[5]}. Recorrido BFS desde ${etiquetas[0]}, encolando primero al hijo izquierdo. Escribe el orden de visita.`,
      formato: 'Letras separadas por espacios.',
      respuesta: orden.join(' '),
      pista: 'La cola sale en el orden en que los nodos fueron descubiertos.',
      solucion: pasos.concat([`Orden: ${orden.join(' ')}.`]),
    });
  },
  afd(rng, semilla) {
    const bits = Array.from({ length: entero(rng, 4, 6) }, () => (rng() < 0.5 ? '0' : '1')).join('');
    const acepta = bits.endsWith('1');
    const pasos = ['El autómata tiene q0 (inicio, no final) y q1 (final).', '0 se queda en el estado actual. 1 cambia al otro estado. Acepta si termina en q1: la cadena acaba en 1.'];
    let estado = 0;
    for (const bit of bits) {
      const antes = estado;
      if (bit === '1') estado = 1 - estado;
      pasos.push(`Lees ${bit} en q${antes} y pasas a q${estado}.`);
    }
    const eleccion = mcq(rng, acepta ? 'Acepta' : 'Rechaza', [acepta ? 'Rechaza' : 'Acepta', 'Acepta solo si hay más de tres unos', 'Rechaza porque tiene ceros']);
    return opcion(semilla, 'afd', {
      enunciado: `Un AFD de dos estados reconoce las cadenas binarias que terminan en 1. q0 es inicio y q1 es el único estado final. Con 0 te quedas; con 1 cambias de estado. ¿Qué hace con la cadena ${bits}?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Simula estado por estado. No cuentes la cantidad total de unos: importa en qué estado terminas.',
      solucion: pasos.concat([acepta ? 'Termina en q1, así que acepta.' : 'Termina en q0, así que rechaza.']),
    });
  },
  fcfs(rng, semilla) {
    const rafagas = [entero(rng, 2, 8), entero(rng, 2, 8), entero(rng, 2, 8)];
    const espera = [0, rafagas[0], rafagas[0] + rafagas[1]];
    const promedio = espera.reduce((s, n) => s + n, 0) / 3;
    return numero(semilla, 'fcfs', {
      enunciado: `Tres procesos llegan al tiempo 0, en el orden P1, P2, P3, con ráfagas ${rafagas.join(', ')}. Planificación FCFS (el primero que llega es el primero que corre, sin desalojo). ¿Cuál es el tiempo de espera promedio?`,
      formato: 'Número. Puedes redondear a 2 decimales.',
      respuesta: promedio,
      tolerancia: 0.02,
      pista: 'El primero espera 0. Cada siguiente espera la suma de las ráfagas anteriores.',
      solucion: [
        `Espera de P1 = 0.`,
        `Espera de P2 = ${rafagas[0]}.`,
        `Espera de P3 = ${rafagas[0]} + ${rafagas[1]} = ${espera[2]}.`,
        `Promedio = (${espera.join(' + ')}) / 3 = ${promedio}.`,
      ],
    });
  },
  rr(rng, semilla) {
    const rafagas = [entero(rng, 3, 7), entero(rng, 2, 6), entero(rng, 2, 6)];
    const q = 2;
    const sim = simularRR(rafagas, q);
    return numero(semilla, 'rr', {
      enunciado: `P1, P2 y P3 llegan juntos, en ese orden, con ráfagas ${rafagas.join(', ')}. Round robin con quantum ${q}. ¿Tiempo de espera promedio?`,
      formato: 'Número, hasta 2 decimales.',
      respuesta: sim.promedio,
      tolerancia: 0.03,
      pista: 'Cuando a un proceso le queda ráfaga, vuelve al final de la cola. Espera = finalización − ráfaga, porque todos llegaron en 0.',
      solucion: sim.gantt.concat([
        `Finalizan en ${sim.fin.map((f, i) => `P${i + 1}=${f}`).join(', ')}.`,
        `Esperas ${sim.espera.join(', ')}.`,
        `Promedio ${sim.promedio}.`,
      ]),
    });
  },
  subred(rng, semilla) {
    const octetos = [entero(rng, 10, 200), entero(rng, 0, 255), entero(rng, 0, 255), entero(rng, 1, 254)];
    const prefijo = entero(rng, 24, 28);
    const ip = ipANumero(octetos);
    const mascara = prefijo === 0 ? 0 : (0xffffffff << (32 - prefijo)) >>> 0;
    const red = (ip & mascara) >>> 0;
    const hosts = 2 ** (32 - prefijo) - 2;
    const preguntaRed = rng() < 0.5;
    if (preguntaRed) {
      return texto(semilla, 'subred', {
        enunciado: `¿Cuál es la dirección de red de ${octetos.join('.')}/${prefijo}?`,
        formato: 'Cuatro octetos separados por puntos, por ejemplo 192.168.1.0',
        respuesta: numeroAIp(red),
        pista: 'La máscara deja en 1 los bits de red. La dirección de red es IP AND máscara: los bits de host quedan en 0.',
        solucion: [
          `Prefijo /${prefijo}: los primeros ${prefijo} bits son red.`,
          `IP ${octetos.join('.')} AND máscara ${numeroAIp(mascara)} = ${numeroAIp(red)}.`,
        ],
      });
    }
    return numero(semilla, 'subred', {
      enunciado: `¿Cuántas direcciones utilizables para hosts tiene una red IPv4 /${prefijo}?`,
      formato: 'Un entero. Resta la dirección de red y la de difusión.',
      respuesta: hosts,
      tolerancia: 0,
      pista: '2^(32 − prefijo) − 2.',
      solucion: [
        `Bits de host = ${32 - prefijo}.`,
        `Direcciones totales = 2^${32 - prefijo} = ${2 ** (32 - prefijo)}.`,
        `Hosts utilizables = ${hosts}.`,
      ],
    });
  },
  ipv6(rng, semilla) {
    const grupos = Array.from({ length: 8 }, () => entero(rng, 1, 255).toString(16));
    return texto(semilla, 'ipv6', {
      enunciado: `La dirección IPv6 ${grupos.join(':')} está en una red /64. Escribe el prefijo de red: las primeras cuatro hextetas, separadas por dos puntos.`,
      formato: 'Por ejemplo a:b:c:d, en minúsculas, sin :: y sin /64.',
      respuesta: grupos.slice(0, 4).join(':'),
      pista: '/64 toma los primeros 64 bits, es decir cuatro grupos de 16 bits.',
      solucion: [
        `Cada hexteta son 16 bits. Cuatro hextetas son 64 bits.`,
        `El prefijo es ${grupos.slice(0, 4).join(':')}.`,
        `La forma comprimida habitual de la red sería ${grupos.slice(0, 4).join(':')}::/64.`,
      ],
    });
  },
  osi(rng, semilla) {
    const casos = [
      ['Una aplicación arma un mensaje HTTP para pedir una página.', 'Aplicación', 'HTTP vive en la capa de aplicación: es el diálogo que entienden el navegador y el servidor.'],
      ['TCP detecta que faltó un segmento y pide retransmitirlo.', 'Transporte', 'La retransmisión y los puertos son trabajo de la capa de transporte.'],
      ['Un router elige el siguiente salto con la dirección IP.', 'Red', 'Enrutar con IP es la capa de red. El router no necesita leer el correo que va dentro.'],
      ['Una trama Ethernet usa direcciones MAC en un enlace local.', 'Enlace de datos', 'MAC y tramas pertenecen al enlace de datos, entre vecinos de la misma red local.'],
      ['Un cable lleva voltajes que representan bits.', 'Física', 'La capa física se ocupa de la señal, no del significado del mensaje.'],
      ['DNS traduce un nombre de dominio a una dirección IP.', 'Aplicación', 'DNS es un protocolo de aplicación. IP es el dato que devuelve, no la capa donde corre el servicio.'],
    ];
    const item = elegir(rng, casos);
    const eleccion = mcq(rng, item[1], ['Aplicación', 'Transporte', 'Red', 'Enlace de datos', 'Física'].filter((x) => x !== item[1]).slice(0, 3));
    return opcion(semilla, 'osi', {
      enunciado: `${item[0]} ¿En qué capa del modelo OSI encaja mejor esta descripción?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Pregunta qué dato se está usando: nombre de app, puerto, IP, MAC o la señal.',
      solucion: [item[2]],
    });
  },
  clases(rng, semilla) {
    const base = elegir(rng, ['Vehiculo', 'Cuenta', 'Figura', 'Archivo']);
    const hija = elegir(rng, ['Auto', 'CuentaAhorro', 'Circulo', 'ArchivoTexto']);
    const metodo = elegir(rng, ['describir', 'abrir', 'dibujar', 'resumen']);
    const sobreescribe = rng() < 0.5;
    const eleccion = mcq(
      rng,
      sobreescribe ? `Corre ${metodo} de ${hija}.` : `Corre ${metodo} de ${base}, porque ${hija} no lo define.`,
      [
        `Corre ${metodo} de ${base}, aunque ${hija} también lo defina.`,
        `No corre ninguno: hay que copiar el código a mano.`,
        `Corre los dos y concatena el texto.`,
        sobreescribe ? `Corre ${metodo} de ${base}, porque ${hija} no lo define.` : `Corre ${metodo} de ${hija}.`,
      ].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3),
    );
    return opcion(semilla, 'clases', {
      enunciado: `${hija} extiende a ${base}. ${base} define ${metodo}(). ${sobreescribe ? `${hija} también define ${metodo}().` : `${hija} no define ${metodo}().`} Creas un objeto de ${hija} y llamas ${metodo}(). ¿Qué pasa?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'El método que corre es el de la clase real del objeto, si esa clase lo define. Si no, se usa el de la clase base.',
      solucion: sobreescribe
        ? [`El objeto es de tipo ${hija}.`, `${hija} reemplaza ${metodo}, así que esa versión es la que corre. Eso es sobreescritura.`]
        : [`${hija} no trae su propia versión.`, `La llamada sube a ${base} y corre la que está heredada.`],
    });
  },
  vocabulario(rng, semilla) {
    const item = elegir(rng, VOCAB);
    const distractores = barajar(rng, VOCAB.filter((v) => v[1] !== item[1])).slice(0, 3).map((v) => v[1]);
    const eleccion = mcq(rng, item[1], distractores);
    return opcion(semilla, 'vocabulario', {
      enunciado: `En un texto técnico en inglés, ¿qué palabra corresponde a «${item[0]}» (${item[2]})?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Piensa en la documentación que ya lees en el bootcamp, no en una traducción literal de diccionario general.',
      solucion: [`«${item[0]}» se dice «${item[1]}».`, item[2].replace(/^./, (c) => c.toUpperCase()) + '.'],
    });
  },
  parrafo(rng, semilla) {
    const temas = [
      ['el respaldo semanal', 'un disco externo y una copia en la nube'],
      ['la llave primaria', 'un identificador que no cambia'],
      ['la prueba unitaria', 'un caso con entrada y salida esperada'],
    ];
    const t = elegir(rng, temas);
    const oraciones = {
      temática: `La decisión importante de este diseño es ${t[0]}.`,
      evidencia: `En la práctica eso se concreta con ${t[1]}.`,
      cierre: `Por eso el equipo lo deja escrito en la definición de terminado.`,
    };
    const eleccion = mcq(rng, oraciones.temática, [oraciones.evidencia, oraciones.cierre, 'El archivo se guardó a las 4 de la tarde.']);
    return opcion(semilla, 'parrafo', {
      enunciado: '¿Cuál de estas oraciones funciona como oración temática, la que anuncia la idea que el párrafo va a sostener?',
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'La oración temática dice la idea. La evidencia da el ejemplo. El cierre no abre el tema.',
      solucion: [
        `Oración temática: ${oraciones.temática}`,
        `Evidencia: ${oraciones.evidencia}`,
        `Cierre: ${oraciones.cierre}`,
      ],
    });
  },
  etica(rng, semilla) {
    const dato = elegir(rng, ['el CURP', 'la ubicación en tiempo real', 'el historial médico', 'las calificaciones']);
    const caso = elegir(rng, [
      {
        hecho: `Una app escolar pide ${dato} y lo publica en un tablero que ve toda la escuela, aunque el formulario decía que solo lo vería coordinación.`,
        correcta: 'Rompe el propósito limitado: usaron el dato para algo distinto a lo que avisaron.',
        mala: 'Está bien porque el dato ya existía.',
      },
      {
        hecho: `Te piden ${dato} para un trabajo de clase y un compañero quiere quedarse una copia «por si acaso», sin decirle a las personas.`,
        correcta: 'No te lleves la copia. El dato se queda en el trabajo y con el permiso que te dieron.',
        mala: 'Guárdalo: en la carrera todo dato es material de práctica.',
      },
    ]);
    const eleccion = mcq(rng, caso.correcta, [caso.mala, 'Pídelo también de menores de edad, que es más fácil.', 'Súbelo a un grupo público para que opinen.']);
    return opcion(semilla, 'etica', {
      enunciado: `${caso.hecho} ¿Qué decisión corresponde?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'En sistemas, el cuidado de los datos es parte del diseño, no un trámite de después.',
      solucion: [caso.correcta, 'Minimiza, limita el propósito y no publiques lo que te confiaron para otra cosa.'],
    });
  },
  ciudadania(rng, semilla) {
    const medio = elegir(rng, ['un correo', 'un mensaje de texto', 'un anuncio']);
    const eleccion = mcq(
      rng,
      'No abres el enlace y compruebas el sitio escribiendo tú la dirección oficial.',
      [
        'Abres el enlace rápido, antes de que expire la supuesta promoción.',
        'Reenvías el mensaje a tus contactos para avisarles desde el mismo enlace.',
        'Respondes con tu contraseña para que «verifiquen» que eres tú.',
      ],
    );
    return opcion(semilla, 'ciudadania', {
      enunciado: `${medio.charAt(0).toUpperCase()}${medio.slice(1)} dice que tu banco bloqueó la cuenta y trae un enlace para «verificarla ya». El remitente se parece al banco, pero el dominio tiene una letra de más. ¿Qué haces?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'La prisa y el enlace son la trampa. El banco se consulta entrando tú, no siguiendo el mensaje.',
      solucion: [
        'No sigas el enlace y no escribas la contraseña en una página a la que llegaste desde ese mensaje.',
        'Entra al banco tecleando la dirección que ya conoces, o por la aplicación oficial.',
      ],
    });
  },
  cesar(rng, semilla) {
    const palabras = ['red', 'dato', 'pila', 'bit', 'host', 'nodo', 'clave', 'byte'];
    const palabra = elegir(rng, palabras);
    const k = entero(rng, 1, 5);
    const cifrar = (ch) => String.fromCharCode(((ch.charCodeAt(0) - 97 + k) % 26) + 97);
    const cifrado = [...palabra].map(cifrar).join('');
    return texto(semilla, 'cesar', {
      enunciado: `Un cifrado César de estudio desplaza cada letra ${k} lugares hacia adelante en el alfabeto (a–z, dando la vuelta). El texto cifrado es «${cifrado}». ¿Cuál es el texto original?`,
      formato: 'La palabra en minúsculas, sin espacios.',
      respuesta: palabra,
      pista: 'Resta el desplazamiento. Si te pasas de la a, sigues en la z.',
      solucion: [...cifrado].map((ch, i) => {
        const origen = palabra[i];
        return `${ch} retrocede ${k} y vuelve a ${origen}.`;
      }).concat([`La palabra es ${palabra}. César es un ejemplo histórico de clase, no un método para proteger datos reales.`]),
    });
  },
  avalancha(rng, semilla) {
    const muestra = `isc-${entero(rng, 10, 99)}`;
    const eleccion = mcq(
      rng,
      'Efecto de avalancha: la salida cambia por completo, no solo en un pedazo.',
      [
        'La salida cambia solo en el último carácter.',
        'La salida se invierte y se puede descifrar restando 1.',
        'La salida se queda igual porque el texto es parecido.',
      ],
    );
    return opcion(semilla, 'avalancha', {
      enunciado: `Calculas SHA-256 de «${muestra}» y de la misma cadena cambiando un solo carácter. ¿Qué comportamiento esperas de una función hash criptográfica?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Un hash criptográfico no se “parece” cuando las entradas se parecen.',
      solucion: [
        'Esa sensibilidad se llama efecto de avalancha.',
        'Por eso el hash sirve para detectar que un archivo cambió, no para recuperar el archivo.',
      ],
    });
  },
  contraste(rng, semilla) {
    const a = hexColor(rng);
    const b = hexColor(rng);
    const ratio = contraste(a, b);
    const pasa = ratio >= 4.5;
    const eleccion = mcq(
      rng,
      pasa ? 'Sí pasa AA para texto normal.' : 'No pasa AA para texto normal.',
      [
        pasa ? 'No pasa AA para texto normal.' : 'Sí pasa AA para texto normal.',
        'El contraste no se puede calcular con colores hexadecimales.',
        'Pasa solo si ambos colores son azules.',
      ],
    );
    return opcion(semilla, 'contraste', {
      enunciado: `Texto en ${a} sobre fondo ${b}. WCAG AA pide una razón de contraste de al menos 4.5 a 1 para texto normal. La razón de estos dos colores es ${ratio.toFixed(2)} : 1. ¿Pasa ese criterio?`,
      opciones: eleccion.opciones,
      respuesta: eleccion.respuesta,
      pista: 'Compara la razón con 4.5. No hace falta recalcular la luminancia: el enunciado ya trae la razón.',
      solucion: [
        `Razón = ${ratio.toFixed(2)}.`,
        pasa ? '4.5 o más cumple AA para texto normal.' : 'Menos de 4.5 no cumple AA para texto normal. Habría que oscurecer uno y aclarar el otro.',
      ],
    });
  },
  biseccion(rng, semilla) {
    const izquierda = entero(rng, 1, 4);
    const derecha = izquierda + entero(rng, 2, 6);
    const medio = (izquierda + derecha) / 2;
    return numero(semilla, 'biseccion', {
      enunciado: `En el método de bisección el intervalo actual es [${izquierda}, ${derecha}]. ¿Cuál es el punto medio de este paso?`,
      formato: 'Número. Usa .5 si corresponde.',
      respuesta: medio,
      tolerancia: 0.011,
      pista: 'Punto medio = (izquierda + derecha) / 2. Todavía no evalúas la función: este paso solo corta el intervalo.',
      solucion: [`(${izquierda} + ${derecha}) / 2 = ${medio}.`, 'Luego evaluarías f en ese punto para decidir qué mitad conservar.'],
    });
  },
  enfriamiento(rng, semilla) {
    const t0 = entero(rng, 60, 90);
    const ta = entero(rng, 15, 25);
    const k = elegir(rng, [0.1, 0.2]);
    const t1 = t0 + k * (ta - t0);
    return numero(semilla, 'enfriamiento', {
      enunciado: `El modelo discreto de enfriamiento de un paso es T_nueva = T + k (T_ambiente − T). Con T = ${t0}, T_ambiente = ${ta} y k = ${k}, ¿cuál es T_nueva?`,
      formato: 'Número, un decimal si hace falta.',
      respuesta: t1,
      tolerancia: 0.02,
      pista: 'Primero resta las temperaturas, luego multiplica por k y súmalo a T. Como el objeto está más caliente que el ambiente, el cambio es negativo.',
      solucion: [
        `Diferencia: ${ta} − ${t0} = ${ta - t0}.`,
        `Cambio: ${k} × ${ta - t0} = ${k * (ta - t0)}.`,
        `T_nueva = ${t0} + (${k * (ta - t0)}) = ${t1}.`,
      ],
    });
  },
  pendiente(rng, semilla) {
    const x1 = 1;
    const y1 = entero(rng, 1, 4);
    const x2 = 3;
    const y2 = y1 + entero(rng, -2, 4) * 2;
    const m = (y2 - y1) / (x2 - x1);
    return numero(semilla, 'pendiente', {
      enunciado: `Una recta de regresión pasa por los puntos (${x1}, ${y1}) y (${x2}, ${y2}). ¿Cuál es su pendiente?`,
      formato: 'Número.',
      respuesta: m,
      tolerancia: 0.011,
      pista: 'Es el mismo cálculo de siempre: cambio en y entre cambio en x. En regresión, esa pendiente es la que el modelo usa si solo hubiera esos dos puntos.',
      solucion: [`m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1} = ${m}.`],
    });
  },
};

export const TIPOS = Object.keys(GENERADORES);

export const TIPOS_POR_MATERIA = {
  algoritmos: ['bucle', 'arreglo', 'burbuja', 'condicional'],
  cultura: ['bases', 'archivo', 'ciudadania'],
  fisica: ['mru', 'mrua', 'newton'],
  'lab-fisica': ['error', 'ohm', 'mru'],
  'ingles-1': ['vocabulario'],
  matematicas: ['ecuacion', 'recta', 'logaritmo'],
  'opt-mate': ['conjuntos', 'combinatoria', 'bucle'],
  algebra: ['sistema', 'matriz', 'determinante'],
  argumentacion: ['silogismo', 'parrafo'],
  'calculo-1': ['limite', 'derivada', 'recta-tangente'],
  'ingles-2': ['vocabulario'],
  'opt-social': ['ciudadania', 'silogismo'],
  poo: ['clases', 'condicional', 'bucle'],
  'calculo-2': ['integral', 'derivada', 'limite'],
  circuitos: ['ohm', 'serie'],
  escritura: ['parrafo'],
  estructuras: ['pila', 'burbuja', 'busqueda', 'grafo'],
  'lab-circuitos': ['serie', 'ohm'],
  'ingles-3': ['vocabulario'],
  proba: ['conteo', 'promedio', 'urna', 'combinatoria'],
  bd: ['sqlconteo'],
  digital: ['bases', 'boole', 'binaria'],
  edo: ['enfriamiento', 'biseccion'],
  software: ['bigO', 'parrafo'],
  discreta: ['conjuntos', 'combinatoria', 'grafo', 'boole'],
  'opt-natural': ['mrua', 'ohm'],
  'opt-hum': ['etica', 'silogismo'],
  numerico: ['biseccion', 'newton', 'ecuacion'],
  ihc: ['contraste', 'parrafo'],
  'opt-artes': ['contraste'],
  'practicas-1': ['parrafo', 'vocabulario'],
  embebidos: ['binaria', 'bases', 'boole'],
  so: ['fcfs', 'rr'],
  computacion: ['afd', 'bigO'],
  'bd-av': ['sqlconteo', 'conjuntos'],
  devops: ['bigO', 'archivo'],
  videojuegos: ['mrua', 'bucle'],
  ia: ['grafo', 'busqueda', 'pendiente'],
  'lab-redes': ['subred', 'osi', 'ipv6'],
  redes: ['subred', 'osi', 'ipv6'],
  selectos: ['avalancha', 'afd'],
  moviles: ['contraste', 'clases'],
  perspectivas: ['ciudadania', 'etica'],
  'practicas-2': ['parrafo', 'vocabulario'],
  seguridad: ['cesar', 'avalancha', 'ciudadania'],
  distribuidos: ['rr', 'osi'],
  vision: ['promedio', 'archivo'],
  ml: ['pendiente', 'promedio', 'derivada'],
  nube: ['archivo', 'subred'],
  gestion: ['fcfs', 'conteo'],
  innovacion: ['parrafo', 'conteo'],
  vanguardia: ['avalancha', 'afd', 'pendiente'],
};

export function tiposDe(materiaId) {
  return TIPOS_POR_MATERIA[materiaId] || ['promedio'];
}

export function crearEjercicio(tipo, semilla) {
  const gen = GENERADORES[tipo];
  if (!gen) throw new Error(`No hay generador ${tipo}`);
  const ej = gen(mulberry32(semilla >>> 0), semilla >>> 0);
  ej.semilla = semilla >>> 0;
  return ej;
}

export function crearEjercicioDeMateria(materiaId, semilla) {
  const tipos = tiposDe(materiaId);
  const tipo = tipos[(semilla >>> 0) % tipos.length];
  return crearEjercicio(tipo, semilla >>> 0);
}

function canon(valor) {
  return normalizar(valor)
    .replace(/[−–]/g, '-')
    .replace(/\s*\+\s*/g, ' + ')
    .replace(/\s*-\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .replace(/^\s*-\s*/, '-')
    .trim();
}

export function respuestaCorrecta(ejercicio, entrada) {
  if (ejercicio.entrada === 'opcion') return Number(entrada) === ejercicio.respuesta;
  if (ejercicio.entrada === 'numero') {
    const n = Number(String(entrada).trim().replace(',', '.'));
    if (!Number.isFinite(n)) return false;
    return Math.abs(n - Number(ejercicio.respuesta)) <= (ejercicio.tolerancia ?? 0.011);
  }
  return canon(entrada) === canon(ejercicio.respuesta);
}
