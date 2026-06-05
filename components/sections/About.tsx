"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";

const stats = [
  { value: 27, suffix: "+", label: "Projects Completed" },
  { value: 6, suffix: "+", label: "Medical & Software Solutions" },
  { value: 4, suffix: "", label: "Product Types Built" },
];

const skills = [
  "Biomedical Engineering",
  "Medical IoT",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "JavaScript",
  "Mobile Development",
  "Web Applications",
  "Backend Systems",
  "API Development",
  "Database Design",
  "System Architecture",
  "AI Applications",
  "Machine Learning",
  "Device Integration",
  "3D Modeling",
  "3D Applications",
  "Three.js",
  "Blender",
  "UI/UX Design",
];

function AnimatedCounter({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    setDisplay(0);
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [active, value]);

  const shown = active && started.current ? display : value;

  return (
    <span>
      {shown}
      {suffix}
    </span>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="about" className="border-b border-border bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <SectionLabel label="About" />

        <div ref={ref} className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <TextReveal
              text="Full stack engineer focused on shipping useful systems."
              as="h2"
              align="left"
              className="max-w-3xl font-serif text-4xl leading-[1] text-text-primary md:text-5xl lg:text-6xl"
            />

            <motion.p
              className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              I build production-grade software end-to-end: product strategy,
              UX, architecture, and implementation. My work spans web apps,
              mobile apps, AI workflows, and backend systems with a focus on
              reliable execution and measurable product outcomes.
            </motion.p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="border border-border bg-background px-5 py-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                >
                  <p className="font-serif text-4xl leading-none text-text-primary md:text-5xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      active={isInView}
                    />
                  </p>
                  <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.18em] text-text-secondary">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    className="border border-border bg-background px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-accent/35 hover:text-text-primary"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1 + i * 0.05, duration: 0.4 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="sticky top-28 border border-border bg-background p-6">
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                Focus Areas
              </p>
              <ul className="mt-4 space-y-3 text-sm text-text-primary">
                <li>Multi-agent architectures and orchestration</li>
                <li>Product engineering from idea to launch</li>
                <li>Data-backed UX and interaction design</li>
                <li>Scalable backend and API development</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
