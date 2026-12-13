import { esc } from '../lib/util.js';

export function dibujar(diagrama) {
  if (!diagrama) return '';
  if (diagrama.tipo === 'formula') {
    return `<div class="formula" role="img" aria-label="Fórmulas">${diagrama.lineas.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`;
  }
  if (diagrama.tipo === 'tabla') {
    const head = diagrama.encabezados.map((h) => `<th>${esc(h)}</th>`).join('');
    const body = diagrama.filas.map((fila) => `<tr>${fila.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    return `<div class="tabla-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  if (diagrama.tipo === 'bloques') {
    const partes = (diagrama.partes || []).map((p) => `<article class="bloque"><h4>${esc(p.nombre)}</h4><p>${esc(p.nota)}</p></article>`).join('');
    return `<div class="bloques">${partes}</div>`;
  }
  if (diagrama.tipo === 'flujo') {
    const pasos = diagrama.pasos || [];
    const alto = pasos.length * 78 + 16;
    const cajas = pasos.map((p, i) => {
      const y = 12 + i * 78;
      return `<rect x="40" y="${y}" width="280" height="48" rx="10" class="caja-flujo"/><text x="180" y="${y + 30}" text-anchor="middle" class="texto-flujo">${esc(p)}</text>${i < pasos.length - 1 ? `<line x1="180" y1="${y + 48}" x2="180" y2="${y + 78}" class="flecha"/>` : ''}`;
    }).join('');
    return `<div class="flujo-wrap"><svg viewBox="0 0 360 ${alto}" role="img" aria-label="Diagrama de flujo">${cajas}</svg></div>`;
  }
  if (diagrama.tipo === 'arbol') {
    return arbolSvg(diagrama.raiz);
  }
  return '';
}

function arbolSvg(raiz) {
  const nodos = [];
  function medir(n) {
    if (!n) return 0;
    const izq = medir(n.izq);
    const der = medir(n.der);
    n._w = Math.max(1, izq + der);
    return n._w;
  }
  medir(raiz);
  function poner(n, x, y, ancho) {
    if (!n) return;
    nodos.push({ x, y, v: n.v });
    const izqW = n.izq ? n.izq._w : 0;
    const derW = n.der ? n.der._w : 0;
    const total = Math.max(1, izqW + derW);
    if (n.izq) {
      const nx = x - (ancho * derW) / total / 2 - 8;
      nodos.push({ linea: [x, y, nx, y + 70] });
      poner(n.izq, nx, y + 70, ancho * izqW / total);
    }
    if (n.der) {
      const nx = x + (ancho * izqW) / total / 2 + 8;
      nodos.push({ linea: [x, y, nx, y + 70] });
      poner(n.der, nx, y + 70, ancho * derW / total);
    }
  }
  const ancho = 280;
  poner(raiz, 180, 28, ancho);
  const fondo = nodos.filter((n) => n.linea).map((n) => `<line x1="${n.linea[0]}" y1="${n.linea[1]}" x2="${n.linea[2]}" y2="${n.linea[3]}" class="flecha"/>`).join('');
  const frente = nodos.filter((n) => n.v !== undefined).map((n) => `<circle cx="${n.x}" cy="${n.y}" r="16" class="nodo-arbol"/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle" class="texto-flujo">${esc(n.v)}</text>`).join('');
  const maxY = nodos.reduce((m, n) => Math.max(m, n.y || n.linea?.[3] || 0), 40);
  return `<div class="flujo-wrap"><svg viewBox="0 0 360 ${maxY + 36}" role="img" aria-label="Árbol">${fondo}${frente}</svg></div>`;
}
