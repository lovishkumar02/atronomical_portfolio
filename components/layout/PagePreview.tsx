import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export function PagePreview({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-gutter py-16">
      <SectionHeading title={title} level="h1" />
      <div className="text-muted">{children}</div>
      <ButtonLink href="/#domains" variant="secondary">
        Explore planets
      </ButtonLink>
    </div>
  );
}
