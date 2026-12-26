"use client";

import { useEffect, useRef } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";
import { mountWordSphere } from "@/lib/wordSphere";
import { useTheme } from "@/providers/ThemeProvider";
import "./ContactWordSphere.css";

export default function ContactWordSphere() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sphereRef = useRef<ReturnType<typeof mountWordSphere> | null>(null);
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();

  useEffect(() => {
    if (!theme || !stageRef.current || !canvasRef.current) return;
    const sphere = mountWordSphere(stageRef.current, canvasRef.current);
    sphereRef.current = sphere;
    sphere.setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => {
      sphere.destroy();
      sphereRef.current = null;
    };
  }, [theme]);

  useEffect(() => {
    sphereRef.current?.setPaused(reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [reducedMotion]);

  return (
    <figure className="contact-word-sphere" style={{ background: "none", border: 0, boxShadow: "none" }}>
      <div ref={stageRef} className="contact-word-sphere__stage" style={{ background: "none" }}>
        <canvas ref={canvasRef} role="img" aria-label="A colorful sphere of technology words, including automation, cloud, software, and security." />
      </div>
    </figure>
  );
}
