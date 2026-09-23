"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import ServiceWorkerRegistration from "@/components/pwa/ServiceWorkerRegistration";
import CleanAnchorProvider from "@/providers/CleanAnchorProvider";
import MotionProvider from "@/providers/MotionProvider";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

type AppProvidersProps = {
  children: ReactNode;
};

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ServiceWorkerRegistration />
      <CleanAnchorProvider />
      <SmoothScrollProvider><MotionProvider>{children}</MotionProvider></SmoothScrollProvider>
    </MotionConfig>
  );
}
