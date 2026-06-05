"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  align?: "left" | "center";
}

export function TextReveal({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  stagger = 0.08,
  align = "center",
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const words = container.querySelectorAll(".word-inner");
            words.forEach((word, i) => {
              const el = word as HTMLElement;
              el.style.transitionDelay = `${delay + i * stagger}s`;
              el.classList.add("revealed");
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [delay, stagger]);

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <Tag
        className={cn(
          "flex flex-wrap gap-x-[0.3em] leading-tight",
          align === "left" ? "justify-start" : "justify-center"
        )}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <span
              className="word-inner inline-block translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
