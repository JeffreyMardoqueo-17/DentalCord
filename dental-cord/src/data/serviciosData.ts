export interface Especialidad {
  id: string;
  titulo: string;
  descripcion: string;
  destacado?: boolean;
}

export interface PromocionTarifa {
  titulo: string;
  precioActual: string;
  precioAnterior?: string;
  detalle: string;
}

export const ESPECIALIDADES: Especialidad[] = [
  { id: "conservadora", titulo: "Odontología conservadora", descripcion: "Restauraciones y cuidado preventivo para preservar tus piezas naturales." },
  { id: "infantil", titulo: "Odontología infantil", descripcion: "Atención cálida, paciente y especializada para los más pequeños." },
  { id: "endodoncia", titulo: "Endodoncia", descripcion: "Tratamientos de conducto sin dolor para salvar dientes afectados." },
  { id: "periodoncia", titulo: "Periodoncia", descripcion: "Prevención y tratamiento integral para encías sanas y fuertes." },
  { id: "ortodoncia", titulo: "Ortodoncia", descripcion: "Alineación dental moderna para mejorar estética y mordida." },
  { id: "sonrisas", titulo: "Diseño de sonrisas", descripcion: "Planificación estética personalizada para lograr una sonrisa armónica.", destacado: true },
  { id: "cirugia", titulo: "Extracciones y cirugías", descripcion: "Procedimientos quirúrgicos seguros, incluyendo cordales." },
  { id: "implantes", titulo: "Implantes dentales", descripcion: "Reemplazo fijo y duradero con materiales de alta biocompatibilidad." },
  { id: "sedacion", titulo: "Sedación y anestesia", descripcion: "Protocolos de confort para una experiencia tranquila y libre de ansiedad." },
  { id: "ferulas", titulo: "Férulas dentales", descripcion: "Protección personalizada contra el bruxismo y desgaste dental." },
  { id: "blanqueamiento", titulo: "Blanqueamientos dentales", descripcion: "Aclara varios tonos tu sonrisa de forma segura y controlada." },
  { id: "protesis", titulo: "Prótesis dentales", descripcion: "Soluciones fijas y flexibles para devolver funcionalidad y estética." },
];

export const TARIFAS_DESTACADAS: PromocionTarifa[] = [
  { titulo: "Limpieza dental", precioActual: "$25.00", detalle: "Limpieza profunda + diagnóstico inicial incluido" },
  { titulo: "Rellenos dentales", precioActual: "$20.00", precioAnterior: "$35.00", detalle: "Resinas estéticas del color natural de tu diente" },
  { titulo: "Cuellos dentales", precioActual: "$20.00", precioAnterior: "$25.00", detalle: "Restauración de sensibilidad y desgaste cervical" },
  { titulo: "Reconstrucciones de bordes", precioActual: "$25.00", precioAnterior: "$35.00", detalle: "Estética dental inmediata para dientes fracturados" },
  { titulo: "Prótesis Fijas", precioActual: "Desde $59.00", detalle: "Coronas y puentes resistentes con acabado natural" },
  { titulo: "Carillas o laminados", precioActual: "Desde $100.00", detalle: "Transformación estética de sonrisa" },
  { titulo: "Endodoncias", precioActual: "Desde $150.00", precioAnterior: "$200.00", detalle: "Dientes delanteros desde $150 y molares" },
  { titulo: "Prótesis Flexibles", precioActual: "Desde $250.00", detalle: "$250 para 1 o 2 dientes · $450 completas" },
];

export const PREGUNTAS_FRECUENTES = [
  {
    pregunta: "¿Qué incluye mi primera visita?",
    respuesta: "Realizamos una evaluación clínica completa, diagnóstico personalizado y te explicamos paso a paso tu plan de tratamiento y presupuesto sin compromiso.",
  },
  {
    pregunta: "¿Qué métodos de pago aceptan?",
    respuesta: "Aceptamos todos los métodos de pago: efectivo, transferencias bancarias y tarjetas de crédito o débito.",
  },
  {
    pregunta: "¿Cómo funciona la reserva de citas en línea?",
    respuesta: "Solo eliges el tipo de atención, seleccionas el día y hora disponible en nuestro calendario y recibirás confirmación inmediata en tu correo.",
  },
  {
    pregunta: "¿Atienden emergencias dentales?",
    respuesta: "Sí, puedes escribirnos directamente por WhatsApp al 7063-7202 para priorizar tu atención en caso de dolor agudo o fractura.",
  },
];