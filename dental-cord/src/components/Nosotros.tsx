// src/components/Nosotros.tsx
import { CreditCard, HeartHandshake, Microscope, Sparkles } from "lucide-react";

export function Nosotros() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-dental-green">
            Sobre Dental Cord
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dental-blue leading-tight">
            Cuidamos tu sonrisa con calidez humana y precisión clínica
          </h2>
          <p className="text-slate-600 leading-relaxed">
            En <strong>Dental Cord</strong>, nos comprometemos a tu salud bucal con atención
            profesional y tratamientos personalizados. Utilizamos tecnología avanzada y materiales
            de alta calidad para garantizar resultados óptimos en un ambiente acogedor y amigable.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 pt-3">
            <div className="p-4 rounded-2xl bg-dental-soft">
              <Microscope className="w-6 h-6 text-dental-blue mb-2" />
              <h3 className="font-bold text-dental-blue text-sm">Tecnología y calidad</h3>
              <p className="text-xs text-slate-600 mt-1">Materiales certificados para tratamientos duraderos.</p>
            </div>
            <div className="p-4 rounded-2xl bg-dental-soft">
              <HeartHandshake className="w-6 h-6 text-dental-green mb-2" />
              <h3 className="font-bold text-dental-blue text-sm">Primera visita guiada</h3>
              <p className="text-xs text-slate-600 mt-1">Explicación clara de tu diagnóstico sin sorpresas.</p>
            </div>
          </div>
        </div>

        <div className="bg-dental-blue text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-xl">
          <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold">
            <CreditCard className="w-4 h-4 text-dental-green" /> Facilidades para nuestros pacientes
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold">
            Aceptamos todos los métodos de pago
          </h3>
          <p className="text-white/80 text-sm leading-relaxed">
            Queremos que cuidar tu salud dental sea sencillo. Puedes cancelar tu consulta o
            tratamiento en efectivo, transferencia o tarjeta.
          </p>
          <div className="pt-2">
            <a
              href="#agendar-cita"
              className="inline-flex items-center gap-2 bg-dental-green hover:bg-dental-green-hover text-white font-bold px-6 py-3.5 rounded-full transition-colors text-sm"
            >
              <Sparkles className="w-4 h-4" /> Agendar mi primera visita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}