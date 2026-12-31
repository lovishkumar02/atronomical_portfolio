import { siteConfig } from "@/content/site";

export function Introduction() {
  return (
    <p className="max-w-prose text-muted">{siteConfig.educationSummary}</p>
  );
}
