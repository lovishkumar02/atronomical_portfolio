import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { getDomain } from "@/content/domains";
import type { ContentEntry } from "@/lib/content";
import "@/styles/home-previews.css";

export function PreviewCard({
  entry,
  href,
}: {
  entry: ContentEntry;
  href: string;
}) {
  return (
    <Card accent={entry.domain} className="relative flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tag>{getDomain(entry.domain)?.label}</Tag>
        <span className="text-xs text-muted">
          {("status" in entry && entry.status) ||
            (entry.draft ? "Draft" : entry.date)}
        </span>
      </div>
      <h3 className="text-2xl">
        <Link href={href} className="after:absolute after:inset-0">
          {entry.title}
        </Link>
      </h3>
      <p className="text-base text-muted">{entry.summary}</p>
      <span
        aria-hidden="true"
        className="mt-auto self-end text-2xl text-accent-soft"
      >
        ↗
      </span>
    </Card>
  );
}
