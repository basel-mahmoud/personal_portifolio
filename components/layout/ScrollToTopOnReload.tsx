"use client";

import { useEffect } from "react";

type LenisLike = {
  scrollTo: (value: number, options?: { immediate?: boolean }) => void;
};

function getLenis(): LenisLike | undefined {
  return (window as unknown as { __lenis?: LenisLike }).__lenis;
}

function scrollEverythingToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  getLenis()?.scrollTo(0, { immediate: true });
}

export function ScrollToTopOnReload() {
  useEffect(() => {
    try {
      window.history.scrollRestoration = "manual";
    } catch {
      /* ignore */
    }

    const nav = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;

    if (nav?.type === "reload") {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}`
        );
      }
      scrollEverythingToTop();
      requestAnimationFrame(scrollEverythingToTop);
      queueMicrotask(scrollEverythingToTop);
      setTimeout(scrollEverythingToTop, 0);
      setTimeout(scrollEverythingToTop, 50);
    }
  }, []);

  return null;
}
