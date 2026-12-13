import { t } from './plantilla.js';

export function b(id, titulo, pasos, ejemplo, pregunta, extra = {}) {
  const resumen = pasos.map((paso) => paso[1].split('. ')[0].replace(/\.$/, '') + '.');
  const glosario = extra.glosario || [
    [titulo.split(' ')[0], pasos[0][1]],
    ['Ejemplo', ejemplo[3]],
  ];
  const errores = extra.errores || [
    ['Memorizar la fórmula sin el caso', 'Sustituir los números del ejemplo', 'El caso muestra dónde se equivoca el signo o el orden.'],
    ['Pasar al siguiente tema con el resultado sin comprobar', 'Rehacer el ejemplo sin ver la solución', 'Si no sale el mismo resultado, el procedimiento no quedó.'],
  ];
  const tarjetas = extra.tarjetas || [
    [pasos[0][0], pasos[0][1]],
    [`Resultado del ejemplo «${ejemplo[0]}»`, String(ejemplo[3])],
  ];
  return t(
    id,
    titulo,
    extra.objetivos || [pasos[0][0], pasos[1][0]],
    pasos,
    ejemplo,
    resumen,
    glosario,
    errores,
    tarjetas,
    { enunciado: pregunta[0], opciones: pregunta[1], correcta: pregunta[2], explicacion: pregunta[3] },
    extra,
  );
}
