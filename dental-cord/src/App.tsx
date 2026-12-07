import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Servicios } from "./components/Servicios";
import { Nosotros } from "./components/Nosotros";
import { AgendaCita } from "./components/AgendaCita";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";

const OPCIONES_CITA = [
  {
    id: "consulta",
    titulo: "Consulta General / Diagnóstico",
    duracion: "45 min",
    slug: "jeffrey-mardoqueo-wlomxe/consulta-generral",
  },
  {
    id: "extraccion",
    titulo: "Sacar Muela / Extracción",
    duracion: "45 min",
    slug: "jeffrey-mardoqueo-wlomxe/sacar-muela",
  },
];

export function App() {
  const [citaActiva, setCitaActiva] = useState(OPCIONES_CITA[0]);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      <Navbar />
      <Hero />
      <Servicios />
        <Nosotros />

      {/* Sección de Agenda integrada con selector */}
      <section id="agendar-cita" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-dental-green">
              Citas en línea
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dental-blue mt-2">
              Reserva tu espacio en Dental Cord
            </h2>
            <p className="text-slate-600 mt-2">
              Selecciona el motivo de tu visita y elige el día y horario disponible.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {OPCIONES_CITA.map((opcion) => {
              const activa = citaActiva.id === opcion.id;
              return (
                <button
                  key={opcion.id}
                  type="button"
                  onClick={() => setCitaActiva(opcion)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all cursor-pointer ${
                    activa
                      ? "bg-dental-blue text-white shadow-md"
                      : "bg-dental-soft text-dental-blue hover:bg-slate-200/70"
                  }`}
                >
                  {opcion.titulo} ({opcion.duracion})
                </button>
              );
            })}
          </div>

          <AgendaCita key={citaActiva.slug} calLink={citaActiva.slug} />
        </div>
      </section>

      <Faq />
      <Footer />
    </div>
  );
}

export default App;