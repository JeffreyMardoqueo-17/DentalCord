import { Phone, MapPin, Clock, ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer id="contacto" className="bg-dental-blue text-white pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
        {/* Columna 1: Marca */}
        <div className="space-y-4">
          <h3 className="text-xl font-extrabold">Dental Cord</h3>
          <p className="text-sm text-white/80 leading-relaxed">
            Atención dental profesional y personalizada con tecnología avanzada para cuidar tu sonrisa.
          </p>
          <p className="text-xs font-bold uppercase tracking-wider text-dental-green">
            Síguenos en nuestras redes
          </p>
        </div>

        {/* Columna 2: Tratamientos */}
        <div>
          <h4 className="font-bold mb-4 text-dental-green">Tratamientos</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Odontología conservadora</li>
            <li>Odontología infantil</li>
            <li>Endodoncia</li>
            <li>Diseño de sonrisas</li>
            <li>Implantes dentales</li>
            <li>Prótesis dentales y más...</li>
          </ul>
        </div>

        {/* Columna 3: Pacientes y Navegación */}
        <div>
          <h4 className="font-bold mb-4 text-dental-green">Pacientes</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#faq" className="hover:text-white">Preguntas frecuentes</a></li>
            <li><a href="#agendar-cita" className="hover:text-white">Agendar cita</a></li>
            <li><a href="#nosotros" className="hover:text-white">Primera visita</a></li>
            <li><a href="#servicios" className="hover:text-white">Servicios y tarifas</a></li>
            <li><a href="#inicio" className="hover:text-white">Regresar a inicio</a></li>
          </ul>
        </div>

        {/* Columna 4: Ubicación y Horarios */}
        <div className="space-y-3 text-sm text-white/80">
          <h4 className="font-bold mb-4 text-dental-green">Ubicación y horarios</h4>
          <p className="flex items-start gap-2">
            <Phone className="w-4 h-4 text-dental-green shrink-0 mt-0.5" />
            <a
              href="https://wa.me/50370637202"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white font-semibold"
            >
              WhatsApp: 7063-7202
            </a>
          </p>
          <p className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-dental-green shrink-0 mt-0.5" />
            <span>Lunes a Sábado · Atención previa cita</span>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-dental-green shrink-0 mt-0.5" />
            <span>El Salvador (Consulta dirección exacta al agendar)</span>
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
        <p>© {new Date().getFullYear()} Dental Cord. Todos los derechos reservados.</p>
        <a href="#inicio" className="inline-flex items-center gap-1 text-white/80 hover:text-white">
          Volver arriba <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}