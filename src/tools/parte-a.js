import { controles, cssVar, prepararLienzo } from './util-dom.js';
import { compilar, derivadaNumerica, integralRiemann } from '../lib/parser.js';

function barra(arr, mira = []) {
  const max = Math.max(...arr, 1);
  return `<div class="barra-sort" aria-hidden="true">${arr.map((n, i) => `<i class="${mira.includes(i) ? 'mira' : ''}" style="height:${(n / max) * 100}%" title="${n}"></i>`).join('')}</div>`;
}

function pasosOrden(tipo, original) {
  const a = original.slice();
  const pasos = [{ a: a.slice(), nota: 'Arreglo inicial.', mira: [] }];
  if (tipo === 'burbuja') {
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - 1 - i; j++) {
        pasos.push({ a: a.slice(), nota: `Compara ${a[j]} y ${a[j + 1]}.`, mira: [j, j + 1] });
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          pasos.push({ a: a.slice(), nota: 'Estaban al revés: se intercambian.', mira: [j, j + 1] });
        }
      }
    }
  } else if (tipo === 'seleccion') {
    for (let i = 0; i < a.length - 1; i++) {
      let m = i;
      for (let j = i + 1; j < a.length; j++) {
        pasos.push({ a: a.slice(), nota: `Busca el mínimo desde la posición ${i}. Ahora mira ${a[j]}.`, mira: [m, j] });
        if (a[j] < a[m]) m = j;
      }
      if (m !== i) {
        [a[i], a[m]] = [a[m], a[i]];
        pasos.push({ a: a.slice(), nota: `Coloca el mínimo ${a[i]} en la posición ${i}.`, mira: [i, m] });
      }
    }
  } else {
    for (let i = 1; i < a.length; i++) {
      const clave = a[i];
      let j = i - 1;
      pasos.push({ a: a.slice(), nota: `Toma ${clave} para insertarlo en la parte ya ordenada.`, mira: [i] });
      while (j >= 0 && a[j] > clave) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = clave;
      pasos.push({ a: a.slice(), nota: `${clave} queda en su lugar.`, mira: [j + 1] });
    }
  }
  pasos.push({ a: a.slice(), nota: 'El arreglo ya está ordenado.', mira: [] });
  return pasos;
}

export function montarViz(raiz) {
  let datos = [5, 2, 8, 1, 9, 4, 7, 3];
  let modo = 'burbuja';
  let pasos = pasosOrden(modo, datos);
  let i = 0;
  let timer = 0;
  const dibujar = () => {
    const p = pasos[i];
    raiz.querySelector('[data-lienzo]').innerHTML = barra(p.a, p.mira);
    raiz.querySelector('[data-nota]').textContent = `${p.nota} Paso ${i + 1} de ${pasos.length}.`;
  };
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="controles">
        <label>Algoritmo <select data-alg>
          <option value="burbuja">Burbuja</option>
          <option value="seleccion">Selección</option>
          <option value="insercion">Inserción</option>
          <option value="binaria">Búsqueda binaria</option>
          <option value="lineal">Búsqueda lineal</option>
        </select></label>
        <button type="button" class="boton" data-acc="play">Reproducir</button>
        <button type="button" class="boton secundario" data-acc="paso">Un paso</button>
        <button type="button" class="boton secundario" data-acc="nuevo">Nuevo arreglo</button>
      </div>
      <div data-lienzo></div>
      <p data-nota></p>
      <div data-extra></div>
    </div>`;
  const parar = () => { clearInterval(timer); timer = 0; };
  const preparar = () => {
    parar();
    i = 0;
    if (modo === 'binaria' || modo === 'lineal') prepararBusqueda();
    else {
      pasos = pasosOrden(modo, datos);
      raiz.querySelector('[data-extra]').innerHTML = '';
      dibujar();
    }
  };
  function prepararBusqueda() {
    const ordenado = datos.slice().sort((a, b) => a - b);
    const objetivo = ordenado[Math.floor(ordenado.length / 2)];
    const traza = [];
    if (modo === 'lineal') {
      for (let k = 0; k < ordenado.length; k++) {
        traza.push({ a: ordenado, mira: [k], nota: ordenado[k] === objetivo ? `Encontraste ${objetivo} en el índice ${k}.` : `${ordenado[k]} no es ${objetivo}.` });
        if (ordenado[k] === objetivo) break;
      }
    } else {
      let lo = 0;
      let hi = ordenado.length - 1;
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        traza.push({ a: ordenado, mira: [lo, mid, hi], nota: `Rango ${lo}–${hi}, medio ${mid} (valor ${ordenado[mid]}).` });
        if (ordenado[mid] === objetivo) break;
        if (ordenado[mid] < objetivo) lo = mid + 1;
        else hi = mid - 1;
      }
    }
    pasos = traza;
    raiz.querySelector('[data-extra]').textContent = `Buscas el ${objetivo}. En binaria el arreglo se ordena primero.`;
    dibujar();
  }
  raiz.querySelector('[data-alg]').addEventListener('change', (e) => { modo = e.target.value; preparar(); });
  raiz.querySelector('[data-acc="play"]').addEventListener('click', () => {
    parar();
    timer = setInterval(() => {
      if (i >= pasos.length - 1) { parar(); return; }
      i += 1; dibujar();
    }, 450);
  });
  raiz.querySelector('[data-acc="paso"]').addEventListener('click', () => { parar(); if (i < pasos.length - 1) i += 1; dibujar(); });
  raiz.querySelector('[data-acc="nuevo"]').addEventListener('click', () => {
    datos = Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 12));
    preparar();
  });
  preparar();
  return parar;
}

export function montarEstructuras(raiz) {
  let pila = [3, 8];
  let cola = [1, 4];
  let bst = null;
  function insertar(nodo, v) {
    if (!nodo) return { v, izq: null, der: null };
    if (v < nodo.v) nodo.izq = insertar(nodo.izq, v);
    else if (v > nodo.v) nodo.der = insertar(nodo.der, v);
    return nodo;
  }
  [7, 3, 9, 1, 5].forEach((v) => { bst = insertar(bst, v); });
  const grafo = { A: ['B', 'C'], B: ['D', 'E'], C: ['F'], D: [], E: [], F: [] };
  function svgArbol(nodo) {
    const pts = [];
    function walk(n, x, y, dx) {
      if (!n) return;
      pts.push({ x, y, v: n.v, padre: null });
      if (n.izq) { pts.push({ linea: [x, y, x - dx, y + 58] }); walk(n.izq, x - dx, y + 58, dx / 1.8); }
      if (n.der) { pts.push({ linea: [x, y, x + dx, y + 58] }); walk(n.der, x + dx, y + 58, dx / 1.8); }
    }
    walk(nodo, 180, 24, 70);
    const lineas = pts.filter((p) => p.linea).map((p) => `<line x1="${p.linea[0]}" y1="${p.linea[1]}" x2="${p.linea[2]}" y2="${p.linea[3]}" class="flecha"/>`).join('');
    const nodos = pts.filter((p) => p.v !== undefined).map((p) => `<circle cx="${p.x}" cy="${p.y}" r="14" class="nodo-arbol"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" class="texto-flujo">${p.v}</text>`).join('');
    return `<svg viewBox="0 0 360 210" role="img" aria-label="Árbol binario de búsqueda">${lineas}${nodos}</svg>`;
  }
  const pintar = () => {
    raiz.querySelector('[data-pila]').innerHTML = pila.map((n) => `<div class="caja-dato">${n}</div>`).join('') || '<span class="nota">Vacía</span>';
    raiz.querySelector('[data-cola]').innerHTML = cola.map((n) => `<div class="caja-dato">${n}</div>`).join('') || '<span class="nota">Vacía</span>';
    raiz.querySelector('[data-arbol]').innerHTML = svgArbol(bst);
  };
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="dos">
        <section>
          <h3>Pila</h3>
          <p class="nota">El último en entrar es el primero en salir. La cima está arriba.</p>
          <div class="pila-visual" data-pila></div>
          <div class="controles">
            <input data-vp type="number" value="4" aria-label="Valor para la pila" />
            <button type="button" class="boton" data-acc="push">Push</button>
            <button type="button" class="boton secundario" data-acc="pop">Pop</button>
          </div>
        </section>
        <section>
          <h3>Cola</h3>
          <p class="nota">El primero en entrar es el primero en salir. Sale por la izquierda.</p>
          <div class="cola-visual" data-cola></div>
          <div class="controles">
            <input data-vc type="number" value="6" aria-label="Valor para la cola" />
            <button type="button" class="boton" data-acc="enq">Encolar</button>
            <button type="button" class="boton secundario" data-acc="deq">Desencolar</button>
          </div>
        </section>
      </div>
      <h3>Árbol binario de búsqueda</h3>
      <div class="flujo-wrap" data-arbol></div>
      <div class="controles">
        <input data-va type="number" value="6" aria-label="Valor para el árbol" />
        <button type="button" class="boton" data-acc="ins">Insertar</button>
      </div>
      <p class="nota">Menor a la izquierda, mayor a la derecha. Si el valor ya está, no se duplica.</p>
      <h3>Grafo y BFS</h3>
      <p>A conecta con B y C. B conecta con D y E. C conecta con F.</p>
      <button type="button" class="boton" data-acc="bfs">Recorrer en anchura desde A</button>
      <p data-bfs></p>
    </div>`;
  raiz.querySelector('[data-acc="push"]').addEventListener('click', () => { pila.push(Number(raiz.querySelector('[data-vp]').value)); pintar(); });
  raiz.querySelector('[data-acc="pop"]').addEventListener('click', () => { pila.pop(); pintar(); });
  raiz.querySelector('[data-acc="enq"]').addEventListener('click', () => { cola.push(Number(raiz.querySelector('[data-vc]').value)); pintar(); });
  raiz.querySelector('[data-acc="deq"]').addEventListener('click', () => { cola.shift(); pintar(); });
  raiz.querySelector('[data-acc="ins"]').addEventListener('click', () => { bst = insertar(bst, Number(raiz.querySelector('[data-va]').value)); pintar(); });
  raiz.querySelector('[data-acc="bfs"]').addEventListener('click', () => {
    const visto = new Set();
    const q = ['A'];
    const orden = [];
    while (q.length) {
      const u = q.shift();
      if (visto.has(u)) continue;
      visto.add(u);
      orden.push(u);
      grafo[u].forEach((v) => q.push(v));
    }
    raiz.querySelector('[data-bfs]').textContent = `Orden de visita: ${orden.join(' → ')}. La cola explora vecinos antes de bajar más.`;
  });
  pintar();
  return () => {};
}

export function montarEditor(raiz) {
  let worker = null;
  let url = '';
  const ejemplo = `function mayor(a, b, c) {\n  let m = a;\n  if (b > m) m = b;\n  if (c > m) m = c;\n  return m;\n}\nconsole.log('mayor', mayor(4, 9, 2));\nmayor(4, 9, 2);`;
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Consola de JavaScript en tu navegador. Sirve para probar algoritmos. No tiene acceso al documento de la página. Si un ciclo no termina, se corta al segundo y medio.</p>
      <textarea class="codigo-editor" data-code rows="12" aria-label="Código JavaScript"></textarea>
      <div class="controles">
        <button type="button" class="boton" data-acc="run">Ejecutar</button>
        <button type="button" class="boton secundario" data-acc="ej">Cargar ejemplo</button>
      </div>
      <pre class="codigo" style="padding:0.9rem 1rem"><code data-out>La salida aparece aquí.</code></pre>
    </div>`;
  const area = raiz.querySelector('[data-code]');
  area.value = ejemplo;
  const parar = () => {
    if (worker) worker.terminate();
    worker = null;
    if (url) URL.revokeObjectURL(url);
    url = '';
  };
  raiz.querySelector('[data-acc="ej"]').addEventListener('click', () => { area.value = ejemplo; });
  raiz.querySelector('[data-acc="run"]').addEventListener('click', () => {
    parar();
    const fuente = `
      const logs = [];
      const console = { log: (...a) => logs.push(a.map((v) => { try { return typeof v === 'string' ? v : JSON.stringify(v); } catch (e) { return String(v); } }).join(' ')) };
      try {
        const resultado = eval(${JSON.stringify(area.value)});
        postMessage({ ok: true, logs, resultado: resultado === undefined ? '' : String(resultado) });
      } catch (e) {
        postMessage({ ok: false, logs, error: e && e.message ? e.message : String(e) });
      }
    `;
    url = URL.createObjectURL(new Blob([fuente], { type: 'text/javascript' }));
    worker = new Worker(url);
    const salida = raiz.querySelector('[data-out]');
    const reloj = setTimeout(() => {
      parar();
      salida.textContent = 'Se detuvo: pasaron 1.5 s. Revisa si hay un ciclo que no termina.';
    }, 1500);
    worker.onmessage = (ev) => {
      clearTimeout(reloj);
      const d = ev.data;
      const texto = [...(d.logs || []), d.ok ? (d.resultado ? `resultado: ${d.resultado}` : 'Listo, sin valor de retorno.') : `Error: ${d.error}`].join('\n');
      salida.textContent = texto || 'Sin salida.';
      parar();
    };
    worker.onerror = () => {
      clearTimeout(reloj);
      salida.textContent = 'No se pudo ejecutar ese código.';
      parar();
    };
  });
  return parar;
}

export function montarBases(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <h3>Conversor de bases</h3>
      <div class="fila">
        <label class="campo">Número <input data-n value="173" /></label>
        <label class="campo">Desde <input data-desde type="number" min="2" max="16" value="10" /></label>
        <label class="campo">Hacia <input data-hacia type="number" min="2" max="16" value="2" /></label>
        <button type="button" class="boton" data-acc="conv">Convertir</button>
      </div>
      <div data-pasos class="aviso"></div>
      <h3>Suma binaria</h3>
      <div class="fila">
        <label class="campo">A <input data-a value="13" /></label>
        <label class="campo">B <input data-b value="6" /></label>
        <button type="button" class="boton" data-acc="sum">Sumar</button>
      </div>
      <div data-suma class="aviso"></div>
      <h3>Tamaño de un archivo sin comprimir</h3>
      <div class="fila">
        <label class="campo">Megapíxeles <input data-mp type="number" value="8" min="1" /></label>
        <button type="button" class="boton secundario" data-acc="foto">Calcular bytes</button>
      </div>
      <p data-foto></p>
    </div>`;
  const digitos = '0123456789ABCDEF';
  raiz.querySelector('[data-acc="conv"]').addEventListener('click', () => {
    const desde = Number(raiz.querySelector('[data-desde]').value);
    const hacia = Number(raiz.querySelector('[data-hacia]').value);
    const crudo = raiz.querySelector('[data-n]').value.trim().toUpperCase();
    const caja = raiz.querySelector('[data-pasos]');
    if (desde < 2 || hacia < 2 || desde > 16 || hacia > 16) {
      caja.textContent = 'Las bases tienen que estar entre 2 y 16.';
      return;
    }
    let decimal = 0;
    for (const ch of crudo) {
      const v = digitos.indexOf(ch);
      if (v < 0 || v >= desde) { caja.textContent = `«${ch}» no es un dígito válido en base ${desde}.`; return; }
      decimal = decimal * desde + v;
    }
    if (decimal === 0) { caja.textContent = '0 en cualquier base es 0.'; return; }
    const restos = [];
    const lineas = [`En decimal: ${decimal}.`];
    let x = decimal;
    while (x > 0) {
      const r = x % hacia;
      const q = Math.floor(x / hacia);
      lineas.push(`${x} ÷ ${hacia} = ${q}, residuo ${r} (${digitos[r]}).`);
      restos.push(digitos[r]);
      x = q;
    }
    lineas.push(`Resultado en base ${hacia}: ${restos.reverse().join('')}.`);
    caja.innerHTML = lineas.map((l) => `<div>${l}</div>`).join('');
  });
  raiz.querySelector('[data-acc="sum"]').addEventListener('click', () => {
    const a = Number(raiz.querySelector('[data-a]').value);
    const b = Number(raiz.querySelector('[data-b]').value);
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0 || a > 255 || b > 255) {
      raiz.querySelector('[data-suma]').textContent = 'Usa enteros entre 0 y 255.';
      return;
    }
    const n = Math.max(a.toString(2).length, b.toString(2).length);
    const ba = a.toString(2).padStart(n, '0');
    const bb = b.toString(2).padStart(n, '0');
    let carry = 0;
    let res = '';
    const lineas = [`${ba} + ${bb}`];
    for (let i = n - 1; i >= 0; i--) {
      const s = Number(ba[i]) + Number(bb[i]) + carry;
      res = String(s % 2) + res;
      lineas.push(`Columna: ${ba[i]}+${bb[i]}+acarreo ${carry} = ${s}. Bit ${s % 2}, acarreo ${Math.floor(s / 2)}.`);
      carry = Math.floor(s / 2);
    }
    if (carry) res = `1${res}`;
    lineas.push(`Resultado ${res} (${a + b} en decimal).`);
    raiz.querySelector('[data-suma]').innerHTML = lineas.map((l) => `<div>${l}</div>`).join('');
  });
  raiz.querySelector('[data-acc="foto"]').addEventListener('click', () => {
    const mp = Number(raiz.querySelector('[data-mp]').value);
    const bytes = mp * 1_000_000 * 3;
    raiz.querySelector('[data-foto]').textContent = `${mp} megapíxeles × 3 bytes = ${bytes.toLocaleString('es-MX')} bytes (unos ${(bytes / (1024 * 1024)).toFixed(2)} MiB). JPEG ocuparía menos porque comprime.`;
  });
  return () => {};
}

export function montarMatrices(raiz) {
  const iniciales = [2, 1, 0, 1, 3, 1, -1, 2];
  const celda = (n) => `<input data-m="${n}" type="number" value="${iniciales[n]}" style="width:4.2rem" aria-label="entrada ${n + 1}" />`;
  const grilla = (inicio) => `<div style="display:grid;grid-template-columns:4.2rem 4.2rem;gap:0.35rem">${[0, 1, 2, 3].map((i) => celda(inicio + i)).join('')}</div>`;
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Matrices 2×2. A a la izquierda, B a la derecha. Las operaciones muestran el procedimiento.</p>
      <div class="fila">
        <div><p class="nota">A</p>${grilla(0)}</div>
        <div><p class="nota">B</p>${grilla(4)}</div>
      </div>
      ${controles([{ id: 'mul', texto: 'Multiplicar', clase: '' }, { id: 'sum', texto: 'Sumar' }, { id: 'det', texto: 'Determinante de A' }, { id: 'inv', texto: 'Inversa de A' }])}
      <div data-out class="aviso"></div>
    </div>`;
  const vals = () => [...raiz.querySelectorAll('[data-m]')].map((el) => Number(el.value));
  const out = (lineas) => { raiz.querySelector('[data-out]').innerHTML = lineas.map((l) => `<div>${l}</div>`).join(''); };
  raiz.querySelector('[data-acc="sum"]').addEventListener('click', () => {
    const [a, b, c, d, e, f, g, h] = vals();
    out([`[[${a + e}, ${b + f}], [${c + g}, ${d + h}]]`, 'Cada entrada se suma con la que está en el mismo lugar.']);
  });
  raiz.querySelector('[data-acc="mul"]').addEventListener('click', () => {
    const [a, b, c, d, e, f, g, h] = vals();
    const c00 = a * e + b * g;
    const c01 = a * f + b * h;
    const c10 = c * e + d * g;
    const c11 = c * f + d * h;
    out([
      `c11 = (${a})(${e}) + (${b})(${g}) = ${c00}`,
      `c12 = (${a})(${f}) + (${b})(${h}) = ${c01}`,
      `c21 = (${c})(${e}) + (${d})(${g}) = ${c10}`,
      `c22 = (${c})(${f}) + (${d})(${h}) = ${c11}`,
      `Resultado [[${c00}, ${c01}], [${c10}, ${c11}]].`,
    ]);
  });
  raiz.querySelector('[data-acc="det"]').addEventListener('click', () => {
    const [a, b, c, d] = vals();
    out([`det = (${a})(${d}) − (${b})(${c}) = ${a * d - b * c}.`]);
  });
  raiz.querySelector('[data-acc="inv"]').addEventListener('click', () => {
    const [a, b, c, d] = vals();
    const det = a * d - b * c;
    if (det === 0) { out(['El determinante es 0: esta matriz no tiene inversa.']); return; }
    out([
      `det = ${det}.`,
      `Inversa = (1/${det}) × [[${d}, ${-b}], [${-c}, ${a}]].`,
      `Queda [[${d / det}, ${-b / det}], [${-c / det}, ${a / det}]].`,
    ]);
  });
  return () => {};
}

export function montarCalculo(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Escribe una función de x. Usa * para multiplicar, ^ para potencias, y sin, cos, tan, sqrt, ln, exp, pi, e.</p>
      <div class="fila">
        <label class="campo">f(x) <input data-fn value="x^2" /></label>
        <label class="campo">desde <input data-a type="number" value="-4" /></label>
        <label class="campo">hasta <input data-b type="number" value="4" /></label>
        <label class="campo">x de la derivada <input data-x type="number" value="1" step="0.1" /></label>
      </div>
      <label><input type="checkbox" data-int /> Mostrar suma de Riemann (40 rectángulos)</label>
      <canvas class="lienzo" data-cv></canvas>
      <p data-info></p>
    </div>`;
  const dibujar = () => {
    const info = raiz.querySelector('[data-info]');
    let fn;
    try { fn = compilar(raiz.querySelector('[data-fn]').value); fn(0); }
    catch (e) { info.textContent = e.message; return; }
    const a = Number(raiz.querySelector('[data-a]').value);
    const b = Number(raiz.querySelector('[data-b]').value);
    const x0 = Number(raiz.querySelector('[data-x]').value);
    if (!(b > a)) { info.textContent = 'El extremo derecho tiene que ser mayor que el izquierdo.'; return; }
    const canvas = raiz.querySelector('[data-cv]');
    const { ctx, w, h } = prepararLienzo(canvas);
    const muestras = [];
    for (let i = 0; i <= 240; i++) {
      const x = a + ((b - a) * i) / 240;
      try { muestras.push(fn(x)); } catch { muestras.push(NaN); }
    }
    const finitas = muestras.filter((n) => Number.isFinite(n));
    if (!finitas.length) { info.textContent = 'No hubo valores finitos en ese intervalo.'; return; }
    let yMin = Math.min(...finitas, 0);
    let yMax = Math.max(...finitas, 0);
    if (yMin === yMax) { yMin -= 1; yMax += 1; }
    const X = (x) => ((x - a) / (b - a)) * (w - 36) + 28;
    const Y = (y) => h - 24 - ((y - yMin) / (yMax - yMin)) * (h - 40);
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = cssVar('--line', '#ccc');
    ctx.beginPath(); ctx.moveTo(28, Y(0)); ctx.lineTo(w - 8, Y(0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(0), 8); ctx.lineTo(X(0), h - 16); ctx.stroke();
    if (raiz.querySelector('[data-int]').checked && b > a) {
      const r = integralRiemann(fn, a, b, 40);
      ctx.fillStyle = cssVar('--blue-soft', '#e7efff');
      r.rects.forEach((rect) => {
        const y = Y(Math.max(rect.h, 0));
        const y0 = Y(0);
        ctx.fillRect(X(rect.x), Math.min(y, y0), Math.max(2, X(rect.x + rect.w) - X(rect.x) - 1), Math.abs(y0 - y));
      });
      info.textContent = `Integral aproximada de ${a} a ${b}: ${r.valor.toFixed(4)}. `;
    } else info.textContent = '';
    ctx.strokeStyle = cssVar('--blue', '#0b4fc4');
    ctx.lineWidth = 2;
    ctx.beginPath();
    muestras.forEach((y, i) => {
      if (!Number.isFinite(y)) return;
      const x = a + ((b - a) * i) / 240;
      if (i === 0) ctx.moveTo(X(x), Y(y));
      else ctx.lineTo(X(x), Y(y));
    });
    ctx.stroke();
    let deriv = NaN;
    let fx = NaN;
    try { deriv = derivadaNumerica(fn, x0); fx = fn(x0); } catch { /* punto fuera */ }
    if (Number.isFinite(deriv)) {
      ctx.fillStyle = cssVar('--ink', '#111');
      ctx.beginPath(); ctx.arc(X(x0), Y(fx), 4, 0, Math.PI * 2); ctx.fill();
      info.textContent += `En x = ${x0}, f(x) ≈ ${fx.toFixed(4)} y f'(x) ≈ ${deriv.toFixed(4)} (derivada numérica central).`;
    }
  };
  raiz.querySelectorAll('input').forEach((el) => el.addEventListener('input', dibujar));
  requestAnimationFrame(dibujar);
  return () => {};
}

export function montarFisica(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Movimiento con aceleración constante. Cambia los datos y lee la tabla: cada renglón es un instante.</p>
      <div class="fila">
        <label class="campo">x₀ (m) <input data-k="x0" type="number" value="0" /></label>
        <label class="campo">v₀ (m/s) <input data-k="v0" type="number" value="4" /></label>
        <label class="campo">a (m/s²) <input data-k="a" type="number" value="2" /></label>
        <label class="campo">t final (s) <input data-k="t" type="number" value="5" min="1" max="20" /></label>
      </div>
      <canvas class="lienzo" data-cv></canvas>
      <div data-tabla></div>
    </div>`;
  const leer = () => ({
    x0: Number(raiz.querySelector('[data-k="x0"]').value),
    v0: Number(raiz.querySelector('[data-k="v0"]').value),
    a: Number(raiz.querySelector('[data-k="a"]').value),
    t: Math.max(1, Number(raiz.querySelector('[data-k="t"]').value) || 1),
  });
  const dibujar = () => {
    const { x0, v0, a, t } = leer();
    const filas = [];
    for (let s = 0; s <= t; s++) {
      const v = v0 + a * s;
      const x = x0 + v0 * s + 0.5 * a * s * s;
      filas.push([s, x, v]);
    }
    raiz.querySelector('[data-tabla]').innerHTML = `<div class="tabla-wrap"><table><thead><tr><th>t (s)</th><th>x (m)</th><th>v (m/s)</th></tr></thead><tbody>${filas.map((f) => `<tr><td>${f[0]}</td><td>${f[1].toFixed(2)}</td><td>${f[2].toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`;
    const canvas = raiz.querySelector('[data-cv]');
    const { ctx, w, h } = prepararLienzo(canvas);
    const xs = filas.map((f) => f[1]);
    const min = Math.min(...xs);
    const max = Math.max(...xs);
    const X = (s) => 36 + (s / t) * (w - 52);
    const Y = (x) => 16 + (1 - (x - min) / (max - min || 1)) * (h - 36);
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = cssVar('--blue', '#0b4fc4');
    ctx.lineWidth = 2;
    ctx.beginPath();
    filas.forEach((f, i) => (i ? ctx.lineTo(X(f[0]), Y(f[1])) : ctx.moveTo(X(f[0]), Y(f[1]))));
    ctx.stroke();
    ctx.fillStyle = cssVar('--faint', '#666');
    ctx.font = '12px sans-serif';
    ctx.fillText('posición contra tiempo', 36, 14);
  };
  raiz.querySelectorAll('input').forEach((el) => el.addEventListener('input', dibujar));
  requestAnimationFrame(dibujar);
  return () => {};
}

export function montarCircuitos(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="fila">
        <label class="campo">Fuente (V) <input data-v type="number" value="12" /></label>
        <label class="campo">R1 (Ω) <input data-r1 type="number" value="4" /></label>
        <label class="campo">R2 (Ω) <input data-r2 type="number" value="8" /></label>
        <label class="campo">Conexión <select data-modo><option value="serie">Serie</option><option value="paralelo">Paralelo</option></select></label>
      </div>
      <svg viewBox="0 0 420 120" class="flujo-wrap" data-svg role="img" aria-label="Circuito"></svg>
      <div data-out class="aviso"></div>
    </div>`;
  const calc = () => {
    const V = Number(raiz.querySelector('[data-v]').value);
    const r1 = Number(raiz.querySelector('[data-r1]').value);
    const r2 = Number(raiz.querySelector('[data-r2]').value);
    const serie = raiz.querySelector('[data-modo]').value === 'serie';
    const caja = raiz.querySelector('[data-out]');
    if (r1 <= 0 || r2 <= 0) { caja.textContent = 'Las resistencias tienen que ser mayores que 0.'; return; }
    const req = serie ? r1 + r2 : 1 / (1 / r1 + 1 / r2);
    const i = V / req;
    const lineas = [`Resistencia equivalente = ${req.toFixed(3)} Ω.`, `Corriente de la fuente = ${i.toFixed(3)} A.`];
    if (serie) {
      lineas.push(`Caída en R1 = ${(i * r1).toFixed(3)} V. Caída en R2 = ${(i * r2).toFixed(3)} V.`);
      lineas.push('En serie la corriente es la misma. El voltaje se reparte.');
    } else {
      lineas.push(`Corriente en R1 = ${(V / r1).toFixed(3)} A. Corriente en R2 = ${(V / r2).toFixed(3)} A.`);
      lineas.push('En paralelo el voltaje es el mismo. La corriente se reparte.');
    }
    lineas.push(`Potencia de la fuente = ${(V * i).toFixed(3)} W.`);
    caja.innerHTML = lineas.map((l) => `<div>${l}</div>`).join('');
    raiz.querySelector('[data-svg]').innerHTML = `
      <rect x="20" y="30" width="50" height="60" class="caja-flujo"/>
      <text x="45" y="64" text-anchor="middle" class="texto-flujo">${V} V</text>
      <line x1="70" y1="40" x2="160" y2="40" class="flecha"/>
      <rect x="160" y="24" width="70" height="32" class="caja-flujo"/>
      <text x="195" y="44" text-anchor="middle" class="texto-flujo">R1</text>
      <line x1="230" y1="40" x2="300" y2="40" class="flecha"/>
      <rect x="300" y="${serie ? 24 : 70}" width="70" height="32" class="caja-flujo"/>
      <text x="335" y="${serie ? 44 : 90}" text-anchor="middle" class="texto-flujo">R2</text>
      <text x="20" y="18" class="texto-flujo">${serie ? 'Serie: un solo camino' : 'Paralelo: dos caminos'}</text>`;
  };
  raiz.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', calc));
  calc();
  return () => {};
}

export function montarEstadistica(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <label class="campo">Datos separados por coma <input data-d value="4, 8, 6, 8, 10, 5" /></label>
      <div class="fila">
        <label class="campo">n binomial <input data-n type="number" value="10" min="1" /></label>
        <label class="campo">p <input data-p type="number" value="0.5" min="0" max="1" step="0.05" /></label>
        <label class="campo">k éxitos <input data-k type="number" value="3" min="0" /></label>
        <button type="button" class="boton" data-acc="bin">P(X = k)</button>
      </div>
      <canvas class="lienzo" data-cv data-alto="200"></canvas>
      <div data-out></div>
    </div>`;
  const factorial = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const calc = () => {
    const datos = raiz.querySelector('[data-d]').value.split(',').map((s) => Number(s.trim())).filter((n) => Number.isFinite(n));
    const out = raiz.querySelector('[data-out]');
    if (datos.length < 2) { out.textContent = 'Escribe al menos dos números.'; return; }
    const suma = datos.reduce((s, n) => s + n, 0);
    const media = suma / datos.length;
    const ord = datos.slice().sort((a, b) => a - b);
    const medio = ord.length % 2 ? ord[(ord.length - 1) / 2] : (ord[ord.length / 2 - 1] + ord[ord.length / 2]) / 2;
    const varianza = datos.reduce((s, n) => s + (n - media) ** 2, 0) / (datos.length - 1);
    const freq = new Map();
    datos.forEach((n) => freq.set(n, (freq.get(n) || 0) + 1));
    const maxF = Math.max(...freq.values());
    const moda = [...freq.entries()].filter(([, f]) => f === maxF).map(([n]) => n);
    out.innerHTML = `<div class="aviso"><div>Media = ${suma} / ${datos.length} = ${media.toFixed(3)}.</div><div>Mediana = ${medio}.</div><div>Moda = ${moda.join(', ')} (frecuencia ${maxF}).</div><div>Varianza muestral = ${varianza.toFixed(3)}. Desviación = ${Math.sqrt(varianza).toFixed(3)}.</div><div class="nota">La varianza de muestra divide entre n − 1.</div></div>`;
    const canvas = raiz.querySelector('[data-cv]');
    const { ctx, w, h } = prepararLienzo(canvas);
    const min = Math.min(...datos);
    const max = Math.max(...datos);
    const bins = 6;
    const ancho = (max - min) / bins || 1;
    const cuentas = Array(bins).fill(0);
    datos.forEach((n) => {
      let b = Math.floor((n - min) / ancho);
      if (b >= bins) b = bins - 1;
      cuentas[b] += 1;
    });
    const pico = Math.max(...cuentas, 1);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = cssVar('--blue', '#0b4fc4');
    cuentas.forEach((c, i) => {
      const bh = (c / pico) * (h - 30);
      const bw = (w - 20) / bins - 6;
      ctx.fillRect(10 + i * ((w - 20) / bins), h - 16 - bh, bw, bh);
    });
  };
  raiz.querySelector('[data-d]').addEventListener('input', calc);
  raiz.querySelector('[data-acc="bin"]').addEventListener('click', () => {
    const n = Number(raiz.querySelector('[data-n]').value);
    const p = Number(raiz.querySelector('[data-p]').value);
    const k = Number(raiz.querySelector('[data-k]').value);
    if (k > n || k < 0 || p < 0 || p > 1) { raiz.querySelector('[data-out]').textContent = 'Revisa: 0 ≤ k ≤ n y 0 ≤ p ≤ 1.'; return; }
    const comb = factorial(n) / (factorial(k) * factorial(n - k));
    const prob = comb * (p ** k) * ((1 - p) ** (n - k));
    const extra = document.createElement('div');
    extra.textContent = `Binomial: C(${n},${k}) × ${p}^${k} × ${1 - p}^${n - k} = ${prob.toFixed(5)}.`;
    raiz.querySelector('[data-out]').append(extra);
  });
  requestAnimationFrame(calc);
  return () => {};
}

export function montarCompuertas(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="circuito">
        <label><input type="checkbox" data-in="A" /> A</label>
        <label><input type="checkbox" data-in="B" /> B</label>
        <label><input type="checkbox" data-in="C" /> C</label>
        <label>Compuerta <select data-g>
          <option>AND</option><option>OR</option><option>XOR</option><option>NAND</option><option>NOR</option><option>NOT A</option>
        </select></label>
        <span class="compuerta" data-nombre>AND</span>
        <span class="led" data-led></span>
      </div>
      <p data-bit></p>
      <h3>Tabla de verdad de A □ B</h3>
      <div data-tabla></div>
      <h3>Sumador medio</h3>
      <p class="nota">Suma = A XOR B. Acarreo = A AND B. Activa A y B arriba para verlo con esos bits.</p>
      <p data-suma></p>
    </div>`;
  const bit = (nombre) => (raiz.querySelector(`[data-in="${nombre}"]`).checked ? 1 : 0);
  const op = (g, a, b) => {
    if (g === 'AND') return a & b;
    if (g === 'OR') return a | b;
    if (g === 'XOR') return a ^ b;
    if (g === 'NAND') return a & b ? 0 : 1;
    if (g === 'NOR') return a | b ? 0 : 1;
    return a ? 0 : 1;
  };
  const pintar = () => {
    const g = raiz.querySelector('[data-g]').value;
    const a = bit('A');
    const b = bit('B');
    const salida = op(g, a, b);
    raiz.querySelector('[data-nombre]').textContent = g;
    raiz.querySelector('[data-led]').classList.toggle('encendido', salida === 1);
    raiz.querySelector('[data-bit]').textContent = g === 'NOT A' ? `NOT ${a} = ${salida}` : `${a} ${g} ${b} = ${salida}`;
    const filas = [];
    for (let i = 0; i < 4; i++) {
      const aa = (i >> 1) & 1;
      const bb = i & 1;
      const puerta = g === 'NOT A' ? 'XOR' : g;
      filas.push(`<tr><td>${aa}</td><td>${bb}</td><td>${op(puerta, aa, bb)}</td></tr>`);
    }
    const puertaTabla = g === 'NOT A' ? 'XOR' : g;
    raiz.querySelector('[data-tabla]').innerHTML = `<div class="tabla-wrap"><table><thead><tr><th>A</th><th>B</th><th>${puertaTabla}</th></tr></thead><tbody>${filas.join('')}</tbody></table></div>`;
    raiz.querySelector('[data-suma]').textContent = `Con A=${a} y B=${b}: suma ${a ^ b}, acarreo ${a & b}.`;
  };
  raiz.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', pintar));
  pintar();
  return () => {};
}

export function montarDiscreta(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="fila">
        <label class="campo">n <input data-n type="number" value="8" min="0" max="12" /></label>
        <label class="campo">k <input data-k type="number" value="3" min="0" max="12" /></label>
        <button type="button" class="boton" data-acc="c">Combinaciones</button>
      </div>
      <div data-c class="aviso"></div>
      <h3>Unión de conjuntos</h3>
      <div class="fila">
        <label class="campo">|A| <input data-a type="number" value="12" /></label>
        <label class="campo">|B| <input data-b type="number" value="9" /></label>
        <label class="campo">|A ∩ B| <input data-i type="number" value="4" /></label>
      </div>
      <p data-u></p>
    </div>`;
  const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  raiz.querySelector('[data-acc="c"]').addEventListener('click', () => {
    const n = Number(raiz.querySelector('[data-n]').value);
    const k = Number(raiz.querySelector('[data-k]').value);
    const caja = raiz.querySelector('[data-c]');
    if (k > n || k < 0 || n > 12) { caja.textContent = 'Usa 0 ≤ k ≤ n ≤ 12 para que el factorial no se desborde en esta calculadora.'; return; }
    const c = fact(n) / (fact(k) * fact(n - k));
    caja.textContent = `C(${n}, ${k}) = ${fact(n)} / (${fact(k)} × ${fact(n - k)}) = ${c}. El orden no importa: {a,b} es la misma elección que {b,a}.`;
  });
  const union = () => {
    const a = Number(raiz.querySelector('[data-a]').value);
    const b = Number(raiz.querySelector('[data-b]').value);
    const i = Number(raiz.querySelector('[data-i]').value);
    const el = raiz.querySelector('[data-u]');
    if (i > a || i > b || i < 0) { el.textContent = 'La intersección no puede ser más grande que A ni que B.'; return; }
    el.textContent = `|A ∪ B| = ${a} + ${b} − ${i} = ${a + b - i}. Restas la intersección porque si no, la cuentas dos veces.`;
  };
  raiz.querySelectorAll('[data-a],[data-b],[data-i]').forEach((el) => el.addEventListener('input', union));
  union();
  return () => {};
}
