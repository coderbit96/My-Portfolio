"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/*
 * Replaces the root layout when the failure happens in the layout itself, so
 * it must render its own <html>/<body>. The fonts and globals.css that the
 * normal layout loads are unavailable here, which is why the few styles this
 * page needs are inline rather than class-based.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Portfolio root error:", error);
  }, [error]);

  return (
    <html lang="en" data-theme="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem",
          backgroundColor: "#080B10",
          color: "#EEF1F6",
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          textAlign: "center"
        }}
      >
        <main style={{ maxWidth: "34rem" }}>
          <p
            style={{
              margin: 0,
              color: "#FFC21A",
              fontSize: "0.74rem",
              fontWeight: 900,
              letterSpacing: "0.2em",
              textTransform: "uppercase"
            }}
          >
            Unexpected Error
          </p>
          <h1
            style={{
              margin: "0.85rem 0 0",
              fontSize: "clamp(1.8rem, 6vw, 2.75rem)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.1
            }}
          >
            The portfolio failed to load.
          </h1>
          <p
            style={{
              margin: "1rem 0 0",
              color: "#97A3B6",
              fontSize: "1rem",
              lineHeight: 1.8
            }}
          >
            Please reload the page. If the problem continues, reach Joydip directly at{" "}
            <a href="mailto:joydip.work.mail@gmail.com" style={{ color: "#FFC21A" }}>
              joydip.work.mail@gmail.com
            </a>
            .
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.75rem",
              minHeight: "2.85rem",
              padding: "0 1.4rem",
              border: "1px solid #FFC21A",
              borderRadius: "12px",
              backgroundColor: "#FFC21A",
              color: "#080B10",
              fontSize: "0.9rem",
              fontWeight: 800,
              cursor: "pointer"
            }}
          >
            Try Again
          </button>
          {error.digest ? (
            <p style={{ marginTop: "1.5rem", color: "#7C8A9C", fontSize: "0.8rem" }}>
              Reference code: <code>{error.digest}</code>
            </p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
