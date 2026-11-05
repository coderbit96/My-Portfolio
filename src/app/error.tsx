"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FaArrowLeft, FaRedo } from "react-icons/fa";
import AuroraBackground from "@/components/animations/AuroraBackground";
import ButtonSweepText from "@/components/ui/ButtonSweepText";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    /*
     * The portfolio mounts WebGL backgrounds, smooth scrolling and the
     * assistant on the client, so a failure here is most often environmental
     * (missing WebGL, blocked network). Log it so the cause is recoverable
     * from the browser console instead of being swallowed by the boundary.
     */
    console.error("Portfolio route error:", error);
  }, [error]);

  return (
    <>
      <AuroraBackground />
      <main className="status-page relative z-10">
        <section className="section-shell status-page__shell">
          <p className="case-study-kicker">Unexpected Error</p>
          <p className="status-page__code" aria-hidden="true">
            500
          </p>
          <h1 className="status-page__title">Something went wrong.</h1>
          <p className="status-page__lead">
            This section failed to load. Trying again usually resolves it; if it keeps happening,
            the homepage and contact details are still available.
          </p>

          <div className="status-page__actions">
            <button type="button" onClick={reset} className="project-link project-link--primary">
              <FaRedo aria-hidden="true" />
              <ButtonSweepText>Try Again</ButtonSweepText>
            </button>
            <Link href="/" className="project-link">
              <FaArrowLeft aria-hidden="true" />
              <ButtonSweepText>Back to Home</ButtonSweepText>
            </Link>
          </div>

          {error.digest ? (
            <p className="status-page__digest">
              Reference code: <code>{error.digest}</code>
            </p>
          ) : null}
        </section>
      </main>
    </>
  );
}
