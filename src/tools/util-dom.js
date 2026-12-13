export function cssVar(nombre, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();
  return v || fallback;
}

export function prepararLienzo(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(320, rect.width || canvas.clientWidth || 640);
  const h = Number(canvas.dataset.alto || 280);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

export function controles(botones) {
  return `<div class="controles">${botones.map((b) => `<button type="button" class="boton ${b.clase || 'secundario'}" data-acc="${b.id}">${b.texto}</button>`).join('')}</div>`;
}
