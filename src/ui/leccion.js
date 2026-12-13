import { esc } from '../lib/util.js';
import { BANCO, GUIAS } from '../data/banco.js';
import { EXTRAS } from '../data/extra/index.js';

function armar(materia, unidad, tema, herramienta) {
  const extra = EXTRAS[`${materia.id}/${tema.id}`] || {};
  const intro = [
    BANCO[materia.id] || materia.resumen,
    extra.intro || `En la unidad «${unidad.titulo}», ${tema.titulo} se apoya en esto: ${tema.pasos.map((p) => p.texto).join(' ')}`,
    `El ejemplo «${tema.ejemplo.titulo}» tiene que cerrar en: ${tema.ejemplo.resultado}. Si no te sale sin mirar, el procedimiento no quedó.`,
  ];
  const conceptos = (extra.conceptos || tema.glosario.map((g) => [g.termino, g.definicion])).map(([titulo, texto]) => ({ titulo, texto }));
  const ejemplos = [
    {
      titulo: tema.ejemplo.titulo,
      enunciado: tema.ejemplo.enunciado,
      pasos: tema.ejemplo.pasos,
      resultado: tema.ejemplo.resultado,
      comentario: tema.errores?.[0]
        ? `Cuidado con este caso: ${tema.errores[0].mal}. En su lugar, ${tema.errores[0].bien}. ${tema.errores[0].porque}`
        : '',
    },
    ...(extra.ejemplos || []),
  ];
  if (tema.pregunta) {
    const correcta = tema.pregunta.opciones[tema.pregunta.correcta];
    ejemplos.push({
      titulo: 'La pregunta del tema, resuelta',
      enunciado: tema.pregunta.enunciado,
      pasos: [
        `Las opciones son: ${tema.pregunta.opciones.join('; ')}.`,
        `La que se sostiene es «${correcta}».`,
        tema.pregunta.explicacion,
      ],
      resultado: correcta,
      comentario: 'Úsala después de intentar la autoevaluación. Si solo reconoces la letra, todavía no puedes rehacer el caso.',
    });
  }
  const nombreHerramienta = herramienta?.[0] || 'la herramienta de la materia';
  const pasosHerramienta = GUIAS[materia.herramienta] || [
    `Abre ${nombreHerramienta} desde esta materia o desde Herramientas.`,
    `Reproduce el ejemplo «${tema.ejemplo.titulo}».`,
    'Compara el resultado de la pantalla con el de la página antes de cambiar de tema.',
  ];
  const videoNota = tema.video
    ? `El video de este tema es «${tema.video.titulo}», de ${tema.video.canal}. Míralo con el ejemplo «${tema.ejemplo.titulo}» a la vista y pausa cuando aparezca la idea «${tema.pasos[0].titulo}». Escribe con tus palabras qué tiene que ver con ${tema.titulo}. Al terminar, rehace el ejemplo sin ver la solución: el video no sustituye ese cálculo.`
    : '';
  const lecturas = (tema.lecturas || []).map((l) => ({
    ...l,
    como: `En «${l.titulo}» (${l.autor}) busca el apartado de «${tema.titulo}». Anota una definición y un ejemplo del libro que no sea el de esta página. La liga es la de ${l.autor}; no hace falta inventar otra fuente.`,
  }));
  return { intro, conceptos, ejemplos, nombreHerramienta, pasosHerramienta, videoNota, lecturas, extra };
}

export function partesVoz(materia, unidad, tema, herramienta) {
  const L = armar(materia, unidad, tema, herramienta);
  const partes = [tema.titulo, ...L.intro];
  L.conceptos.forEach((c) => partes.push(`${c.titulo}. ${c.texto}`));
  tema.pasos.forEach((p, i) => {
    partes.push(`${p.titulo}. ${p.texto}`);
    if (L.extra.desarrollo?.[i]) partes.push(L.extra.desarrollo[i]);
  });
  L.ejemplos.forEach((ej) => {
    partes.push(`Ejemplo. ${ej.titulo}. ${ej.enunciado}`);
    ej.pasos.forEach((p) => partes.push(p));
    partes.push(`Resultado. ${ej.resultado}`);
    if (ej.comentario) partes.push(ej.comentario);
  });
  partes.push(`Herramienta. ${L.nombreHerramienta}.`);
  L.pasosHerramienta.forEach((p) => partes.push(p));
  if (L.videoNota) partes.push(L.videoNota);
  L.lecturas.forEach((l) => partes.push(l.como));
  partes.push('Errores comunes.');
  tema.errores.forEach((e) => partes.push(`${e.mal}. Mejor: ${e.bien}. ${e.porque}`));
  partes.push('Resumen.');
  tema.resumen.forEach((r) => partes.push(r));
  return partes;
}

function bloqueEjemplo(ej, indice) {
  return `<article class="ejemplo panel">
    <p class="pildora">Ejemplo ${indice + 1}</p>
    <h3>${esc(ej.titulo)}</h3>
    <p>${esc(ej.enunciado)}</p>
    <ol>${ej.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
    <p><strong>Resultado:</strong> ${esc(ej.resultado)}</p>
    ${ej.comentario ? `<p>${esc(ej.comentario)}</p>` : ''}
  </article>`;
}

export function htmlLeccion({ materia, unidad, tema, herramienta, ejercicioHtml }) {
  const L = armar(materia, unidad, tema, herramienta);
  const pasos = tema.pasos.map((p, i) => `<li class="paso"><span class="paso-num">${i + 1}</span><div><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p>${L.extra.desarrollo?.[i] ? `<p>${esc(L.extra.desarrollo[i])}</p>` : ''}</div></li>`).join('');
  const pregunta = tema.pregunta
    ? `<p>${esc(tema.pregunta.enunciado)}</p><ol class="opciones" type="A">${tema.pregunta.opciones.map((o) => `<li>${esc(o)}</li>`).join('')}</ol><details class="unidad"><summary>Ver la solución</summary><div class="cuerpo-u"><p><strong>${esc(tema.pregunta.opciones[tema.pregunta.correcta])}</strong>. ${esc(tema.pregunta.explicacion)}</p></div></details>`
    : '';
  return `<div class="bloques-leccion">
    <section class="seccion prosa"><h2>Introducción</h2>${L.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
    <section class="seccion"><h2>Qué vas a poder hacer</h2><ul class="lista-simple">${(tema.objetivos || []).map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
    <section class="seccion"><h2>Conceptos clave</h2><div class="concepto-lista">${L.conceptos.map((c) => `<article class="concepto"><h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p></article>`).join('')}</div></section>
    <section class="seccion"><h2>Desarrollo paso a paso</h2><ol class="pasos">${pasos}</ol></section>
    <section class="seccion"><h2>Ejemplos resueltos</h2><div class="ejemplos">${L.ejemplos.map(bloqueEjemplo).join('')}</div></section>
    <section class="seccion"><h2>Cómo usar la herramienta</h2><p>La herramienta de esta materia es <strong>${esc(L.nombreHerramienta)}</strong>${herramienta?.[1] ? `: ${esc(herramienta[1])}` : ''}. Úsala con «${esc(tema.titulo)}», no como un demo suelto.</p><ol class="lista-simple">${L.pasosHerramienta.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></section>
    <section class="seccion"><h2>Guía de estudio: video y lecturas</h2>${L.videoNota ? `<p>${esc(L.videoNota)}</p>` : ''}${tema.video ? `<p>${esc(tema.video.titulo)} · ${esc(tema.video.canal)}</p><div class="video-marco"><iframe src="https://www.youtube-nocookie.com/embed/${esc(tema.video.id)}" title="${esc(tema.video.titulo)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : ''}<ul class="guia-lista">${L.lecturas.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noreferrer">${esc(l.titulo)}</a> · ${esc(l.autor)} · ${esc(l.tipo)}<p>${esc(l.como)}</p></li>`).join('')}</ul></section>
    <section class="seccion errores"><h2>Errores comunes</h2><ul>${tema.errores.map((e) => `<li><span class="mal">${esc(e.mal)}</span> → ${esc(e.bien)}. ${esc(e.porque)}</li>`).join('')}</ul></section>
    <section class="seccion resumen"><h2>Resumen</h2><ul>${tema.resumen.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
    <section class="seccion"><h2>Autoevaluación</h2>${pregunta}${ejercicioHtml}</section>
  </div>`;
}
