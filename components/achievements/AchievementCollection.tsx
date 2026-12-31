"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Achievement, AchievementType } from "@/lib/types";

type Props = {
  entries: readonly Achievement[];
  labels: Record<AchievementType, string>;
};

export function AchievementCollection({ entries, labels }: Props) {
  const [year, setYear] = useState("");
  const [type, setType] = useState("");
  const years = [...new Set(entries.map((entry) => entry.year))];
  const matches = entries.filter(
    (entry) =>
      (!year || String(entry.year) === year) && (!type || entry.type === type),
  );

  return (
    <>
      <div className="achievement-filters">
        <label>
          Year
          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
          >
            <option value="">All years</option>
            {years.map((value) => (
              <option key={value ?? "undated"} value={String(value)}>
                {value ?? "Undated"}
              </option>
            ))}
          </select>
        </label>
        <label>
          Type
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="">All types</option>
            {Object.entries(labels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {(type || year) && (
          <Button
            variant="secondary"
            onClick={() => {
              setType("");
              setYear("");
            }}
          >
            Reset filters
          </Button>
        )}
      </div>
      <p className="text-sm text-muted" role="status">
        {matches.length === 0
          ? "No achievements match these filters."
          : `${matches.length} ${matches.length === 1 ? "achievement" : "achievements"}`}
      </p>
      <div className="achievement-grid">
        {matches.map(
          ({
            id,
            title,
            type,
            year,
            description,
            evidenceUrl,
            domain,
            status,
          }) => (
            <article key={id} id={id} tabIndex={-1}>
              <Card
                accent={domain ?? undefined}
                className="flex h-full flex-col items-center gap-4 text-center"
              >
                <div className="mission-patch" data-type={type}>
                  <span className="patch-orbit" aria-hidden="true" />
                  {year && (
                    <span className="font-display text-2xl font-bold">
                      {year}
                    </span>
                  )}
                  <span className="font-mono text-xs text-accent-soft uppercase">
                    {labels[type]}
                  </span>
                </div>
                {status !== "confirmed" && (
                  <span className="font-mono text-xs text-accent-soft uppercase">
                    {status}
                  </span>
                )}
                <h2 className="text-2xl">{title}</h2>
                <p className="text-base text-muted">{description}</p>
                {evidenceUrl && (
                  <a
                    href={evidenceUrl}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 text-base font-semibold text-accent-soft underline underline-offset-4"
                  >
                    View evidence <span className="sr-only">for {title}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </Card>
            </article>
          ),
        )}
      </div>
    </>
  );
}
