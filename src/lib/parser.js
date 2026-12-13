const FUNCIONES = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sqrt: Math.sqrt,
  abs: Math.abs,
  ln: Math.log,
  log: Math.log10,
  exp: Math.exp,
};

function tokenizar(entrada) {
  const s = String(entrada).replace(/\s+/g, '').replace(/π/g, 'pi');
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i + 1;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      tokens.push({ t: 'num', v: Number(s.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-z]/i.test(c)) {
      let j = i + 1;
      while (j < s.length && /[a-z]/i.test(s[j])) j++;
      tokens.push({ t: 'id', v: s.slice(i, j) });
      i = j;
      continue;
    }
    if ('+-*/^(),'.includes(c)) {
      tokens.push({ t: c, v: c });
      i++;
      continue;
    }
    throw new Error(`No entiendo «${c}» en la expresión.`);
  }
  return tokens;
}

function precedencia(op) {
  if (op === 'u-') return 4;
  if (op === '^') return 3;
  if (op === '*' || op === '/') return 2;
  if (op === '+' || op === '-') return 1;
  return 0;
}

function aRpn(tokens) {
  const salida = [];
  const pila = [];
  let previo = null;
  for (const tok of tokens) {
    if (tok.t === 'num' || tok.t === 'id') {
      if (tok.t === 'id' && FUNCIONES[tok.v] && tokens[tokens.indexOf(tok) + 1]?.t === '(') {
        pila.push({ ...tok, t: 'fn' });
      } else {
        salida.push(tok);
      }
      previo = tok;
      continue;
    }
    if (tok.t === ',') {
      while (pila.length && pila.at(-1).t !== '(') salida.push(pila.pop());
      previo = tok;
      continue;
    }
    if (tok.t === '(') {
      pila.push(tok);
      previo = tok;
      continue;
    }
    if (tok.t === ')') {
      while (pila.length && pila.at(-1).t !== '(') salida.push(pila.pop());
      if (!pila.length) throw new Error('Paréntesis de cierre sin pareja.');
      pila.pop();
      if (pila.at(-1)?.t === 'fn') salida.push(pila.pop());
      previo = tok;
      continue;
    }
    let op = tok.v;
    const unario = op === '-' && (!previo || previo.t === '(' || previo.t === ',' || '+-*/^'.includes(previo.t));
    if (unario) op = 'u-';
    const derecho = op === '^' || op === 'u-';
    while (pila.length) {
      const top = pila.at(-1);
      if (top.t !== 'op' && top.t !== 'u-') break;
      const topOp = top.v;
      const pTop = precedencia(topOp);
      const pOp = precedencia(op);
      if (pTop > pOp || (pTop === pOp && !derecho)) salida.push(pila.pop());
      else break;
    }
    pila.push({ t: 'op', v: op });
    previo = tok;
  }
  while (pila.length) {
    const top = pila.pop();
    if (top.t === '(') throw new Error('Paréntesis sin cerrar.');
    salida.push(top);
  }
  return salida;
}

export function compilar(expresion) {
  const rpn = aRpn(tokenizar(expresion));
  return function evaluar(x) {
    const pila = [];
    for (const tok of rpn) {
      if (tok.t === 'num') {
        pila.push(tok.v);
        continue;
      }
      if (tok.t === 'id') {
        if (tok.v === 'x') pila.push(x);
        else if (tok.v === 'pi') pila.push(Math.PI);
        else if (tok.v === 'e') pila.push(Math.E);
        else throw new Error(`«${tok.v}» no es x, pi, e ni una función conocida.`);
        continue;
      }
      if (tok.t === 'fn') {
        const arg = pila.pop();
        const fn = FUNCIONES[tok.v];
        if (!fn || arg === undefined) throw new Error(`Función ${tok.v} incompleta.`);
        pila.push(fn(arg));
        continue;
      }
      if (tok.v === 'u-') {
        pila.push(-(pila.pop() ?? NaN));
        continue;
      }
      const b = pila.pop();
      const a = pila.pop();
      if (a === undefined || b === undefined) throw new Error('Expresión incompleta.');
      if (tok.v === '+') pila.push(a + b);
      else if (tok.v === '-') pila.push(a - b);
      else if (tok.v === '*') pila.push(a * b);
      else if (tok.v === '/') pila.push(a / b);
      else if (tok.v === '^') pila.push(Math.pow(a, b));
      else throw new Error('Operador desconocido.');
    }
    if (pila.length !== 1 || !Number.isFinite(pila[0])) throw new Error('No pude evaluar en este punto.');
    return pila[0];
  };
}

export function derivadaNumerica(fn, x, h = 1e-4) {
  return (fn(x + h) - fn(x - h)) / (2 * h);
}

export function integralRiemann(fn, a, b, n = 40) {
  if (n < 1) n = 1;
  const h = (b - a) / n;
  let suma = 0;
  const rects = [];
  for (let i = 0; i < n; i++) {
    const izq = a + i * h;
    const medio = izq + h / 2;
    const alto = fn(medio);
    suma += alto * h;
    rects.push({ x: izq, w: h, h: alto });
  }
  return { valor: suma, rects };
}
