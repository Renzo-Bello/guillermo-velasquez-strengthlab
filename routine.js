'use strict';

const PROFILE = Object.freeze({
  name: 'Guillermo Velásquez', id: 'guillermo-velasquez', storageKey: 'strengthlab-guillermo-velasquez-v1',
  acceptsAthlete(id) { return id === this.id; }
});
const PROGRAM_CALENDAR = Object.freeze({
  firstMonth: 1, firstWeek: 1, totalWeeks: 4, weeksPerMonth: 4
});
const PUBLISHED_PROGRAM = ProgramConfig.normalize(window.GUILLERMO_PROGRAM);
const PUBLISHED_PROGRAM_ID = PUBLISHED_PROGRAM.id;
const TRAINING_DAYS = PUBLISHED_PROGRAM.days;
const ROUTINE = structuredClone(TRAINING_DAYS);

const DAYS_PER_LOCATION = 4;
const dayNumberInPlan = index => index % DAYS_PER_LOCATION + 1;
const locationForDay = index => index < DAYS_PER_LOCATION ? 'Gimnasio' : 'Casa';
const sessionTitle = index => locationForDay(index) + ' · Día ' + dayNumberInPlan(index);
function startOfTrainingWeek() {
  const now = new Date();
  now.setDate(now.getDate() - (now.getDay()+6)%7);
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
const GYM_CARDIO = ['20 min de caminata o bicicleta','','15 min de bicicleta','15 min de bicicleta estática'];
const HOME_CARDIO = ['20 min de caminata','','15 min de caminata','15 min de caminata'];
function cardioFor(index) {
  return (index < DAYS_PER_LOCATION ? GYM_CARDIO : HOME_CARDIO)[index % DAYS_PER_LOCATION];
}
