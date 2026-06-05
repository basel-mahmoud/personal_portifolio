"use client";

export function AmbientScene() {
  return (
    <div className="relative h-full w-full min-h-[300px] flex items-center justify-center overflow-hidden">
      <div className="relative" style={{ perspective: "600px" }}>
        <div
          className="h-36 w-36 rounded-2xl border border-accent/10 animate-spin-slow md:h-40 md:w-40 md:border-accent/16"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(35deg) rotateY(35deg) rotateZ(0deg)",
          }}
        >
          <div
            className="absolute inset-0 rounded-2xl border border-accent/8"
            style={{ transform: "translateZ(40px)" }}
          />
          <div
            className="absolute inset-0 rounded-2xl border border-accent/8"
            style={{ transform: "translateZ(-40px)" }}
          />
        </div>
      </div>

      <div
        className="absolute right-12 top-8 hidden h-3 w-3 rounded-full bg-accent/12 animate-pulse-slow lg:block"
        style={{ animationDelay: "0.5s" }}
      />
    </div>
  );
}
