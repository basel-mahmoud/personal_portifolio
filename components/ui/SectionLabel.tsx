import { cn } from "@/lib/utils";

interface SectionLabelProps {
  label: string;
  className?: string;
}

export function SectionLabel({ label, className }: SectionLabelProps) {
  return (
    <div className={cn("mb-6 flex items-center gap-3", className)}>
      <span className="h-px w-6 bg-border" />
      <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
        {label}
      </span>
    </div>
  );
}
