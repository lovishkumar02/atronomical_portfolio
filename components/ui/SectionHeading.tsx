import type { DomainSlug } from "@/lib/types";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  accent?: DomainSlug;
  level?: "h1" | "h2";
};

export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  accent,
  level: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <header data-domain={accent} className="space-y-3">
      {eyebrow && (
        <p className="font-mono text-xs font-medium tracking-label text-accent-soft uppercase">
          {eyebrow}
        </p>
      )}
      <Heading className={Heading === "h1" ? "text-hero" : "text-section"}>
        {title}
      </Heading>
      {subtitle && <p className="text-balance text-muted">{subtitle}</p>}
    </header>
  );
}
