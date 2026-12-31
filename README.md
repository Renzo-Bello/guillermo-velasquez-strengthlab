# Guillermo Velásquez · StrengthLab

Registro personal de entrenamiento. En **Inicio** o **Registro**, elige **Gimnasio** o **Casa** y después el día. Cambiar de lugar conserva las series del otro entrenamiento. La aplicación recuerda el último día y lugar en ese navegador.

| Día | Gimnasio | Casa |
| --- | --- | --- |
| 1 · Empuje | Press de pecho en máquina, peck deck, press militar, tríceps en polea y JM press en Smith | Press en el suelo, aperturas con banda, press militar, extensión sobre la cabeza y extensión de tríceps con banda |
| 2 · Jalón | Dominadas asistidas, jalón abierto, remo, dos curls y crunch en polea | Remo unilateral, jalón con banda, remo con dos mancuernas, dos curls y crunch con banda |
| 3 · Pierna | Sentadilla goblet, prensa, extensión de cuádriceps, curl femoral y aductores | Sentadilla goblet, zancada atrás, curl femoral con banda, peso muerto rumano y sentadilla sumo |
| 4 · Brazos | Press militar en máquina, curl martillo, curl de pie y tríceps en polea | Press militar con mancuernas, curl martillo, curl con banda y extensión de tríceps con banda |

La pauta de gimnasio reproduce la semana 1 del Excel de Guillermo, con 20 ejercicios distribuidos en cuatro días, tres series por ejercicio y tres minutos de descanso. Las dominadas asistidas y la sentadilla goblet están pautadas a RPE 9 y los demás ejercicios a RPE 10. La portada del Excel indica un bloque introductorio de cuatro semanas y la hoja RUTINA lo sitúa en un mesociclo de doce. La app permite hacer seguimiento de este bloque y ajustar su inicio en Reporte. Solo se recibió la pauta de la primera semana, que permanece activa hasta que el entrenador publique un ajuste.

La versión de casa utiliza un par de mancuernas y bandas elásticas. Con bandas se registran los kg que indique la banda, o 0. Los ejercicios que salieron de la pauta de casa siguen como variantes y en la biblioteca del panel. Se adaptaron el rango de repeticiones y el esfuerzo pautado a RPE 8. El cardio sigue la duración del Excel, con caminata en casa como alternativa a la bicicleta. El segundo día no tiene cardio pautado.

## Uso

Abre `index.html` o ejecuta `python3 -m http.server 8000` en esta carpeta. En GitHub Pages, la fuente de publicación es la raíz de la rama `gh-pages`. El panel `coach.html` permite editar y publicar la pauta de ambos lugares y revisar una copia de los registros de Guillermo.

Las sesiones y el peso corporal se guardan en el navegador. En Progreso puedes exportar o recuperar un respaldo. Los reportes semanales PDF y CSV indican el lugar de cada sesión. En las sesiones con mancuernas registra el peso de una mancuerna y las repeticiones por lado cuando corresponda.

Las imágenes de cada movimiento se detallan en [IMAGES.md](IMAGES.md). Las distribuciones de jsPDF y AutoTable incluyen sus avisos de licencia.

## Cambio de ejercicio

En Registro, «Cambiar ejercicio» pide un motivo y ofrece variantes que trabajan los mismos músculos, en orden de parecido. Con poco tiempo van primero los equipos que no requieren cargar discos. El cambio vale solo para esa sesión, conserva series, repeticiones y RPE, y está disponible antes de registrar series. Las variantes dependen del lugar: en Casa solo usan mancuernas, bandas y peso corporal. El ejercicio original y el motivo aparecen en el historial, el reporte semanal (PDF y CSV) y Seguimiento en el panel del entrenador. Las listas están en `exercise-swaps.js`. Para no invalidar registros guardados, cambia el orden o añade opciones en lugar de quitarlas. Las variantes que no forman parte de la pauta se muestran sin foto ni video.

## Recordatorios

Inicio tiene tres avisos con botón «Añadir al calendario». La app crea el archivo de calendario en el teléfono, que avisa aunque la app esté cerrada:

- **Entrenamiento:** Guillermo elige sus 4 días y su hora. Avisa 30 minutos antes y a la hora, con la sesión que toca. Los días se guardan con sus registros y viajan en la copia de seguridad.
- **Pasos:** todos los días a las 19:00, con la meta de 10.000 pasos. La app no cuenta los pasos.
- **Videollamada con Renzo:** primer miércoles de cada mes, desde el 6 de enero de 2027. Sin hora fija es un evento de todo el día, con aviso el día antes y ese mismo día a las 09:00.

Para poner hora o enlace de Meet, o cambiar la fecha o la hora de los pasos, edita `reminders-config.js`. Los avisos ya añadidos no se actualizan solos: hay que borrar la serie anterior del calendario y volver a añadirla. En iPhone se añaden desde Safari.
