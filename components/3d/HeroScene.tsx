"use client";

import { Suspense, lazy, useEffect, useState } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

export function HeroScene() {
  const [loaded, setLoaded] = useState(false);
  const [allow3D, setAllow3D] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    const isLargeScreen = window.matchMedia("(min-width: 1024px)").matches;
    const isLowPowerDevice =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    setAllow3D(
      !prefersReducedMotion && !isTouchDevice && isLargeScreen && !isLowPowerDevice
    );
  }, []);

  if (!allow3D) {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface/70 to-background" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      <Suspense
        fallback={
          <div className="absolute inset-0 bg-background animate-pulse" />
        }
      >
        <div
          className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <Spline
            scene="/scene.splinecode"
            onLoad={() => setLoaded(true)}
          />
        </div>
      </Suspense>
      {!loaded && (
        <div className="absolute inset-0 bg-background animate-pulse" />
      )}
    </div>
  );
}
