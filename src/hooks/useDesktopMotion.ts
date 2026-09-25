"use client";

import { useEffect, useState } from "react";

type NetworkConnection = {
  effectiveType?: "slow-2g" | "2g" | "3g" | "4g";
  saveData?: boolean;
  addEventListener?: (_type: "change", _listener: () => void) => void;
  removeEventListener?: (_type: "change", _listener: () => void) => void;
};

type PerformanceNavigator = Navigator & {
  connection?: NetworkConnection;
  deviceMemory?: number;
};

/**
 * Allows optional visual enhancements only when the device and network have
 * room for them. Core content and every interaction stay available either
 * way; this only controls effects such as WebGL, smooth scrolling and large
 * scroll-driven animation work.
 */
export default function useDesktopMotion() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const desktopPointer = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const performanceNavigator = navigator as PerformanceNavigator;
    const connection = performanceNavigator.connection;

    const updatePreference = () => {
      const connectionIsConstrained =
        connection?.saveData === true ||
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g" ||
        connection?.effectiveType === "3g";
      const hardwareIsConstrained =
        (navigator.hardwareConcurrency ?? 8) < 6 ||
        (performanceNavigator.deviceMemory ?? 8) < 6;

      setEnabled(
        desktopPointer.matches &&
          !reducedMotion.matches &&
          !connectionIsConstrained &&
          !hardwareIsConstrained
      );
    };

    updatePreference();
    desktopPointer.addEventListener("change", updatePreference);
    reducedMotion.addEventListener("change", updatePreference);
    connection?.addEventListener?.("change", updatePreference);

    return () => {
      desktopPointer.removeEventListener("change", updatePreference);
      reducedMotion.removeEventListener("change", updatePreference);
      connection?.removeEventListener?.("change", updatePreference);
    };
  }, []);

  return enabled;
}
