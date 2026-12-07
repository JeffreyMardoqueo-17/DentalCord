import type { MouseEvent } from "react";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600&q=85";

function handleScrollToSection(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: string
): void {
  const targetElement = document.getElementById(sectionId);
  if (!targetElement) {
    return;
  }

  event.preventDefault();

  const headerElement = document.querySelector("header, nav");
  const headerHeight =
    headerElement instanceof HTMLElement
      ? headerElement.getBoundingClientRect().height
      : 0;
  const offset = 16;

  const topPosition =
    targetElement.getBoundingClientRect().top +
    window.scrollY -
    headerHeight -
    offset;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.scrollTo({
    top: Math.max(0, topPosition),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="dental-cord-hero-h1"
      className="relative overflow-hidden bg-white text-[#0F2942]"
    >
      <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-12">
        {/* Columna Izquierda: Tipografía con presencia y espacio limpio */}
        <div className="flex flex-col justify-between px-6 py-12 sm:px-10 sm:py-16 lg:col-span-6 lg:px-14 lg:py-16 xl:px-20">
          <div className="my-auto max-w-xl space-y-7">
            <div className="flex items-center gap-3" />

            <h1
              id="dental-cord-hero-h1"
              className="text-4xl font-semibold leading-[1.06] tracking-tight text-[#0F2942] sm:text-5xl xl:text-[3.85rem]"
            >
              Sonreír con confianza empieza con una{" "}
              <span className="font-serif font-normal italic text-[#1E7E5A]">
                buena atención
              </span>{" "}
              dental.
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-[#486581] sm:text-base">
              Diagnósticos claros desde la primera visita, trato cercano y
              tratamientos pensados para cuidar tu sonrisa sin rodeos.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <a
                href="#agendar-cita"
                onClick={(event) => handleScrollToSection(event, "agendar-cita")}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#0F2942] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1E7E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7E5A] focus-visible:ring-offset-2 sm:w-auto"
              >
                Agendar una cita
              </a>

              <a
                href="#servicios"
                onClick={(event) => handleScrollToSection(event, "servicios")}
                className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-medium text-[#0F2942] transition-colors hover:border-[#0F2942] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7E5A] focus-visible:ring-offset-2 sm:w-auto"
              >
                Ver servicios
              </a>
            </div>
          </div>

          {/* Línea sutil de contexto sin cajas */}
          <div className="mt-10 flex items-center justify-between border-t border-slate-200/80 pt-5 text-xs text-[#486581]">
            <span>Atención clínica y preventiva</span>
            <span className="font-medium text-[#1E7E5A]">Cita previa</span>
          </div>
        </div>

        {/* Columna Derecha: Imagen de altura completa con corte curvo atrevido */}
        <div className="relative min-h-[460px] sm:min-h-[560px] lg:col-span-6 lg:min-h-full">
          <div className="relative h-full w-full overflow-hidden bg-[#EAF2F8] lg:rounded-bl-[5.5rem]">
            <img
              src={HERO_IMAGE_URL}
              alt="Sonrisa natural en consulta odontológica de Dental Cord"
              width={1600}
              height={1200}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
            {/* Gradiente suave inferior para integrar el remate visual */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F2942]/35 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}