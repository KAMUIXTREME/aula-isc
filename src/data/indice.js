import { materias as s1 } from './s1.js';
import { materias as s1b } from './s1b.js';
import { materias as s1c } from './s1c.js';
import { materias as s1d } from './s1d.js';
import { materias as s2 } from './s2.js';
import { materias as s3 } from './s34.js';
import { materias as s4 } from './s4.js';
import { materias as resto } from './resto.js';
import { materias as resto2 } from './resto2.js';
import { normalizar } from '../lib/util.js';

export const PLAN = {
  titulo: 'Ingeniería en Sistemas Computacionales',
  universidad: 'UDLAP',
  fuente: 'https://www.udlap.mx/ofertaacademica/SistemasComputacionales/PlanEstudios',
  materias: [...s1, ...s1b, ...s1c, ...s1d, ...s2, ...s3, ...s4, ...resto, ...resto2],
};

export function materiaPorId(id) {
  return PLAN.materias.find((materia) => materia.id === id) || null;
}

export function temaPorId(materiaId, temaId) {
  const materia = materiaPorId(materiaId);
  if (!materia) return null;
  for (const unidad of materia.unidades) {
    const tema = unidad.temas.find((item) => item.id === temaId);
    if (tema) return { materia, unidad, tema };
  }
  return null;
}

export function vecinos(materiaId, temaId) {
  const lista = [];
  for (const materia of PLAN.materias) {
    for (const unidad of materia.unidades) {
      for (const tema of unidad.temas) lista.push({ materia, unidad, tema });
    }
  }
  const indice = lista.findIndex((item) => item.materia.id === materiaId && item.tema.id === temaId);
  return {
    anterior: indice > 0 ? lista[indice - 1] : null,
    siguiente: indice >= 0 && indice < lista.length - 1 ? lista[indice + 1] : null,
  };
}

export function buscarTemas(consulta) {
  const q = normalizar(consulta);
  if (!q) return [];
  const salida = [];
  for (const materia of PLAN.materias) {
    for (const unidad of materia.unidades) {
      for (const tema of unidad.temas) {
        const bolsa = normalizar([
          tema.titulo,
          materia.nombre,
          unidad.titulo,
          ...(tema.glosario || []).map((g) => g.termino),
          ...(tema.resumen || []),
        ].join(' '));
        if (bolsa.includes(q)) {
          salida.push({
            materiaId: materia.id,
            temaId: tema.id,
            titulo: tema.titulo,
            materia: materia.nombre,
            unidad: unidad.titulo,
            semestre: materia.semestre,
          });
        }
      }
    }
  }
  return salida;
}
