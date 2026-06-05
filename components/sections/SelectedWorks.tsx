"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { WorkCard } from "@/components/sections/WorkCard";
import { ProjectOverviewModal } from "@/components/sections/ProjectOverviewModal";
import { projects, type Project } from "@/lib/projects";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function SelectedWorks() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const featuredProject = projects.find((project) => project.slug === "eyedx");
  const selectedProjects = ["iris", "3dlp", "finsahib"]
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean) as Project[];

  return (
    <>
      <section id="work" className="border-b border-border bg-surface-elevated py-20 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <SectionLabel label="Selected Work" />
          <TextReveal
            text="Recent shipped work"
            as="h2"
            align="left"
            className="max-w-3xl font-serif text-4xl leading-[1] text-text-primary md:text-5xl"
          />

          {featuredProject && (
            <motion.article
              className="mt-10 grid gap-0 overflow-hidden border border-border bg-surface md:grid-cols-[1.25fr_1fr]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                onClick={() => setActiveProject(featuredProject)}
                className="group relative block h-[22rem] overflow-hidden border-b border-border bg-background md:h-[26rem] md:border-b-0 md:border-r"
                aria-label={`Open ${featuredProject.title} project overview`}
                data-hoverable
              >
                {featuredProject.image ? (
                  <Image
                    src={
                      typeof featuredProject.image === "string"
                        ? featuredProject.image
                        : featuredProject.image.src
                    }
                    alt={`${featuredProject.title} preview`}
                    fill
                    sizes="(min-width: 768px) 65vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-surface-elevated via-background to-surface" />
                )}
                <div className="absolute inset-0 bg-background/20 transition-colors duration-500 group-hover:bg-background/35" />
                {featuredProject.badge && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 border border-border bg-surface/90 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                    {featuredProject.badge}
                  </span>
                )}
              </button>

              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                    Featured Project
                  </p>
                  <h3 className="mt-3 font-serif text-6xl leading-[0.9] text-text-primary md:text-7xl">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                    {featuredProject.year}
                    {featuredProject.statusTag ? ` · ${featuredProject.statusTag}` : ""}
                  </p>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-primary">
                    {featuredProject.description}
                  </p>
                </div>
                <div className="mt-8 border-t border-border pt-5">
                  <div className="flex flex-wrap gap-3">
                    {featuredProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-sans text-[10px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          <motion.div
            className="mt-8 grid gap-5 md:grid-cols-2 md:[grid-auto-rows:1fr] xl:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {selectedProjects.map((project) => (
              <motion.div key={project.slug} variants={itemVariants} className="h-full">
                <WorkCard
                  project={project}
                  onOpen={(selectedProject) => setActiveProject(selectedProject)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <ProjectOverviewModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
