import { useEffect } from "react";

interface AgendaCitaProps {
  calLink: string; // Ejemplo: "jeffrey-mardoqueo-wlomxe/secret"
}

export function AgendaCita({ calLink }: AgendaCitaProps) {
  useEffect(() => {
    const scriptId = "cal-inline-embed-script";
    const existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;

    const initCal = () => {
      const w = window as unknown as {
        Cal?: ((...args: unknown[]) => void) & {
          ns?: Record<string, (...args: unknown[]) => void>;
          q?: unknown[];
          loaded?: boolean;
        };
      };

      if (!w.Cal) {
        const calStub: ((...args: unknown[]) => void) & {
          ns?: Record<string, (...args: unknown[]) => void>;
          q?: unknown[];
        } = function (...args: unknown[]) {
          calStub.q = calStub.q || [];
          calStub.q.push(args);
        };
        calStub.ns = {};
        w.Cal = calStub;
      }

      w.Cal("inline", {
        elementOrSelector: "#my-cal-inline-dental",
        config: { layout: "month_view" },
        calLink,
      });

      w.Cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        styles: {
          branding: { brandColor: "#0284c7" },
        },
      });
    };

    if (existingScript) {
      initCal();
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://app.cal.com/embed/embed.js";
    script.async = true;
    script.onload = initCal;
    document.body.appendChild(script);
  }, [calLink]);

  return (
    <section
      id="agendar-cita"
      style={{
        maxWidth: "960px",
        margin: "3rem auto",
        padding: "2rem",
        borderRadius: "16px",
        border: "1px solid #e2e8f0",
        backgroundColor: "#ffffff",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <span
          style={{
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "#0284c7",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Reservas en línea
        </span>
        <h2 style={{ margin: "0.25rem 0 0.5rem", color: "#0f172a", fontSize: "1.75rem" }}>
          Agenda tu cita en Dental Cord
        </h2>
        <p style={{ margin: 0, color: "#475569" }}>
          Selecciona el día y la hora disponible que mejor se adapte a ti sin salir de la página.
        </p>
      </div>

      <div
        id="my-cal-inline-dental"
        style={{
          width: "100%",
          minHeight: "640px",
          overflow: "auto",
        }}
      />
    </section>
  );
}