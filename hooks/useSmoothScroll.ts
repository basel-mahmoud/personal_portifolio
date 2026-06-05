"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    const isLowPowerDevice =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    if (prefersReducedMotion || isTouchDevice || isLowPowerDevice) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.25,
    });

    (window as unknown as Record<string, unknown>).__lenis = lenis;

    const navEntry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    if (navEntry?.type === "reload") {
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true });
    }

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      delete (window as unknown as Record<string, unknown>).__lenis;
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
