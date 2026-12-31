'use strict';
const EXERCISE_CATALOG = new Map(TRAINING_DAYS.flatMap(day => day.exercises).map(ex => [ex.id, ex]));

// `muscles` apunta al ejercicio de muscles.js que trabaja los mismos grupos.
// `side: true` indica que las repeticiones se cuentan por lado.
const SWAP_EXERCISES = {
  // Ya están en la pauta: solo se indica el equipo.
  'militar': {gear: 'Mancuernas'}, 'militar-maquina': {gear: 'Máquina'}, 'triceps-sobre-cabeza': {gear: 'Mancuernas'},
  'curl-mancuernas': {gear: 'Mancuernas'}, 'curl-inclinado': {gear: 'Mancuernas'},
  'curl-alterno': {gear: 'Mancuernas'}, 'martillo': {gear: 'Mancuernas'}, 'curl-barra-z': {gear: 'Barra'},
  'zancada-atras': {gear: 'Mancuernas'},
  'rumano-mancuernas': {gear: 'Mancuernas'}, 'sumo-mancuerna': {gear: 'Mancuernas'},
  // Gimnasio · pecho y hombros
  'press-mancuernas-plano': {name: 'Press plano con mancuernas', gear: 'Mancuernas', muscles: 'pecho-maquina', note: 'Escápulas retraídas y pies firmes. Anota los kg de una mancuerna.'},
  'banca-smith': {name: 'Press banca en Smith', gear: 'Smith', muscles: 'pecho-maquina', note: 'Escápulas retraídas y pies firmes en el suelo.'},
  'press-inclinado-maquina': {name: 'Press inclinado en máquina', gear: 'Máquina', muscles: 'pecho-maquina', note: 'Ajusta el asiento para empujar desde la parte alta del pecho.'},
  'cruce-poleas': {name: 'Cruce de poleas', gear: 'Polea', muscles: 'peck-deck', note: 'Codos semiflexionados; junta las manos sin adelantar los hombros.'},
  'aperturas-mancuernas': {name: 'Aperturas con mancuernas', gear: 'Mancuernas', muscles: 'peck-deck', note: 'Codos semiflexionados; baja hasta donde el hombro esté cómodo. Anota los kg de una mancuerna.'},
  'press-hombro-smith': {name: 'Press de hombros en Smith', gear: 'Smith', muscles: 'militar', note: 'Espalda apoyada; baja la barra hasta la altura del mentón.'},
  'press-arnold': {name: 'Press Arnold con mancuernas', gear: 'Mancuernas', muscles: 'militar', note: 'Empieza con las palmas hacia ti y gíralas al subir. Anota los kg de una mancuerna.'},
  // Gimnasio · tríceps
  'triceps-maquina': {name: 'Extensión de tríceps en máquina', gear: 'Máquina', muscles: 'triceps-polea', note: 'Codos fijos en el apoyo.'},
  'triceps-cuerda': {name: 'Extensión de tríceps con cuerda', gear: 'Polea', muscles: 'triceps-polea', note: 'Codos pegados al torso; separa la cuerda al final.'},
  'banca-agarre-cerrado': {name: 'Press banca con agarre cerrado', gear: 'Barra', muscles: 'press-cerrado-suelo', note: 'Manos al ancho de los hombros y codos cerca del torso.'},
  'frances-mancuernas': {name: 'Press francés con mancuernas', gear: 'Mancuernas', muscles: 'triceps-polea', note: 'Codos fijos. Anota los kg de una mancuerna.'},
  'fondos-maquina': {name: 'Fondos en máquina', gear: 'Máquina', muscles: 'press-cerrado-suelo', note: 'Codos cerca del torso; baja hasta un rango cómodo.'},
  // Gimnasio · espalda
  'jalon-neutro': {name: 'Jalón al pecho con agarre neutro', gear: 'Polea', muscles: 'jalon-abierto', note: 'Sin impulso; controla el retorno.'},
  'jalon-unilateral': {name: 'Jalón unilateral en polea', gear: 'Polea', muscles: 'jalon-abierto', side: true, note: 'Lleva el codo a la cadera. Anota los kg por lado.'},
  'pullover-polea': {name: 'Pullover en polea', gear: 'Polea', muscles: 'pullover-polea', note: 'Brazos casi extendidos; lleva la barra a los muslos.'},
  'remo-mancuernas-apoyado': {name: 'Remo con mancuernas con pecho apoyado', gear: 'Mancuernas', muscles: 'remo-polea', note: 'Banco inclinado; evita despegar el pecho. Anota los kg de una mancuerna.'},
  'remo-t': {name: 'Remo T', gear: 'Barra', muscles: 'remo-polea', note: 'Torso estable y bajada controlada.'},
  'remo-unilateral-maquina': {name: 'Remo unilateral en máquina', gear: 'Máquina', muscles: 'remo-polea', side: true, note: 'Evita despegar el pecho del apoyo. Anota los kg por lado.'},
  // Gimnasio · bíceps y abdomen
  'curl-polea': {name: 'Curl de bíceps en polea', gear: 'Polea', muscles: 'curl-barra-z', note: 'Codos pegados al torso.'},
  'curl-predicador': {name: 'Curl predicador en máquina', gear: 'Máquina', muscles: 'curl-barra-z', note: 'Brazos apoyados; no extiendas el codo de golpe.'},
  'curl-martillo-cuerda': {name: 'Curl martillo con cuerda en polea', gear: 'Polea', muscles: 'martillo', note: 'Agarre neutro y codos pegados al torso.'},
  'curl-inverso-z': {name: 'Curl inverso con barra Z', gear: 'Barra', muscles: 'martillo', note: 'Palmas hacia abajo y muñecas rectas. Usa menos carga.'},
  'crunch-maquina': {name: 'Crunch abdominal en máquina', gear: 'Máquina', muscles: 'crunch-polea', note: 'Acerca las costillas a la pelvis sin tirar con los brazos.'},
  // Gimnasio · pierna
  'sentadilla-smith': {name: 'Sentadilla en Smith', gear: 'Smith', muscles: 'goblet', note: 'Pies algo adelantados; profundidad consistente.'},
  'sentadilla-hack': {name: 'Sentadilla hack en máquina', gear: 'Máquina de discos', muscles: 'goblet', note: 'Espalda apoyada; profundidad consistente.'},
  'extension-polea': {name: 'Extensión de cuádriceps en polea', gear: 'Polea', muscles: 'extension-cuadriceps', side: true, note: 'Una pierna a la vez. Anota los kg por lado.'},
  'prensa-pies-bajos': {name: 'Prensa con pies bajos', gear: 'Máquina de discos', muscles: 'prensa', note: 'Pies en la parte baja de la plataforma, sin levantar los talones.'},
  'curl-femoral-tumbado': {name: 'Curl femoral tumbado', gear: 'Máquina', muscles: 'curl-femoral-sentado', note: 'Pelvis pegada al banco.'},
  'curl-femoral-polea': {name: 'Curl femoral de pie en polea', gear: 'Polea', muscles: 'curl-femoral-sentado', side: true, note: 'Una pierna a la vez. Anota los kg por lado.'},
  'aductor-polea': {name: 'Aductor en polea', gear: 'Polea', muscles: 'aductores', side: true, note: 'Una pierna a la vez y torso estable. Anota los kg por lado.'},
  // Casa · mancuernas, bandas y peso corporal, sin banco
  'press-suelo-unilateral': {name: 'Press en el suelo a una mano', gear: 'Mancuernas', muscles: 'press-suelo', side: true, note: 'Rodillas flexionadas y tronco quieto. Completa ambos lados.'},
  'aperturas-suelo': {name: 'Aperturas con mancuernas en el suelo', gear: 'Mancuernas', muscles: 'peck-deck', note: 'Codos semiflexionados; baja hasta que los brazos toquen suavemente el suelo.'},
  'flexiones-inclinadas': {name: 'Flexiones con manos elevadas', gear: 'Peso corporal', muscles: 'flexiones', body: true, note: 'Apoya las manos en una superficie firme y alta. Más altura, menos dificultad. Registra 0 kg.'},
  'flexiones-cerradas': {name: 'Flexiones con manos juntas', gear: 'Peso corporal', muscles: 'press-cerrado-suelo', body: true, note: 'Codos cerca del torso. Puedes apoyar las rodillas. Registra 0 kg.'},
  'militar-unilateral': {name: 'Press militar a una mano', gear: 'Mancuernas', muscles: 'militar', side: true, note: 'Abdomen firme, sin inclinar el tronco. Completa ambos lados.'},
  'flexiones-pica': {name: 'Flexiones en pica', gear: 'Peso corporal', muscles: 'militar', body: true, note: 'Cadera alta; lleva la cabeza hacia el suelo con control. Registra 0 kg.'},
  'frances-suelo': {name: 'Press francés con mancuernas en el suelo', gear: 'Mancuernas', muscles: 'triceps-sobre-cabeza', note: 'Túmbate boca arriba y mueve solo los codos. Anota los kg de una mancuerna.'},
  'remo-supino': {name: 'Remo inclinado con palmas al frente', gear: 'Mancuernas', muscles: 'remo-inclinado', note: 'Lleva los codos hacia la cadera. Anota los kg de una mancuerna.'},
  'remo-abierto-mancuernas': {name: 'Remo inclinado con codos abiertos', gear: 'Mancuernas', muscles: 'remo-inclinado', note: 'Espalda neutra; junta las escápulas arriba. Usa menos carga.'},
  'pullover-suelo-dos': {name: 'Pullover en el suelo con dos mancuernas', gear: 'Mancuernas', muscles: 'pullover-suelo', note: 'Brazos casi extendidos y recorrido cómodo. Anota los kg de una mancuerna.'},
  'curl-concentrado': {name: 'Curl concentrado sentado', gear: 'Mancuernas', muscles: 'curl-alterno', side: true, note: 'Apoya el codo en la cara interna del muslo.'},
  'martillo-cruzado': {name: 'Curl martillo cruzado', gear: 'Mancuernas', muscles: 'martillo', side: true, note: 'Lleva la mancuerna hacia el hombro contrario sin balancearte.'},
  'curl-inverso-mancuernas': {name: 'Curl inverso con mancuernas', gear: 'Mancuernas', muscles: 'martillo', note: 'Palmas hacia abajo y muñecas rectas. Usa menos carga.'},
  'crunch-inverso': {name: 'Crunch inverso en el suelo', gear: 'Peso corporal', muscles: 'crunch-suelo', body: true, note: 'Lleva las rodillas al pecho y despega apenas la pelvis. Registra 0 kg.'},
  'elevacion-piernas-suelo': {name: 'Elevación de piernas en el suelo', gear: 'Peso corporal', muscles: 'crunch-suelo', body: true, note: 'Zona lumbar apoyada; flexiona las rodillas si se despega. Registra 0 kg.'},
  'bicicleta-abdominal': {name: 'Crunch bicicleta', gear: 'Peso corporal', muscles: 'crunch-suelo', body: true, side: true, note: 'Lento, sin tirar del cuello. Registra 0 kg.'},
  'sentadilla-mancuernas': {name: 'Sentadilla con mancuernas a los lados', gear: 'Mancuernas', muscles: 'goblet', note: 'Pie completo apoyado. Anota los kg de una mancuerna.'},
  'goblet-pausa': {name: 'Sentadilla goblet con pausa', gear: 'Mancuernas', muscles: 'goblet', note: 'Pausa de 2 segundos abajo en cada repetición. Usa menos carga.'},
  'zancada-adelante': {name: 'Zancada adelante con mancuernas', gear: 'Mancuernas', muscles: 'zancada-atras', side: true, note: 'Paso largo y pie delantero firme. Anota los kg de una mancuerna.'},
  'zancada-lateral': {name: 'Zancada lateral con mancuerna', gear: 'Mancuernas', muscles: 'sumo-mancuerna', side: true, note: 'Rango cómodo y pie de apoyo firme.'},
  'rumano-una-pierna': {name: 'Peso muerto rumano a una pierna', gear: 'Mancuernas', muscles: 'rumano-mancuernas', side: true, note: 'Apoya la punta del otro pie atrás para mantener el equilibrio.'},
  'puente-gluteo': {name: 'Puente de glúteo con mancuerna', gear: 'Mancuernas', muscles: 'rumano-mancuernas', note: 'Mancuerna sobre la cadera; sube hasta alinear tronco y muslos.'},
  // Casa · salieron de la pauta al entrar las bandas; siguen como variantes y en la biblioteca del panel
  'flexiones': {name: 'Flexiones de brazos', gear: 'Peso corporal', muscles: 'flexiones', body: true, note: 'Mantén el cuerpo alineado. Puedes apoyar las rodillas para ajustar la dificultad. Registra 0 kg.'},
  'press-cerrado-suelo': {name: 'Press cerrado con mancuernas en el suelo', gear: 'Mancuernas', muscles: 'press-cerrado-suelo', note: 'Túmbate boca arriba, con las palmas enfrentadas. Mantén los brazos cerca del tronco y empuja las mancuernas.'},
  'pullover-suelo': {name: 'Pullover con mancuerna en el suelo', gear: 'Mancuernas', muscles: 'pullover-suelo', note: 'Túmbate boca arriba. Sujeta una mancuerna con ambas manos y muévela en arco desde encima del pecho hacia atrás, dentro de un recorrido cómodo.'},
  'crunch-suelo': {name: 'Crunch abdominal en el suelo', gear: 'Peso corporal', muscles: 'crunch-suelo', body: true, note: 'Acerca las costillas a la pelvis y despega apenas los hombros. Registra 0 kg si usas solo peso corporal.'},
  'sentadilla-dividida': {name: 'Sentadilla dividida con mancuernas', gear: 'Mancuernas', muscles: 'sentadilla-dividida', side: true, note: 'Deja los pies en el mismo lugar, uno delante del otro. Baja y sube antes de cambiar de lado.'},
  'patada-triceps': {name: 'Patada de tríceps con mancuerna', gear: 'Mancuernas', muscles: 'patada-triceps', side: true, note: 'Inclina el tronco y apoya la mano libre en el muslo. Mantén el brazo junto al cuerpo y extiende el codo.'},
  // Casa · bandas elásticas
  'aperturas-banda': {name: 'Aperturas de pecho con banda', gear: 'Banda', muscles: 'peck-deck', note: 'Banda fija detrás de ti a la altura del pecho. Codos semiflexionados; junta las manos al frente y vuelve lento. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'triceps-banda': {name: 'Extensión de tríceps con banda', gear: 'Banda', muscles: 'triceps-polea', note: 'Banda fija en lo alto de una puerta cerrada. Codos pegados al torso; extiende hasta abajo. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'jalon-banda': {name: 'Jalón al pecho con banda', gear: 'Banda', muscles: 'jalon-abierto', note: 'Banda fija en lo alto de una puerta cerrada. De rodillas o sentado, lleva los codos hacia las costillas sin impulso. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'crunch-banda': {name: 'Crunch abdominal con banda', gear: 'Banda', muscles: 'crunch-polea', note: 'De rodillas, con la banda fija en lo alto de una puerta cerrada. Acerca las costillas a la pelvis sin tirar con los brazos. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'curl-femoral-banda': {name: 'Curl femoral con banda', gear: 'Banda', muscles: 'curl-femoral-sentado', side: true, note: 'Boca abajo o de pie, con la banda en el tobillo y fija al frente a ras de suelo. Lleva el talón al glúteo. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'curl-banda': {name: 'Curl de bíceps con banda', gear: 'Banda', muscles: 'curl-barra-z', note: 'Pisa la banda, codos pegados al torso y bajada lenta. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'press-banda': {name: 'Press de pecho de pie con banda', gear: 'Banda', muscles: 'press-suelo', note: 'Pasa la banda por detrás de la espalda, a la altura del pecho, y empuja al frente. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'press-hombro-banda': {name: 'Press de hombros con banda', gear: 'Banda', muscles: 'militar', note: 'Pisa la banda y empuja hacia arriba sin arquear la espalda. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'triceps-banda-cabeza': {name: 'Extensión de tríceps sobre la cabeza con banda', gear: 'Banda', muscles: 'triceps-sobre-cabeza', note: 'Pisa la banda por detrás y extiende los codos hacia arriba. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'remo-banda': {name: 'Remo sentado con banda', gear: 'Banda', muscles: 'remo-inclinado', note: 'Banda fija al frente, a la altura del pecho. Lleva los codos atrás con el tronco estable. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'jalon-banda-unilateral': {name: 'Jalón a una mano con banda', gear: 'Banda', muscles: 'jalon-abierto', side: true, note: 'Banda fija en lo alto de una puerta cerrada. Lleva el codo a la cadera. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'martillo-banda': {name: 'Curl martillo con banda', gear: 'Banda', muscles: 'martillo', note: 'Pisa la banda, palmas enfrentadas y codos pegados al torso. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'sentadilla-banda': {name: 'Sentadilla con banda', gear: 'Banda', muscles: 'goblet', note: 'Pisa la banda y sujétala a la altura de los hombros. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'rumano-banda': {name: 'Peso muerto rumano con banda', gear: 'Banda', muscles: 'rumano-mancuernas', note: 'Pisa la banda, lleva las caderas atrás y sube apretando los glúteos. Anota los kg que indica tu banda; si no los trae, registra 0.'},
  'aductor-banda': {name: 'Aductor de pie con banda', gear: 'Banda', muscles: 'aductores', side: true, note: 'Banda en el tobillo, fija a un lado a ras de suelo. Cruza la pierna por delante, con apoyo si lo necesitas. Anota los kg que indica tu banda; si no los trae, registra 0.'},
};

// Orden de sugerencia: primero la opción más parecida que usa otra estación.
const GYM_ALTERNATIVES = {
  'pecho-maquina': ['press-mancuernas-plano', 'banca-smith', 'press-inclinado-maquina'],
  'peck-deck': ['cruce-poleas', 'aperturas-mancuernas', 'press-inclinado-maquina'],
  'militar': ['militar-maquina', 'press-hombro-smith', 'press-arnold'],
  'militar-maquina': ['militar', 'press-hombro-smith', 'press-arnold'],
  'triceps-polea': ['triceps-maquina', 'triceps-sobre-cabeza', 'triceps-cuerda'],
  'jm-smith': ['banca-agarre-cerrado', 'frances-mancuernas', 'fondos-maquina'],
  'dominada-asistida': ['jalon-neutro', 'jalon-unilateral', 'pullover-polea'],
  'jalon-abierto': ['jalon-neutro', 'jalon-unilateral', 'pullover-polea'],
  'remo-polea': ['remo-mancuernas-apoyado', 'remo-unilateral-maquina', 'remo-t'],
  'curl-inclinado': ['curl-polea', 'curl-predicador', 'curl-mancuernas'],
  'curl-barra-z': ['curl-mancuernas', 'curl-polea', 'curl-predicador'],
  'curl-mancuernas': ['curl-barra-z', 'curl-polea', 'curl-predicador'],
  'martillo': ['curl-martillo-cuerda', 'curl-inverso-z', 'curl-inclinado'],
  'crunch-polea': ['crunch-maquina', 'crunch-suelo', 'elevacion-piernas-suelo'],
  'goblet': ['sentadilla-smith', 'sentadilla-hack', 'zancada-atras'],
  'prensa': ['sentadilla-hack', 'sentadilla-smith', 'sentadilla-dividida'],
  'extension-cuadriceps': ['extension-polea', 'prensa-pies-bajos', 'zancada-atras'],
  'curl-femoral-sentado': ['curl-femoral-tumbado', 'curl-femoral-polea', 'rumano-mancuernas'],
  'aductores': ['aductor-polea', 'sumo-mancuerna', 'zancada-lateral'],
};
const HOME_ALTERNATIVES = {
  'press-suelo': ['press-banda', 'press-suelo-unilateral', 'aperturas-suelo', 'flexiones-inclinadas'],
  'aperturas-banda': ['aperturas-suelo', 'press-banda', 'flexiones'],
  'flexiones': ['flexiones-inclinadas', 'aperturas-suelo', 'press-suelo-unilateral', 'press-banda'],
  'militar': ['press-hombro-banda', 'press-arnold', 'militar-unilateral', 'flexiones-pica'],
  'triceps-sobre-cabeza': ['triceps-banda-cabeza', 'patada-triceps', 'frances-suelo', 'flexiones-cerradas'],
  'triceps-banda': ['patada-triceps', 'frances-suelo', 'press-cerrado-suelo'],
  'patada-triceps': ['triceps-sobre-cabeza', 'triceps-banda', 'frances-suelo', 'flexiones-cerradas'],
  'press-cerrado-suelo': ['triceps-banda', 'flexiones-cerradas', 'frances-suelo', 'patada-triceps'],
  'remo-unilateral': ['remo-banda', 'remo-supino', 'remo-abierto-mancuernas', 'pullover-suelo-dos'],
  'remo-inclinado': ['remo-banda', 'remo-supino', 'remo-abierto-mancuernas', 'pullover-suelo-dos'],
  'jalon-banda': ['jalon-banda-unilateral', 'pullover-suelo', 'remo-supino'],
  'pullover-suelo': ['jalon-banda', 'pullover-suelo-dos', 'remo-supino', 'remo-abierto-mancuernas'],
  'curl-alterno': ['curl-banda', 'curl-mancuernas', 'curl-concentrado', 'martillo'],
  'curl-banda': ['curl-alterno', 'curl-mancuernas', 'curl-concentrado'],
  'martillo': ['martillo-banda', 'martillo-cruzado', 'curl-inverso-mancuernas', 'curl-alterno'],
  'crunch-banda': ['crunch-suelo', 'crunch-inverso', 'bicicleta-abdominal'],
  'crunch-suelo': ['crunch-banda', 'crunch-inverso', 'elevacion-piernas-suelo', 'bicicleta-abdominal'],
  'goblet': ['sentadilla-banda', 'sentadilla-mancuernas', 'goblet-pausa', 'zancada-adelante'],
  'zancada-atras': ['zancada-adelante', 'sentadilla-dividida', 'zancada-lateral', 'sentadilla-mancuernas'],
  'sentadilla-dividida': ['zancada-adelante', 'zancada-lateral', 'sentadilla-mancuernas'],
  'rumano-mancuernas': ['rumano-banda', 'rumano-una-pierna', 'puente-gluteo'],
  'curl-femoral-banda': ['rumano-una-pierna', 'puente-gluteo', 'rumano-banda'],
  'sumo-mancuerna': ['aductor-banda', 'zancada-lateral', 'sentadilla-mancuernas', 'puente-gluteo'],
};

function exerciseAlternatives(id, home) {
  const list = home ? HOME_ALTERNATIVES : GYM_ALTERNATIVES;
  return Object.hasOwn(list, id) ? list[id] : [];
}
// Un ejercicio puede estar en ambos lugares; los registros guardados valen para los dos.
function allowedExerciseSwaps(id) { return [...exerciseAlternatives(id, false), ...exerciseAlternatives(id, true)]; }

// Ejercicios de casa que el panel del entrenador ofrece además de los de la pauta.
const HOME_LIBRARY = ['flexiones', 'press-cerrado-suelo', 'pullover-suelo', 'crunch-suelo', 'sentadilla-dividida', 'patada-triceps', 'aperturas-banda', 'triceps-banda', 'jalon-banda', 'crunch-banda', 'curl-femoral-banda', 'curl-banda', 'press-banda', 'press-hombro-banda', 'triceps-banda-cabeza', 'remo-banda', 'martillo-banda', 'sentadilla-banda', 'rumano-banda', 'aductor-banda'];
function libraryExercise(id) {
  const {name, note, body, side} = swapExercise(id);
  return {id, name, note, image: '', video: '', body, intensity: 'RPE', targetRpe: ['8', '8', '8'],
    blocks: [{type: 'Accesorio', sets: 3, reps: '10–15' + (side ? ' por lado' : '')}]};
}

const SWAP_REASONS = Object.freeze({
  ocupada: 'Está ocupada',
  falta: 'No tengo el equipo',
  tiempo: 'Tengo poco tiempo',
  molestia: 'Siento una molestia',
  otro: 'Otro motivo',
});
// Con poco tiempo van primero los equipos que no requieren cargar discos.
const SLOW_SETUP = ['Barra', 'Smith', 'Máquina de discos'];

function swapReasonLabel(reason) { return Object.hasOwn(SWAP_REASONS, reason) ? SWAP_REASONS[reason] : ''; }

// Un ejercicio que ya está en la pauta aporta su foto, video e indicaciones.
function swapExercise(id) {
  const extra = Object.hasOwn(SWAP_EXERCISES, id) ? SWAP_EXERCISES[id] : null;
  const planned = EXERCISE_CATALOG.get(id);
  if (!extra && !planned) return null;
  const side = planned ? / por lado$/.test(planned.blocks[0].reps) : false;
  return {image: '', video: '', body: false, note: '', gear: '', side, ...extra, ...planned, id};
}

// Tras un cambio, la lista sigue por la opción siguiente.
function suggestedSwaps(chain, activeId, reason) {
  const next = chain.indexOf(activeId) + 1;
  const ordered = [...chain.slice(next), ...chain.slice(0, next)].filter(id => id !== activeId);
  if (reason !== 'tiempo') return ordered;
  const slow = id => Number(SLOW_SETUP.includes(swapExercise(id).gear));
  return ordered.sort((a, b) => slow(a) - slow(b));
}

// Conserva series, repeticiones y esfuerzo. Los kg sugeridos eran del ejercicio original.
function swappedExercise(original, replacementId) {
  if (!allowedExerciseSwaps(original.id).includes(replacementId)) return original;
  const {id, name, image, video, body, note, side} = swapExercise(replacementId);
  const blocks = original.blocks.map(({kg, ...block}) => ({...block,
    reps: block.reps.replace(/ por lado$/, '') + (side ? ' por lado' : '')}));
  return {...original, id, name, image, video, body, note, blocks};
}

// Lista de cambios de una sesión para el historial y los reportes.
function sessionSwaps(session, plan) {
  return plan.exercises.flatMap(original => {
    const id = session.exerciseSwaps?.[original.id];
    if (!id || !allowedExerciseSwaps(original.id).includes(id)) return [];
    return [{id, name: swapExercise(id).name, original: original.name, reason: swapReasonLabel(session.swapReasons?.[original.id])}];
  });
}

function validateExerciseSwaps(session, plan) {
  const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
  const swaps = session.exerciseSwaps ?? {}, reasons = session.swapReasons ?? {};
  if (!isRecord(swaps) || !isRecord(reasons)) throw Error('Cambios de ejercicio inválidos.');
  const ids = plan.exercises.map(ex => ex.id);
  for (const [from, to] of Object.entries(swaps)) {
    if (!ids.includes(from) || !allowedExerciseSwaps(from).includes(to)) throw Error('Cambio de ejercicio inválido.');
  }
  for (const [from, reason] of Object.entries(reasons)) {
    if (!Object.hasOwn(swaps, from) || !swapReasonLabel(reason)) throw Error('Motivo de cambio inválido.');
  }
  if (new Set(ids.map(id => swaps[id] || id)).size !== ids.length) throw Error('Ejercicio repetido.');
}
