import { CheckCircle2, Sparkles, Tag } from "lucide-react";
import { ESPECIALIDADES, TARIFAS_DESTACADAS } from "../data/serviciosData";

export function Servicios() {
  return (
    <section id="servicios" className="py-20 bg-dental-soft">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-dental-green">
            Tratamientos integrales
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dental-blue mt-2">
            Nuestros servicios en Dental Cord
          </h2>
          <p className="text-slate-600 mt-3">
            Cubrimos todas las áreas de la odontología moderna con planes personalizados para cada paciente.
          </p>
        </div>

        {/* Grid de las 12 especialidades */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {ESPECIALIDADES.map((item) => (
            <div
              key={item.id}
              className={`p-6 rounded-2xl bg-white border transition-all hover:-translate-y-0.5 hover:shadow-md ${
                item.destacado ? "border-dental-green ring-1 ring-dental-green/30" : "border-slate-100"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-dental-soft text-dental-blue flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-dental-green" />
                </div>
                {item.destacado && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-dental-green/15 text-dental-blue px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3 h-3 text-dental-green" /> Popular
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-dental-blue mt-4">{item.titulo}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.descripcion}</p>
            </div>
          ))}
        </div>

        {/* Bloque de Tarifas / Promociones claras */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-100">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-dental-green">
                <Tag className="w-3.5 h-3.5" /> Precios transparentes
              </span>
              <h3 className="text-2xl font-extrabold text-dental-blue mt-1">
                Tratamientos frecuentes y promociones
              </h3>
            </div>
            <a
              href="#agendar-cita"
              className="bg-dental-blue hover:bg-dental-blue-dark text-white text-sm font-semibold px-5 py-3 rounded-full text-center transition-colors"
            >
              Reservar evaluación
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {TARIFAS_DESTACADAS.map((tarifa) => (
              <div
                key={tarifa.titulo}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-slate-100 hover:border-dental-blue/25 bg-slate-50/50 transition-colors"
              >
                <div>
                  <h4 className="font-bold text-dental-blue">{tarifa.titulo}</h4>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{tarifa.detalle}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-lg font-extrabold text-dental-blue">
                    {tarifa.precioActual}
                  </span>
                  {tarifa.precioAnterior && (
                    <span className="text-xs text-slate-400 line-through">
                      {tarifa.precioAnterior}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}