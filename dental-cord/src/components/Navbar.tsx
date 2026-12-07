import { useState } from "react";
import { Menu, X, Calendar } from "lucide-react";

export function Navbar() {
  const [abierto, setAbierto] = useState(false);

  const enlaces = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Preguntas", href: "#faq" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo Dental Cord */}
        <a href="#inicio" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-dental-blue flex flex-col items-center justify-center text-dental-blue font-bold leading-none">
            <span className="text-lg">🦷</span>
            <span className="text-[8px] tracking-tighter mt-0.5">DENTAL CORD</span>
          </div>
          <span className="font-bold text-dental-blue text-lg tracking-tight hidden sm:block">
            Dental Cord
          </span>
        </a>

        {/* Navegación Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {enlaces.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-dental-blue/80 hover:text-dental-blue transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden md:block">
          <a
            href="#agendar-cita"
            className="inline-flex items-center gap-2 bg-dental-green hover:bg-dental-green-hover text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm transition-all"
          >
            <Calendar className="w-4 h-4" />
            Agendar cita
          </a>
        </div>

        {/* Botón Móvil */}
        <button
          onClick={() => setAbierto(!abierto)}
          className="md:hidden p-2 text-dental-blue"
          aria-label="Menú"
        >
          {abierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menú desplegable Móvil */}
      {abierto && (
        <div className="md:hidden bg-white border-b border-slate-100 px-6 py-4 space-y-3">
          {enlaces.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setAbierto(false)}
              className="block py-2 text-dental-blue font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#agendar-cita"
            onClick={() => setAbierto(false)}
            className="block text-center bg-dental-green text-white font-semibold py-3 rounded-full mt-2"
          >
            Agendar una cita
          </a>
        </div>
      )}
    </header>
  );
}