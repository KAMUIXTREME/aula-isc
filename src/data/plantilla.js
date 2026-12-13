const p = (titulo, texto) => ({ titulo, texto });
const g = (termino, definicion) => ({ termino, definicion });
const e = (mal, bien, porque) => ({ mal, bien, porque });
const c = (frente, reverso) => ({ frente, reverso });

export function t(id, titulo, objetivos, pasos, ejemplo, resumen, glosario, errores, tarjetas, pregunta, extra = {}) {
  return {
    id,
    titulo,
    objetivos,
    pasos: pasos.map(([a, b]) => p(a, b)),
    ejemplo: { titulo: ejemplo[0], enunciado: ejemplo[1], pasos: ejemplo[2], resultado: ejemplo[3] },
    resumen,
    glosario: glosario.map(([a, b]) => g(a, b)),
    errores: errores.map(([a, b, d]) => e(a, b, d)),
    tarjetas: tarjetas.map(([a, b]) => c(a, b)),
    pregunta,
    codigo: extra.codigo || null,
    diagrama: extra.diagrama || null,
    puente: extra.puente || '',
    video: extra.video,
    lecturas: extra.lecturas,
  };
}
