export interface HeroHighlight {
  readonly id: string;
  readonly headlineStart: string;
  readonly headlineAccent: string;
  readonly headlineEnd: string;
  readonly subheadline: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly photoCaptionTitle: string;
  readonly photoCaptionMeta: string;
}

export interface QuickServiceItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

export const HERO_HIGHLIGHTS: readonly HeroHighlight[] = [
  {
    id: "confianza-clinica",
    headlineStart: "Sonreír con confianza empieza con una",
    headlineAccent: "buena atención",
    headlineEnd: "dental.",
    subheadline:
      "Diagnósticos claros desde la primera visita, trato cercano y tratamientos pensados para cuidar tu salud bucal sin prisas.",
    imageSrc:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Paciente sonriendo con naturalidad en consultorio Dental Cord",
    photoCaptionTitle: "Dental Cord · Consultorio",
    photoCaptionMeta: "Atención previa cita",
  },
  {
    id: "cuidado-preventivo",
    headlineStart: "Sonreír con confianza empieza con una",
    headlineAccent: "buena atención",
    headlineEnd: "dental.",
    subheadline:
      "Limpiezas preventivas, cuidado del esmalte y planes explicados con transparencia antes de iniciar cualquier procedimiento.",
    imageSrc:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Cuidado dental preventivo y atención clínica en Dental Cord",
    photoCaptionTitle: "Evaluación y limpieza",
    photoCaptionMeta: "Diagnóstico en consulta",
  },
] as const;

export const QUICK_SERVICES: readonly QuickServiceItem[] = [
  {
    id: "evaluacion-diagnostico",
    title: "Evaluación y diagnóstico dental",
    summary: "Revisión completa, detección oportuna y explicación clara de opciones.",
  },
  {
    id: "limpieza-prevencion",
    title: "Limpieza profesional y prevención",
    summary: "Remoción de placa y cálculo con cuidado suave para encías y esmalte.",
  },
  {
    id: "estetica-restauracion",
    title: "Restauraciones y estética dental",
    summary: "Resinas estéticas y cuidado funcional con acabado natural.",
  },
] as const;