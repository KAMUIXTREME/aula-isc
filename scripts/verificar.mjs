import { PLAN } from '../src/data/indice.js';
import { crearEjercicioDeMateria, respuestaCorrecta } from '../src/lib/ejercicios.js';

const esperadas = 52;
if (PLAN.materias.length !== esperadas) {
  console.error(`Se esperaban ${esperadas} materias y hay ${PLAN.materias.length}`);
  process.exit(1);
}

let temas = 0;
for (const materia of PLAN.materias) {
  if (!materia.unidades.length) {
    console.error(`Sin unidades: ${materia.id}`);
    process.exit(1);
  }
  for (const unidad of materia.unidades) {
    for (const tema of unidad.temas) {
      temas += 1;
      if (!tema.pasos.length || !tema.ejemplo?.pasos || !tema.lecturas.length || !tema.video?.id) {
        console.error(`Tema incompleto: ${materia.id}/${tema.id}`);
        process.exit(1);
      }
    }
  }
  const ejercicio = crearEjercicioDeMateria(materia.id, 42);
  const entrada = ejercicio.entrada === 'opcion' ? ejercicio.respuesta : String(ejercicio.respuesta);
  if (!respuestaCorrecta(ejercicio, entrada)) {
    console.error(`El generador no acepta su propia respuesta: ${materia.id}`);
    process.exit(1);
  }
}

console.log(`OK: ${PLAN.materias.length} materias, ${temas} temas.`);
