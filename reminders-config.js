'use strict';
// Configuración de los recordatorios. Tras cambiarla, quien ya los añadió a su calendario
// debe borrar la serie anterior y volver a tocar «Añadir al calendario».
window.REMINDERS = {
  id: 'guillermo-velasquez',
  appUrl: 'https://renzo-bello.github.io/guillermo-velasquez-strengthlab/',
  // Los días y la hora los elige el atleta en la app.
  training: {sessionsPerWeek: 4, defaultTime: '18:00'},
  steps: {goal: '10.000', time: '19:00'},
  // Mensual: primer miércoles (el día de la semana de firstDate).
  // Con time ('15:00') y url (enlace de Meet) el aviso los incluye.
  meeting: {firstDate: '2027-01-06', time: '', durationMinutes: 30, url: ''},
};
