import { lecturas, video } from '../lib/recursos.js';

export function tema(datos, clavesLectura, claveVideo) {
  return {
    diagrama: null,
    codigo: null,
    puente: '',
    ...datos,
    lecturas: lecturas(...(datos.lecturas || clavesLectura)),
    video: video(datos.video || claveVideo),
  };
}

export function materia(meta, unidades) {
  return {
    puente: '',
    ...meta,
    unidades: unidades.map((unidad, indice) => ({
      numero: indice + 1,
      titulo: unidad.titulo,
      temas: unidad.temas.map((item) => tema(item, meta.lecturas, meta.video)),
    })),
  };
}
