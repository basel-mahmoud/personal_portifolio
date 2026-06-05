"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, [data-hoverable], input, textarea, select, label";

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hoveringRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isLowPowerDevice =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    if (isTouchDevice || prefersReducedMotion || isLowPowerDevice) return;
    setIsDesktop(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      hoveringRef.current = Boolean(
        (e.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR)
      );
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let animationId: number;
    const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
    const animate = () => {
      dotPos.current.x = lerp(dotPos.current.x, mouse.current.x, 0.42);
      dotPos.current.y = lerp(dotPos.current.y, mouse.current.y, 0.42);
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.32);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.32);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        const scale = hoveringRef.current ? 1.57 : 1;
        ringRef.current.style.transform = `translate(${ringPos.current.x - 14}px, ${
          ringPos.current.y - 14
        }px) scale(${scale})`;
      }

      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isVisible]);

  if (!isDesktop || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[50]">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-accent"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-accent/50"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
