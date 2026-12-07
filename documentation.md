### Descripción del Proyecto: Landing Page Dental con Agenda Automatizada

**Objetivo del proyecto:**
Crear un sitio web moderno, rápido y adaptado a celulares para la clínica dental, reemplazando su página actual de Canva por una presencia profesional que transmita confianza y permita a los pacientes agendar citas de forma autónoma las 24 horas del día, sin salir del sitio web.

**Estructura de la página (Landing Page):**
1. **Sección Principal (Hero):** Propuesta de valor clara de la clínica, fotografía profesional y un botón destacado de **"Agendar Cita"** que lleva directo al calendario.
2. **Servicios Dentales:** Lista clara de tratamientos (limpiezas, extracciones, evaluaciones, etc.) con breve descripción para orientar al paciente antes de reservar.
3. **Sobre la Doctora / Clínica:** Presentación breve para generar cercanía y respaldo profesional.
4. **Apartado de Agendar Cita (Integración con Cal.com):** Sección central interactiva donde el paciente elige el tipo de consulta, visualiza los días y horarios disponibles en tiempo real y confirma su cita ahí mismo.
5. **Ubicación y Contacto Rápido:** Mapa interactivo de la clínica, horarios de atención y botón directo a WhatsApp para consultas rápidas o emergencias.

---

### Cómo integraremos Cal.com para la reserva de citas

Para que el paciente entre a la web, haga clic en **"Agendar Cita"** y vea al instante las fechas y horas libres sin ir a otra página:

1. **Configuración de reglas y horarios en Cal.com:**
   * Se crean los tipos de cita (ej. *Consulta General*, *Limpieza Dental*) con su duración exacta.
   * Se define el horario laboral de la doctora (ej. lunes a viernes de 8:00 AM a 5:00 PM) para que el sistema calcule automáticamente los cupos disponibles por día.
2. **Sincronización bidireccional con Google Calendar:**
   * Se vincula la cuenta de Google Calendar de la doctora con Cal.com.
   * Cada vez que un paciente reserva desde la web, la cita aparece al instante en el calendario del celular de la doctora y al paciente le llega un correo de confirmación.
   * Si la doctora bloquea una hora en su Google Calendar personal, ese horario desaparece automáticamente de la web.
3. **Incrustación directa en la Landing Page (`Inline Embed`):**
   * En la sección de citas de la página web se incrusta el calendario de Cal.com adaptado a los colores de la clínica.
   * Cuando el usuario presiona el botón **"Agendar Cita"**, la página se desplaza suavemente hasta esa sección y muestra el calendario interactivo con los días habilitados, las horas libres y el formulario rápido (nombre, teléfono, correo) para confirmar en segundos.