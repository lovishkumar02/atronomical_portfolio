import type { ReactNode } from "react";
import type { DomainSlug } from "@/lib/types";

type TagProps = { accent?: DomainSlug; children: ReactNode };

export function Tag({ accent, children }: TagProps) {
  return (
    <span
      data-domain={accent}
      className="inline-flex items-center gap-2 rounded-full border border-glow bg-panel px-3 py-1 font-mono text-xs font-medium text-accent-soft"
    >
      <span aria-hidden className="size-2 rounded-full bg-accent" />
      {children}
    </span>
  );
}
