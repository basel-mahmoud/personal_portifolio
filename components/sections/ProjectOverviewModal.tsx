"use client";

import { useEffect } from "react";
import { ExternalLink, Download, X } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectOverviewModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;

    const win = window as unknown as {
      __lenis?: { stop: () => void; start: () => void };
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const onWheel = (event: WheelEvent) => {
      const target = event.target as HTMLElement | null;
      const panel = target?.closest("[data-modal-scroll]") as HTMLElement | null;

      // Always keep wheel scrolling trapped in the modal.
      event.preventDefault();

      if (!panel) return;

      panel.scrollTop += event.deltaY;
    };

    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    win.__lenis?.stop();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      win.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8">
      <button
        className="absolute inset-0 bg-background/70 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close project overview"
      />

      <div
        data-project-modal-content
        className="relative z-[41] flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-border bg-surface shadow-[0_25px_60px_rgba(20,16,10,0.2)]"
      >
        <div className="flex shrink-0 items-start justify-between border-b border-border px-5 py-4 md:px-7">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Project Overview
            </p>
            <h3 className="mt-2 font-serif text-2xl text-text-primary md:text-3xl">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-md border border-border p-2 text-text-secondary transition-colors hover:text-text-primary"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <section
          data-modal-scroll
          className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain p-5 md:p-7"
        >
          <div className="space-y-8">
            <div>
              <h4 className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                Full Scope
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-text-primary md:text-base">
                {project.scope}
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border bg-background/40 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                Development Breakdown
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-text-primary md:text-base">
                {project.development.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                Workflow
              </h4>
              <ol className="mt-3 space-y-2 text-sm text-text-primary md:text-base">
                {project.workflow.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center border border-accent/40 text-[10px] text-accent">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {(project.websiteUrl || project.downloadUrl) && (
              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                  Links
                </h4>
                <div className="mt-3 flex flex-wrap gap-3">
                  {project.websiteUrl && (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Visit {new URL(project.websiteUrl).hostname.replace(/^www\./, "")}
                    </a>
                  )}
                  {project.downloadUrl && (
                    <a
                      href={project.downloadUrl}
                      download
                      className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {project.downloadLabel ?? "Download"}
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
