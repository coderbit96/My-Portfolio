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
    <html lang="en" data-theme="light" style={{ colorScheme: "only light" }}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem",
          backgroundColor: "#FAF7FF",
          color: "#2D1645",
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          textAlign: "center"
        }}
      >
        <main style={{ maxWidth: "34rem" }}>
          <p
            style={{
              margin: 0,
              color: "#B91C3B",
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
              color: "#665575",
              fontSize: "1rem",
              lineHeight: 1.8
            }}
          >
            Please reload the page. If the problem continues, reach Joydip directly at{" "}
            <a href="mailto:joydip.work.mail@gmail.com" style={{ color: "#B91C3B" }}>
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
              border: "1px solid #B91C3B",
              borderRadius: "12px",
              backgroundColor: "#B91C3B",
              color: "#FFFFFF",
              fontSize: "0.9rem",
              fontWeight: 800,
              cursor: "pointer"
            }}
          >
            <span className="error-button-sweep">Try Again</span>
          </button>
          {error.digest ? (
            <p style={{ marginTop: "1.5rem", color: "#71617F", fontSize: "0.8rem" }}>
              Reference code: <code>{error.digest}</code>
            </p>
          ) : null}
        </main>
        <style jsx>{`
          .error-button-sweep {
            background-image: linear-gradient(90deg, currentColor 42%, #39e879 50%, currentColor 58%);
            background-size: 300% 100%;
            background-position: 100% 50%;
            background-repeat: no-repeat;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: error-button-sweep 10s ease-in-out infinite;
          }
          @keyframes error-button-sweep {
            0% { background-position: 100% 50%; }
            80%, 100% { background-position: 0% 50%; }
          }
          @media (prefers-reduced-motion: reduce) {
            .error-button-sweep {
              animation: none;
              background-image: none;
              -webkit-text-fill-color: currentColor;
            }
          }
        `}</style>
      </body>
    </html>
  );
}
