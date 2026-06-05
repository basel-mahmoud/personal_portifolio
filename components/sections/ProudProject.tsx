"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Activity, Smartphone, Cpu, FileText } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { ProjectOverviewModal } from "@/components/sections/ProjectOverviewModal";
import { projects } from "@/lib/projects";

const PATENT_RECEIPT_URL = "/patents/diasens-uspto-submission-receipt.pdf";

const highlights = [
  {
    icon: Award,
    title: "USPTO filed",
    description:
      "Utility patent application No. 19/428,231 filed December 21, 2025 for Diabetic Neuropathy Detection System — official filing receipt available.",
  },
  {
    icon: Activity,
    title: "Clinical signal",
    description:
      "Vibration Perception Threshold (VPT) is the standard clinical measure for peripheral neuropathy. Diasens makes that measurement repeatable outside hospital-grade setups.",
  },
  {
    icon: Cpu,
    title: "Hardware + firmware",
    description:
      "Custom sensing hardware with calibrated vibration delivery, signal acquisition, and on-device consistency checks before results reach the app.",
  },
  {
    icon: Smartphone,
    title: "Guided companion app",
    description:
      "Session flow, patient history, trend comparison, and exportable reports so clinicians can track deterioration early instead of reacting late.",
  },
];

export function ProudProject() {
  const [modalOpen, setModalOpen] = useState(false);
  const project = projects.find((entry) => entry.slug === "diasense");

  if (!project) return null;

  const imageSrc =
    typeof project.image === "string" ? project.image : project.image?.src;

  return (
    <>
      <section
        id="proud-project"
        className="border-b border-border bg-background py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <SectionLabel label="Most Proud Project" />
          <TextReveal
            text="Diasens — early neuropathy detection, built from scratch"
            as="h2"
            align="left"
            className="max-w-4xl font-serif text-4xl leading-[1] text-text-primary md:text-5xl"
          />

          <motion.div
            className="mt-10 grid gap-0 overflow-hidden border border-border bg-surface lg:grid-cols-[1.1fr_1fr]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative min-h-[20rem] border-b border-border bg-background lg:min-h-[28rem] lg:border-b-0 lg:border-r">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt="Diasens device and companion app"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 via-background to-surface" />
              )}
              <div className="absolute inset-0 bg-background/15" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 border border-border bg-surface/95 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-text-primary">
                <Award className="h-3.5 w-3.5 text-accent" />
                Patent Pending
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 md:p-8 lg:p-10">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                  {project.year} · Medical Device · Diabetes Care
                </p>
                <h3 className="mt-3 font-serif text-5xl leading-[0.95] text-text-primary md:text-6xl">
                  {project.title}
                </h3>
                <p className="mt-6 text-base leading-relaxed text-text-primary md:text-lg">
                  Diabetic peripheral neuropathy often goes unnoticed until nerve
                  damage is advanced. Diasens targets that gap with a portable
                  vibration-perception test — the same clinical principle
                  specialists use — packaged as an accessible device and app
                  pair.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary md:text-base">
                  The system delivers calibrated vibratory stimuli, captures a
                  patient&apos;s average VPT across sessions, and translates raw
                  readings into trend-aware risk indicators. A USPTO utility
                  patent application for this integrated approach was filed in
                  December 2025.
                </p>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-fit border border-border bg-background px-5 py-3 font-sans text-[11px] uppercase tracking-[0.18em] text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
                  data-hoverable
                >
                  Read full project breakdown
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 border border-border bg-surface p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                  Patent Documentation
                </p>
                <h4 className="mt-2 font-serif text-2xl text-text-primary">
                  Official USPTO submission receipt
                </h4>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                  Application No. 19/428,231 · Filed December 21, 2025 · Title:
                  Diabetic Neuropathy Detection System. This is the filing
                  receipt — the application is pending examination, not yet
                  granted.
                </p>
              </div>
              <Link
                href={PATENT_RECEIPT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border border-border bg-background px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
              >
                <FileText className="h-4 w-4" />
                Open PDF
              </Link>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="border border-border bg-surface p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <item.icon className="h-5 w-5 text-accent" />
                <h4 className="mt-4 font-serif text-2xl text-text-primary">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectOverviewModal
        project={modalOpen ? project : null}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
