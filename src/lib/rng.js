export function mulberry32(semilla) {
  let a = semilla >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function nuevaSemilla() {
  if (globalThis.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    if (buf[0]) return buf[0];
  }
  return (Date.now() ^ (Math.random() * 0xffffffff)) >>> 0;
}

export function entero(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function elegir(rng, lista) {
  return lista[Math.floor(rng() * lista.length)];
}

export function barajar(rng, lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}
