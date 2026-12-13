import { PLAN, buscarTemas, materiaPorId, temaPorId, vecinos } from '../data/indice.js';
import { dibujar } from './diagramas.js';
import { resaltar } from './codigo.js';
import { HERRAMIENTAS, montarPorId } from '../tools/indice.js';
import {
  aplicarSM2, aplicarTema, cargarEstado, guardarEstado, idTema,
  marcarDominado, marcarVisto, registrarEstudio, registrarIntento, tarjetasVencidas,
} from '../lib/state.js';
import { esc, normalizar } from '../lib/util.js';
import { crearEjercicioDeMateria, respuestaCorrecta } from '../lib/ejercicios.js';
import { nuevaSemilla } from '../lib/rng.js';
import { lectura } from '../lib/recursos.js';

const estado = cargarEstado();
let limpiarVista = () => {};
let vozActual = null;

function guardar() {
  guardarEstado(estado);
}

function progresoMateria(materia) {
  const temas = materia.unidades.flatMap((u) => u.temas);
  const listos = temas.filter((t) => estado.temas[idTema(materia.id, t.id)]?.estado === 'dominado').length;
  return { listos, total: temas.length, pct: temas.length ? Math.round((listos / temas.length) * 100) : 0 };
}

function progresoGeneral() {
  const temas = PLAN.materias.flatMap((m) => m.unidades.flatMap((u) => u.temas.map((t) => idTema(m.id, t.id))));
  const listos = temas.filter((id) => estado.temas[id]?.estado === 'dominado').length;
  return { listos, total: temas.length, pct: temas.length ? Math.round((listos / temas.length) * 100) : 0 };
}

function plantillaBase() {
  const general = progresoGeneral();
  const semestres = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
    const materias = PLAN.materias.filter((m) => m.semestre === n);
    const links = materias.map((m) => {
      const p = progresoMateria(m);
      const punto = p.listos ? `<i class="punto" title="${p.listos} temas dominados"></i>` : '';
      return `<a href="#/materia/${m.id}" data-nav="materia/${m.id}">${esc(m.nombre)}${punto}</a>`;
    }).join('');
    return `<details class="sem" ${n <= 2 ? 'open' : ''}><summary>Semestre ${n}</summary><div class="sem-materias">${links}</div></details>`;
  }).join('');
  return `
    <a class="saltar" href="#vista">Saltar al contenido</a>
    <header class="barra">
      <button type="button" class="icono-btn menu-movil" data-menu aria-label="Abrir menú">☰</button>
      <a class="marca" href="#/">
        <span class="logo">ISC</span>
        <span><strong>Aula ISC</strong><span>Ingeniería en Sistemas</span></span>
      </a>
      <div class="buscador">
        <label class="sr" for="q">Buscar temas</label>
        <input id="q" type="search" placeholder="Buscar tema, materia o término" autocomplete="off" />
        <div class="resultados" data-resultados hidden></div>
      </div>
      <div class="acciones">
        <a class="boton secundario" href="#/progreso">Progreso ${general.pct}%</a>
        <button type="button" class="icono-btn" data-tema aria-label="Cambiar tema claro u oscuro">◐</button>
      </div>
    </header>
    <div class="velo" data-velo></div>
    <div class="cuerpo">
      <aside class="lateral" data-lateral>
        <nav class="grupo-nav" aria-label="Secciones">
          <a href="#/" data-nav="/">Inicio</a>
          <a href="#/herramientas" data-nav="herramientas">Herramientas</a>
          <a href="#/tarjetas" data-nav="tarjetas">Tarjetas</a>
          <a href="#/progreso" data-nav="progreso">Progreso</a>
          <a href="#/ajustes" data-nav="ajustes">Ajustes</a>
        </nav>
        <nav aria-label="Semestres">${semestres}</nav>
      </aside>
      <main id="vista" class="vista" tabindex="-1"></main>
    </div>`;
}

function marcarActivo() {
  const hash = location.hash.replace(/^#\/?/, '');
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const dest = a.dataset.nav;
    const activo = dest === '/' ? hash === '' : hash === dest || hash.startsWith(`${dest}/`);
    a.classList.toggle('activo', activo);
  });
}

function cerrarMenu() {
  document.querySelector('[data-lateral]')?.classList.remove('abierta');
  document.querySelector('[data-velo]')?.classList.remove('activo');
}

function textoVoz(tema) {
  const partes = [tema.titulo, ...(tema.objetivos || [])];
  tema.pasos.forEach((p) => partes.push(`${p.titulo}. ${p.texto}`));
  if (tema.ejemplo) {
    partes.push(`Ejemplo. ${tema.ejemplo.titulo}. ${tema.ejemplo.enunciado}`);
    tema.ejemplo.pasos.forEach((p) => partes.push(p));
    partes.push(`Resultado. ${tema.ejemplo.resultado}`);
  }
  partes.push('Resumen.');
  tema.resumen.forEach((r) => partes.push(r));
  return partes.join(' ');
}

function hablar(texto) {
  if (!window.speechSynthesis) return false;
  window.speechSynthesis.cancel();
  const frase = new SpeechSynthesisUtterance(texto);
  frase.lang = 'es-MX';
  frase.rate = Number(estado.voz) || 1;
  const voces = window.speechSynthesis.getVoices();
  const voz = voces.find((v) => v.lang === 'es-MX') || voces.find((v) => /^es/i.test(v.lang || ''));
  if (voz) frase.voice = voz;
  vozActual = frase;
  window.speechSynthesis.speak(frase);
  return true;
}

function bloqueEjercicio(materiaId) {
  return `<section class="ejercicio panel" data-ejercicio>
    <h2>Ejercicio nuevo</h2>
    <p class="nota">Cada vez sale otro, con datos distintos. La corrección y el procedimiento están en la página.</p>
    <div data-ej></div>
    <div class="controles">
      <button type="button" class="boton" data-ej-nuevo>Otro ejercicio</button>
      <button type="button" class="boton secundario" data-ej-ia>Generar con mi modelo</button>
      <button type="button" class="boton secundario" data-trivia>Pregunta de Open Trivia</button>
    </div>
    <p class="nota">Open Trivia DB está en inglés (categoría de computación o matemáticas). Si no guardaste una clave de modelo, el generador local sigue funcionando.</p>
  </section>`;
}

function pintarEjercicio(contenedor, ejercicio) {
  const cuerpo = ejercicio.entrada === 'opcion'
    ? `<div class="opciones">${ejercicio.opciones.map((o, i) => `<label><input type="radio" name="op" value="${i}" /> <span>${esc(o)}</span></label>`).join('')}</div>`
    : `<label class="campo">Tu respuesta <input data-resp /></label><p class="nota">${esc(ejercicio.formato || '')}</p>`;
  contenedor.innerHTML = `
    <p style="white-space:pre-wrap">${esc(ejercicio.enunciado)}</p>
    ${cuerpo}
    <div class="controles"><button type="button" class="boton" data-ej-ok>Comprobar</button></div>
    <div data-fb></div>`;
  contenedor.querySelector('[data-ej-ok]').addEventListener('click', () => {
    const entrada = ejercicio.entrada === 'opcion'
      ? contenedor.querySelector('input[name="op"]:checked')?.value
      : contenedor.querySelector('[data-resp]').value;
    if (entrada === undefined || entrada === '') {
      contenedor.querySelector('[data-fb]').innerHTML = '<div class="aviso">Escribe o elige una respuesta.</div>';
      return;
    }
    const bien = respuestaCorrecta(ejercicio, entrada);
    registrarIntento(estado, bien);
    const sol = `<ol>${ejercicio.solucion.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>`;
    contenedor.querySelector('[data-fb]').innerHTML = bien
      ? `<div class="aviso ok"><strong>Correcto.</strong>${sol}</div>`
      : `<div class="aviso mal"><strong>Todavía no.</strong> Pista: ${esc(ejercicio.pista || '')}${sol}</div>`;
  });
}

async function generarConModelo(materia, tema) {
  const { base, modelo, clave } = estado.llm;
  if (!clave) return null;
  const url = `${base.replace(/\/$/, '')}/chat/completions`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${clave}` },
    body: JSON.stringify({
      model: modelo || 'gpt-4o-mini',
      temperature: 0.4,
      messages: [
        { role: 'system', content: 'Eres profesor de Ingeniería en Sistemas en México. Responde solo JSON con las llaves enunciado, formato, respuesta, pista y solucion (arreglo de strings). El ejercicio es de práctica universitaria, con números o datos nuevos, en español de México. No pidas nada ilegal.' },
        { role: 'user', content: `Materia: ${materia.nombre}. Tema: ${tema.titulo}. Un ejercicio de respuesta corta.` },
      ],
    }),
  });
  if (!r.ok) throw new Error(`El modelo respondió ${r.status}.`);
  const data = await r.json();
  const crudo = data.choices?.[0]?.message?.content || '';
  const json = JSON.parse(crudo.replace(/^```json\s*|```$/g, '').trim());
  return {
    entrada: 'texto',
    enunciado: String(json.enunciado || ''),
    formato: String(json.formato || ''),
    respuesta: String(json.respuesta || ''),
    pista: String(json.pista || ''),
    solucion: Array.isArray(json.solucion) ? json.solucion.map(String) : [String(json.solucion || '')],
  };
}

function engancharEjercicio(raiz, materia, tema) {
  const caja = raiz.querySelector('[data-ej]');
  if (!caja) return;
  let semilla = nuevaSemilla();
  const cargar = () => pintarEjercicio(caja, crearEjercicioDeMateria(materia.id, semilla));
  raiz.querySelector('[data-ej-nuevo]').addEventListener('click', () => { semilla = nuevaSemilla(); cargar(); });
  raiz.querySelector('[data-ej-ia]').addEventListener('click', async () => {
    if (!estado.llm.clave) {
      caja.innerHTML = '<div class="aviso">No hay clave guardada. En Ajustes puedes pegar la de un modelo compatible con la API de chat. Mientras tanto, usa «Otro ejercicio».</div>';
      return;
    }
    caja.textContent = 'Consultando el modelo que configuraste…';
    try {
      const ej = await generarConModelo(materia, tema);
      pintarEjercicio(caja, ej);
    } catch (e) {
      caja.innerHTML = `<div class="aviso">${esc(e.message)} El generador local sigue disponible.</div>`;
    }
  });
  raiz.querySelector('[data-trivia]').addEventListener('click', async () => {
    caja.textContent = 'Buscando una pregunta en Open Trivia DB…';
    try {
      const cat = /matem|cálculo|álgebra|estad|físic|probab/i.test(materia.nombre) ? 19 : 18;
      const r = await fetch(`https://opentdb.com/api.php?amount=1&category=${cat}&type=multiple`);
      const data = await r.json();
      const q = data.results?.[0];
      if (!q) throw new Error('Sin pregunta.');
      const dec = (s) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
      const opciones = [...q.incorrect_answers.map(dec), dec(q.correct_answer)];
      for (let i = opciones.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opciones[i], opciones[j]] = [opciones[j], opciones[i]];
      }
      const correcta = opciones.indexOf(dec(q.correct_answer));
      pintarEjercicio(caja, {
        entrada: 'opcion',
        enunciado: `Inglés, Open Trivia DB. ${dec(q.question)}`,
        opciones,
        respuesta: correcta,
        pista: 'Está en inglés a propósito: es el idioma de mucha documentación.',
        solucion: [`La respuesta es: ${dec(q.correct_answer)}.`],
      });
    } catch {
      caja.innerHTML = '<div class="aviso">No se pudo consultar Open Trivia ahora. El ejercicio local no depende de esa red.</div>';
    }
  });
  cargar();
}

async function cargarWiki(raiz, titulo) {
  const caja = raiz.querySelector('[data-wiki]');
  if (!caja || !titulo) return;
  try {
    const r = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titulo)}`);
    if (!r.ok) throw new Error('sin artículo');
    const data = await r.json();
    caja.innerHTML = `<h2>En Wikipedia</h2><p>${esc(data.extract || '')}</p><p><a href="${esc(data.content_urls?.desktop?.page || '#')}" target="_blank" rel="noreferrer">Abrir el artículo</a></p>`;
  } catch {
    caja.innerHTML = '<h2>En Wikipedia</h2><p class="nota">No hubo resumen en este momento. Las lecturas de abajo no dependen de esa consulta.</p>';
  }
}

function paginaInicio() {
  const general = progresoGeneral();
  const ultimo = estado.ultimo ? temaPorId(...estado.ultimo.split('/')) : null;
  const semestres = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
    const materias = PLAN.materias.filter((m) => m.semestre === n);
    const temas = materias.flatMap((m) => m.unidades.flatMap((u) => u.temas));
    const listos = temas.filter((t) => {
      const m = materias.find((mm) => mm.unidades.some((u) => u.temas.includes(t)));
      return estado.temas[idTema(m.id, t.id)]?.estado === 'dominado';
    }).length;
    const pct = temas.length ? Math.round((listos / temas.length) * 100) : 0;
    return `<a class="tarjeta" href="#/semestre/${n}"><span class="pildora">Semestre ${n}</span><h2>${materias.length} materias</h2><p class="nota">${listos} de ${temas.length} temas dominados</p><div class="barra-avance"><span style="width:${pct}%"></span></div></a>`;
  }).join('');
  return `<div class="ancho"><section class="hero"><div>
      <p class="pildora">Para Carlos · bootcamp web en TripleTen</p>
      <h1>La carrera, semestre por semestre.</h1>
      <p class="lead">Ingeniería en Sistemas Computacionales con el mapa de materias de la UDLAP y temarios armados con el contenido estándar de la carrera en México, incluido el referente TecNM ISIC-2010-224, puestos al día a 2026. Los ejemplos de programación están en JavaScript para que se junten con lo que ya estudias.</p>
      <div class="controles"><a class="boton" href="#/semestre/1">Empezar en primero</a><a class="boton secundario" href="#/herramientas">Abrir herramientas</a></div>
    </div>
    <div class="kpis">
      <article class="kpi"><b>${general.pct}%</b><span>${general.listos} de ${general.total} temas dominados</span></article>
      <article class="kpi"><b>${estado.racha.dias || 0}</b><span>días de racha · mejor ${estado.racha.mejor || 0}</span></article>
      <article class="kpi"><b>${tarjetasVencidas(PLAN, estado).length}</b><span>tarjetas por repasar</span></article>
      ${ultimo ? `<a class="boton" href="#/tema/${ultimo.materia.id}/${ultimo.tema.id}">Seguir: ${esc(ultimo.tema.titulo)}</a>` : ''}
    </div></section>
    <h2>Semestres</h2>
    <div class="rejilla">${semestres}</div>
    <p class="nota-fuente">El archivo de origen lista las materias y no trae temarios. Esas unidades se completaron para estudiar, no sustituyen el plan que publique tu campus. Fuente de la malla: <a href="${esc(lectura('udlap').url)}">${esc(lectura('udlap').titulo)}</a>.</p>
  </div>`;
}

function paginaSemestre(n) {
  const materias = PLAN.materias.filter((m) => m.semestre === Number(n));
  if (!materias.length) return '<p>Ese semestre no está en el plan.</p>';
  const tarjetas = materias.map((m) => {
    const p = progresoMateria(m);
    return `<a class="tarjeta" href="#/materia/${m.id}"><h2>${esc(m.nombre)}</h2><p>${esc(m.resumen)}</p><div class="barra-avance"><span style="width:${p.pct}%"></span></div><p class="nota">${p.listos} de ${p.total} temas</p></a>`;
  }).join('');
  return `<div class="ancho"><p class="migas"><a href="#/">Inicio</a> · Semestre ${esc(n)}</p><h1>Semestre ${esc(n)}</h1><div class="rejilla">${tarjetas}</div></div>`;
}

function paginaMateria(id) {
  const materia = materiaPorId(id);
  if (!materia) return '<p>No encontré esa materia.</p>';
  const p = progresoMateria(materia);
  const herramienta = HERRAMIENTAS[materia.herramienta];
  const unidades = materia.unidades.map((u, idx) => {
    const temas = u.temas.map((t) => {
      const est = estado.temas[idTema(materia.id, t.id)]?.estado;
      return `<a class="tema-link" href="#/tema/${materia.id}/${t.id}"><span>${esc(t.titulo)}</span><span class="nota">${est === 'dominado' ? 'Dominado' : est === 'visto' ? 'Visto' : 'Nuevo'}</span></a>`;
    }).join('');
    return `<details class="unidad" ${idx === 0 ? 'open' : ''}><summary>Unidad ${u.numero}. ${esc(u.titulo)}</summary><div class="cuerpo-u">${temas}<p><a href="#/examen/${materia.id}/${u.numero}">Examen de práctica de la unidad</a></p></div></details>`;
  }).join('');
  return `<div class="ancho"><p class="migas"><a href="#/">Inicio</a> · <a href="#/semestre/${materia.semestre}">Semestre ${materia.semestre}</a></p>
    <h1>${esc(materia.nombre)}</h1>
    <p class="lead">${esc(materia.resumen)}</p>
    <p class="nota">${esc(materia.horas || '')} · ${p.pct}% dominado</p>
    <div class="barra-avance"><span style="width:${p.pct}%"></span></div>
    ${materia.puente ? `<div class="aviso">${esc(materia.puente)}</div>` : ''}
    <h2>Unidades</h2>
    ${unidades}
    <h2>Herramienta</h2>
    <p>${esc(herramienta ? herramienta[1] : '')}</p>
    <div data-tool></div>
  </div>`;
}

function paginaTema(materiaId, temaId) {
  const hallado = temaPorId(materiaId, temaId);
  if (!hallado) return '<p>No encontré ese tema.</p>';
  const { materia, unidad, tema } = hallado;
  marcarVisto(estado, materia.id, tema.id);
  const { anterior, siguiente } = vecinos(materia.id, tema.id);
  const pasos = tema.pasos.map((p, i) => `<li class="paso"><span class="num">${i + 1}</span><div><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></div></li>`).join('');
  const codigo = tema.codigo ? `<figure class="codigo"><figcaption><span>${esc(tema.codigo.lenguaje)}</span><button type="button" class="boton secundario" data-copiar>Copiar</button></figcaption><pre><code>${resaltar(tema.codigo.fuente, tema.codigo.lenguaje)}</code></pre></figure>${tema.codigo.nota ? `<p class="nota">${esc(tema.codigo.nota)}</p>` : ''}` : '';
  const dominado = estado.temas[idTema(materia.id, tema.id)]?.estado === 'dominado';
  return `<article class="lectura tema">
    <p class="migas"><a href="#/">Inicio</a> · <a href="#/semestre/${materia.semestre}">Semestre ${materia.semestre}</a> · <a href="#/materia/${materia.id}">${esc(materia.nombre)}</a> · Unidad ${unidad.numero}</p>
    <h1>${esc(tema.titulo)}</h1>
    <div class="voz panel">
      <button type="button" class="boton" data-leer>Leer en voz alta</button>
      <button type="button" class="boton secundario" data-pausa>Pausa</button>
      <button type="button" class="boton secundario" data-detener>Detener</button>
      <label>Velocidad <input type="range" min="0.7" max="1.4" step="0.1" value="${estado.voz}" data-vel /></label>
    </div>
    <h2>Qué vas a poder hacer</h2>
    <ul>${(tema.objetivos || []).map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
    <h2>Explicación, paso a paso</h2>
    <ol class="pasos">${pasos}</ol>
    ${tema.diagrama ? `<h2>Diagrama</h2>${dibujar(tema.diagrama)}` : ''}
    <section class="ejemplo panel"><h2>Ejemplo resuelto</h2><h3>${esc(tema.ejemplo.titulo)}</h3><p>${esc(tema.ejemplo.enunciado)}</p><ol>${tema.ejemplo.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol><p><strong>Resultado:</strong> ${esc(tema.ejemplo.resultado)}</p></section>
    ${codigo}
    <section class="resumen"><h2>Resumen</h2><ul>${tema.resumen.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
    <section class="glosario"><h2>Glosario</h2>${tema.glosario.map((g) => `<div class="termino"><dt>${esc(g.termino)}</dt><dd>${esc(g.definicion)}</dd></div>`).join('')}</section>
    <section class="errores"><h2>Errores comunes</h2><ul>${tema.errores.map((e) => `<li><span class="mal">${esc(e.mal)}</span> → ${esc(e.bien)}. ${esc(e.porque)}</li>`).join('')}</ul></section>
    ${bloqueEjercicio(materia.id)}
    <section class="wiki panel" data-wiki><h2>En Wikipedia</h2><p class="nota">Cargando resumen…</p></section>
    <section class="lecturas"><h2>Qué leer</h2><ul>${tema.lecturas.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noreferrer">${esc(l.titulo)}</a> · ${esc(l.autor)} · ${esc(l.tipo)}</li>`).join('')}</ul></section>
    ${tema.video ? `<section><h2>Video</h2><p>${esc(tema.video.titulo)} · ${esc(tema.video.canal)}</p><div class="video-marco"><iframe src="https://www.youtube-nocookie.com/embed/${esc(tema.video.id)}" title="${esc(tema.video.titulo)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></section>` : ''}
    <section><h2>Tarjetas de este tema</h2><ul>${tema.tarjetas.map((t) => `<li><strong>${esc(t.frente)}</strong> ${esc(t.reverso)}</li>`).join('')}</ul><p><a href="#/tarjetas">Repasar con repetición espaciada</a></p></section>
    ${tema.puente ? `<div class="aviso">${esc(tema.puente)}</div>` : ''}
    <div class="controles">
      <button type="button" class="boton" data-dom>${dominado ? 'Quitar de dominados' : 'Ya lo entiendo'}</button>
      ${anterior ? `<a class="boton secundario" href="#/tema/${anterior.materia.id}/${anterior.tema.id}">Anterior</a>` : ''}
      ${siguiente ? `<a class="boton secundario" href="#/tema/${siguiente.materia.id}/${siguiente.tema.id}">Siguiente</a>` : ''}
    </div>
  </article>`;
}

function engancharTema(raiz, materiaId, temaId) {
  const hallado = temaPorId(materiaId, temaId);
  if (!hallado) return;
  const { materia, tema } = hallado;
  const leer = raiz.querySelector('[data-leer]');
  leer?.addEventListener('click', () => {
    if (!window.speechSynthesis) {
      leer.insertAdjacentHTML('afterend', '<p class="nota">Este navegador no expone síntesis de voz.</p>');
      return;
    }
    if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); return; }
    hablar(textoVoz(tema));
  });
  raiz.querySelector('[data-pausa]')?.addEventListener('click', () => {
    if (!window.speechSynthesis) return;
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    else window.speechSynthesis.pause();
  });
  raiz.querySelector('[data-detener]')?.addEventListener('click', () => window.speechSynthesis?.cancel());
  raiz.querySelector('[data-vel]')?.addEventListener('input', (ev) => {
    estado.voz = Number(ev.target.value);
    guardar();
  });
  raiz.querySelector('[data-copiar]')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(tema.codigo.fuente); } catch { /* el botón no es esencial */ }
  });
  raiz.querySelector('[data-dom]')?.addEventListener('click', (ev) => {
    const ya = estado.temas[idTema(materia.id, tema.id)]?.estado === 'dominado';
    marcarDominado(estado, materia.id, tema.id, !ya);
    ev.target.textContent = ya ? 'Ya lo entiendo' : 'Quitar de dominados';
  });
  engancharEjercicio(raiz, materia, tema);
  cargarWiki(raiz, materia.wikipedia);
}

function paginaHerramientas() {
  const tarjetas = Object.entries(HERRAMIENTAS).map(([id, [nombre, resumen]]) => `<a class="tarjeta" href="#/herramienta/${id}"><h2>${esc(nombre)}</h2><p>${esc(resumen)}</p></a>`).join('');
  return `<div class="ancho"><h1>Herramientas</h1><p class="lead">Todas corren en el navegador. No hace falta instalar nada ni pegar una clave.</p><div class="rejilla">${tarjetas}</div></div>`;
}

function paginaHerramienta(id) {
  const item = HERRAMIENTAS[id];
  if (!item) return '<p>No encontré esa herramienta.</p>';
  return `<div class="ancho"><p class="migas"><a href="#/herramientas">Herramientas</a></p><h1>${esc(item[0])}</h1><p class="lead">${esc(item[1])}</p><div data-tool></div></div>`;
}

function paginaProgreso() {
  const general = progresoGeneral();
  const filas = PLAN.materias.map((m) => {
    const p = progresoMateria(m);
    return `<tr><td><a href="#/materia/${m.id}">${esc(m.nombre)}</a></td><td>${m.semestre}</td><td>${p.listos}/${p.total}</td><td>${p.pct}%</td></tr>`;
  }).join('');
  const examenes = (estado.examenes || []).slice(-8).reverse().map((e) => `<li>${esc(e.materia)} unidad ${e.unidad}: ${e.aciertos}/${e.total}</li>`).join('') || '<li>Todavía no haces un examen de unidad.</li>';
  return `<div class="ancho"><h1>Progreso</h1>
    <div class="kpis"><article class="kpi"><b>${general.pct}%</b><span>de los temas</span></article><article class="kpi"><b>${estado.racha.dias || 0}</b><span>racha actual</span></article><article class="kpi"><b>${estado.stats.aciertos}/${estado.stats.intentos}</b><span>ejercicios correctos</span></article></div>
    <h2>Por materia</h2>
    <div class="tabla-wrap"><table><thead><tr><th>Materia</th><th>Semestre</th><th>Temas</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>
    <h2>Exámenes recientes</h2><ul>${examenes}</ul>
  </div>`;
}

function paginaTarjetas() {
  return `<div class="lectura"><h1>Tarjetas</h1><p>Repetición espaciada. Si la recuerdas fácil, tarda más en volver. Si no, regresa mañana.</p><div data-mazo></div></div>`;
}

function engancharTarjetas(raiz) {
  const vencidas = tarjetasVencidas(PLAN, estado);
  const caja = raiz.querySelector('[data-mazo]');
  if (!vencidas.length) {
    caja.innerHTML = '<div class="panel">No tienes tarjetas vencidas. Cuando marques temas, este mazo se llena solo.</div>';
    return;
  }
  let i = 0;
  let volteada = false;
  const pintar = () => {
    const item = vencidas[i];
    if (!item) {
      caja.innerHTML = '<div class="panel">Terminaste las que estaban pendientes.</div>';
      return;
    }
    caja.innerHTML = `
      <p class="nota">${i + 1} de ${vencidas.length} · ${esc(item.materia.nombre)}</p>
      <button type="button" class="tarjeta-flash panel" data-flip>${esc(volteada ? item.tarjeta.reverso : item.tarjeta.frente)}</button>
      <p class="nota">${volteada ? '¿Qué tan bien la tenías?' : 'Toca la tarjeta para ver la respuesta.'}</p>
      <div class="controles" ${volteada ? '' : 'hidden'}>
        <button type="button" class="boton secundario" data-q="0">Otra vez</button>
        <button type="button" class="boton secundario" data-q="3">Difícil</button>
        <button type="button" class="boton" data-q="4">Bien</button>
        <button type="button" class="boton secundario" data-q="5">Fácil</button>
      </div>`;
    caja.querySelector('[data-flip]').addEventListener('click', () => { volteada = true; pintar(); });
    caja.querySelectorAll('[data-q]').forEach((btn) => btn.addEventListener('click', () => {
      estado.srs[item.id] = aplicarSM2(estado.srs[item.id], Number(btn.dataset.q));
      registrarEstudio(estado);
      volteada = false;
      i += 1;
      pintar();
    }));
  };
  pintar();
}

function paginaExamen(materiaId, unidadN) {
  const materia = materiaPorId(materiaId);
  const unidad = materia?.unidades.find((u) => String(u.numero) === String(unidadN));
  if (!unidad) return '<p>No encontré esa unidad.</p>';
  return `<div class="lectura"><p class="migas"><a href="#/materia/${materia.id}">${esc(materia.nombre)}</a></p><h1>Examen de la unidad ${esc(unidad.titulo)}</h1><div data-examen></div></div>`;
}

function engancharExamen(raiz, materiaId, unidadN) {
  const materia = materiaPorId(materiaId);
  const unidad = materia.unidades.find((u) => String(u.numero) === String(unidadN));
  const caja = raiz.querySelector('[data-examen]');
  const preguntas = [];
  unidad.temas.forEach((tema) => {
    if (!tema.pregunta) return;
    preguntas.push({
      entrada: 'opcion',
      enunciado: tema.pregunta.enunciado,
      opciones: tema.pregunta.opciones,
      respuesta: tema.pregunta.correcta,
      pista: '',
      solucion: [tema.pregunta.explicacion],
    });
  });
  let semilla = nuevaSemilla();
  while (preguntas.length < 6) {
    preguntas.push(crearEjercicioDeMateria(materia.id, semilla));
    semilla = (semilla + 9973) >>> 0;
  }
  const tomadas = preguntas.slice(0, 6);
  let actual = 0;
  const marcas = [];
  const pintar = () => {
    if (actual >= tomadas.length) {
      const aciertos = marcas.filter(Boolean).length;
      estado.examenes.push({ materia: materia.nombre, unidad: unidad.numero, aciertos, total: tomadas.length, ts: Date.now() });
      guardar();
      caja.innerHTML = `<div class="panel"><h2>${aciertos} de ${tomadas.length}</h2><p>${aciertos >= 5 ? 'Vas firme en esta unidad.' : 'Vuelve a los temas de la unidad y rehaz el examen: saldrán otros números.'}</p><a class="boton" href="#/materia/${materia.id}">Volver a la materia</a></div>`;
      return;
    }
    const ej = tomadas[actual];
    caja.innerHTML = `<p class="nota">Pregunta ${actual + 1} de ${tomadas.length}</p><div data-ej></div>`;
    pintarEjercicio(caja.querySelector('[data-ej]'), ej);
    const btn = caja.querySelector('[data-ej-ok]');
    const previo = btn.onclick;
    btn.addEventListener('click', () => {
      const fb = caja.querySelector('[data-fb]');
      const bien = fb?.querySelector('.ok');
      if (!fb || fb.textContent.includes('Escribe o elige')) return;
      marcas[actual] = Boolean(bien);
      setTimeout(() => { actual += 1; pintar(); }, 700);
    }, { once: false });
    void previo;
  };
  pintar();
}

function paginaAjustes() {
  return `<div class="lectura"><h1>Ajustes</h1>
    <fieldset class="panel"><legend>Apariencia</legend>
      <label class="campo">Tema <select data-apar>
        <option value="sistema">Como el sistema</option>
        <option value="claro">Claro</option>
        <option value="oscuro">Oscuro</option>
      </select></label>
    </fieldset>
    <fieldset class="panel"><legend>Modelo para ejercicios extra</legend>
      <p>Opcional. La clave se guarda solo en este navegador (<code>localStorage</code>) y se envía únicamente al endpoint que tú escribas. Si la dejas vacía, los generadores de la página siguen completos.</p>
      <label class="campo">Endpoint <input data-base value="${esc(estado.llm.base)}" /></label>
      <label class="campo">Modelo <input data-modelo value="${esc(estado.llm.modelo)}" /></label>
      <label class="campo">Clave <input data-clave type="password" autocomplete="off" value="${esc(estado.llm.clave)}" /></label>
      <button type="button" class="boton" data-guardar-llm>Guardar</button>
      <p data-ok-llm></p>
    </fieldset>
    <fieldset class="panel"><legend>Datos de este navegador</legend>
      <p>El progreso, la racha, las tarjetas y la clave viven aquí. No hay cuenta.</p>
      <button type="button" class="boton peligro" data-borrar>Borrar progreso y clave</button>
    </fieldset>
  </div>`;
}

function engancharAjustes(raiz) {
  const sel = raiz.querySelector('[data-apar]');
  sel.value = estado.temaVisual;
  sel.addEventListener('change', () => {
    estado.temaVisual = sel.value;
    guardar();
    aplicarTema(estado);
  });
  raiz.querySelector('[data-guardar-llm]').addEventListener('click', () => {
    const base = raiz.querySelector('[data-base]').value.trim();
    if (!/^https?:\/\//.test(base)) {
      raiz.querySelector('[data-ok-llm]').textContent = 'El endpoint tiene que empezar con http:// o https://.';
      return;
    }
    estado.llm = {
      base,
      modelo: raiz.querySelector('[data-modelo]').value.trim() || 'gpt-4o-mini',
      clave: raiz.querySelector('[data-clave]').value.trim(),
    };
    guardar();
    raiz.querySelector('[data-ok-llm]').textContent = 'Guardado en este navegador.';
  });
  raiz.querySelector('[data-borrar]').addEventListener('click', () => {
    if (!confirm('¿Borrar progreso, tarjetas y clave de este navegador?')) return;
    localStorage.removeItem('aula-isc-v1');
    location.hash = '#/';
    location.reload();
  });
}

function render() {
  limpiarVista();
  limpiarVista = () => {};
  window.speechSynthesis?.cancel();
  const partes = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
  const vista = document.querySelector('#vista');
  const [ruta, a, b] = partes;
  let html = '';
  if (!ruta) html = paginaInicio();
  else if (ruta === 'semestre') html = paginaSemestre(a);
  else if (ruta === 'materia') html = paginaMateria(a);
  else if (ruta === 'tema') html = paginaTema(a, b);
  else if (ruta === 'herramientas') html = paginaHerramientas();
  else if (ruta === 'herramienta') html = paginaHerramienta(a);
  else if (ruta === 'progreso') html = paginaProgreso();
  else if (ruta === 'tarjetas') html = paginaTarjetas();
  else if (ruta === 'examen') html = paginaExamen(a, b);
  else if (ruta === 'ajustes') html = paginaAjustes();
  else html = '<p>Esa página no está. <a href="#/">Volver al inicio</a></p>';
  vista.innerHTML = html;
  vista.focus();
  marcarActivo();
  cerrarMenu();
  if (ruta === 'tema') engancharTema(vista, a, b);
  if (ruta === 'materia' || ruta === 'herramienta') {
    const id = ruta === 'herramienta' ? a : materiaPorId(a)?.herramienta;
    const nodo = vista.querySelector('[data-tool]');
    if (nodo && id) limpiarVista = montarPorId(id, nodo, { estado, guardar }) || (() => {});
  }
  if (ruta === 'tarjetas') engancharTarjetas(vista);
  if (ruta === 'examen') engancharExamen(vista, a, b);
  if (ruta === 'ajustes') engancharAjustes(vista);
}

function buscar(q) {
  const caja = document.querySelector('[data-resultados]');
  const texto = normalizar(q);
  if (!texto) { caja.hidden = true; caja.innerHTML = ''; return; }
  const hallados = buscarTemas(texto).slice(0, 10);
  caja.hidden = false;
  caja.innerHTML = hallados.length
    ? hallados.map((h) => `<a href="#/tema/${h.materiaId}/${h.temaId}"><strong>${esc(h.titulo)}</strong><small>Semestre ${h.semestre} · ${esc(h.materia)} · ${esc(h.unidad)}</small></a>`).join('')
    : '<p class="nota" style="padding:0.6rem">Sin coincidencias.</p>';
}

export function iniciar(root) {
  aplicarTema(estado);
  root.innerHTML = plantillaBase();
  document.querySelector('[data-menu]').addEventListener('click', () => {
    document.querySelector('[data-lateral]').classList.toggle('abierta');
    document.querySelector('[data-velo]').classList.toggle('activo');
  });
  document.querySelector('[data-velo]').addEventListener('click', cerrarMenu);
  document.querySelector('[data-tema]').addEventListener('click', () => {
    const actual = document.documentElement.dataset.tema;
    estado.temaVisual = actual === 'oscuro' ? 'claro' : 'oscuro';
    guardar();
    aplicarTema(estado);
  });
  const q = document.querySelector('#q');
  q.addEventListener('input', () => buscar(q.value));
  document.addEventListener('keydown', (ev) => {
    if (ev.key === '/' && document.activeElement !== q) { ev.preventDefault(); q.focus(); }
    if (ev.key === 'Escape') { document.querySelector('[data-resultados]').hidden = true; cerrarMenu(); }
  });
  document.querySelector('[data-resultados]').addEventListener('click', () => { document.querySelector('[data-resultados]').hidden = true; q.value = ''; });
  window.addEventListener('hashchange', render);
  if (!location.hash) location.hash = '#/';
  render();
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => {});
}
