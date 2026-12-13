import datos from './mas.json' with { type: 'json' };
import { materia } from './forma.js';
import { b } from './breve.js';

export const materias = datos.map((item) => materia({
  id: item.id,
  semestre: item.semestre,
  nombre: item.nombre,
  resumen: item.resumen,
  wikipedia: item.wikipedia,
  herramienta: item.herramienta,
  horas: item.horas,
  lecturas: item.lecturas,
  video: item.video,
  puente: item.puente || '',
}, item.unidades.map((unidad) => ({
  titulo: unidad.titulo,
  temas: unidad.temas.map((tema) => b(
    tema.id,
    tema.titulo,
    tema.pasos,
    tema.ejemplo,
    tema.pregunta,
    {
      glosario: tema.glosario,
      errores: tema.errores,
      codigo: tema.codigo || null,
      diagrama: tema.diagrama || null,
      video: tema.video,
    },
  )),
}))));
