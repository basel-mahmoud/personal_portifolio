"use client";

import { motion } from "framer-motion";
import { useCallback } from "react";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  const smoothScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    },
    []
  );

  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-32 md:pt-40">
      <div className="mx-auto max-w-[1180px] px-5 pb-24 md:px-8 md:pb-28">
        <motion.p
          className="font-sans text-[11px] uppercase tracking-[0.24em] text-text-secondary"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Lead Story · By Basel Mahmoud
        </motion.p>

        <TextReveal
          text="I build AI systems and product software that hold up in production."
          as="h1"
          align="left"
          className="mt-6 max-w-5xl font-serif text-5xl leading-[0.98] tracking-[-0.01em] text-text-primary sm:text-6xl md:text-7xl lg:text-8xl"
          delay={0.15}
          stagger={0.06}
        />

        <motion.p
          className="mt-6 max-w-2xl text-base text-text-secondary md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          Multi-agent architecture, end-to-end full-stack delivery, and product
          execution across web, mobile, and AI systems.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <MagneticButton>
            <a
              href="#work"
              onClick={(e) => smoothScroll(e, "#work")}
              className="border border-accent bg-accent px-6 py-2.5 font-sans text-[11px] uppercase tracking-[0.2em] text-surface-bright transition-colors hover:bg-accent-dim"
              data-hoverable
            >
              See Recent Work
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#contact"
              onClick={(e) => smoothScroll(e, "#contact")}
              className="border border-border bg-surface px-6 py-2.5 font-sans text-[11px] uppercase tracking-[0.2em] text-text-primary transition-colors hover:border-accent/45"
              data-hoverable
            >
              Hire Me
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
