'use strict';
const MUSCLES = {
  "pullover-polea": [
    [
      "back"
    ],
    "Dorsal ancho"
  ],
  "pecho-maquina": [
    [
      "chest",
      "shoulders",
      "triceps"
    ],
    "Pectoral mayor · deltoides anterior · tríceps"
  ],
  "press-suelo": [
    [
      "chest",
      "shoulders",
      "triceps"
    ],
    "Pectoral mayor · deltoides anterior · tríceps"
  ],
  "flexiones": [
    [
      "chest",
      "shoulders",
      "triceps"
    ],
    "Pectoral mayor · deltoides anterior · tríceps"
  ],
  "press-cerrado-suelo": [
    [
      "chest",
      "shoulders",
      "triceps"
    ],
    "Pectoral mayor · deltoides anterior · tríceps"
  ],
  "peck-deck": [
    [
      "chest"
    ],
    "Pectoral mayor"
  ],
  "militar": [
    [
      "shoulders",
      "triceps"
    ],
    "Deltoides · tríceps"
  ],
  "militar-maquina": [
    [
      "shoulders",
      "triceps"
    ],
    "Deltoides · tríceps"
  ],
  "triceps-polea": [
    [
      "triceps"
    ],
    "Tríceps"
  ],
  "jm-smith": [
    [
      "triceps"
    ],
    "Tríceps"
  ],
  "triceps-sobre-cabeza": [
    [
      "triceps"
    ],
    "Tríceps"
  ],
  "patada-triceps": [
    [
      "triceps"
    ],
    "Tríceps"
  ],
  "dominada-asistida": [
    [
      "back",
      "biceps"
    ],
    "Dorsal ancho · espalda media · bíceps"
  ],
  "jalon-abierto": [
    [
      "back",
      "biceps"
    ],
    "Dorsal ancho · espalda media · bíceps"
  ],
  "remo-polea": [
    [
      "back",
      "biceps"
    ],
    "Dorsal ancho · espalda media · bíceps"
  ],
  "remo-unilateral": [
    [
      "back",
      "biceps"
    ],
    "Dorsal ancho · espalda media · bíceps"
  ],
  "remo-inclinado": [
    [
      "back",
      "biceps"
    ],
    "Dorsal ancho · espalda media · bíceps"
  ],
  "pullover-suelo": [
    [
      "back",
      "chest"
    ],
    "Dorsal ancho · pectoral mayor"
  ],
  "curl-inclinado": [
    [
      "biceps"
    ],
    "Bíceps · braquial"
  ],
  "curl-barra-z": [
    [
      "biceps"
    ],
    "Bíceps · braquial"
  ],
  "martillo": [
    [
      "biceps"
    ],
    "Bíceps · braquial"
  ],
  "curl-mancuernas": [
    [
      "biceps"
    ],
    "Bíceps · braquial"
  ],
  "curl-alterno": [
    [
      "biceps"
    ],
    "Bíceps · braquial"
  ],
  "crunch-polea": [
    [
      "abs"
    ],
    "Recto abdominal"
  ],
  "crunch-suelo": [
    [
      "abs"
    ],
    "Recto abdominal"
  ],
  "goblet": [
    [
      "quads",
      "glutes"
    ],
    "Cuádriceps · glúteos"
  ],
  "prensa": [
    [
      "quads",
      "glutes"
    ],
    "Cuádriceps · glúteos"
  ],
  "zancada-atras": [
    [
      "quads",
      "glutes"
    ],
    "Cuádriceps · glúteos"
  ],
  "sentadilla-dividida": [
    [
      "quads",
      "glutes"
    ],
    "Cuádriceps · glúteos"
  ],
  "sumo-mancuerna": [
    [
      "adductors",
      "quads",
      "glutes"
    ],
    "Aductores · cuádriceps · glúteos"
  ],
  "extension-cuadriceps": [
    [
      "quads"
    ],
    "Cuádriceps"
  ],
  "curl-femoral-sentado": [
    [
      "hamstrings"
    ],
    "Isquiotibiales"
  ],
  "aductores": [
    [
      "adductors"
    ],
    "Aductores"
  ],
  "rumano-mancuernas": [
    [
      "hamstrings",
      "glutes"
    ],
    "Isquiotibiales · glúteos"
  ]
};
function muscleCard(id){
 const [active,names]=MUSCLES[id]||MUSCLES[SWAP_EXERCISES[id]?.muscles]||[[],'Consulta la pauta'];
 const path=(group,d)=>`<path class="${active.includes(group)?'muscle-active':'muscle-shape'}" d="${d}"/>`;
 const body='<circle cx="50" cy="17" r="11" fill="#383833" stroke="#777363"/><path d="M43 29L57 29L62 36L73 40L81 68L84 92L76 94L69 70L65 61L63 87L68 102L65 140L62 170L52 170L51 139L50 117L49 139L48 170L38 170L35 140L32 102L37 87L35 61L31 70L24 94L16 92L19 68L27 40L38 36Z" fill="#232420" stroke="#777363" stroke-width="1.2"/>';
 const front=path('chest','M37 43Q43 39 49 43L49 60L38 58Z M51 43Q57 39 63 43L62 58L51 60Z')+path('shoulders','M29 42L36 40L35 56L25 59Z M64 40L71 42L75 59L65 56Z')+path('biceps','M25 61L33 59L29 78L22 77Z M67 59L75 61L78 77L71 78Z')+path('abs','M42 62L49 61L49 89L44 85Z M51 61L58 62L56 85L51 89Z')+path('quads','M36 101L44 103L46 133L37 134Z M56 103L64 101L63 134L54 133Z')+path('adductors','M45 101L50 105L48 126L44 115Z M50 105L55 101L56 115L52 126Z');
 const back=path('back','M37 42L50 36L63 42L62 67L55 82L45 82L38 67Z')+path('shoulders','M29 42L36 40L35 56L25 59Z M64 40L71 42L75 59L65 56Z')+path('triceps','M25 61L33 59L29 78L22 77Z M67 59L75 61L78 77L71 78Z')+path('glutes','M38 86L49 88L49 104L35 102Z M51 88L62 86L65 102L51 104Z')+path('hamstrings','M36 106L47 107L45 134L37 134Z M53 107L64 106L63 134L55 134Z')+path('calves','M38 138L46 137L46 154L40 162Z M54 137L62 138L60 162L54 154Z');
 return `<div class="muscle-card"><svg viewBox="0 0 204 192" role="img" aria-label="Músculos principales: ${names}"><title>${names}</title><g>${body}${front}</g><g transform="translate(104 0)">${body}${back}</g><text x="50" y="186" text-anchor="middle" fill="#aaa18d" font-size="9">FRENTE</text><text x="154" y="186" text-anchor="middle" fill="#aaa18d" font-size="9">ESPALDA</text></svg><div><strong>Músculos trabajados</strong><p>${names}</p><small>Dorado: grupos principales · Esquema orientativo</small></div></div>`;
}

