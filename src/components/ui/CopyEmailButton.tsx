"use client";

import { useEffect, useRef, useState } from "react";
import { FaCheck, FaCopy, FaEnvelope } from "react-icons/fa";
import ButtonSweepText from "@/components/ui/ButtonSweepText";

interface CopyEmailButtonProps {
  email: string;
}

async function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  textArea.remove();
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(email);
      setCopied(true);

      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  /*
   * No aria-label on the button: its own content ("<email>" + "Copy"/"Copied")
   * is already a correct accessible name. Any wording that did not contain the
   * visible text verbatim failed axe's label-content-name-mismatch, which also
   * breaks speech-input users, who say what they see on screen.
   */
  return (
    <button type="button" className="copy-email-button" onClick={handleCopy}>
      <FaEnvelope aria-hidden="true" />
      <span className="copy-email-button__address"><ButtonSweepText>{email}</ButtonSweepText></span>
      <span className={`copy-email-button__status${copied ? " copy-email-button__status--copied" : ""}`} aria-live="polite">
        {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
        <ButtonSweepText>{copied ? "Copied" : "Copy"}</ButtonSweepText>
      </span>
    </button>
  );
}
