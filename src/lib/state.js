import { ayerDe, fechaMX, sumarDias } from './util.js';

const CLAVE = 'aula-isc-v1';

function base() {
  return {
    temaVisual: 'sistema',
    voz: 1,
    temas: {},
    racha: { fecha: '', dias: 0, mejor: 0 },
    srs: {},
    llm: { base: 'https://api.openai.com/v1', modelo: 'gpt-4o-mini', clave: '' },
    ultimo: '',
    stats: { intentos: 0, aciertos: 0 },
    examenes: [],
    kanban: [
      { id: 'k1', texto: 'Leer la unidad y resolver un ejercicio', columna: 'hacer' },
      { id: 'k2', texto: 'Repasar tarjetas vencidas', columna: 'hacer' },
    ],
    portafolio: {},
  };
}

export function cargarEstado() {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return base();
    const dato = JSON.parse(crudo);
    return { ...base(), ...dato, racha: { ...base().racha, ...(dato.racha || {}) }, stats: { ...base().stats, ...(dato.stats || {}) }, llm: { ...base().llm, ...(dato.llm || {}) } };
  } catch {
    return base();
  }
}

export function guardarEstado(estado) {
  localStorage.setItem(CLAVE, JSON.stringify(estado));
}

export function aplicarTema(estado) {
  const sistema = globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
  const tema = estado.temaVisual === 'sistema' ? sistema : estado.temaVisual;
  document.documentElement.dataset.tema = tema;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = tema === 'oscuro' ? '#0c0e12' : '#0b4fc4';
}

export function idTema(materiaId, temaId) {
  return `${materiaId}/${temaId}`;
}

export function marcarVisto(estado, materiaId, temaId) {
  const id = idTema(materiaId, temaId);
  const previo = estado.temas[id] || { estado: 'visto', ts: 0 };
  if (previo.estado !== 'dominado') previo.estado = 'visto';
  previo.ts = Date.now();
  estado.temas[id] = previo;
  estado.ultimo = id;
  guardarEstado(estado);
}

export function marcarDominado(estado, materiaId, temaId, valor = true) {
  const id = idTema(materiaId, temaId);
  estado.temas[id] = { estado: valor ? 'dominado' : 'visto', ts: Date.now() };
  estado.ultimo = id;
  if (valor) registrarEstudio(estado);
  guardarEstado(estado);
}

export function registrarEstudio(estado) {
  const hoy = fechaMX();
  if (estado.racha.fecha === hoy) {
    guardarEstado(estado);
    return;
  }
  estado.racha.dias = estado.racha.fecha === ayerDe(hoy) ? estado.racha.dias + 1 : 1;
  estado.racha.fecha = hoy;
  estado.racha.mejor = Math.max(estado.racha.mejor || 0, estado.racha.dias);
  guardarEstado(estado);
}

export function registrarIntento(estado, acierto) {
  estado.stats.intentos += 1;
  if (acierto) {
    estado.stats.aciertos += 1;
    registrarEstudio(estado);
  } else {
    guardarEstado(estado);
  }
}

export function aplicarSM2(tarjeta, calidad) {
  const c = { ef: 2.5, reps: 0, intervalo: 0, ...tarjeta };
  if (calidad < 3) {
    c.reps = 0;
    c.intervalo = 1;
  } else {
    if (c.reps === 0) c.intervalo = 1;
    else if (c.reps === 1) c.intervalo = 6;
    else c.intervalo = Math.max(1, Math.round(c.intervalo * c.ef));
    c.reps += 1;
  }
  const q = calidad;
  c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  c.vence = sumarDias(fechaMX(), c.intervalo);
  return c;
}

export function idTarjeta(materiaId, temaId, indice) {
  return `${materiaId}/${temaId}#${indice}`;
}

export function tarjetasVencidas(plan, estado) {
  const hoy = fechaMX();
  const lista = [];
  for (const materia of plan.materias) {
    for (const unidad of materia.unidades) {
      for (const tema of unidad.temas) {
        (tema.tarjetas || []).forEach((tarjeta, indice) => {
          const id = idTarjeta(materia.id, tema.id, indice);
          const srs = estado.srs[id];
          if (!srs || srs.vence <= hoy) {
            lista.push({ id, materia, tema, tarjeta, srs });
          }
        });
      }
    }
  }
  return lista;
}
