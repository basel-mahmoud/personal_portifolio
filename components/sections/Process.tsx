"use client";

import { motion } from "framer-motion";
import { Search, Palette, Code2, Rocket } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understanding your goals, audience, and constraints. Research-driven strategy before a single pixel is placed.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description:
      "Wireframes, prototypes, and visual design that balances aesthetics with usability. Every decision is intentional.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Clean, performant code built with modern tools. Accessibility and responsiveness are non-negotiable.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Rigorous testing, optimization, and a smooth handoff. The launch is just the beginning of the journey.",
    icon: Rocket,
  },
];

export function Process() {
  return (
    <section id="process" className="border-b border-border bg-background py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <SectionLabel label="Process" />
        <TextReveal
          text="How I execute projects"
          as="h2"
          align="left"
          className="max-w-3xl font-serif text-4xl leading-[1] text-text-primary md:text-5xl"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="group relative border border-border bg-surface p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-accent/0 transition-colors duration-400 group-hover:bg-accent/50" />
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                {step.number}
              </span>
              <step.icon className="mt-4 h-5 w-5 text-text-secondary transition-colors group-hover:text-accent" />
              <h3 className="mt-5 font-serif text-3xl leading-none text-text-primary">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
