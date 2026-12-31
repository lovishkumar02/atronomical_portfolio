"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { DomainSlug, ProjectCardData } from "@/lib/types";

type Filter = "all" | DomainSlug;

type Props = {
  projects: readonly ProjectCardData[];
  filters: readonly { value: DomainSlug; label: string }[];
};

export function ProjectExplorer({ projects, filters }: Props) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return projects.filter((project) => {
      const matchesDomain =
        activeFilter === "all" || project.domain === activeFilter;
      const searchableText = [
        project.title,
        project.summary,
        project.domainLabel,
        ...project.stack,
      ]
        .join(" ")
        .toLocaleLowerCase();
      return matchesDomain && searchableText.includes(normalizedQuery);
    });
  }, [activeFilter, projects, query]);

  function reset() {
    setQuery("");
    setActiveFilter("all");
  }

  return (
    <div className="space-y-8">
      <div className="project-controls glass-panel">
        <label className="project-search">
          <span className="font-mono text-xs tracking-label text-accent-soft uppercase">
            Search mission archive
          </span>
          <span className="project-search__field">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Project, tool or topic"
            />
          </span>
        </label>

        <div>
          <p
            id="project-filter-label"
            className="font-mono text-xs tracking-label text-accent-soft uppercase"
          >
            Filter by planet
          </p>
          <div
            className="project-filters mt-3"
            role="group"
            aria-labelledby="project-filter-label"
          >
            <button
              type="button"
              data-active={activeFilter === "all"}
              aria-pressed={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
            >
              All missions
            </button>
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                data-domain={filter.value}
                data-active={activeFilter === filter.value}
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm text-muted" role="status" aria-live="polite">
        {visibleProjects.length}{" "}
        {visibleProjects.length === 1 ? "mission" : "missions"} found
      </p>

      {visibleProjects.length ? (
        <div className="project-grid" id="project-results">
          {visibleProjects.map((project) => (
            <article key={project.slug}>
              <Card
                accent={project.domain}
                className="project-index-card relative flex h-full flex-col gap-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Tag accent={project.domain}>{project.domainLabel}</Tag>
                  <span className="font-mono text-xs text-muted">
                    {project.status}
                  </span>
                </div>
                <div className="space-y-3">
                  <h2 className="text-2xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="after:absolute after:inset-0"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-base text-muted">{project.summary}</p>
                </div>
                <ul
                  className="mt-auto flex flex-wrap gap-2"
                  aria-label="Technology stack"
                >
                  {project.stack.slice(0, 4).map((item) => (
                    <li key={item} className="project-stack-chip">
                      {item}
                    </li>
                  ))}
                </ul>
                <span
                  className="self-end text-sm font-semibold text-accent-soft"
                  aria-hidden="true"
                >
                  Open case study →
                </span>
              </Card>
            </article>
          ))}
        </div>
      ) : (
        <div className="project-empty glass-panel">
          <p className="font-display text-2xl font-bold text-primary">
            No matching mission
          </p>
          <p className="mt-2 text-muted">
            Try another keyword or clear the current planet filter.
          </p>
          <Button className="mt-5" onClick={reset}>
            Reset search
          </Button>
        </div>
      )}
    </div>
  );
}
