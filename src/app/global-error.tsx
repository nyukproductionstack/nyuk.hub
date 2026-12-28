"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  const errObj =
    error && typeof error === "object"
      ? (error as { digest?: string; message?: string })
      : null;
  const digest = typeof errObj?.digest === "string" ? errObj.digest : undefined;
  const message =
    typeof errObj?.message === "string" ? errObj.message : String(error);

  useEffect(() => {
    console.error("Error crítico en layout raíz:", digest ?? message);
  }, [digest, message]);

  return (
    <html lang="es">
      <head>
        <title>Error | nyuk.hub</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#c11d1f",
          color: "#fffdf8",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "2rem",
        }}
      >
        <main
          role="alert"
          style={{
            maxWidth: "40rem",
            border: "1px solid rgba(255,253,248,0.35)",
            backgroundColor: "#961416",
            padding: "2.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#fde5df",
              margin: 0,
            }}
          >
            ERROR CRÍTICO{digest ? ` · REF ${digest}` : ""}
          </p>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontWeight: 400,
              fontSize: "2.5rem",
              lineHeight: 1.05,
              margin: "1rem 0 0",
            }}
          >
            No fue posible cargar nyuk.hub.
          </h1>
          <p
            style={{
              color: "#fde5df",
              lineHeight: 1.6,
              margin: "1rem 0 1.75rem",
            }}
          >
            Ocurrió un fallo inesperado al inicializar la aplicación. Puedes
            reintentar cargar la página ahora mismo.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              border: "none",
              borderRadius: "9999px",
              backgroundColor: "#faf5ee",
              color: "#b21719",
              fontWeight: 600,
              fontSize: "0.875rem",
              padding: "0.75rem 1.5rem",
              cursor: "pointer",
            }}
          >
            Reintentar
          </button>
        </main>
      </body>
    </html>
  );
}
