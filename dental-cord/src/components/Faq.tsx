// src/components/Faq.tsx
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PREGUNTAS_FRECUENTES } from "../data/serviciosData";

export function Faq() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-dental-soft">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-dental-green">
            Resolvemos tus dudas
          </span>
          <h2 className="text-3xl font-extrabold text-dental-blue mt-2">Preguntas frecuentes</h2>
        </div>

        <div className="space-y-3">
          {PREGUNTAS_FRECUENTES.map((item, idx) => {
            const isOpen = abierta === idx;
            return (
              <div
                key={item.pregunta}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setAbierta(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-dental-blue"
                >
                  <span>{item.pregunta}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-dental-green transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                    {item.respuesta}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}