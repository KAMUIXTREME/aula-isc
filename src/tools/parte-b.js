import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import { cssVar, prepararLienzo } from './util-dom.js';

let sqlListo;
function obtenerSql() {
  if (!sqlListo) sqlListo = initSqlJs({ locateFile: () => wasmUrl });
  return sqlListo;
}

const ESQUEMA = `
CREATE TABLE alumno (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, promedio REAL);
CREATE TABLE materia (clave TEXT PRIMARY KEY, nombre TEXT, creditos INTEGER);
CREATE TABLE inscripcion (id_alumno INTEGER, clave TEXT, calificacion INTEGER);
INSERT INTO alumno VALUES (1,'Carlos','Puebla',9.4),(2,'Mariana','Puebla',8.1),(3,'Luis','CDMX',7.5),(4,'Fernanda','Guadalajara',9.8),(5,'Diego','Monterrey',6.4),(6,'Ana','CDMX',8.8),(7,'Sofía','Puebla',7.2),(8,'Mateo','Monterrey',9.0);
INSERT INTO materia VALUES ('ISC101','Algoritmos',6),('ISC201','Bases de datos',6),('MAT101','Cálculo',8);
INSERT INTO inscripcion VALUES (1,'ISC101',95),(1,'MAT101',88),(2,'ISC101',81),(4,'ISC201',98),(6,'ISC101',90),(8,'MAT101',92);
`;

export function montarSql(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>SQLite corre en tu navegador con sql.js. La base de práctica tiene alumno, materia e inscripcion. Se reinicia si recargas la herramienta.</p>
      <textarea data-sql rows="5" aria-label="Consulta SQL">SELECT nombre, ciudad, promedio FROM alumno WHERE promedio >= 9 ORDER BY nombre;</textarea>
      <div class="controles">
        <button type="button" class="boton" data-acc="run">Ejecutar</button>
        <button type="button" class="boton secundario" data-acc="reto">Comprobar reto</button>
      </div>
      <label class="campo">Reto <select data-reto>
        <option value="puebla">Nombres de quien vive en Puebla</option>
        <option value="nueve">Cuántos alumnos tienen promedio de al menos 9</option>
        <option value="join">Nombre y calificación de quienes cursan ISC101</option>
      </select></label>
      <div data-msg class="aviso"></div>
      <div data-tabla></div>
    </div>`;
  let db;
  const msg = (t) => { raiz.querySelector('[data-msg]').textContent = t; };
  obtenerSql().then((SQL) => {
    db = new SQL.Database();
    db.run(ESQUEMA);
    msg('Base lista. Hay 8 alumnos.');
  }).catch(() => msg('No se pudo cargar SQLite en este navegador.'));
  const pintar = (res) => {
    if (!res.length) { raiz.querySelector('[data-tabla]').innerHTML = '<p>La consulta no devolvió una tabla.</p>'; return; }
    const tabla = res[res.length - 1];
    raiz.querySelector('[data-tabla]').innerHTML = `<div class="tabla-wrap"><table><thead><tr>${tabla.columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${tabla.values.map((fila) => `<tr>${fila.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return tabla;
  };
  raiz.querySelector('[data-acc="run"]').addEventListener('click', () => {
    if (!db) return;
    try {
      const res = db.exec(raiz.querySelector('[data-sql]').value);
      pintar(res);
      msg(res.length ? 'Consulta ejecutada.' : 'Se ejecutó, sin filas de resultado.');
    } catch (e) {
      msg(e.message);
    }
  });
  raiz.querySelector('[data-acc="reto"]').addEventListener('click', () => {
    if (!db) return;
    const reto = raiz.querySelector('[data-reto]').value;
    try {
      const res = db.exec(raiz.querySelector('[data-sql]').value);
      const tabla = pintar(res);
      if (!tabla) { msg('Ese reto necesita un SELECT.'); return; }
      const col = tabla.columns.map((c) => c.toLowerCase());
      const vals = tabla.values;
      let ok = false;
      if (reto === 'puebla') {
        const i = col.indexOf('nombre');
        const nombres = (i >= 0 ? vals.map((r) => r[i]) : vals.map((r) => r[0])).map(String).sort();
        ok = nombres.join(',') === ['Carlos', 'Mariana', 'Sofía'].sort().join(',');
      } else if (reto === 'nueve') {
        ok = vals.length === 1 && Number(vals[0][0]) === 3;
      } else {
        const nombres = vals.map((r) => String(r[0])).sort();
        ok = nombres.join(',') === ['Ana', 'Carlos', 'Mariana'].sort().join(',') && vals.every((r) => r.length >= 2);
      }
      msg(ok ? 'El resultado coincide con el reto.' : 'Todavía no coincide. Revisa el WHERE o las columnas.');
    } catch (e) {
      msg(e.message);
    }
  });
  return () => { if (db) db.close(); };
}

export function montarEdo(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Método de Euler: y siguiente = y + h · f(x, y). Aquí f depende solo de y o de x, según el preset.</p>
      <div class="fila">
        <label class="campo">Ecuación <select data-modo>
          <option value="y">y' = 0.4 y</option>
          <option value="enf">y' = 0.2 (20 − y)</option>
          <option value="x">y' = x</option>
        </select></label>
        <label class="campo">y(0) <input data-y type="number" value="2" /></label>
        <label class="campo">h <input data-h type="number" value="0.5" step="0.1" /></label>
        <label class="campo">pasos <input data-n type="number" value="6" min="1" max="20" /></label>
      </div>
      <canvas class="lienzo" data-cv data-alto="220"></canvas>
      <div data-tabla></div>
    </div>`;
  const correr = () => {
    const modo = raiz.querySelector('[data-modo]').value;
    const h = Number(raiz.querySelector('[data-h]').value) || 0.5;
    const n = Math.min(20, Number(raiz.querySelector('[data-n]').value) || 1);
    let x = 0;
    let y = Number(raiz.querySelector('[data-y]').value);
    const f = (xx, yy) => (modo === 'y' ? 0.4 * yy : modo === 'enf' ? 0.2 * (20 - yy) : xx);
    const exacta = (xx) => {
      if (modo === 'y') return Number(raiz.querySelector('[data-y]').value) * Math.exp(0.4 * xx);
      if (modo === 'enf') {
        const y0 = Number(raiz.querySelector('[data-y]').value);
        return 20 + (y0 - 20) * Math.exp(-0.2 * xx);
      }
      return Number(raiz.querySelector('[data-y]').value) + (xx * xx) / 2;
    };
    const filas = [[0, y, exacta(0)]];
    for (let i = 0; i < n; i++) {
      y = y + h * f(x, y);
      x += h;
      filas.push([x, y, exacta(x)]);
    }
    raiz.querySelector('[data-tabla]').innerHTML = `<div class="tabla-wrap"><table><thead><tr><th>x</th><th>Euler</th><th>Exacta</th></tr></thead><tbody>${filas.map((r) => `<tr><td>${r[0].toFixed(2)}</td><td>${r[1].toFixed(3)}</td><td>${r[2].toFixed(3)}</td></tr>`).join('')}</tbody></table></div>`;
    const canvas = raiz.querySelector('[data-cv]');
    const { ctx, w, hh } = { ...prepararLienzo(canvas), hh: 0 };
    const alto = prepararLienzo(canvas).h;
    const ys = filas.flatMap((r) => [r[1], r[2]]);
    const min = Math.min(...ys);
    const max = Math.max(...ys);
    const X = (xx) => 30 + (xx / (filas.at(-1)[0] || 1)) * (w - 46);
    const Y = (yy) => 12 + (1 - (yy - min) / (max - min || 1)) * (alto - 28);
    ctx.clearRect(0, 0, w, alto);
    ctx.strokeStyle = cssVar('--faint', '#888');
    ctx.beginPath();
    filas.forEach((r, i) => (i ? ctx.lineTo(X(r[0]), Y(r[2])) : ctx.moveTo(X(r[0]), Y(r[2]))));
    ctx.stroke();
    ctx.strokeStyle = cssVar('--blue', '#0b4fc4');
    ctx.lineWidth = 2;
    ctx.beginPath();
    filas.forEach((r, i) => (i ? ctx.lineTo(X(r[0]), Y(r[1])) : ctx.moveTo(X(r[0]), Y(r[1]))));
    ctx.stroke();
  };
  raiz.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', correr));
  requestAnimationFrame(correr);
  return () => {};
}

export function montarNumerico(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Bisección para f(x) = x² − S. El intervalo inicial debe cambiar de signo.</p>
      <div class="fila">
        <label class="campo">S <input data-s type="number" value="10" /></label>
        <label class="campo">izquierda <input data-izq type="number" value="1" /></label>
        <label class="campo">derecha <input data-der type="number" value="4" /></label>
        <button type="button" class="boton" data-acc="go">Iterar</button>
      </div>
      <div data-out></div>
    </div>`;
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    const S = Number(raiz.querySelector('[data-s]').value);
    let a = Number(raiz.querySelector('[data-izq]').value);
    let b = Number(raiz.querySelector('[data-der]').value);
    const f = (x) => x * x - S;
    const caja = raiz.querySelector('[data-out]');
    if (f(a) * f(b) > 0) { caja.textContent = 'f(izquierda) y f(derecha) tienen el mismo signo. Elige otro intervalo.'; return; }
    const filas = [];
    for (let i = 0; i < 8; i++) {
      const m = (a + b) / 2;
      filas.push(`Paso ${i + 1}: medio ${m.toFixed(5)}, f(medio) = ${f(m).toFixed(5)}.`);
      if (f(a) * f(m) <= 0) b = m;
      else a = m;
    }
    caja.innerHTML = `<div class="aviso">${filas.join('<br/>')}<br/>Intervalo final [${a.toFixed(5)}, ${b.toFixed(5)}]. La raíz de x² = ${S} es ${Math.sqrt(S).toFixed(5)}.</div>`;
  });
  return () => {};
}

function fcfsEspera(rafagas) {
  const espera = [];
  let t = 0;
  rafagas.forEach((r) => { espera.push(t); t += r; });
  return espera;
}
function rrEspera(rafagas, q) {
  const rest = rafagas.slice();
  const cola = rafagas.map((_, i) => i);
  const fin = Array(rafagas.length).fill(0);
  let t = 0;
  const gantt = [];
  while (cola.length) {
    const i = cola.shift();
    const uso = Math.min(q, rest[i]);
    gantt.push({ i, uso });
    rest[i] -= uso;
    t += uso;
    if (rest[i] === 0) fin[i] = t;
    else cola.push(i);
  }
  return { espera: fin.map((f, i) => f - rafagas[i]), gantt };
}

export function montarPlanificador(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Tres procesos llegan al tiempo 0. FCFS respeta el orden P1, P2, P3. SJF corre primero la ráfaga más corta. Round robin usa quantum 2.</p>
      <div class="fila">
        <label class="campo">P1 <input data-p="0" type="number" value="5" min="1" /></label>
        <label class="campo">P2 <input data-p="1" type="number" value="3" min="1" /></label>
        <label class="campo">P3 <input data-p="2" type="number" value="4" min="1" /></label>
        <button type="button" class="boton" data-acc="go">Calcular</button>
      </div>
      <div data-out></div>
      <h3>Memoria: reemplazo FIFO</h3>
      <div class="fila">
        <label class="campo">Marcos <input data-marcos type="number" value="3" min="1" max="5" /></label>
        <label class="campo">Referencias <input data-refs value="1 2 3 1 4 2" /></label>
      </div>
      <div data-mem></div>
    </div>`;
  const correr = () => {
    const r = [...raiz.querySelectorAll('[data-p]')].map((el) => Math.max(1, Number(el.value) || 1));
    const e1 = fcfsEspera(r);
    const ordenSjf = r.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
    const e2bruto = fcfsEspera(ordenSjf.map((p) => p.v));
    const e2 = Array(3);
    ordenSjf.forEach((p, k) => { e2[p.i] = e2bruto[k]; });
    const rr = rrEspera(r, 2);
    const prom = (arr) => (arr.reduce((s, n) => s + n, 0) / arr.length).toFixed(2);
    const colores = ['#0b4fc4', '#101114', '#5e6878'];
    const total = rr.gantt.reduce((s, g) => s + g.uso, 0);
    raiz.querySelector('[data-out]').innerHTML = `
      <p>Espera FCFS: ${e1.join(', ')}. Promedio ${prom(e1)}.</p>
      <p>Espera SJF: ${e2.join(', ')}. Promedio ${prom(e2)}. Orden de ejecución: ${ordenSjf.map((p) => `P${p.i + 1}`).join(' → ')}.</p>
      <p>Espera Round Robin q=2: ${rr.espera.join(', ')}. Promedio ${prom(rr.espera)}.</p>
      <div class="gantt">${rr.gantt.map((g) => `<span style="width:${(g.uso / total) * 100}%;background:${colores[g.i]}">P${g.i + 1}</span>`).join('')}</div>`;
    const refs = raiz.querySelector('[data-refs]').value.split(/\s+/).map(Number).filter((n) => Number.isFinite(n));
    const marcos = Math.max(1, Number(raiz.querySelector('[data-marcos]').value) || 1);
    const mem = [];
    let fallos = 0;
    const lineas = refs.map((pag) => {
      if (mem.includes(pag)) return `${pag}: acierto. Marcos [${mem.join(', ')}]`;
      fallos += 1;
      if (mem.length < marcos) mem.push(pag);
      else { mem.shift(); mem.push(pag); }
      return `${pag}: fallo. Marcos [${mem.join(', ')}]`;
    });
    raiz.querySelector('[data-mem]').innerHTML = `<div class="aviso">${lineas.join('<br/>')}<br/>Fallos de página: ${fallos}.</div>`;
  };
  raiz.querySelector('[data-acc="go"]').addEventListener('click', correr);
  raiz.querySelectorAll('input').forEach((el) => el.addEventListener('change', correr));
  correr();
  return () => {};
}

function ipNum(oct) { return (((oct[0] * 256 + oct[1]) * 256 + oct[2]) * 256 + oct[3]) >>> 0; }
function numIp(n) { return [24, 16, 8, 0].map((d) => (n >>> d) & 255).join('.'); }

export function montarSubredes(raiz) {
  const capas = [
    ['Física', 'bits y señal', 'cable, radio, hub'],
    ['Enlace de datos', 'tramas y MAC', 'switch'],
    ['Red', 'paquetes IP y ruta', 'router'],
    ['Transporte', 'puertos, TCP y UDP', 'el sistema operativo'],
    ['Sesión', 'diálogo entre aplicaciones', 'coordinación del intercambio'],
    ['Presentación', 'formato y cifrado de la representación', 'codificación'],
    ['Aplicación', 'HTTP, DNS, SMTP', 'navegador, servidor'],
  ];
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="fila">
        <label class="campo">IPv4 <input data-ip value="192.168.10.37" /></label>
        <label class="campo">Prefijo <input data-pre type="number" value="26" min="0" max="32" /></label>
        <button type="button" class="boton" data-acc="ip">Calcular</button>
      </div>
      <div data-ip4 class="aviso"></div>
      <h3>IPv6</h3>
      <label class="campo">Ocho hextetas <input data-v6 value="2001:0db8:0000:0001:0000:0000:0000:00ab" /></label>
      <p data-v6o></p>
      <h3>Modelo OSI</h3>
      <div class="rejilla">${capas.map((c, i) => `<button type="button" class="tarjeta" data-capa="${i}"><strong>${c[0]}</strong><span class="nota">${c[1]}</span></button>`).join('')}</div>
      <p data-capa></p>
    </div>`;
  const calc = () => {
    const partes = raiz.querySelector('[data-ip]').value.split('.').map(Number);
    const pre = Number(raiz.querySelector('[data-pre]').value);
    const caja = raiz.querySelector('[data-ip4]');
    if (partes.length !== 4 || partes.some((n) => !Number.isInteger(n) || n < 0 || n > 255) || pre < 0 || pre > 32) {
      caja.textContent = 'Escribe cuatro octetos de 0 a 255 y un prefijo de 0 a 32.';
      return;
    }
    const mascara = pre === 0 ? 0 : (0xffffffff << (32 - pre)) >>> 0;
    const ip = ipNum(partes);
    const red = (ip & mascara) >>> 0;
    const broadcast = (red | (~mascara >>> 0)) >>> 0;
    const hosts = pre >= 31 ? (pre === 31 ? 2 : 1) : 2 ** (32 - pre) - 2;
    caja.innerHTML = `Máscara ${numIp(mascara)}.<br/>Red ${numIp(red)}.<br/>Difusión ${numIp(broadcast)}.<br/>Hosts utilizables: ${hosts}${pre >= 31 ? ' (en /31 y /32 la cuenta clásica de “restar 2” no aplica igual).' : '.'}`;
  };
  raiz.querySelector('[data-acc="ip"]').addEventListener('click', calc);
  raiz.querySelector('[data-v6]').addEventListener('input', () => {
    const grupos = raiz.querySelector('[data-v6]').value.split(':').filter(Boolean);
    const el = raiz.querySelector('[data-v6o]');
    if (grupos.length < 4) { el.textContent = 'Necesito al menos las cuatro primeras hextetas para un /64.'; return; }
    el.textContent = `En una red /64 el prefijo son las primeras cuatro hextetas: ${grupos.slice(0, 4).join(':')}::/64.`;
  });
  raiz.querySelectorAll('[data-capa]').forEach((btn) => btn.addEventListener('click', () => {
    const c = capas[Number(btn.dataset.capa)];
    raiz.querySelector('[data-capa]').textContent = `${c[0]}: ${c[1]}. Ejemplo de equipo o protocolo: ${c[2]}.`;
  }));
  calc();
  raiz.querySelector('[data-v6]').dispatchEvent(new Event('input'));
  return () => {};
}

export function montarAutomatas(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>AFD de cadenas binarias que terminan en 1. q0 inicio, q1 único estado final. Un 0 te deja quieto; un 1 te cambia de estado.</p>
      <div class="fila">
        <label class="campo">Cadena <input data-c value="01011" /></label>
        <button type="button" class="boton" data-acc="go">Simular</button>
      </div>
      <div data-out class="aviso"></div>
    </div>`;
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    const cadena = raiz.querySelector('[data-c]').value.trim();
    if (!/^[01]+$/.test(cadena)) { raiz.querySelector('[data-out]').textContent = 'Usa solo 0 y 1.'; return; }
    let q = 0;
    const lineas = [`Empiezas en q${q}.`];
    for (const bit of cadena) {
      const antes = q;
      if (bit === '1') q = 1 - q;
      lineas.push(`Lees ${bit} en q${antes} → q${q}.`);
    }
    lineas.push(q === 1 ? 'Terminas en q1: la cadena se acepta.' : 'Terminas en q0: la cadena se rechaza.');
    raiz.querySelector('[data-out]').innerHTML = lineas.join('<br/>');
  });
  return () => {};
}

export function montarIa(raiz) {
  const muros = new Set(['1,2', '2,2', '3,2', '3,3']);
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Cuadrícula 6×4. El inicio es (0,0) y la meta es (5,3). Las celdas grises son muro. BFS encuentra el camino más corto en pasos.</p>
      <canvas class="lienzo" data-cv data-alto="220"></canvas>
      <button type="button" class="boton" data-acc="go">Buscar en anchura</button>
      <p data-out></p>
    </div>`;
  let camino = [];
  const dibujar = () => {
    const canvas = raiz.querySelector('[data-cv]');
    const { ctx, w, h } = prepararLienzo(canvas);
    const cw = w / 6;
    const ch = h / 4;
    ctx.clearRect(0, 0, w, h);
    for (let x = 0; x < 6; x++) {
      for (let y = 0; y < 4; y++) {
        ctx.fillStyle = muros.has(`${x},${y}`) ? cssVar('--ink', '#111') : cssVar('--elev', '#fff');
        ctx.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
        ctx.strokeStyle = cssVar('--line', '#ddd');
        ctx.strokeRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
      }
    }
    camino.forEach(([x, y], i) => {
      ctx.fillStyle = cssVar('--blue', '#0b4fc4');
      ctx.globalAlpha = 0.35 + (i / camino.length) * 0.65;
      ctx.fillRect(x * cw + 8, y * ch + 8, cw - 16, ch - 16);
      ctx.globalAlpha = 1;
    });
  };
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    const q = [[0, 0]];
    const visto = new Set(['0,0']);
    const padre = new Map();
    const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    let meta = null;
    while (q.length) {
      const [x, y] = q.shift();
      if (x === 5 && y === 3) { meta = [x, y]; break; }
      dirs.forEach(([dx, dy]) => {
        const nx = x + dx;
        const ny = y + dy;
        const clave = `${nx},${ny}`;
        if (nx < 0 || ny < 0 || nx > 5 || ny > 3 || muros.has(clave) || visto.has(clave)) return;
        visto.add(clave);
        padre.set(clave, [x, y]);
        q.push([nx, ny]);
      });
    }
    camino = [];
    if (meta) {
      let cur = meta;
      while (cur) { camino.push(cur); cur = padre.get(cur.join(',')); }
      camino.reverse();
    }
    raiz.querySelector('[data-out]').textContent = meta ? `Camino de ${camino.length - 1} pasos: ${camino.map((p) => `(${p[0]},${p[1]})`).join(' → ')}.` : 'No hay camino.';
    dibujar();
  });
  requestAnimationFrame(dibujar);
  return () => {};
}

export function montarRegresion(raiz) {
  const puntos = [[1, 2], [2, 2.8], [3, 3.6], [4, 5]];
  let anim = 0;
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Haz clic en la gráfica para agregar un punto. El descenso de gradiente ajusta y = mx + b.</p>
      <canvas class="lienzo" data-cv></canvas>
      <button type="button" class="boton" data-acc="go">Entrenar</button>
      <button type="button" class="boton secundario" data-acc="limpiar">Reiniciar puntos</button>
      <p data-out></p>
    </div>`;
  let m = 0;
  let b = 0;
  const dibujar = () => {
    const canvas = raiz.querySelector('[data-cv]');
    const { ctx, w, h } = prepararLienzo(canvas);
    ctx.clearRect(0, 0, w, h);
    const X = (x) => 30 + (x / 6) * (w - 50);
    const Y = (y) => h - 24 - (y / 8) * (h - 40);
    ctx.strokeStyle = cssVar('--line', '#ddd');
    ctx.strokeRect(30, 12, w - 50, h - 36);
    ctx.strokeStyle = cssVar('--blue', '#0b4fc4');
    ctx.beginPath();
    ctx.moveTo(X(0), Y(b));
    ctx.lineTo(X(6), Y(m * 6 + b));
    ctx.stroke();
    ctx.fillStyle = cssVar('--ink', '#111');
    puntos.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(X(x), Y(y), 4, 0, Math.PI * 2); ctx.fill(); });
  };
  raiz.querySelector('[data-cv]').addEventListener('click', (ev) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const x = ((ev.clientX - rect.left - 30) / (rect.width - 50)) * 6;
    const y = (1 - (ev.clientY - rect.top - 12) / (rect.height - 36)) * 8;
    if (x >= 0 && x <= 6 && y >= 0 && y <= 8) puntos.push([x, y]);
    dibujar();
  });
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    cancelAnimationFrame(anim);
    const paso = () => {
      let gm = 0;
      let gb = 0;
      puntos.forEach(([x, y]) => {
        const err = (m * x + b) - y;
        gm += err * x;
        gb += err;
      });
      m -= 0.02 * gm / puntos.length;
      b -= 0.02 * gb / puntos.length;
      const perdida = puntos.reduce((s, [x, y]) => s + ((m * x + b) - y) ** 2, 0) / puntos.length;
      raiz.querySelector('[data-out]').textContent = `m ≈ ${m.toFixed(3)}, b ≈ ${b.toFixed(3)}, error cuadrático medio ≈ ${perdida.toFixed(3)}.`;
      dibujar();
      if (perdida > 0.02) anim = requestAnimationFrame(paso);
    };
    anim = requestAnimationFrame(paso);
  });
  raiz.querySelector('[data-acc="limpiar"]').addEventListener('click', () => { puntos.splice(0, puntos.length, [1, 2], [2, 3], [3, 4]); m = 0; b = 0; dibujar(); });
  requestAnimationFrame(dibujar);
  return () => cancelAnimationFrame(anim);
}

export function montarVision(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>La imagen de práctica son figuras. Cada filtro recorre píxeles: eso es lo que hace un programa de visión antes de reconocer nada.</p>
      <canvas class="lienzo" data-cv data-alto="220"></canvas>
      <div class="controles">
        <button type="button" class="boton secundario" data-f="original">Original</button>
        <button type="button" class="boton secundario" data-f="gris">Escala de grises</button>
        <button type="button" class="boton secundario" data-f="umbral">Umbral</button>
        <button type="button" class="boton secundario" data-f="blur">Desenfoque</button>
      </div>
      <p class="nota" data-nota></p>
    </div>`;
  const canvas = raiz.querySelector('[data-cv]');
  const original = () => {
    const { ctx, w, h } = prepararLienzo(canvas);
    ctx.fillStyle = '#f4f6f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0b4fc4';
    ctx.fillRect(40, 40, 120, 80);
    ctx.beginPath();
    ctx.arc(260, 110, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#101114';
    ctx.fillRect(340, 50, 40, 120);
  };
  const aplicar = (tipo) => {
    original();
    if (tipo === 'original') { raiz.querySelector('[data-nota]').textContent = 'Imagen base, sin filtro.'; return; }
    const ctx = canvas.getContext('2d');
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = img.data;
    const w = img.width;
    const h = img.height;
    const copia = new Uint8ClampedArray(d);
    const idx = (x, y) => (y * w + x) * 4;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = idx(x, y);
        if (tipo === 'gris' || tipo === 'umbral') {
          const g = copia[i] * 0.2126 + copia[i + 1] * 0.7152 + copia[i + 2] * 0.0722;
          const v = tipo === 'umbral' ? (g > 140 ? 255 : 0) : g;
          d[i] = d[i + 1] = d[i + 2] = v;
        } else if (x > 0 && y > 0 && x < w - 1 && y < h - 1) {
          for (let c = 0; c < 3; c++) {
            let s = 0;
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += copia[idx(x + dx, y + dy) + c];
            d[i + c] = s / 9;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    const notas = { gris: 'Gris = 0.2126 R + 0.7152 G + 0.0722 B.', umbral: 'Si el gris pasa de 140, el píxel se vuelve blanco; si no, negro.', blur: 'Cada canal se sustituye por el promedio de sus 8 vecinos y él mismo.' };
    raiz.querySelector('[data-nota]').textContent = notas[tipo];
  };
  raiz.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => aplicar(b.dataset.f)));
  requestAnimationFrame(() => aplicar('original'));
  return () => {};
}

export function montarMapReduce(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Map toma cada palabra y emite (palabra, 1). Shuffle las junta. Reduce las suma. Así cuentan los trabajos de datos masivos, solo que en muchas máquinas.</p>
      <textarea data-t rows="3">la red la red y la nube</textarea>
      <button type="button" class="boton" data-acc="go">Contar</button>
      <div data-out></div>
    </div>`;
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    const palabras = raiz.querySelector('[data-t]').value.toLowerCase().split(/\s+/).filter(Boolean);
    const mapa = palabras.map((p) => `(${p}, 1)`);
    const grupos = new Map();
    palabras.forEach((p) => grupos.set(p, (grupos.get(p) || 0) + 1));
    raiz.querySelector('[data-out]').innerHTML = `<div class="aviso"><div><strong>Map.</strong> ${mapa.join(' ')}</div><div><strong>Reduce.</strong> ${[...grupos.entries()].map(([k, v]) => `${k}: ${v}`).join(' · ')}</div></div>`;
  });
  return () => {};
}

export function montarDevops(raiz) {
  const etapas = ['Confirmar', 'Construir', 'Probar', 'Desplegar'];
  let timer = 0;
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Un pipeline se detiene en la primera etapa que falla. Arreglar la prueba es parte del trabajo, no un trámite.</p>
      <label><input type="checkbox" data-falla /> Simular que la prueba falla</label>
      <button type="button" class="boton" data-acc="go">Correr pipeline</button>
      <div class="rejilla" data-etapas>${etapas.map((e) => `<article class="tarjeta" data-e="${e}"><h3>${e}</h3><p class="nota">en espera</p></article>`).join('')}</div>
    </div>`;
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    clearInterval(timer);
    const falla = raiz.querySelector('[data-falla]').checked;
    let i = 0;
    raiz.querySelectorAll('[data-e]').forEach((n) => { n.querySelector('p').textContent = 'en espera'; });
    timer = setInterval(() => {
      if (i >= etapas.length) { clearInterval(timer); return; }
      const nombre = etapas[i];
      const nodo = raiz.querySelector(`[data-e="${nombre}"] p`);
      if (falla && nombre === 'Probar') {
        nodo.textContent = 'falló. El despliegue no corre.';
        clearInterval(timer);
        return;
      }
      nodo.textContent = 'listo';
      i += 1;
    }, 500);
  });
  return () => clearInterval(timer);
}

export function montarJuego(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Un ciclo de juego repite: leer entrada, actualizar, dibujar. Mueve la paleta con el mouse sobre el lienzo.</p>
      <canvas class="lienzo" data-cv data-alto="240"></canvas>
      <p data-out>Puntos: 0</p>
    </div>`;
  const canvas = raiz.querySelector('[data-cv]');
  let paleta = 140;
  let x = 80;
  let y = 40;
  let vx = 2.2;
  let vy = 2;
  let puntos = 0;
  let vivo = true;
  let frame = 0;
  canvas.addEventListener('pointermove', (ev) => {
    const r = canvas.getBoundingClientRect();
    paleta = ev.clientX - r.left - 35;
  });
  const loop = () => {
    if (!vivo) return;
    const { ctx, w, h } = prepararLienzo(canvas);
    x += vx; y += vy;
    if (x < 8 || x > w - 8) vx *= -1;
    if (y < 8) vy *= -1;
    if (y > h - 18 && x > paleta && x < paleta + 70) { vy = -Math.abs(vy); puntos += 1; }
    else if (y > h) { y = 40; vy = Math.abs(vy); puntos = Math.max(0, puntos - 1); }
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = cssVar('--blue', '#0b4fc4');
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(paleta, h - 16, 70, 8);
    raiz.querySelector('[data-out]').textContent = `Puntos: ${puntos}. Cada rebote en la paleta suma uno.`;
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);
  return () => { vivo = false; cancelAnimationFrame(frame); };
}

export function montarSeguridad(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <h3>Efecto de avalancha con SHA-256</h3>
      <label class="campo">Texto <input data-t value="aula-isc" /></label>
      <p class="mono" data-hash></p>
      <h3>Frase de acceso</h3>
      <label class="campo">Escríbela aquí. No sale de esta página. <input data-p type="password" autocomplete="off" /></label>
      <p data-fuerza></p>
      <h3>César de estudio</h3>
      <div class="fila">
        <label class="campo">Texto <input data-c value="red" /></label>
        <label class="campo">Desplazamiento <input data-k type="number" value="3" /></label>
        <button type="button" class="boton secundario" data-acc="cesar">Cifrar</button>
      </div>
      <p data-cesar></p>
      <p class="nota">César se enseña para entender la idea de sustitución. No protege nada real. Para datos de verdad se usa un algoritmo actual y una frase larga.</p>
    </div>`;
  const hash = async () => {
    const texto = raiz.querySelector('[data-t]').value;
    const datos = new TextEncoder().encode(texto);
    const buf = await crypto.subtle.digest('SHA-256', datos);
    const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
    const cambiada = `${texto.slice(0, -1)}${texto.slice(-1) === 'a' ? 'b' : 'a'}`;
    const buf2 = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(cambiada));
    const hex2 = [...new Uint8Array(buf2)].map((b) => b.toString(16).padStart(2, '0')).join('');
    raiz.querySelector('[data-hash]').textContent = `${texto}: ${hex}\n${cambiada}: ${hex2}`;
  };
  raiz.querySelector('[data-t]').addEventListener('input', hash);
  raiz.querySelector('[data-p]').addEventListener('input', (ev) => {
    const p = ev.target.value;
    const puntos = [p.length >= 14, /[a-z]/.test(p), /[A-Z]/.test(p), /\d/.test(p), /[^\w]/.test(p)].filter(Boolean).length;
    raiz.querySelector('[data-fuerza]').textContent = p ? `Señales locales: ${puntos} de 5. Una frase de varias palabras que solo tú uses suele ganar a una palabra corta con símbolos.` : '';
  });
  raiz.querySelector('[data-acc="cesar"]').addEventListener('click', () => {
    const k = ((Number(raiz.querySelector('[data-k]').value) % 26) + 26) % 26;
    const salida = [...raiz.querySelector('[data-c]').value.toLowerCase()].map((ch) => {
      if (ch < 'a' || ch > 'z') return ch;
      return String.fromCharCode(((ch.charCodeAt(0) - 97 + k) % 26) + 97);
    }).join('');
    raiz.querySelector('[data-cesar]').textContent = `Con desplazamiento ${k}: ${salida}. Para leerlo, resta ${k}.`;
  });
  hash();
  return () => {};
}

export function montarDistribuidos(raiz) {
  let timer = 0;
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Tres nodos se mandan mensajes. La demora es aleatoria: el que se envió primero puede llegar al último. Un reloj de Lamport evita confundir ese orden con el orden causal.</p>
      <button type="button" class="boton" data-acc="go">Enviar tres mensajes</button>
      <div data-out></div>
    </div>`;
  raiz.querySelector('[data-acc="go"]').addEventListener('click', () => {
    clearTimeout(timer);
    const envios = [
      { de: 'A', hacia: 'B', t: 1 },
      { de: 'B', hacia: 'C', t: 2 },
      { de: 'A', hacia: 'C', t: 3 },
    ].map((m) => ({ ...m, demora: 200 + Math.floor(Math.random() * 900) }));
    const caja = raiz.querySelector('[data-out]');
    caja.innerHTML = envios.map((m) => `<div>${m.de} → ${m.hacia} salió en el instante lógico ${m.t}. Demora simulada ${m.demora} ms.</div>`).join('');
    const llegadas = envios.slice().sort((a, b) => a.demora - b.demora);
    timer = setTimeout(() => {
      caja.insertAdjacentHTML('beforeend', `<p>Orden de llegada por la demora: ${llegadas.map((m) => `${m.de}→${m.hacia}`).join(', ')}.</p><p>El reloj de Lamport no usa el reloj de pared: al enviar, el nodo aumenta su contador; al recibir, se queda con el máximo más uno. Así «B contestó a A» no puede quedar fechado antes del mensaje de A.</p>`);
    }, 400);
  });
  return () => clearTimeout(timer);
}

export function montarEmbebidos(raiz) {
  const ciclo = [
    ['verde', 'Los autos avanzan. El peatón espera.', 3],
    ['amarillo', 'Los autos se detienen. No cruces todavía.', 1],
    ['rojo', 'Los autos esperan. El peatón puede cruzar.', 3],
  ];
  let i = 0;
  let quedan = ciclo[0][2];
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Máquina de estados de un semáforo. El estado siguiente depende solo del estado actual y del evento (un tic o el botón del peatón).</p>
      <p><span class="led encendido" data-led></span> <strong data-estado></strong></p>
      <p data-txt></p>
      <div class="controles">
        <button type="button" class="boton" data-acc="tic">Tic del temporizador</button>
        <button type="button" class="boton secundario" data-acc="peaton">Botón de peatón</button>
      </div>
      <pre class="mono">estado = verde
al tic: si se agotó el tiempo, pasar al siguiente
al botón y estado verde: acortar la espera del peatón</pre>
    </div>`;
  const pintar = () => {
    raiz.querySelector('[data-estado]').textContent = `${ciclo[i][0]} · tics restantes ${quedan}`;
    raiz.querySelector('[data-txt]').textContent = ciclo[i][1];
  };
  raiz.querySelector('[data-acc="tic"]').addEventListener('click', () => {
    quedan -= 1;
    if (quedan <= 0) { i = (i + 1) % ciclo.length; quedan = ciclo[i][2]; }
    pintar();
  });
  raiz.querySelector('[data-acc="peaton"]').addEventListener('click', () => {
    if (ciclo[i][0] === 'verde') quedan = 1;
    raiz.querySelector('[data-txt]').textContent = ciclo[i][0] === 'verde' ? 'El botón no salta a rojo de golpe: deja un tic de verde y luego el amarillo.' : ciclo[i][1];
    pintar();
  });
  pintar();
  return () => {};
}

export function montarUsabilidad(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Contraste WCAG. AA para texto normal pide 4.5 : 1.</p>
      <div class="fila">
        <label class="campo">Texto <input data-a type="color" value="#0b4fc4" /></label>
        <label class="campo">Fondo <input data-b type="color" value="#ffffff" /></label>
      </div>
      <p data-muestra style="padding:1rem;border-radius:12px">La ingeniería se lee mejor cuando el texto y el fondo se separan.</p>
      <p data-out></p>
      <h3>Ley de Fitts</h3>
      <p>Haz clic en el objetivo. Un objetivo grande y cercano se apunta antes.</p>
      <button type="button" class="boton" data-acc="fitts">Aparecer objetivo</button>
      <div data-zona style="position:relative;height:160px;border:1px solid var(--line);border-radius:12px;margin-top:0.6rem"></div>
    </div>`;
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [16, 8, 0].map((d) => {
      const s = ((n >> d) & 255) / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    }).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  };
  const pintar = () => {
    const a = raiz.querySelector('[data-a]').value;
    const b = raiz.querySelector('[data-b]').value;
    const muestra = raiz.querySelector('[data-muestra]');
    muestra.style.color = a;
    muestra.style.background = b;
    const l1 = lum(a);
    const l2 = lum(b);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    raiz.querySelector('[data-out]').textContent = `Razón ${ratio.toFixed(2)} : 1. ${ratio >= 4.5 ? 'Pasa AA para texto normal.' : 'No pasa AA para texto normal.'} ${ratio >= 7 ? 'También pasa AAA.' : ''}`;
  };
  raiz.querySelectorAll('[type="color"]').forEach((el) => el.addEventListener('input', pintar));
  let t0 = 0;
  raiz.querySelector('[data-acc="fitts"]').addEventListener('click', () => {
    const zona = raiz.querySelector('[data-zona]');
    zona.innerHTML = '';
    const size = 24 + Math.floor(Math.random() * 48);
    const left = Math.floor(Math.random() * 180);
    const top = Math.floor(Math.random() * 90);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton';
    btn.textContent = 'aquí';
    btn.style.position = 'absolute';
    btn.style.left = `${left}px`;
    btn.style.top = `${top}px`;
    btn.style.width = `${size}px`;
    t0 = performance.now();
    btn.addEventListener('click', () => {
      const dt = performance.now() - t0;
      const dist = Math.hypot(left, top) + 1;
      const id = Math.log2((2 * dist) / size);
      zona.insertAdjacentHTML('beforeend', `<p class="nota">Tiempo ${dt.toFixed(0)} ms. Índice de dificultad log₂(2D/W) ≈ ${id.toFixed(2)} con D≈${dist.toFixed(0)} y W=${size}.</p>`);
    });
    zona.append(btn);
  });
  pintar();
  return () => {};
}

export function montarCajas(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="fila">
        <label class="campo">contenido <input data-c type="number" value="120" /></label>
        <label class="campo">relleno <input data-p type="number" value="16" /></label>
        <label class="campo">borde <input data-b type="number" value="4" /></label>
        <label class="campo">margen <input data-m type="number" value="12" /></label>
        <label class="campo">eje flex <select data-dir><option value="row">fila</option><option value="column">columna</option></select></label>
      </div>
      <div data-vista style="background:var(--blue-soft);padding:8px;border-radius:12px"></div>
      <p data-out></p>
    </div>`;
  const pintar = () => {
    const c = Number(raiz.querySelector('[data-c]').value) || 0;
    const p = Number(raiz.querySelector('[data-p]').value) || 0;
    const b = Number(raiz.querySelector('[data-b]').value) || 0;
    const m = Number(raiz.querySelector('[data-m]').value) || 0;
    const dir = raiz.querySelector('[data-dir]').value;
    raiz.querySelector('[data-vista]').innerHTML = `<div style="display:flex;flex-direction:${dir};gap:8px;background:transparent">
      ${[1, 2, 3].map((n) => `<div style="margin:${m}px;border:${b}px solid var(--ink);padding:${p}px;background:var(--elev)"><div style="width:${dir === 'row' ? c : 80}px;height:${dir === 'column' ? 28 : 40}px;background:var(--blue);color:var(--on-blue);display:grid;place-items:center">${n}</div></div>`).join('')}
    </div>`;
    const total = c + 2 * p + 2 * b + 2 * m;
    raiz.querySelector('[data-out]').textContent = `Ancho horizontal de una caja, de margen a margen: contenido ${c} + relleno ${2 * p} + borde ${2 * b} + margen ${2 * m} = ${total}px. En una pantalla estrecha ese número decide si cabe.`;
  };
  raiz.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', pintar));
  pintar();
  return () => {};
}

export function montarProyectos(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Ruta crítica con cuatro tareas. A y B empiezan juntas. C espera a A. D espera a B y a C. Duración en días.</p>
      <div class="fila">
        <label class="campo">A <input data-t="A" type="number" value="3" min="1" /></label>
        <label class="campo">B <input data-t="B" type="number" value="2" min="1" /></label>
        <label class="campo">C <input data-t="C" type="number" value="4" min="1" /></label>
        <label class="campo">D <input data-t="D" type="number" value="2" min="1" /></label>
      </div>
      <div data-out></div>
    </div>`;
  const calc = () => {
    const d = Object.fromEntries([...raiz.querySelectorAll('[data-t]')].map((el) => [el.dataset.t, Number(el.value) || 1]));
    const es = { A: 0, B: 0, C: d.A, D: Math.max(d.B, d.A + d.C) };
    const ef = { A: d.A, B: d.B, C: es.C + d.C, D: es.D + d.D };
    const fin = ef.D;
    const lf = { D: fin };
    const ls = { D: fin - d.D };
    lf.C = ls.D;
    lf.B = ls.D;
    ls.C = lf.C - d.C;
    ls.B = lf.B - d.B;
    lf.A = ls.C;
    ls.A = lf.A - d.A;
    const holgura = Object.fromEntries(Object.keys(d).map((k) => [k, ls[k] - es[k]]));
    const critica = Object.entries(holgura).filter(([, h]) => Math.abs(h) < 1e-6).map(([k]) => k);
    raiz.querySelector('[data-out]').innerHTML = `<div class="tabla-wrap"><table><thead><tr><th>Tarea</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Holgura</th></tr></thead><tbody>${Object.keys(d).map((k) => `<tr><td>${k}</td><td>${es[k]}</td><td>${ef[k]}</td><td>${ls[k]}</td><td>${lf[k]}</td><td>${holgura[k]}</td></tr>`).join('')}</tbody></table></div><p>Duración del proyecto: ${fin} días. Ruta crítica: ${critica.join(' → ') || 'revisa las duraciones'}. Holgura 0 significa que atrasarla atrasa todo.</p>`;
  };
  raiz.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
  calc();
  return () => {};
}

const LLAVE_KANBAN = 'aula-isc-v1';
export function montarKanban(raiz, estado, guardar) {
  if (!estado.kanban) estado.kanban = [];
  const columnas = [['hacer', 'Por hacer'], ['haciendo', 'En curso'], ['hecho', 'Hecho']];
  const pintar = () => {
    raiz.innerHTML = `
      <div class="panel herramienta">
        <p>Tablero de la práctica profesional. Se guarda en este navegador, junto con tu progreso.</p>
        <div class="fila"><input data-nueva placeholder="Nueva tarjeta" aria-label="Nueva tarjeta" /><button type="button" class="boton" data-acc="add">Agregar</button></div>
        <div class="rejilla">${columnas.map(([id, nombre]) => `<section><h3>${nombre}</h3><div data-col="${id}">${estado.kanban.filter((t) => t.columna === id).map((t) => `<article class="tarjeta"><p>${t.texto}</p><div class="controles">${columnas.filter(([c]) => c !== id).map(([c, n]) => `<button type="button" class="boton secundario" data-mover="${t.id}" data-hacia="${c}">A ${n}</button>`).join('')}</div></article>`).join('') || '<p class="nota">Vacío</p>'}</div></section>`).join('')}</div>
      </div>`;
    raiz.querySelector('[data-acc="add"]').addEventListener('click', () => {
      const texto = raiz.querySelector('[data-nueva]').value.trim();
      if (!texto) return;
      estado.kanban.push({ id: `k${Date.now()}`, texto, columna: 'hacer' });
      guardar();
      pintar();
    });
    raiz.querySelectorAll('[data-mover]').forEach((btn) => btn.addEventListener('click', () => {
      const t = estado.kanban.find((x) => x.id === btn.dataset.mover);
      if (t) t.columna = btn.dataset.hacia;
      guardar();
      pintar();
    }));
  };
  pintar();
  return () => {};
}

export function montarClases(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <div class="fila">
        <label class="campo">Clase base <input data-base value="Cuenta" /></label>
        <label class="campo">Campo <input data-campo value="saldo" /></label>
        <label class="campo">Subclase <input data-sub value="CuentaAhorro" /></label>
        <label class="campo">Valor <input data-valor value="1500" /></label>
      </div>
      <div data-fig class="bloques"></div>
      <p data-out></p>
    </div>`;
  const pintar = () => {
    const base = raiz.querySelector('[data-base]').value || 'Base';
    const sub = raiz.querySelector('[data-sub]').value || 'Sub';
    const campo = raiz.querySelector('[data-campo]').value || 'dato';
    const valor = raiz.querySelector('[data-valor]').value || '0';
    raiz.querySelector('[data-fig]').innerHTML = `
      <article class="bloque"><h4>${base}</h4><p>${campo}</p></article>
      <article class="bloque"><h4>${sub} extiende ${base}</h4><p>hereda ${campo}</p></article>
      <article class="bloque"><h4>objeto</h4><p>${campo} = ${valor}</p></article>`;
    raiz.querySelector('[data-out]').textContent = `El objeto es una ${sub}. Si le pides ${campo} y ${sub} no lo redefine, responde con el campo heredado de ${base}. El valor vive en el objeto, no en la clase: la clase solo describe la forma.`;
  };
  raiz.querySelectorAll('input').forEach((el) => el.addEventListener('input', pintar));
  pintar();
  return () => {};
}

export function montarArgumentacion(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Arma un argumento corto. La conclusión tiene que seguirse de las premisas, no solo sonar convincente.</p>
      <label class="campo">Premisa 1 <input data-p1 value="Todo proceso en ejecución usa memoria." /></label>
      <label class="campo">Premisa 2 <input data-p2 value="Este programa es un proceso en ejecución." /></label>
      <label class="campo">Conclusión <input data-c value="Este programa usa memoria." /></label>
      <button type="button" class="boton" data-acc="ver">Revisar forma</button>
      <div data-out></div>
    </div>`;
  raiz.querySelector('[data-acc="ver"]').addEventListener('click', () => {
    const p1 = raiz.querySelector('[data-p1]').value.trim();
    const p2 = raiz.querySelector('[data-p2]').value.trim();
    const c = raiz.querySelector('[data-c]').value.trim();
    const avisos = [];
    if (p1.length < 12 || p2.length < 12) avisos.push('Cada premisa necesita una oración completa.');
    if (!/[.]$/.test(c) && !c.endsWith('.')) avisos.push('Cierra la conclusión con punto para leerla como oración.');
    const palabrasC = new Set(c.toLowerCase().split(/\W+/).filter((w) => w.length > 4));
    const apoyo = [...palabrasC].filter((w) => `${p1} ${p2}`.toLowerCase().includes(w));
    avisos.push(apoyo.length ? `La conclusión reutiliza términos de las premisas: ${apoyo.slice(0, 4).join(', ')}.` : 'La conclusión no comparte palabras de contenido con las premisas: revisa si de verdad se sigue.');
    raiz.querySelector('[data-out]').innerHTML = `<div class="aviso">${avisos.join('<br/>')}</div>`;
  });
  return () => {};
}

const BANCO_EN = [
  ['arreglo', 'array'], ['bucle', 'loop'], ['pila', 'stack'], ['cola', 'queue'],
  ['compilador', 'compiler'], ['depurar', 'debug'], ['rama', 'branch'], ['solicitud', 'request'],
  ['llave primaria', 'primary key'], ['herencia', 'inheritance'], ['enrutador', 'router'], ['latencia', 'latency'],
];
export function montarIngles(raiz) {
  let actual = BANCO_EN[0];
  const nuevo = () => {
    actual = BANCO_EN[Math.floor(Math.random() * BANCO_EN.length)];
    raiz.querySelector('[data-p]').textContent = `¿Cómo se dice «${actual[0]}» en un texto técnico en inglés?`;
    raiz.querySelector('[data-r]').value = '';
    raiz.querySelector('[data-out]').textContent = '';
  };
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p data-p></p>
      <div class="fila"><input data-r aria-label="Respuesta en inglés" /><button type="button" class="boton" data-acc="ok">Comprobar</button><button type="button" class="boton secundario" data-acc="otro">Otra</button></div>
      <p data-out></p>
    </div>`;
  raiz.querySelector('[data-acc="ok"]').addEventListener('click', () => {
    const bien = raiz.querySelector('[data-r]').value.trim().toLowerCase() === actual[1];
    raiz.querySelector('[data-out]').textContent = bien ? 'Correcto.' : `La forma que vas a ver en la documentación es «${actual[1]}».`;
  });
  raiz.querySelector('[data-acc="otro"]').addEventListener('click', nuevo);
  nuevo();
  return () => {};
}

export function montarEscritura(raiz) {
  raiz.innerHTML = `
    <div class="panel herramienta">
      <p>Un párrafo de ingeniería: idea, evidencia, cierre. No hace falta adornarlo.</p>
      <label class="campo">Oración temática <input data-a value="El identificador del alumno no debe ser su correo." /></label>
      <label class="campo">Evidencia <textarea data-b rows="2">El correo cambia y entonces habría que actualizar cada tabla que lo use como llave.</textarea></label>
      <label class="campo">Cierre <input data-c value="Por eso el esquema usa un id propio." /></label>
      <div class="panel" data-prev></div>
    </div>`;
  const pintar = () => {
    const partes = ['a', 'b', 'c'].map((k) => raiz.querySelector(`[data-${k}]`).value.trim()).filter(Boolean);
    const texto = partes.join(' ');
    const palabras = texto.split(/\s+/).filter(Boolean).length;
    raiz.querySelector('[data-prev]').innerHTML = `<p>${texto}</p><p class="nota">${palabras} palabras. Si pasa de 90, parte la evidencia en el siguiente párrafo.</p>`;
  };
  raiz.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', pintar));
  pintar();
  return () => {};
}

export function montarEtica(raiz) {
  const casos = [
    { t: 'Te pasan la lista de calificaciones para un prototipo y te piden subirla a un repositorio público «para que se vea real».', r: 'Usa datos inventados. Un repositorio público no es un lugar para calificaciones reales, aunque el prototipo sea de clase.' },
    { t: 'El sensor de un proyecto escolar guarda la ubicación de quien lo prueba y el informe no lo dice.', r: 'Dilo en el informe y en la pantalla, y borra las ubicaciones al terminar la prueba. Quien presta sus datos tiene que saber para qué.' },
    { t: 'Una consulta «de práctica» incluye nombres de pacientes que un familiar te reenvió.', r: 'No la uses. Datos de salud no son material de ejercicio, ni aunque ya los tengas en el correo.' },
  ];
  let i = 0;
  raiz.innerHTML = `<div class="panel herramienta"><p data-t></p><button type="button" class="boton" data-acc="ver">Ver una decisión defendible</button><p data-r></p><button type="button" class="boton secundario" data-acc="otro">Otro caso</button></div>`;
  const pintar = () => { raiz.querySelector('[data-t]').textContent = casos[i].t; raiz.querySelector('[data-r]').textContent = ''; };
  raiz.querySelector('[data-acc="ver"]').addEventListener('click', () => { raiz.querySelector('[data-r]').textContent = casos[i].r; });
  raiz.querySelector('[data-acc="otro"]').addEventListener('click', () => { i = (i + 1) % casos.length; pintar(); });
  pintar();
  return () => {};
}

export function montarLinea(raiz) {
  const hitos = [
    ['1936', 'Turing describe una máquina que formaliza el cálculo.'],
    ['1945', 'El informe de von Neumann deja la idea de programa almacenado.'],
    ['1969', 'ARPANET conecta las primeras nodos de lo que será internet.'],
    ['1971', 'México crea el Consejo Nacional de Ciencia y Tecnología.'],
    ['1989', 'Tim Berners-Lee propone la World Wide Web.'],
    ['1994', 'México conecta de forma más amplia el tráfico académico a internet.'],
    ['2007', 'El teléfono de bolsillo vuelve cotidiano el cómputo ubicuo.'],
    ['2022', 'Los modelos de lenguaje entran al trabajo diario de programar.'],
    ['2026', 'Quien estudia sistemas diseña con IA, pero sigue siendo responsable de la prueba, los datos y el fallo.'],
  ];
  raiz.innerHTML = `<div class="panel herramienta"><div class="rejilla">${hitos.map((h, i) => `<button type="button" class="tarjeta" data-i="${i}"><strong>${h[0]}</strong></button>`).join('')}</div><p data-out>${hitos[0][1]}</p></div>`;
  raiz.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => {
    raiz.querySelector('[data-out]').textContent = hitos[Number(b.dataset.i)][1];
  }));
  return () => {};
}

export function montarPortafolio(raiz, estado, guardar) {
  const items = [
    ['readme', 'README que explica cómo correr el proyecto'],
    ['git', 'Historial de Git con mensajes que se entienden'],
    ['demo', 'Demo en línea o video de 2 minutos'],
    ['bitacora', 'Bitácora semanal de lo que hiciste en la práctica'],
    ['privacidad', 'Aviso de qué datos guarda, aunque sea un prototipo'],
  ];
  const pintar = () => {
    raiz.innerHTML = `<div class="panel herramienta"><p>Lista de la práctica. Marca lo que ya puedes enseñar.</p>${items.map(([id, texto]) => `<label class="opciones"><span><input type="checkbox" data-id="${id}" ${estado.portafolio?.[id] ? 'checked' : ''}/> ${texto}</span></label>`).join('')}<p data-n></p></div>`;
    const contar = () => {
      const n = [...raiz.querySelectorAll('[data-id]')].filter((el) => el.checked).length;
      raiz.querySelector('[data-n]').textContent = `${n} de ${items.length}. Cuando estén los cinco, el proyecto se puede enseñar sin explicar de palabra lo que el repositorio ya debería decir.`;
    };
    raiz.querySelectorAll('[data-id]').forEach((el) => el.addEventListener('change', () => {
      estado.portafolio[el.dataset.id] = el.checked;
      guardar();
      contar();
    }));
    contar();
  };
  pintar();
  return () => {};
}

