import type { ComponentPropsWithoutRef } from "react";
import type { DomainSlug } from "@/lib/types";

type PanelProps = ComponentPropsWithoutRef<"div"> & { accent?: DomainSlug };

export function GlassPanel({ accent, className = "", ...props }: PanelProps) {
  return (
    <div
      {...props}
      data-domain={accent}
      className={`glass-panel ${className}`}
    />
  );
}

export function Card({ className = "", ...props }: PanelProps) {
  return (
    <GlassPanel {...props} className={`mission-card p-panel ${className}`} />
  );
}
