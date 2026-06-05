"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Download, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

const LENS_SIZE = 140;
const ZOOM_LEVEL = 1.6;

type LensState = {
  x: number;
  y: number;
  width: number;
  height: number;
  visible: boolean;
};

export function WorkCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const imageRef = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<LensState>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    visible: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLens({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    setLens((prev) => ({ ...prev, visible: false }));
  };

  const resolvedImageSrc =
    typeof project.image === "string"
      ? project.image
      : project.image?.src ?? project.placeholderImage;

  const bgWidth = lens.width * ZOOM_LEVEL;
  const bgHeight = lens.height * ZOOM_LEVEL;
  const bgPosX = -(lens.x * ZOOM_LEVEL - LENS_SIZE / 2);
  const bgPosY = -(lens.y * ZOOM_LEVEL - LENS_SIZE / 2);

  return (
    <div
      className="group relative h-full cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} project overview`}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(project);
        }
      }}
    >
      <div className="flex h-full flex-col overflow-hidden border border-border bg-surface transition-colors duration-300 group-hover:border-accent/40">
        <div
          ref={imageRef}
          className={cn(
            "relative h-56 overflow-hidden border-b border-border md:h-60 md:[&:hover]:cursor-none",
            !project.imageBackground && "bg-gradient-to-br",
            !project.imageBackground && project.gradient
          )}
          style={
            project.imageBackground
              ? { backgroundColor: project.imageBackground }
              : undefined
          }
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            src={resolvedImageSrc}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={cn(
              project.imageFit === "contain"
                ? "h-full w-full object-contain object-center p-2"
                : "object-cover"
            )}
          />

          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              project.imageOverlayClassName ?? "bg-background/15 group-hover:bg-background/25"
            )}
          />

          <div
            className="pointer-events-none absolute hidden rounded-full border-[3px] border-white/95 shadow-[0_0_0_1px_rgba(0,0,0,0.18),0_12px_30px_rgba(0,0,0,0.28)] transition-opacity duration-150 md:block"
            style={{
              width: LENS_SIZE,
              height: LENS_SIZE,
              left: lens.x - LENS_SIZE / 2,
              top: lens.y - LENS_SIZE / 2,
              opacity: lens.visible ? 1 : 0,
              backgroundImage: `url(${resolvedImageSrc})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${bgWidth}px ${bgHeight}px`,
              backgroundPosition: `${bgPosX}px ${bgPosY}px`,
              backgroundColor: "var(--background)",
            }}
          />

          {project.badge && (
            <span className="absolute right-3 top-3 z-10 border border-border bg-surface/90 px-2 py-1 font-sans text-[10px] uppercase tracking-[0.16em] text-text-secondary">
              {project.badge}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="flex items-end justify-between gap-3">
            <h3 className="font-serif text-4xl leading-none text-text-primary lining-nums md:text-[2.6rem]">
              {project.title}
            </h3>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] tabular-nums text-text-secondary">
              {project.year}
            </span>
          </div>

          <p className="mt-3 h-[6.75rem] text-sm leading-relaxed text-text-secondary">
            {project.description}
          </p>

          {!project.image && project.placeholderNote && (
            <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.16em] text-text-secondary">
              {project.placeholderNote}
            </p>
          )}

          <div
            className="mt-4 flex h-9 items-center"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            {project.statusTag ? (
              <span className="inline-flex items-center gap-2 border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-amber-700">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
                </span>
                {project.statusTag}
              </span>
            ) : project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 border border-border bg-background px-2.5 font-sans text-[10px] uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-accent/40 hover:text-text-primary"
              >
                <ExternalLink className="h-3 w-3" />
                {new URL(project.websiteUrl).hostname.replace(/^www\./, "")}
              </a>
            ) : project.downloadUrl ? (
              <a
                href={project.downloadUrl}
                download
                className="inline-flex h-9 items-center gap-1.5 border border-border bg-background px-2.5 font-sans text-[10px] uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-accent/40 hover:text-text-primary"
              >
                <Download className="h-3 w-3" />
                Download APK
              </a>
            ) : null}
          </div>

          <div className="mt-auto pt-5">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.18em] text-text-secondary">
              Stack
            </h4>
            <div className="mt-2 flex min-h-[4.5rem] flex-wrap content-start gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border bg-background px-2 py-1 font-sans text-[10px] uppercase tracking-[0.12em] text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
